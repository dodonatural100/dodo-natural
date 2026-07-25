import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductById } from "@/lib/db";
import AddToCartBox from "@/components/AddToCartBox";

export const dynamic = "force-dynamic";

const CATEGORY_LABEL = { hair: "للشعر", skin: "للبشرة" };
const CATEGORY_EMOJI = { hair: "🧴", skin: "🌸" };

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  const hasDiscount = Number(product.compare_at_price) > Number(product.price);
  const discountPct = hasDiscount
    ? Math.round((1 - Number(product.price) / Number(product.compare_at_price)) * 100)
    : 0;

  return (
    <div className="wrap">
      <div style={{ paddingTop: 26 }}>
        <Link href="/products" className="back-link">→ رجوع لكل المنتجات</Link>
      </div>
      <div className="product-detail">
        <div
          className="detail-media"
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
            <span>{CATEGORY_EMOJI[product.category] || "🌿"}</span>
          )}
          {hasDiscount && <span className="discount-badge">خصم {discountPct}٪</span>}
        </div>
        <div className="detail-body">
          <span className="product-tag">{CATEGORY_LABEL[product.category] || product.category}</span>
          <h1>{product.name}</h1>
          <p className="detail-price">
            {Number(product.price).toFixed(2)} ج.م
            {hasDiscount && <span className="compare-price" style={{ fontSize: "1.1rem", marginInlineStart: 10 }}>{Number(product.compare_at_price).toFixed(2)} ج.م</span>}
          </p>
          <p className="detail-desc">{product.description}</p>
          <AddToCartBox product={product} />
        </div>
      </div>
    </div>
  );
}
