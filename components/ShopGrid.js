"use client";

import ProductCard from "@/components/ProductCard";

export default function ShopGrid({ products }) {
  if (!products?.length) return null;

  return (
    <div className={`product-grid shop-product-grid count-${Math.min(products.length, 5)}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
