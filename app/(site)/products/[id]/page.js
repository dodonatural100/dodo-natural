import { notFound } from "next/navigation";
import Link from "next/link";
import { getPublicProductById } from "@/lib/db";
import AddToCartBox from "@/components/AddToCartBox";
import { CATEGORY_LOOKUP } from "@/lib/categories";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = await getPublicProductById(id);
  if (!product) return { title: "Product not found | Dodo Natural" };
  return {
    title: `${product.name} | Dodo Natural`,
    description: product.description || `Discover ${product.name} from Dodo Natural.`,
  };
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = await getPublicProductById(id);
  if (!product) notFound();

  const hasDiscount = Number(product.compare_at_price) > Number(product.price);
  const discountPct = hasDiscount
    ? Math.round((1 - Number(product.price) / Number(product.compare_at_price)) * 100)
    : 0;
  const catInfo = CATEGORY_LOOKUP[product.category];

  return (
    <main className="wrap product-page">
      <nav className="product-breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span>/</span>
        <Link href="/products">The collection</Link><span>/</span>
        <span aria-current="page">{product.name}</span>
      </nav>

      <div className="product-detail product-detail-quiet">
        <div className="detail-media detail-media-quiet">
          {product.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={product.image_url} alt={product.name} />
          ) : (
            <div className="detail-image-placeholder">
              <span className="placeholder-brand">DODO NATURAL</span>
              <span className="placeholder-rule" />
              <span>Product photography</span>
              <span lang="ar" dir="rtl">صورة المنتج قريبًا</span>
            </div>
          )}
          {hasDiscount && <span className="discount-badge">{discountPct}% OFF</span>}
        </div>

        <div className="detail-body detail-body-quiet">
          <p className="eyebrow">{catInfo?.label || product.category} <span>·</span> Dodo Natural</p>
          <h1>{product.name}</h1>
          {product.size_value && product.unit && (
            <p className="product-size detail-size">{Number(product.size_value)} {product.unit}</p>
          )}
          <p className="detail-price">
            <span>EGP {Number(product.price).toFixed(2)}</span>
            {hasDiscount && <span className="compare-price">EGP {Number(product.compare_at_price).toFixed(2)}</span>}
          </p>
          <div className="detail-description-block">
            <h2>About this product <span lang="ar" dir="rtl">· عن المنتج</span></h2>
            <p className="detail-desc">{product.description || "Thoughtfully made for your everyday care routine."}</p>
          </div>
          <AddToCartBox product={product} />
          <div className="detail-service-notes">
            <p><span aria-hidden="true">✦</span> Thoughtful care, made in small batches.</p>
            <p lang="ar" dir="rtl">عناية بتفاصيل تستحق الاهتمام.</p>
            <p><span aria-hidden="true">✦</span> Delivery available across Egypt.</p>
            <p lang="ar" dir="rtl">التوصيل متاح لجميع أنحاء مصر.</p>
          </div>
          <Link href="/products" className="detail-back-link">← Back to the collection <span lang="ar" dir="rtl">العودة للمجموعة</span></Link>
        </div>
      </div>
    </main>
  );
}
