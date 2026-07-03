"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Search, ShieldCheck, Truck, Package, X } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { ProductCard } from "@/components/product-card";
import { CartBar } from "@/components/cart-bar";
import { CartProvider } from "@/lib/cart-context";
import { allColors, allSizes, products } from "@/lib/products";
import { whatsappLink } from "@/lib/whatsapp";

const colorSwatch: Record<string, string> = {
  Sage: "#9CAF88",
  Navy: "#1F2A44",
  Mint: "#B7D5C5",
  Grey: "#9CA3AF",
  Cream: "#F1E9D8",
  Olive: "#5C6B3C",
  Green: "#3F5B3E",
  Blue: "#3E5F8A",
  Beige: "#D8C8AE",
  Maroon: "#6E2B33",
};

export function Catalog() {
  const [search, setSearch] = useState("");
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      const matchesSearch =
        !q || p.name.toLowerCase().includes(q) || p.color.toLowerCase().includes(q);
      const matchesSize = !size || p.sizes.includes(size);
      const matchesColor = !color || p.color === color;
      return matchesSearch && matchesSize && matchesColor;
    });
  }, [search, size, color]);

  const hasActiveFilters = Boolean(search || size || color);

  function clearFilters() {
    setSearch("");
    setSize(null);
    setColor(null);
  }

  return (
    <CartProvider>
    <div className="min-h-screen bg-background pb-16">
      {/* Hero */}
      <section className="bg-background pt-8 pb-6 sm:pt-12 sm:pb-8">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            
            {/* Left Section: Logo, Title, Description */}
            <div className="flex max-w-2xl flex-col gap-4">
              <div className="flex items-center gap-4">
                <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary">
                  <Image
                    src="/images/logo.svg"
                    alt="The Shirt Company logo"
                    width={64}
                    height={64}
                    className="size-full object-cover"
                  />
                </div>
                <div className="flex flex-col items-start gap-1">
                  <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                    The Shirt Company
                  </h1>
                  <span className="inline-block bg-primary px-2 py-0.5 text-xs font-semibold italic text-primary-foreground">
                    Premium Wholesale Shirts
                  </span>
                </div>
              </div>
              
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                We, The Shirt Company, are counted as one of the leading Wholesalers & Suppliers of a wide range of premium quality printed and checked full-sleeve shirts. Known for our seamless finish, durable fabric, and comfortable fit for bulk buyers and retailers across India.
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-muted-foreground sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Package className="size-4" /> MOQ 6 pcs
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Truck className="size-4" /> Pan-India Delivery
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="size-4" /> GST Invoice
                </span>
              </div>
            </div>

            {/* Right Section: Actions */}
            <div className="flex items-start justify-end sm:pt-2">
              <Button
                asChild
                className="h-10 gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white hover:bg-[#1ebc59]"
              >
                <a
                  href={whatsappLink("Hi, I'd like to know more about The Shirt Company catalog.")}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon className="size-5" />
                  Inquire on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Search + Filters */}
      <div className="sticky top-0 z-10 border-b bg-background/85 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search shirts by name or color..."
              className="h-10 pl-9"
            />
          </div>

          <div className="mt-3 flex flex-wrap items-start gap-x-6 gap-y-3">
            <div>
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                Size
              </span>
              <div className="flex flex-wrap gap-1.5">
                {allSizes.map((s) => (
                  <button key={s} onClick={() => setSize(size === s ? null : s)}>
                    <Badge
                      variant={size === s ? "default" : "outline"}
                      className="cursor-pointer px-2.5 py-1 text-xs"
                    >
                      {s}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                Color
              </span>
              <div className="flex flex-wrap gap-1.5">
                {allColors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setColor(color === c ? null : c)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors ${
                      color === c
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background hover:border-foreground/40"
                    }`}
                  >
                    <span
                      className="size-2.5 rounded-full ring-1 ring-black/10"
                      style={{ backgroundColor: colorSwatch[c] }}
                    />
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <X className="size-3.5" />
                Clear filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product grid */}
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "shirt" : "shirts"}
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed py-24 text-center">
            <p className="text-sm font-medium">No shirts match your search or filters.</p>
            <button
              onClick={clearFilters}
              className="mt-2 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      <Separator />

      <footer className="mx-auto max-w-6xl px-4 py-8 text-center text-xs text-muted-foreground">
        <p>© 2026 The Shirt Company — Demo catalog for buyer preview.</p>
        <p className="mt-1">
          Prices shown are indicative wholesale rates. Confirm final pricing &amp; MOQ on
          WhatsApp.
        </p>
      </footer>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href={whatsappLink("Hi, I'd like to know more about The Shirt Company catalog.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/20 transition-transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-[#25D366]/50"
          aria-label="Chat with us on WhatsApp"
        >
          <WhatsAppIcon className="size-7" />
        </a>
      </div>

      <CartBar />
    </div>
    </CartProvider>
  );
}
