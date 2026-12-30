import { getPublicProducts } from "@/lib/db";

export const dynamic = "force-dynamic";

const SITE_URL = "https://dodo-natural-hvtx.vercel.app";

export default async function sitemap() {
  const products = await getPublicProducts();
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/products`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    ...products.map((product) => ({
      url: `${SITE_URL}/products/${product.id}`,
      lastModified: product.created_at || now,
      changeFrequency: "weekly",
      priority: 0.7,
    })),
  ];
}
