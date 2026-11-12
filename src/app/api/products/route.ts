import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { seedDatabase } from "@/db/seed";
import { desc, eq, ilike, or } from "drizzle-orm";
import { inMemoryProducts, INITIAL_PRODUCTS } from "@/db/fallbackData";
import { ProductType } from "@/types";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search");
  const featured = searchParams.get("featured");

  try {
    if (db) {
      await seedDatabase();

      const conditions = [];

      if (category && category !== "ALL" && category !== "الكل") {
        conditions.push(
          or(
            ilike(products.category, `%${category}%`),
            ilike(products.categoryAr, `%${category}%`)
          )
        );
      }

      if (search) {
        conditions.push(
          or(
            ilike(products.name, `%${search}%`),
            ilike(products.nameAr, `%${search}%`),
            ilike(products.description, `%${search}%`),
            ilike(products.category, `%${search}%`)
          )
        );
      }

      if (featured === "true") {
        conditions.push(eq(products.isFeatured, true));
      }

      const allProducts = await db
        .select()
        .from(products)
        .where(conditions.length > 0 ? (conditions.length === 1 ? conditions[0] : or(...conditions)) : undefined)
        .orderBy(desc(products.createdAt));

      return NextResponse.json({ success: true, products: allProducts });
    }
  } catch (error) {
    console.warn("Database query failed in /api/products, serving in-memory fallback:", error);
  }

  // Fallback to inMemoryProducts
  let filtered = [...inMemoryProducts];

  if (category && category !== "ALL" && category !== "الكل") {
    const catLower = category.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.category.toLowerCase().includes(catLower) ||
        (p.categoryAr && p.categoryAr.toLowerCase().includes(catLower))
    );
  }

  if (search) {
    const sLower = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(sLower) ||
        (p.nameAr && p.nameAr.toLowerCase().includes(sLower)) ||
        p.description.toLowerCase().includes(sLower) ||
        p.category.toLowerCase().includes(sLower)
    );
  }

  if (featured === "true") {
    filtered = filtered.filter((p) => p.isFeatured);
  }

  return NextResponse.json({ success: true, products: filtered });
}

export async function POST(request: NextRequest) {
  try {
    const roleHeader = request.headers.get("x-user-role");
    if (roleHeader && roleHeader === "customer") {
      return NextResponse.json(
        { success: false, error: "Unauthorized: Only Admins and Product Managers have permissions to add products." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const {
      name,
      nameAr,
      description,
      descriptionAr,
      category,
      categoryAr,
      price,
      imageUrl,
      stock = 25,
      isFeatured = true,
      colorSwatches = [],
      sizes = ["S", "M", "L"],
    } = body;

    if (!name || !price || !category) {
      return NextResponse.json(
        { success: false, error: "Name, price, and category are required." },
        { status: 400 }
      );
    }

    const slug = (name || "product")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "") + "-" + Date.now();

    const formattedPrice = parseFloat(price).toFixed(2);
    const swatches = colorSwatches.length > 0 ? colorSwatches : [
      { name: "Neutral Cream", hex: "#eae4d9" },
      { name: "Dark Chocolate", hex: "#2b1810" },
    ];
    const productSizes = sizes.length > 0 ? sizes : ["S", "M", "L"];

    if (db) {
      try {
        const [newProduct] = await db
          .insert(products)
          .values({
            name: name.trim(),
            nameAr: (nameAr || name).trim(),
            slug,
            description: description || "Timeless luxury piece, crafted for everyday comfort.",
            descriptionAr: descriptionAr || "قطعة فاخرة وعصرية مصممة لراحتك اليومية.",
            category: category.trim(),
            categoryAr: categoryAr || category.trim(),
            price: formattedPrice,
            currency: "QAR",
            imageUrl: imageUrl || "/images/hoodie-product.jpg",
            stock: Number(stock) || 20,
            isFeatured: Boolean(isFeatured),
            colorSwatches: swatches,
            sizes: productSizes,
          })
          .returning();

        // Also sync in-memory
        inMemoryProducts.unshift({
          ...newProduct,
          createdAt: new Date().toISOString(),
        } as ProductType);

        return NextResponse.json({ success: true, product: newProduct }, { status: 201 });
      } catch (dbErr) {
        console.warn("DB insert failed, writing to in-memory store:", dbErr);
      }
    }

    // In-memory product creation fallback
    const fallbackNewProduct: ProductType = {
      id: Date.now(),
      name: name.trim(),
      nameAr: (nameAr || name).trim(),
      slug,
      description: description || "Timeless luxury piece, crafted for everyday comfort.",
      descriptionAr: descriptionAr || "قطعة فاخرة وعصرية مصممة لراحتك اليومية.",
      category: category.trim(),
      categoryAr: categoryAr || category.trim(),
      price: formattedPrice,
      currency: "QAR",
      imageUrl: imageUrl || "/images/hoodie-product.jpg",
      additionalImages: [],
      colorSwatches: swatches,
      sizes: productSizes,
      stock: Number(stock) || 20,
      isFeatured: Boolean(isFeatured),
      isNewArrival: true,
      material: "100% Organic Cotton French Terry",
      careInstructions: "Machine wash cold with like colors",
      createdAt: new Date().toISOString(),
    };

    inMemoryProducts.unshift(fallbackNewProduct);

    return NextResponse.json({ success: true, product: fallbackNewProduct }, { status: 201 });
  } catch (error) {
    console.error("Error creating product:", error);
    return NextResponse.json({ success: false, error: "Failed to create product" }, { status: 500 });
  }
}
