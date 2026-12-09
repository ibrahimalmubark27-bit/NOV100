import { db, databaseEnvVar, databaseSummary, isDatabaseConfigured } from "@/db";
import { APP_NAME, APP_VERSION, BUILD_LABEL, DESIGN_ID } from "@/lib/version";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

/**
 * OPTION A health check. Always answers 200 so a deployment health check never
 * fails, while reporting precisely which backend is live. Use it to confirm the
 * deployed project is the PostgreSQL edition: `"option": "A"`.
 */
export async function GET() {
  const base = {
    ok: true,
    service: "nov",
    option: "A",
    app: APP_NAME,
    version: APP_VERSION,
    design: DESIGN_ID,
    build: BUILD_LABEL,
    engines: { runtime: "nodejs", database: "postgresql", orm: "drizzle" },
    envVar: databaseEnvVar,
    connection: databaseSummary(),
  };

  if (!isDatabaseConfigured) {
    return Response.json({
      ...base,
      database: "not-configured",
      mode: "fallback",
      hint: "Set DATABASE_URL (or POSTGRES_URL) to a PostgreSQL instance, then run npm run db:push.",
    });
  }

  try {
    const started = Date.now();
    await db.execute(sql`select 1`);
    return Response.json({
      ...base,
      database: "connected",
      mode: "database",
      latencyMs: Date.now() - started,
    });
  } catch (error) {
    return Response.json({
      ...base,
      database: "unreachable",
      mode: "fallback",
      error: error instanceof Error ? error.message.slice(0, 200) : "connection failed",
    });
  }
}
