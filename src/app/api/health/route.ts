import { db } from "@/db";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await db.execute(sql`select 1`);
    return Response.json({ ok: true, database: "postgresql-connected" });
  } catch (err) {
    return Response.json({ ok: false, error: "Database connection failed" }, { status: 500 });
  }
}
