"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createProduct, updateProduct } from "@/lib/actions/products";

export default function ProductForm({ product }) {
  const router = useRouter();
  const isEdit = Boolean(product);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(product?.image_url || null);

  function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (file) setPreview(URL.createObjectURL(file));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setPending(true);
    const formData = new FormData(e.target);

    try {
      const result = isEdit
        ? await updateProduct(product.id, formData)
        : await createProduct(formData);

      if (!result.success) {
        setError(result.error || "حصل خطأ، حاولي تاني.");
        setPending(false);
        return;
      }
      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      setError(err.message || "حصل خطأ غير متوقع.");
      setPending(false);
    }
  }

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      {error && <div className="form-error">{error}</div>}

      <div className="form-row">
        <label>صورة المنتج</label>
        <div className="image-preview">
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="معاينة" />
          ) : (
            <span>🌿</span>
          )}
        </div>
        <input type="file" name="image" accept="image/*" onChange={handleImageChange} />
      </div>

      <div className="form-row">
        <label>اسم المنتج</label>
        <input name="name" required defaultValue={product?.name || ""} placeholder="مثال: زيت الشعر الطبيعي" />
      </div>

      <div className="form-row">
        <label>الوصف</label>
        <textarea name="description" rows={3} defaultValue={product?.description || ""} placeholder="وصف قصير للمنتج ومكوناته" />
      </div>

      <div className="form-grid-2">
        <div className="form-row">
          <label>السعر الحالي (ج.م)</label>
          <input name="price" type="number" step="0.01" min="0" required defaultValue={product?.price ?? ""} />
        </div>
        <div className="form-row">
          <label>السعر قبل الخصم <span className="hint">(اختياري)</span></label>
          <input name="compare_at_price" type="number" step="0.01" min="0" defaultValue={product?.compare_at_price ?? ""} placeholder="سيبيه فاضي لو مفيش خصم" />
        </div>
      </div>

      <div className="form-row">
        <label>الفئة</label>
        <select name="category" defaultValue={product?.category || "skin"}>
          <option value="hair">للشعر</option>
          <option value="skin">للبشرة</option>
        </select>
      </div>

      <div className="form-row checkbox-row">
        <input type="checkbox" name="in_stock" id="in_stock" defaultChecked={product ? product.in_stock : true} />
        <label htmlFor="in_stock" style={{ margin: 0 }}>متوفر للبيع دلوقتي</label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "جاري الحفظ..." : isEdit ? "حفظ التعديلات" : "إضافة المنتج"}
        </button>
        <button type="button" className="btn btn-outline" onClick={() => router.push("/admin/products")}>إلغاء</button>
      </div>
    </form>
  );
}
