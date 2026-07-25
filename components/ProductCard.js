"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";

const CATEGORY_LABEL = { hair: "للشعر", skin: "للبشرة" };
const CATEGORY_EMOJI = { hair: "🧴", skin: "🌸" };

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const hasDiscount = Number(product.compare_at_price) > Number(product.price);
  const discountPct = hasDiscount
    ? Math.round((1 - Number(product.price) / Number(product.compare_at_price)) * 100)
    : 0;

  function handleAdd() {
    addItem(product, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <article className={`product-card ${!product.in_stock ? "out-of-stock" : ""}`}>
      <Link href={`/products/${product.id}`} className="product-media-link">
        <div
          className="product-media"
          style={{
            background: product.category === "hair"
              ? "linear-gradient(135deg,#FDEAE2,#FBD9C7)"
              : "linear-gradient(135deg,#FDEAE2,#F6C9DE)",
          }}
        >
          {product.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image_url} alt={product.name} />
          ) : (
            <span className="product-emoji">{CATEGORY_EMOJI[product.category] || "🌿"}</span>
          )}
          {!product.in_stock && <span className="stock-badge">غير متوفر حاليًا</span>}
          {hasDiscount && <span className="discount-badge">خصم {discountPct}٪</span>}
        </div>
      </Link>
      <div className="product-body">
        <span className="product-tag">{CATEGORY_LABEL[product.category] || product.category}</span>
        <Link href={`/products/${product.id}`} className="product-title-link">
          <h3>{product.name}</h3>
        </Link>
        <p>{product.description}</p>
        <div className="product-footer">
          <span className="price-group">
            <span className="price">{Number(product.price).toFixed(2)} ج.م</span>
            {hasDiscount && <span className="compare-price">{Number(product.compare_at_price).toFixed(2)} ج.م</span>}
          </span>
          <button
            className="order-btn"
            onClick={handleAdd}
            disabled={!product.in_stock}
          >
            {!product.in_stock ? "غير متوفر" : added ? "تمت الإضافة ✓" : "أضيفي للسلة"}
          </button>
        </div>
      </div>
    </article>
  );
}
