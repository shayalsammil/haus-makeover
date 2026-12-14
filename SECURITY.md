# Security

How this site is protected, mapped to the OWASP Top 10 (2021), and the settings
that live outside the code.

## What there is to protect

- **The site** is static (Vercel) and holds no user accounts and no forms that
  post to a server. The chat widget and "Book consultation" run only in the
  browser (`mailto:`).
- **One API endpoint**, `GET /api/properties` ([api/properties.ts](api/properties.ts)),
  reads public listing data from MongoDB Atlas.
- **The MongoDB credentials** (`MONGODB_URI`) are the most valuable secret. They exist
  only in `.env` (git-ignored) and in Vercel's environment variables, never in the
  browser bundle.
- **The `admins` collection** exists in the database. The site never reads it.

Main threats: leaking the connection string, someone using the API to read or
change other data, the API being flooded to run up database load, and script
injection into the page.

## Measures

| OWASP 2021 | In this project |
|---|---|
| **A01 Broken Access Control** | The API is read-only, accepts only `GET`/`HEAD` (others get 405) and takes no parameters (any query string gets 400). It reads one collection with a fixed query and returns only whitelisted fields. The database user should be read-only (see below). |
| **A02 Cryptographic Failures** | HTTPS only (HSTS, `upgrade-insecure-requests`). TLS forced on the MongoDB connection. Secrets only in `.env` and Vercel env vars; no sensitive data is stored or cached. Only public listing data is edge-cached. |
| **A03 Injection** | No request input reaches the database (constant `{}` filter). React escapes all rendered text, and there is no `dangerouslySetInnerHTML`/`eval`. A strict Content-Security-Policy allows scripts from this site only. Database text is length-capped. |
| **A04 Insecure Design** | This threat model. Browser never talks to MongoDB directly. Sample-data fallback instead of error details. |
| **A05 Security Misconfiguration** | Security headers in [vercel.json](vercel.json) (CSP, HSTS, `nosniff`, `X-Frame-Options: DENY`, Referrer-Policy, Permissions-Policy, COOP). Generic error messages to clients. No source maps in production. Unused code removed. JSON only (no XML). |
| **A06 Vulnerable Components** | `pnpm audit` clean. Dependabot opens weekly update PRs ([.github/dependabot.yml](.github/dependabot.yml)). |
| **A07 Identification & Authentication Failures** | No login on the site. 2FA on every account that can change the site or data (below). |
| **A08 Software & Data Integrity Failures** | `pnpm-lock.yaml` pins exact versions (Vercel installs from it). Deploys come only from the GitHub repo via Vercel's Git integration. |
| **A09 Logging & Monitoring Failures** | The API writes JSON log lines for rejected requests, slow queries and database failures (credentials masked), visible in Vercel → Logs. Set up alerts below. |
| **A10 SSRF** | The server never fetches URLs supplied by a client. Keep it that way. |

## Account settings (not in code — do these once)

1. **Read-only database user.** Atlas → Database Access → Add New Database User →
   role *Only read any database* (or a custom role with `find` on
   `haus-makeover-database.properties`). Use its connection string in Vercel instead
   of the admin user's.
2. **Network access.** Vercel's free plan has no fixed IPs, so Atlas needs
   `0.0.0.0/0`. That makes the password the only barrier: keep it long and random,
   and rotate it if it ever leaks.
3. **2FA** on GitHub, Vercel and MongoDB Atlas.
4. **Protect `main`.** GitHub → Settings → Branches → add a rule for `main`
   requiring a pull request before merging.
5. **Alerts.** Atlas → Alerts (e.g. connections spike, query targeting). Vercel →
   Firewall: add a rate-limit rule for `/api/properties` if traffic ever needs it.
6. **If a secret leaks:** rotate the database user's password in Atlas, update
   `MONGODB_URI` in Vercel and `.env`, redeploy, and check Atlas access logs.

## When the site grows

The `admins` collection suggests a staff login is coming. When it does, use an
established auth provider (no hand-rolled password storage), require 2FA,
rate-limit login attempts, check authorization on every server request (not just
in the UI), and give write endpoints their own least-privilege database user.

## Reporting a vulnerability

Email hello@hausmakeover.sg rather than opening a public issue.
