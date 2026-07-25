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
        <p className="form-error" style={{ display: "inline-block" }}>غير متوفر حاليًا</p>
      </div>
    );
  }

  return (
    <div>
      <div className="qty-row">
        <div className="qty-stepper">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="تقليل الكمية">−</button>
          <span>{qty}</span>
          <button onClick={() => setQty((q) => Math.min(50, q + 1))} aria-label="زيادة الكمية">+</button>
        </div>
      </div>
      <div className="hero-actions" style={{ justifyContent: "flex-start" }}>
        <button className="btn btn-primary" onClick={handleAdd}>
          {added ? "تمت الإضافة ✓" : "أضيفي للسلة"}
        </button>
        <Link href="/cart" className="btn btn-outline">اذهبي للسلة</Link>
      </div>
    </div>
  );
}
