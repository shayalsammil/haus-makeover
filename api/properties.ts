// GET /api/properties — server-only. On Vercel this file is deployed as a
// serverless function; in local dev, vite.config.ts serves the same code.
// Never import this from src/: it needs the connection string, which must stay
// out of the browser bundle. Keep imports here to packages and `import type`
// only, so Vercel can run the file on its own.
import { MongoClient, type Document } from "mongodb";
import type { Property } from "../src/types";

export type MongoEnv = {
  MONGODB_URI?: string;
  MONGODB_DB?: string;
  MONGODB_COLLECTION?: string;
};

// One client per process: the driver pools connections, so reuse it across requests.
let clientPromise: Promise<MongoClient> | null = null;
const getClient = (uri: string) => {
  clientPromise ??= new MongoClient(uri, {
    serverSelectionTimeoutMS: 8000,
  })
    .connect()
    .catch((err) => {
      clientPromise = null; // let the next request retry
      throw err;
    });
  return clientPromise;
};

const str = (v: unknown) =>
  typeof v === "string" && v.trim() ? v.trim() : undefined;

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
    throw new Error("MONGODB_URI and MONGODB_DB must be set in .env");
  }
  const client = await getClient(env.MONGODB_URI);
  const docs = await client
    .db(env.MONGODB_DB)
    .collection(env.MONGODB_COLLECTION || "properties")
    .find(
      {},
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
      },
    )
    .sort({ _id: -1 })
    .limit(200)
    .toArray();
  return docs.map(toProperty);
}

/** Vercel function entry point (reads MONGODB_* from the project's environment variables). */
export async function GET(request: Request): Promise<Response> {
  try {
    const items = await getProperties(process.env);
    return Response.json(items, {
      headers: {
        // Cache at Vercel's edge for a minute, then serve stale while refreshing,
        // so most visits don't wait on MongoDB.
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
      },
    });
  } catch (err) {
    // Log the detail (with any credentials masked); send the browser nothing sensitive.
    const message = err instanceof Error ? err.message : String(err);
    console.error(
      `[api/properties] ${request.method} failed: ${message.replace(/\/\/[^@]*@/, "//****@")}`,
    );
    return Response.json(
      { error: "Could not load properties" },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
