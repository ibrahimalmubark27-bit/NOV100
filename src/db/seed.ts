import { db } from "./index";
import { products, categories } from "./schema";
import { count } from "drizzle-orm";
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS } from "./fallbackData";

export async function seedDatabase() {
  if (!db) {
    return;
  }

  try {
    const existingProducts = await db.select({ value: count() }).from(products);
    if (Number(existingProducts[0]?.value) > 0) {
      return;
    }

    // Seed Categories
    await db.insert(categories).values(
      INITIAL_CATEGORIES.map((c) => ({
        slug: c.slug,
        name: c.name,
        nameAr: c.nameAr,
        imageUrl: c.imageUrl,
        displayOrder: c.displayOrder,
      }))
    );

    // Seed Products
    await db.insert(products).values(
      INITIAL_PRODUCTS.map((p) => ({
        name: p.name,
        nameAr: p.nameAr,
        slug: p.slug,
        description: p.description,
        descriptionAr: p.descriptionAr,
        category: p.category,
        categoryAr: p.categoryAr,
        price: p.price,
        currency: p.currency,
        imageUrl: p.imageUrl,
        additionalImages: p.additionalImages || [],
        colorSwatches: p.colorSwatches || [],
        sizes: p.sizes || [],
        stock: p.stock,
        isFeatured: p.isFeatured,
        isNewArrival: p.isNewArrival,
        material: p.material || "100% Organic Cotton French Terry",
        careInstructions: p.careInstructions || "Machine wash cold",
      }))
    );

    console.log("Database seeded successfully!");
  } catch (err) {
    console.error("Error seeding database:", err);
  }
}
