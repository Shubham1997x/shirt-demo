"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/lib/products";

export type CartItem = {
  key: string;
  product: Product;
  size: string;
  qty: number;
};

type CartContextValue = {
  items: CartItem[];
  totalQty: number;
  getQty: (productId: number, size: string) => number;
  setItem: (product: Product, size: string, qty: number) => void;
  removeItem: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function cartKey(productId: number, size: string) {
  return `${productId}::${size}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Record<string, CartItem>>({});

  const value = useMemo<CartContextValue>(() => {
    const list = Object.values(items).sort((a, b) => a.key.localeCompare(b.key));
    return {
      items: list,
      totalQty: list.reduce((sum, item) => sum + item.qty, 0),
      getQty: (productId, size) => items[cartKey(productId, size)]?.qty ?? 0,
      setItem: (product, size, qty) => {
        const key = cartKey(product.id, size);
        setItems((prev) => {
          if (qty <= 0) {
            const next = { ...prev };
            delete next[key];
            return next;
          }
          return { ...prev, [key]: { key, product, size, qty } };
        });
      },
      removeItem: (key) => {
        setItems((prev) => {
          const next = { ...prev };
          delete next[key];
          return next;
        });
      },
      clear: () => setItems({}),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
