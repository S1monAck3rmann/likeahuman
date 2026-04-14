import { mutation } from "./_generated/server";

export const seedProducts = mutation({
  args: {},
  handler: async (ctx) => {
    // Only seed if empty
    const existing = await ctx.db.query("products").collect();
    if (existing.length > 0) return { seeded: false, message: "Already seeded" };

    const products = [
      {
        name: "Photography Prompts Pro",
        category: "photography" as const,
        price: 1999, // $19.99
        description:
          "50 expertly crafted AI prompts for stunning portrait, landscape, and street photography.",
        imageUrl: "https://placehold.co/400x300/1a1a2e/e0e0e0?text=📷",
      },
      {
        name: "Coding Assistant Pack",
        category: "coding" as const,
        price: 2499, // $24.99
        description:
          "120 battle-tested prompts to accelerate debugging, code review, and architecture decisions.",
        imageUrl: "https://placehold.co/400x300/0f3460/e0e0e0?text=💻",
      },
      {
        name: "Writer's Block Breaker",
        category: "writing" as const,
        price: 1499, // $14.99
        description:
          "80 creative prompts for blog posts, fiction, copywriting, and brainstorming breakthroughs.",
        imageUrl: "https://placehold.co/400x300/16213e/e0e0e0?text=✍️",
      },
    ];

    for (const product of products) {
      await ctx.db.insert("products", product);
    }

    return { seeded: true, count: products.length };
  },
});
