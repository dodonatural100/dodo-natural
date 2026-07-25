import Link from "next/link";
import { getProducts } from "@/lib/db";
import ProductsAdminTable from "@/components/ProductsAdminTable";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <div className="admin-header">
        <h1>المنتجات</h1>
        <Link href="/admin/products/new" className="btn btn-primary">+ إضافة منتج</Link>
      </div>
      <ProductsAdminTable products={products} />
    </div>
  );
}
