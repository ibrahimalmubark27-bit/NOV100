import { pgTable, serial, text, varchar, integer, boolean, numeric, timestamp, jsonb } from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  nameAr: varchar("name_ar", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  description: text("description").notNull(),
  descriptionAr: text("description_ar").notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  categoryAr: varchar("category_ar", { length: 100 }).notNull(),
  price: numeric("price", { precision: 10, scale: 2 }).notNull(),
  compareAtPrice: numeric("compare_at_price", { precision: 10, scale: 2 }),
  currency: varchar("currency", { length: 10 }).notNull().default("QAR"),
  imageUrl: text("image_url").notNull(),
  additionalImages: jsonb("additional_images").$type<string[]>().default([]),
  colorSwatches: jsonb("color_swatches").$type<{ name: string; hex: string }[]>().default([]),
  sizes: jsonb("sizes").$type<string[]>().default([]),
  stock: integer("stock").notNull().default(20),
  isFeatured: boolean("is_featured").notNull().default(true),
  isNewArrival: boolean("is_new_arrival").notNull().default(false),
  material: text("material").default("100% Organic Cotton / Soft French Terry"),
  careInstructions: text("care_instructions").default("Machine wash cold, tumble dry low"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const categories = pgTable("categories", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  nameAr: varchar("name_ar", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  imageUrl: text("image_url").notNull(),
  displayOrder: integer("display_order").notNull().default(0),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  orderNumber: varchar("order_number", { length: 50 }).notNull().unique(),
  customerName: varchar("customer_name", { length: 255 }).notNull(),
  customerEmail: varchar("customer_email", { length: 255 }).notNull(),
  customerPhone: varchar("customer_phone", { length: 50 }).notNull(),
  address: text("address").notNull(),
  city: varchar("city", { length: 100 }).notNull().default("Doha"),
  country: varchar("country", { length: 100 }).notNull().default("Qatar"),
  totalAmount: numeric("total_amount", { precision: 10, scale: 2 }).notNull(),
  currency: varchar("currency", { length: 10 }).notNull().default("QAR"),
  status: varchar("status", { length: 50 }).notNull().default("Processing"),
  items: jsonb("items").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
export type Category = typeof categories.$inferSelect;
export type Order = typeof orders.$inferSelect;
