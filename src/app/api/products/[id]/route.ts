import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import { inMemoryProducts } from "@/db/fallbackData";
import { ProductType } from "@/types";

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const roleHeader = request.headers.get("x-user-role");
    if (roleHeader === "customer") {
      return NextResponse.json(
        { success: false, error: "Unauthorized: Insufficient permissions." },
        { status: 403 }
      );
    }

    const { id } = await params;
    const productId = parseInt(id, 10);
    if (isNaN(productId)) {
      return NextResponse.json({ success: false, error: "Invalid product ID" }, { status: 400 });
    }

    const body = await request.json();

    if (db) {
      try {
        const updateData: Partial<typeof products.$inferInsert> = {
          updatedAt: new Date(),
        };

        if (body.name !== undefined) updateData.name = body.name;
        if (body.nameAr !== undefined) updateData.nameAr = body.nameAr;
        if (body.description !== undefined) updateData.description = body.description;
        if (body.descriptionAr !== undefined) updateData.descriptionAr = body.descriptionAr;
        if (body.category !== undefined) updateData.category = body.category;
        if (body.categoryAr !== undefined) updateData.categoryAr = body.categoryAr;
        if (body.price !== undefined) updateData.price = parseFloat(body.price).toFixed(2);
        if (body.imageUrl !== undefined) updateData.imageUrl = body.imageUrl;
        if (body.stock !== undefined) updateData.stock = Number(body.stock);
        if (body.isFeatured !== undefined) updateData.isFeatured = Boolean(body.isFeatured);
        if (body.colorSwatches !== undefined) updateData.colorSwatches = body.colorSwatches;
        if (body.sizes !== undefined) updateData.sizes = body.sizes;

        const [updatedProduct] = await db
          .update(products)
          .set(updateData)
          .where(eq(products.id, productId))
          .returning();

        if (updatedProduct) {
          // Update in-memory copy
          const idx = inMemoryProducts.findIndex((p) => p.id === productId);
          if (idx !== -1) {
            inMemoryProducts[idx] = {
              ...inMemoryProducts[idx],
              ...updatedProduct,
              additionalImages: updatedProduct.additionalImages ?? [],
              colorSwatches: updatedProduct.colorSwatches ?? [],
              sizes: updatedProduct.sizes ?? [],
              createdAt: updatedProduct.createdAt.toISOString(),
            } as ProductType;
          }
          return NextResponse.json({ success: true, product: updatedProduct });
        }
      } catch (dbErr) {
        console.warn("DB update failed, attempting in-memory update:", dbErr);
      }
    }

    // In-memory update
    const idx = inMemoryProducts.findIndex((p) => p.id === productId);
    if (idx === -1) {
      return NextResponse.json({ success: false, error: "Product not found" }, { status: 404 });
    }

    const current = inMemoryProducts[idx];
    inMemoryProducts[idx] = {
      ...current,
      name: body.name ?? current.name,
      nameAr: body.nameAr ?? current.nameAr,
      description: body.description ?? current.description,
      descriptionAr: body.descriptionAr ?? current.descriptionAr,
      category: body.category ?? current.category,
      categoryAr: body.categoryAr ?? current.categoryAr,
      price: body.price !== undefined ? parseFloat(body.price).toFixed(2) : current.price,
      imageUrl: body.imageUrl ?? current.imageUrl,
      stock: body.stock !== undefined ? Number(body.stock) : current.stock,
      isFeatured: body.isFeatured !== undefined ? Boolean(body.isFeatured) : current.isFeatured,
    };

    return NextResponse.json({ success: true, product: inMemoryProducts[idx] });
  } catch (error) {
    console.error("Error updating product:", error);
    return NextResponse.json({ success: false, error: "Failed to update product" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const roleHeader = request.headers.get("x-user-role");
    if (roleHeader && roleHeader !== "admin") {
      return NextResponse.json(
        { success: false, error: "Unauthorized: Only Admins can delete products." },
        { status: 403 }
      );
    }

    const { id } = await params;
    const productId = parseInt(id, 10);
    if (isNaN(productId)) {
      return NextResponse.json({ success: false, error: "Invalid product ID" }, { status: 400 });
    }

    if (db) {
      try {
        const [deleted] = await db
          .delete(products)
          .where(eq(products.id, productId))
          .returning();

        if (deleted) {
          const idx = inMemoryProducts.findIndex((p) => p.id === productId);
          if (idx !== -1) inMemoryProducts.splice(idx, 1);
          return NextResponse.json({ success: true, message: "Product deleted successfully" });
        }
      } catch (dbErr) {
        console.warn("DB delete failed, attempting in-memory delete:", dbErr);
      }
    }

    // In-memory delete
    const idx = inMemoryProducts.findIndex((p) => p.id === productId);
    if (idx !== -1) {
      inMemoryProducts.splice(idx, 1);
      return NextResponse.json({ success: true, message: "Product deleted successfully" });
    }

    return NextResponse.json({ success: false, error: "Product not found" }, { status: 404 });
  } catch (error) {
    console.error("Error deleting product:", error);
    return NextResponse.json({ success: false, error: "Failed to delete product" }, { status: 500 });
  }
}
