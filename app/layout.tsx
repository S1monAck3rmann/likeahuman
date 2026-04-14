import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import ConvexClientProvider from "./ConvexClientProvider";
import { CartProvider } from "./context/CartContext";
import CartBadge from "./components/CartBadge";
import CartDrawer from "./components/CartDrawer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StackShop — AI Prompt Packs",
  description: "Premium AI prompt packs for photography, coding, and writing",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gray-50 font-sans">
        <ConvexClientProvider>
          <CartProvider>
            <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
              <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
                <a href="/" className="text-xl font-bold text-indigo-600 tracking-tight">
                  StackShop
                </a>
                <nav className="flex items-center gap-4">
                  <CartBadge />
                </nav>
              </div>
            </header>
            <main className="flex-1">{children}</main>
            <CartDrawer />
          </CartProvider>
        </ConvexClientProvider>
      </body>
    </html>
  );
}
