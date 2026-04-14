import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  products: defineTable({
    name: v.string(),
    category: v.union(
      v.literal("photography"),
      v.literal("coding"),
      v.literal("writing")
    ),
    price: v.number(), // cents
    description: v.string(),
    imageUrl: v.string(),
  }),

  orders: defineTable({
    orderNumber: v.string(),
    customerName: v.string(),
    customerEmail: v.string(),
    items: v.array(
      v.object({
        productId: v.string(),
        name: v.string(),
        price: v.number(),
        quantity: v.number(),
      })
    ),
    totalCents: v.number(),
    status: v.union(v.literal("pending"), v.literal("confirmed")),
    createdAt: v.number(),
  }),
});
