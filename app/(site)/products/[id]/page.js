import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductById } from "@/lib/db";
import AddToCartBox from "@/components/AddToCartBox";
import { CATEGORY_LOOKUP } from "@/lib/categories";

export const dynamic = "force-dynamic";

const SECTION_BG = {
  "hair-care": "linear-gradient(135deg,#F3E6D3,#E4C9A0)",
  "body-care": "linear-gradient(135deg,#F0E8DC,#D8C4A8)",
  "face-care": "linear-gradient(135deg,#F3E6D3,#EAD5B5)",
  "ingredients": "linear-gradient(135deg,#F2ECDF,#DFCBA6)",
};

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  const hasDiscount = Number(product.compare_at_price) > Number(product.price);
  const discountPct = hasDiscount
    ? Math.round((1 - Number(product.price) / Number(product.compare_at_price)) * 100)
    : 0;
  const catInfo = CATEGORY_LOOKUP[product.category];

  return (
    <div className="wrap">
      <div style={{ paddingTop: 26 }}>
        <Link href="/products" className="back-link">← Back to all products</Link>
      </div>
      <div className="product-detail">
        <div
          className="detail-media"
          style={{
            background: SECTION_BG[catInfo?.sectionKey] || "linear-gradient(135deg,#F3E6D3,#E4C9A0)",
          }}
        >
          {product.image_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image_url} alt={product.name} />
          )}
          {hasDiscount && <span className="discount-badge">{discountPct}% OFF</span>}
        </div>
        <div className="detail-body">
          <span className="product-tag">{catInfo?.label || product.category}</span>
          <h1>{product.name}</h1>
          {product.size_value && product.unit && (
            <p className="product-size">{Number(product.size_value)}{product.unit}</p>
          )}
          <p className="detail-price">
            EGP {Number(product.price).toFixed(2)}
            {hasDiscount && <span className="compare-price" style={{ fontSize: "1.1rem", marginInlineStart: 10 }}>EGP {Number(product.compare_at_price).toFixed(2)}</span>}
          </p>
          <p className="detail-desc">{product.description}</p>
          <AddToCartBox product={product} />
        </div>
      </div>
    </div>
  );
}
