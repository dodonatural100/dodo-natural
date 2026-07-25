import ProductForm from "@/components/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <div className="admin-header">
        <h1>إضافة منتج جديد</h1>
      </div>
      <ProductForm product={null} />
    </div>
  );
}
