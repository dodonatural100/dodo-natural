"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { CATEGORY_LOOKUP } from "@/lib/categories";

const SECTION_BG = {
  "hair-care": "linear-gradient(135deg,#F3E6D3,#E4C9A0)",
  "body-care": "linear-gradient(135deg,#F0E8DC,#D8C4A8)",
  "face-care": "linear-gradient(135deg,#F3E6D3,#EAD5B5)",
  "ingredients": "linear-gradient(135deg,#F2ECDF,#DFCBA6)",
};

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const hasDiscount = Number(product.compare_at_price) > Number(product.price);
  const discountPct = hasDiscount
    ? Math.round((1 - Number(product.price) / Number(product.compare_at_price)) * 100)
    : 0;
  const catInfo = CATEGORY_LOOKUP[product.category];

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
            background: SECTION_BG[catInfo?.sectionKey] || "linear-gradient(135deg,#F3E6D3,#E4C9A0)",
          }}
        >
          {product.image_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image_url} alt={product.name} />
          )}
          {!product.in_stock && <span className="stock-badge">Out of stock</span>}
          {hasDiscount && <span className="discount-badge">{discountPct}% OFF</span>}
        </div>
      </Link>
      <div className="product-body">
        <span className="product-tag">{catInfo?.label || product.category}</span>
        <Link href={`/products/${product.id}`} className="product-title-link">
          <h3>{product.name}</h3>
        </Link>
        {product.size_value && product.unit && (
          <p className="product-size">{Number(product.size_value)}{product.unit}</p>
        )}
        <p>{product.description}</p>
        <div className="product-footer">
          <span className="price-group">
            <span className="price">EGP {Number(product.price).toFixed(2)}</span>
            {hasDiscount && <span className="compare-price">EGP {Number(product.compare_at_price).toFixed(2)}</span>}
          </span>
          <button
            className="order-btn"
            onClick={handleAdd}
            disabled={!product.in_stock}
          >
            {!product.in_stock ? "Unavailable · غير متاح" : added ? "Added · تمت الإضافة" : "Add to Cart · أضف للسلة"}
          </button>
        </div>
      </div>
    </article>
  );
}
