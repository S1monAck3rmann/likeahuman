"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useCart, CartItem } from "../context/CartContext";

type Step = "form" | "payment" | "confirmation";

function generateOrderNumber(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "LAH-";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

const formatPrice = (cents: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    cents / 100
  );

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalCents, clearCart, closeCart } = useCart();
  const createOrder = useMutation(api.orders.create);

  const [step, setStep] = useState<Step>("form");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [confirmedItems, setConfirmedItems] = useState<CartItem[]>([]);
  const [confirmedTotal, setConfirmedTotal] = useState(0);
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  // Redirect to home if cart is empty (only on initial mount)
  useEffect(() => {
    if (items.length === 0 && step === "form") {
      router.replace("/");
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Close cart drawer when checkout page mounts
  useEffect(() => {
    closeCart();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  function validate() {
    const errs: { name?: string; email?: string } = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!email.trim()) {
      errs.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errs.email = "Enter a valid email address";
    }
    return errs;
  }

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setStep("payment");

    // Snapshot items before clearing cart
    const snapshotItems = [...items];
    const snapshotTotal = totalCents;

    // Simulate payment processing for 1.5s
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const newOrderNumber = generateOrderNumber();

    await createOrder({
      orderNumber: newOrderNumber,
      customerName: name.trim(),
      customerEmail: email.trim(),
      items: snapshotItems.map(({ product, quantity }) => ({
        productId: product._id,
        name: product.name,
        price: product.price,
        quantity,
      })),
      totalCents: snapshotTotal,
    });

    setConfirmedItems(snapshotItems);
    setConfirmedTotal(snapshotTotal);
    setOrderNumber(newOrderNumber);
    clearCart();
    setStep("confirmation");
  }

  if (step === "form") {
    return (
      <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">Checkout</h1>
          <p className="mt-1 text-sm text-gray-500">
            Fill in your details to complete your order
          </p>
        </div>

        {/* Order summary */}
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-5">
          <h2 className="mb-4 text-sm font-semibold text-gray-900 uppercase tracking-wide">
            Order Summary
          </h2>
          <ul className="divide-y divide-gray-100">
            {items.map(({ product, quantity }) => (
              <li key={product._id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">{product.name}</p>
                  <p className="text-xs text-gray-500">Qty {quantity}</p>
                </div>
                <p className="text-sm font-semibold text-gray-900">
                  {formatPrice(product.price * quantity)}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-4">
            <span className="text-sm font-semibold text-gray-900">Total</span>
            <span className="text-lg font-bold text-gray-900">
              {formatPrice(totalCents)}
            </span>
          </div>
        </div>

        {/* Contact form */}
        <form onSubmit={handleFormSubmit} className="rounded-lg border border-gray-200 bg-white p-5 space-y-5">
          <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
            Your Details
          </h2>

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Smith"
              className={`w-full rounded-lg border px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${
                errors.name ? "border-red-400 bg-red-50" : "border-gray-300 bg-white"
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@example.com"
              className={`w-full rounded-lg border px-3 py-2.5 text-sm text-gray-900 outline-none transition focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 ${
                errors.email ? "border-red-400 bg-red-50" : "border-gray-300 bg-white"
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 active:scale-95 transition-all"
          >
            Continue to Payment
          </button>
        </form>
      </div>
    );
  }

  if (step === "payment") {
    return (
      <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
        <div className="rounded-lg border border-gray-200 bg-white p-10 text-center">
          <div className="mb-6 flex justify-center">
            <div className="h-14 w-14 animate-spin rounded-full border-4 border-gray-200 border-t-indigo-600" />
          </div>
          <h2 className="text-lg font-semibold text-gray-900">Processing payment</h2>
          <p className="mt-2 text-sm text-gray-500">
            Please wait while we process your order&hellip;
          </p>
        </div>
      </div>
    );
  }

  // Confirmation step
  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
      <div className="rounded-lg border border-gray-200 bg-white p-8 text-center">
        {/* Success icon */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8 text-green-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-gray-900">Order confirmed!</h1>
        <p className="mt-2 text-sm text-gray-500">
          Thanks, {name}. Your order has been placed successfully.
        </p>

        <div className="mt-6 rounded-lg bg-gray-50 px-6 py-4">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500 mb-1">
            Order number
          </p>
          <p className="text-2xl font-bold tracking-widest text-indigo-600">
            {orderNumber}
          </p>
        </div>

        <p className="mt-4 text-sm text-gray-500">
          A confirmation will be sent to{" "}
          <span className="font-medium text-gray-700">{email}</span>
        </p>

        {/* Order breakdown */}
        <div className="mt-6 text-left rounded-lg border border-gray-200 p-4">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
            What you ordered
          </h2>
          <ul className="space-y-2">
            {confirmedItems.map(({ product, quantity }) => (
              <li key={product._id} className="flex items-center justify-between text-sm">
                <span className="text-gray-700">
                  {product.name} &times; {quantity}
                </span>
                <span className="font-medium text-gray-900">
                  {formatPrice(product.price * quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t border-gray-200 pt-3 text-sm">
            <span className="font-semibold text-gray-900">Total paid</span>
            <span className="font-bold text-gray-900">{formatPrice(confirmedTotal)}</span>
          </div>
        </div>

        <button
          onClick={() => router.push("/")}
          className="mt-8 w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 active:scale-95 transition-all"
        >
          Continue shopping
        </button>
      </div>
    </div>
  );
}
