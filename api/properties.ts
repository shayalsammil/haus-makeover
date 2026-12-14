// GET /api/properties — server-only. On Vercel this file is deployed as a
// serverless function; in local dev, vite.config.ts serves the same handler.
// Never import this from src/: it needs the connection string, which must stay
// out of the browser bundle. Keep imports here to packages and `import type`
// only, so Vercel can run the file on its own.
//
// Security notes (see SECURITY.md):
// - Public, read-only data by design: no login, no writes, no user input reaches
//   the database (the query is a constant), so there is nothing to inject.
// - Only whitelisted fields leave the server; other collections are never read.
// - Errors are logged server-side as JSON (credentials masked) and the client
//   gets a generic message.
import { MongoClient, type Document } from "mongodb";
import type { Property } from "../src/types";

export type MongoEnv = {
  MONGODB_URI?: string;
  MONGODB_DB?: string;
  MONGODB_COLLECTION?: string;
};

const MAX_ITEMS = 200;
const MAX_TEXT = 2000; // characters per field, so one bad document can't bloat every response
const QUERY_TIMEOUT_MS = 5000;

// One client per process: the driver pools connections, so reuse it across requests.
let clientPromise: Promise<MongoClient> | null = null;
const getClient = (uri: string) => {
  clientPromise ??= new MongoClient(uri, {
    tls: true, // encrypt in transit even if the URI is ever switched from mongodb+srv://
    maxPoolSize: 5, // bound the load one function instance can put on the cluster
    serverSelectionTimeoutMS: 8000,
    appName: "haus-makeover-site",
  })
    .connect()
    .catch((err) => {
      clientPromise = null; // let the next request retry
      throw err;
    });
  return clientPromise;
};

const str = (v: unknown) =>
  typeof v === "string" && v.trim() ? v.trim().slice(0, MAX_TEXT) : undefined;

// Only these fields ever leave the server, whatever else a document holds.
const toProperty = (d: Document): Property => ({
  id: String(d._id),
  title: str(d.title) ?? "Untitled property",
  type: str(d.type) ?? "Other",
  service: str(d.service) ?? "Other",
  area: str(d.area) ?? "",
  objective: str(d.objective),
  workCompleted: str(d.workCompleted),
  timeline: str(d.timeline),
  outcome: str(d.outcome),
});

export async function getProperties(env: MongoEnv): Promise<Property[]> {
  if (!env.MONGODB_URI || !env.MONGODB_DB) {
    throw new Error("MONGODB_URI and MONGODB_DB must be set");
  }
  const client = await getClient(env.MONGODB_URI);
  const docs = await client
    .db(env.MONGODB_DB)
    .collection(env.MONGODB_COLLECTION || "properties")
    .find(
      {}, // constant filter: nothing from the request is ever passed to the database
      {
        projection: {
          title: 1,
          type: 1,
          service: 1,
          area: 1,
          objective: 1,
          workCompleted: 1,
          timeline: 1,
          outcome: 1,
        },
        maxTimeMS: QUERY_TIMEOUT_MS,
      },
    )
    .sort({ _id: -1 })
    .limit(MAX_ITEMS)
    .toArray();
  return docs.map(toProperty);
}

// Structured logs: one JSON line per event, searchable in Vercel's log view.
// Never log the connection string, request bodies or headers.
const mask = (s: string) => s.replace(/\/\/[^@\s]*@/g, "//****@");
const log = (
  level: "warn" | "error",
  event: string,
  data: Record<string, unknown>,
) =>
  console[level](
    JSON.stringify({ level, event, route: "/api/properties", ...data }),
  );

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
};

const json = (body: unknown, status: number, cache: string) =>
  Response.json(body, {
    status,
    headers: { ...SECURITY_HEADERS, "Cache-Control": cache },
  });

/** Shared by the Vercel function and the local dev server. */
export async function handleProperties(
  request: Request,
  env: MongoEnv,
): Promise<Response> {
  if (request.method !== "GET" && request.method !== "HEAD") {
    log("warn", "rejected", { reason: "method", method: request.method });
    return Response.json(
      { error: "Method not allowed" },
      { status: 405, headers: { ...SECURITY_HEADERS, Allow: "GET, HEAD" } },
    );
  }
  // The endpoint takes no parameters. Rejecting any query string also stops
  // `?random=…` requests from bypassing the edge cache and hammering MongoDB.
  if (new URL(request.url).search) {
    log("warn", "rejected", { reason: "query-string" });
    return json({ error: "This endpoint takes no parameters" }, 400, "no-store");
  }

  const started = Date.now();
  try {
    const items = await getProperties(env);
    const ms = Date.now() - started;
    if (ms > 2000) log("warn", "slow-query", { ms, items: items.length });
    // Public listing data: cache at Vercel's edge for a minute, then serve stale
    // while refreshing, so most visits never reach MongoDB.
    return json(
      items,
      200,
      "public, s-maxage=60, stale-while-revalidate=300",
    );
  } catch (err) {
    log("error", "db-failure", {
      ms: Date.now() - started,
      error: err instanceof Error ? err.name : "Unknown",
      message: mask(err instanceof Error ? err.message : String(err)),
    });
    return json({ error: "Could not load properties" }, 500, "no-store");
  }
}

/** Vercel function entry points (read MONGODB_* from the project's environment variables). */
export const GET = (request: Request) => handleProperties(request, process.env);
export const HEAD = GET;
