import { notFound } from "next/navigation";
import { getProductById } from "@/lib/db";
import ProductForm from "@/components/ProductForm";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  return (
    <div>
      <div className="admin-header">
        <h1>تعديل: {product.name}</h1>
      </div>
      <ProductForm product={product} />
    </div>
  );
}
