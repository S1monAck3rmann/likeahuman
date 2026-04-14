"use client";

import Image from "next/image";
import { Doc } from "../../convex/_generated/dataModel";

type Product = Doc<"products">;

const CATEGORY_COLORS: Record<Product["category"], string> = {
  photography: "bg-amber-100 text-amber-800",
  coding: "bg-blue-100 text-blue-800",
  writing: "bg-emerald-100 text-emerald-800",
};

const CATEGORY_LABELS: Record<Product["category"], string> = {
  photography: "Photography",
  coding: "Coding",
  writing: "Writing",
};

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const { name, category, price, description, imageUrl } = product;
  const badgeClass = CATEGORY_COLORS[category];
  const priceFormatted = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price / 100);

  return (
    <div className="flex flex-col rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden hover:shadow-md transition-shadow">
      <div className="relative h-48 w-full bg-gray-100">
        <img
          src={imageUrl}
          alt={name}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-col gap-3 p-5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-base font-semibold text-gray-900 leading-snug">
            {name}
          </h2>
          <span
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeClass}`}
          >
            {CATEGORY_LABELS[category]}
          </span>
        </div>

        <p className="text-sm text-gray-500 leading-relaxed flex-1">
          {description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-xl font-bold text-gray-900">
            {priceFormatted}
          </span>
          <button
            onClick={() => onAddToCart(product)}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 active:scale-95 transition-all"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
