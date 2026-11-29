import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const allOrders = await db.select().from(orders).orderBy(desc(orders.createdAt));
    return NextResponse.json({ success: true, orders: allOrders });
  } catch (error) {
    console.error("Error fetching orders from PostgreSQL:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch orders" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { customerName, customerEmail, customerPhone, address, city, items, totalAmount } = body;

    if (!customerName || !customerEmail || !items || !totalAmount) {
      return NextResponse.json({ success: false, error: "Missing required order fields" }, { status: 400 });
    }

    const orderNumber = "NOV-" + Math.floor(100000 + Math.random() * 900000);
    const formattedTotal = parseFloat(totalAmount).toFixed(2);

    const [newOrder] = await db
      .insert(orders)
      .values({
        orderNumber,
        customerName,
        customerEmail,
        customerPhone: customerPhone || "+974 5555 1234",
        address: address || "Doha, Qatar",
        city: city || "Doha",
        country: "Qatar",
        totalAmount: formattedTotal,
        currency: "QAR",
        status: "Processing",
        items,
      })
      .returning();

    return NextResponse.json({ success: true, order: newOrder }, { status: 201 });
  } catch (error) {
    console.error("Error creating order in PostgreSQL:", error);
    return NextResponse.json({ success: false, error: "Failed to create order" }, { status: 500 });
  }
}
