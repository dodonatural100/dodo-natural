import Link from "next/link";
import { getProducts } from "@/lib/db";
import { NAV_STRUCTURE, CATEGORY_LOOKUP } from "@/lib/categories";
import ShopGrid from "@/components/ShopGrid";

export const dynamic = "force-dynamic";

export const metadata = { title: "Shop | Dodo Natural" };

export default async function ProductsPage({ searchParams }) {
  const params = await searchParams;
  const categoryKey = params?.category;
  const sectionKey = params?.section;

  const allProducts = await getProducts();

  let products = allProducts;
  let heading = "All Products";
  let subheading = "Browse our full range of natural hair and skin care.";

  if (categoryKey && CATEGORY_LOOKUP[categoryKey]) {
    products = allProducts.filter((p) => p.category === categoryKey);
    heading = CATEGORY_LOOKUP[categoryKey].label;
    subheading = `${CATEGORY_LOOKUP[categoryKey].sectionLabel} / ${CATEGORY_LOOKUP[categoryKey].label}`;
  } else if (sectionKey) {
    const section = NAV_STRUCTURE.find((s) => s.key === sectionKey);
    if (section) {
      const keysInSection = section.subcategories.map((s) => s.key);
      products = allProducts.filter((p) => keysInSection.includes(p.category));
      heading = section.label;
      subheading = `Everything in ${section.label}.`;
    }
  }

  return (
    <div className="wrap">
      <div className="page-hero">
        <p className="eyebrow center">{subheading}</p>
        <h1>{heading}</h1>
      </div>

      <div className="category-quicklinks">
        <Link href="/products" className={!categoryKey && !sectionKey ? "active" : ""}>All</Link>
        {NAV_STRUCTURE.map((section) => (
          <Link
            key={section.key}
            href={`/products?section=${section.key}`}
            className={sectionKey === section.key ? "active" : ""}
          >
            {section.label}
          </Link>
        ))}
      </div>

      <section className="section" style={{ paddingTop: 20 }}>
        {products.length === 0 ? (
          <p className="empty-note">No products in this category yet — check back soon.</p>
        ) : (
          <ShopGrid products={products} showFilters={false} />
        )}
      </section>
    </div>
  );
}
