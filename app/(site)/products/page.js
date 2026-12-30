import Link from "next/link";
import { getPublicProducts } from "@/lib/db";
import { NAV_STRUCTURE, CATEGORY_LOOKUP } from "@/lib/categories";
import ShopGrid from "@/components/ShopGrid";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Shop the Collection | Dodo Natural",
  description: "Explore the current Dodo Natural collection of thoughtfully made hair and skin care.",
};

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const categoryKey = params?.category;
  const sectionKey = params?.section;
  const allProducts = await getPublicProducts();

  let products = allProducts;
  let heading = "The Collection";
  let arabicHeading = "مجموعتنا";
  let subheading = "Thoughtful essentials for everyday hair and skin care.";
  let arabicSubheading = "منتجات مختارة بعناية لروتين العناية اليومي.";

  if (categoryKey && CATEGORY_LOOKUP[categoryKey]) {
    products = allProducts.filter((product) => product.category === categoryKey);
    heading = CATEGORY_LOOKUP[categoryKey].label;
    arabicHeading = "تسوقي المجموعة";
    subheading = `${CATEGORY_LOOKUP[categoryKey].sectionLabel} / ${CATEGORY_LOOKUP[categoryKey].label}`;
    arabicSubheading = "اختيارات العناية المتاحة حاليًا.";
  } else if (sectionKey) {
    const section = NAV_STRUCTURE.find((item) => item.key === sectionKey);
    if (section) {
      const keys = section.subcategories.map((item) => item.key);
      products = allProducts.filter((product) => keys.includes(product.category));
      heading = section.label;
      arabicHeading = "العناية اليومية";
      subheading = `Explore our ${section.label.toLowerCase()} edit.`;
      arabicSubheading = "اكتشفي المنتجات المتاحة ضمن هذه المجموعة.";
    }
  }

  // Only show category shortcuts that currently contain products.
  const populatedSections = NAV_STRUCTURE.filter((section) =>
    allProducts.some((product) => section.subcategories.some((sub) => sub.key === product.category))
  );

  return (
    <main className="wrap shop-page">
      <header className="shop-intro">
        <p className="eyebrow">Dodo Natural <span aria-hidden="true">·</span> The collection</p>
        <h1>{heading}</h1>
        <p className="shop-intro-ar" lang="ar" dir="rtl">{arabicHeading}</p>
        <p className="shop-intro-copy">{subheading}</p>
        <p className="shop-intro-copy shop-intro-copy-ar" lang="ar" dir="rtl">{arabicSubheading}</p>
      </header>

      <nav className="shop-filter" aria-label="Shop categories">
        <Link href="/products" className={!categoryKey && !sectionKey ? "active" : ""}>
          All products <span lang="ar" dir="rtl">كل المنتجات</span>
        </Link>
        {populatedSections.map((section) => (
          <Link
            key={section.key}
            href={`/products?section=${section.key}`}
            className={sectionKey === section.key ? "active" : ""}
          >
            {section.label}
          </Link>
        ))}
      </nav>

      <section className="shop-results" aria-label="Products">
        <div className="shop-results-meta">
          <span>{products.length} {products.length === 1 ? "piece" : "pieces"} <span lang="ar" dir="rtl">· {products.length} منتجات</span></span>
          <span>Made with care <span lang="ar" dir="rtl">· عناية في كل تفصيلة</span></span>
        </div>
        {products.length === 0 ? (
          <div className="collection-empty shop-empty">
            <p className="eyebrow">A new edit is on its way</p>
            <h2>Nothing in this collection just yet.</h2>
            <p lang="ar" dir="rtl">لا توجد منتجات في هذا القسم حاليًا. تصفحي مجموعتنا المتاحة.</p>
            <Link href="/products" className="btn btn-outline">Explore all products</Link>
          </div>
        ) : (
          <ShopGrid products={products} />
        )}
      </section>
    </main>
  );
}
