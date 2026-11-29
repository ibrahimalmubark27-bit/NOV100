import { NextResponse } from "next/server";
import { db } from "@/db";
import { categories } from "@/db/schema";
import { asc } from "drizzle-orm";
import { seedDatabase } from "@/db/seed";

export async function GET() {
  try {
    await seedDatabase();
    const allCategories = await db
      .select()
      .from(categories)
      .orderBy(asc(categories.displayOrder));
    return NextResponse.json({ success: true, categories: allCategories });
  } catch (error) {
    console.error("Categories DB query failed:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch categories" }, { status: 500 });
  }
}
