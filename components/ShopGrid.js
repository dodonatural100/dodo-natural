"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";

export default function ShopGrid({ products, showFilters = true }) {
  const [filter, setFilter] = useState("all");

  const visible = useMemo(() => {
    if (filter === "all") return products;
    return products.filter((p) => p.category === filter);
  }, [products, filter]);

  return (
    <div>
      {showFilters && (
        <div className="filter-tabs">
          <button className={`tab ${filter === "all" ? "active" : ""}`} onClick={() => setFilter("all")}>الكل</button>
          <button className={`tab ${filter === "hair" ? "active" : ""}`} onClick={() => setFilter("hair")}>للشعر</button>
          <button className={`tab ${filter === "skin" ? "active" : ""}`} onClick={() => setFilter("skin")}>للبشرة</button>
        </div>
      )}

      {visible.length === 0 ? (
        <p className="empty-note">مفيش منتجات في القسم ده دلوقتي.</p>
      ) : (
        <div className="product-grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
