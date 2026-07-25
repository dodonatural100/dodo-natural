import { getProducts } from "@/lib/db";
import ShopGrid from "@/components/ShopGrid";

export const dynamic = "force-dynamic";

export const metadata = { title: "المنتجات | Dodo Natural" };

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="wrap">
      <div className="page-hero">
        <p className="eyebrow center">تشكيلتنا الكاملة</p>
        <h1>منتجات دودو ناتشورال</h1>
      </div>
      <section className="section" style={{ paddingTop: 20 }}>
        <ShopGrid products={products} />
      </section>
    </div>
  );
}
