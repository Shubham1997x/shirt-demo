"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, ListPlus, Minus, Plus } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-context";

const tagVariant: Record<NonNullable<Product["tag"]>, string> = {
  New: "bg-emerald-600 text-white",
  Bestseller: "bg-amber-500 text-white",
  Limited: "bg-rose-600 text-white",
};

export function ProductCard({ product }: { product: Product }) {
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  const { getQty, setItem } = useCart();

  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(6);

  const inCartQty = getQty(product.id, size);
  const isInList = inCartQty > 0;
  const [announcement, setAnnouncement] = useState("");

  function addToList() {
    setItem(product, size, qty);
    setAnnouncement(`${product.name}, size ${size}, updated to ${qty} pcs in your list.`);
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <Card className="group h-full overflow-hidden py-0 ring-1 ring-border transition-shadow hover:shadow-lg">
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {product.tag && (
            <span
              className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${tagVariant[product.tag]}`}
            >
              {product.tag}
            </span>
          )}
          <span className="absolute right-2 top-2 rounded-full bg-background/90 px-2 py-0.5 text-[10px] font-semibold text-foreground shadow-sm">
            {discount}% OFF
          </span>
        </div>

        <div className="flex flex-1 flex-col gap-2 p-3">
          <div>
            <h3 className="line-clamp-1 text-sm font-semibold" title={product.name}>
              {product.name}
            </h3>
            <p className="text-xs text-muted-foreground">
              {product.fabric} · {product.fit}
            </p>
          </div>

          <div className="flex flex-wrap gap-1">
            {product.sizes.map((s) => (
              <button key={s} type="button" onClick={() => setSize(s)}>
                <Badge
                  variant={size === s ? "default" : "outline"}
                  className="cursor-pointer text-[10px]"
                >
                  {s}
                </Badge>
              </button>
            ))}
          </div>

          <div className="flex items-baseline gap-1.5">
            <span className="text-base font-bold">₹{product.price}</span>
            <span className="text-xs text-muted-foreground line-through">₹{product.mrp}</span>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-muted-foreground">Qty</span>
            <div className="flex items-center gap-1">
              <Button
                type="button"
                size="icon-sm"
                variant="outline"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                <Minus className="size-3" />
              </Button>
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                aria-label={`Quantity for ${product.name}`}
                className="h-7 w-11 rounded-md border border-input bg-transparent text-center text-sm outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
              <Button
                type="button"
                size="icon-sm"
                variant="outline"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
              >
                <Plus className="size-3" />
              </Button>
            </div>
          </div>

          <Button
            type="button"
            size="lg"
            onClick={addToList}
            variant={isInList ? "secondary" : "default"}
            className="mt-1 w-full gap-1.5"
          >
            {isInList ? (
              <>
                <Check className="size-4" />
                In list · {size} · {inCartQty} pcs (update)
              </>
            ) : (
              <>
                <ListPlus className="size-4" />
                Add to list
              </>
            )}
          </Button>
          <span role="status" aria-live="polite" className="sr-only">
            {announcement}
          </span>
        </div>
      </Card>
    </motion.div>
  );
}
