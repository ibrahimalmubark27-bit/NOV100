import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";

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

    if (!updatedProduct) {
      return NextResponse.json({ success: false, error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, product: updatedProduct });
  } catch (error) {
    console.error("Error updating product in PostgreSQL:", error);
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

    const [deleted] = await db
      .delete(products)
      .where(eq(products.id, productId))
      .returning();

    if (!deleted) {
      return NextResponse.json({ success: false, error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product from PostgreSQL:", error);
    return NextResponse.json({ success: false, error: "Failed to delete product" }, { status: 500 });
  }
}
