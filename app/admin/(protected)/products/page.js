import Link from "next/link";
import { getProducts } from "@/lib/db";
import ProductsAdminTable from "@/components/ProductsAdminTable";
import SeedIngredientsButton from "@/components/SeedIngredientsButton";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <div>
      <div className="admin-header">
        <h1>Products</h1>
        <Link href="/admin/products/new" className="btn btn-primary">+ Add Product</Link>
      </div>
      <SeedIngredientsButton />
      <ProductsAdminTable products={products} />
    </div>
  );
}
