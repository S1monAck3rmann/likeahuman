import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const create = mutation({
  args: {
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
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("orders", {
      orderNumber: args.orderNumber,
      customerName: args.customerName,
      customerEmail: args.customerEmail,
      items: args.items,
      totalCents: args.totalCents,
      status: "confirmed",
      createdAt: Date.now(),
    });
    return id;
  },
});
