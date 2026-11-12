import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;

const globalForDb = globalThis as typeof globalThis & {
  __arenaNextJsPostgresqlPool?: Pool;
  __arenaNextJsDrizzleDb?: NodePgDatabase<Record<string, never>>;
};

export let pool: Pool | null = null;
export let db: NodePgDatabase<Record<string, never>> | null = null;

if (databaseUrl) {
  try {
    pool =
      globalForDb.__arenaNextJsPostgresqlPool ??
      new Pool({
        connectionString: databaseUrl,
      });

    if (process.env.NODE_ENV !== "production") {
      globalForDb.__arenaNextJsPostgresqlPool = pool;
    }

    db = globalForDb.__arenaNextJsDrizzleDb ?? drizzle(pool);
    if (process.env.NODE_ENV !== "production") {
      globalForDb.__arenaNextJsDrizzleDb = db;
    }
  } catch (err) {
    console.warn("Failed to initialize database pool:", err);
    pool = null;
    db = null;
  }
} else {
  // DATABASE_URL is not set (e.g. during Vercel build phase or when running without external DB)
  pool = null;
  db = null;
}
