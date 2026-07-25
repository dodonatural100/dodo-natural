"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "dodo-natural-cart";

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // storage unavailable — cart just won't persist across reloads
    }
  }, [items, hydrated]);

  const api = useMemo(() => {
    function addItem(product, qty = 1) {
      setItems((prev) => {
        const existing = prev.find((it) => it.id === product.id);
        if (existing) {
          return prev.map((it) =>
            it.id === product.id ? { ...it, qty: Math.min(50, it.qty + qty) } : it
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image_url: product.image_url || null,
            qty: Math.min(50, qty),
          },
        ];
      });
    }

    function removeItem(id) {
      setItems((prev) => prev.filter((it) => it.id !== id));
    }

    function updateQty(id, qty) {
      setItems((prev) =>
        prev.map((it) => (it.id === id ? { ...it, qty: Math.max(1, Math.min(50, qty)) } : it))
      );
    }

    function clear() {
      setItems([]);
    }

    return { items, addItem, removeItem, updateQty, clear };
  }, [items]);

  const count = items.reduce((sum, it) => sum + it.qty, 0);
  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0);

  return (
    <CartContext.Provider value={{ ...api, count, subtotal, hydrated }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
