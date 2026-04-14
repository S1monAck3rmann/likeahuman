"use client";

import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useCart } from "../context/CartContext";
import ProductGrid from "./ProductGrid";

export default function ProductCatalog() {
  const products = useQuery(api.products.list);
  const { addToCart } = useCart();

  if (products === undefined) {
    return <ProductGridSkeleton />;
  }

  if (products.length === 0) {
    return (
      <p className="text-gray-400">
        No products found. Run the seed mutation in your Convex dashboard.
      </p>
    );
  }

  return <ProductGrid products={products} onAddToCart={addToCart} />;
}

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className="animate-pulse rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden"
        >
          <div className="h-48 bg-gray-200" />
          <div className="p-5 space-y-3">
            <div className="h-4 bg-gray-200 rounded w-3/4" />
            <div className="h-3 bg-gray-100 rounded w-full" />
            <div className="h-3 bg-gray-100 rounded w-5/6" />
            <div className="flex justify-between items-center pt-2">
              <div className="h-6 bg-gray-200 rounded w-16" />
              <div className="h-9 bg-gray-200 rounded w-28" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
