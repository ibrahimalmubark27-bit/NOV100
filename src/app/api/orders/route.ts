import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { orders } from "@/db/schema";
import { desc } from "drizzle-orm";
import { inMemoryOrders, InMemoryOrder } from "@/db/fallbackData";

export async function GET() {
  try {
    if (db) {
      const allOrders = await db.select().from(orders).orderBy(desc(orders.createdAt));
      return NextResponse.json({ success: true, orders: allOrders });
    }
  } catch (error) {
    console.warn("DB orders query failed, serving in-memory:", error);
  }

  return NextResponse.json({ success: true, orders: inMemoryOrders });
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

    if (db) {
      try {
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

        inMemoryOrders.unshift({
          ...newOrder,
          createdAt: new Date().toISOString(),
        } as InMemoryOrder);

        return NextResponse.json({ success: true, order: newOrder }, { status: 201 });
      } catch (dbErr) {
        console.warn("DB order creation failed, falling back to in-memory:", dbErr);
      }
    }

    const fallbackOrder: InMemoryOrder = {
      id: Date.now(),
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
      createdAt: new Date().toISOString(),
    };

    inMemoryOrders.unshift(fallbackOrder);

    return NextResponse.json({ success: true, order: fallbackOrder }, { status: 201 });
  } catch (error) {
    console.error("Error creating order:", error);
    return NextResponse.json({ success: false, error: "Failed to create order" }, { status: 500 });
  }
}
