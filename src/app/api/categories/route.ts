import { NextResponse } from "next/server";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { asc } from "drizzle-orm";
import { seedDatabase } from "@/db/seed";
import { INITIAL_CATEGORIES } from "@/db/fallbackData";

export async function GET() {
  try {
    if (db) {
      await seedDatabase();
      const allCategories = await db
        .select()
        .from(categories)
        .orderBy(asc(categories.displayOrder));
      return NextResponse.json({ success: true, categories: allCategories });
    }

    // Fallback when no database is configured
    return NextResponse.json({ success: true, categories: INITIAL_CATEGORIES });
  } catch (error) {
    console.warn("Categories DB query failed, using fallback:", error);
    return NextResponse.json({ success: true, categories: INITIAL_CATEGORIES });
  }
}
