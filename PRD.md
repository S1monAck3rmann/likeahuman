# StackShop — Mini PRD

**Theme:** AI prompt packs for photography, coding, and writing  
**Sprint:** 60 minutes  
**Stack:** Next.js 16 (App Router) · Tailwind CSS · Convex  
**Scope:** 3 features, no new dependencies

---

## Feature 1 — Product Catalog

**Summary:** Display a grid of 3 seeded AI prompt pack products, each with an image placeholder, price, and short description.

### Data Model

```ts
// Convex table: products
{
  _id: Id<"products">,
  name: string,           // e.g. "Photography Prompts Pro"
  category: "photography" | "coding" | "writing",
  price: number,          // cents, e.g. 1999
  description: string,    // max 120 chars
  imageUrl: string,       // placeholder, e.g. https://placehold.co/400x300
}
```

Seed 3 documents (one per category) in `convex/seed.ts` and run once.

### UI Components

| Component | Notes |
|-----------|-------|
| `ProductGrid` | Responsive 3-col grid (1-col on mobile) |
| `ProductCard` | Image placeholder + name + category badge + price + "Add to Cart" button |
| `page.tsx` (`/`) | Fetches `api.products.list`, renders `ProductGrid` |

---

## Feature 2 — Shopping Cart

**Summary:** Let users add products, adjust quantities, and see a live running total; header shows a cart badge with item count.

### Data Model

Cart lives entirely in client state — no Convex table needed.

```ts
// Zustand-free; use React context or useState lifted to layout
type CartItem = {
  productId: string,
  name: string,
  price: number,     // cents
  quantity: number,
}

type CartState = {
  items: CartItem[],
  addItem: (product) => void,
  updateQuantity: (productId, qty) => void,
  clearCart: () => void,
  total: number,     // derived: sum(price * quantity)
}
```

### UI Components

| Component | Notes |
|-----------|-------|
| `CartContext` | `createContext` + `useReducer` in `app/layout.tsx` |
| `CartBadge` | Pill in `<Header>` showing total item count; hides at 0 |
| `CartDrawer` / `/cart` page | List of `CartItem` rows: name, qty stepper (−/+), line total, remove |
| `CartSummary` | Running total + "Proceed to Checkout" button |

---

## Feature 3 — Checkout & Order

**Summary:** Collect name + email, mock a payment step, then confirm the order with a unique order number.

### Data Model

```ts
// Convex table: orders
{
  _id: Id<"orders">,
  orderNumber: string,   // e.g. "SS-20260414-7X3K" — generated server-side
  customerName: string,
  customerEmail: string,
  items: Array<{
    productId: string,
    name: string,
    price: number,
    quantity: number,
  }>,
  totalCents: number,
  status: "pending" | "confirmed",
  createdAt: number,     // Date.now()
}
```

Order number format: `SS-{YYYYMMDD}-{4 random uppercase alphanum}` — generated in the Convex mutation.

### UI Components

| Component | Notes |
|-----------|-------|
| `CheckoutForm` | Controlled form: Name + Email fields, client-side required validation |
| `MockPaymentStep` | "Pay $XX.XX" button with 1-second simulated delay + spinner |
| `placeOrder` (Convex mutation) | Validates input, generates order number, inserts order, returns `orderNumber` |
| `OrderConfirmation` | Renders order number, itemised list, "Continue Shopping" link; clears cart |
| `/checkout` page | Stepper: Form → Payment → Confirmation |

---

## Build Order

1. Seed products in Convex, wire up `ProductGrid` — ~15 min  
2. `CartContext` + `CartBadge` + `CartDrawer` — ~20 min  
3. `/checkout` page + `placeOrder` mutation + `OrderConfirmation` — ~25 min
