"use client";

import ProductCard from "@/components/ProductCard";

export default function ShopGrid({ products }) {
  return (
    <div>
      {products.length === 0 ? (
        <p className="empty-note">No products here yet.</p>
      ) : (
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
