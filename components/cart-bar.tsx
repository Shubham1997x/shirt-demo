"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, ChevronUp, MessageCircle, Trash2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart-context";
import { whatsappLink } from "@/lib/whatsapp";

export function CartBar() {
  const { items, totalQty, removeItem, clear } = useCart();
  const [open, setOpen] = useState(false);

  if (items.length === 0) return null;

  const message = [
    "Hi, I'd like to inquire about the following shirts:",
    "",
    ...items.map(
      (item, i) =>
        `${i + 1}. ${item.product.name} (${item.product.sku}) — Size ${item.size} — Qty ${item.qty}`
    ),
    "",
    `Total pieces: ${totalQty}`,
  ].join("\n");

  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t bg-background/95 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] backdrop-blur">
      <div className="mx-auto max-w-6xl px-4">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="max-h-64 overflow-y-auto py-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Your list
                  </span>
                  <button
                    onClick={clear}
                    className="text-xs font-medium text-muted-foreground hover:text-foreground"
                  >
                    Clear all
                  </button>
                </div>
                <ul className="flex flex-col gap-2">
                  {items.map((item) => (
                    <li
                      key={item.key}
                      className="flex items-center justify-between gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-sm"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-medium">{item.product.name}</p>
                        <p className="text-xs text-muted-foreground">
                          Size {item.size} · Qty {item.qty}
                        </p>
                      </div>
                      <button
                        onClick={() => removeItem(item.key)}
                        className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        aria-label={`Remove ${item.product.name}`}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between gap-3 py-3">
          <button
            onClick={() => setOpen((o) => !o)}
            className="flex items-center gap-1.5 text-sm font-medium"
          >
            <span className="flex size-6 items-center justify-center rounded-full bg-foreground text-xs font-bold text-background">
              {items.length}
            </span>
            {totalQty} pcs in list
            {open ? <ChevronDown className="size-4" /> : <ChevronUp className="size-4" />}
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={clear}
              className="hidden shrink-0 items-center gap-1 text-xs text-muted-foreground hover:text-foreground sm:flex"
              aria-label="Clear list"
            >
              <X className="size-3.5" />
              Clear
            </button>
            <Button
              asChild
              className="gap-2 bg-[#25D366] px-4 text-white hover:bg-[#1ebc59]"
            >
              <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4" />
                Inquire on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
