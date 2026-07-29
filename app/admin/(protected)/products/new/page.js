import ProductForm from "@/components/ProductForm";

export default function NewProductPage() {
  return (
    <div>
      <div className="admin-header">
        <h1>Add New Product</h1>
      </div>
      <ProductForm product={null} />
    </div>
  );
}
