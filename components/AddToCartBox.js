"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function AddToCartBox({ product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  if (!product.in_stock) {
    return (
      <div>
        <p className="form-error" style={{ display: "inline-block" }}>Currently unavailable</p>
      </div>
    );
  }

  return (
    <div>
      <div className="qty-row">
        <div className="qty-stepper">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
          <span>{qty}</span>
          <button onClick={() => setQty((q) => Math.min(50, q + 1))} aria-label="Increase quantity">+</button>
        </div>
      </div>
      <div className="hero-actions" style={{ justifyContent: "flex-start" }}>
        <button className="btn btn-primary" onClick={handleAdd}>
          {added ? "Added" : "Add to Cart"}
        </button>
        <Link href="/cart" className="btn btn-outline">Go to Cart</Link>
      </div>
    </div>
  );
}
