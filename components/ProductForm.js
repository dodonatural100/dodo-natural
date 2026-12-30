"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { upload } from "@vercel/blob/client";
import { createProduct, updateProduct } from "@/lib/actions/products";
import { NAV_STRUCTURE, ALL_CATEGORY_KEYS } from "@/lib/categories";

export default function ProductForm({ product }) {
  const router = useRouter();
  const isEdit = Boolean(product);
  const [pending, setPending] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [preview, setPreview] = useState(product?.image_url || null);
  const [uploadedUrl, setUploadedUrl] = useState(null);

  async function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 15 * 1024 * 1024) {
      setError("That image is too large (max 15MB). Please choose a smaller file.");
      e.target.value = "";
      return;
    }
    setError("");
    setPreview(URL.createObjectURL(file));
    setUploading(true);
    try {
      const blob = await upload(file.name, file, {
        access: "public",
        handleUploadUrl: "/api/upload",
      });
      setUploadedUrl(blob.url);
    } catch (err) {
      setError(err.message || "Image upload failed, please try again.");
      setUploadedUrl(null);
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setPending(true);
    const formData = new FormData(e.target);
    if (uploadedUrl) formData.set("image_url", uploadedUrl);

    try {
      const result = isEdit
        ? await updateProduct(product.id, formData)
        : await createProduct(formData);

      if (!result.success) {
        setError(result.error || "Something went wrong, please try again.");
        setPending(false);
        return;
      }
      setPending(false);
      router.push("/admin/products");
      router.refresh();
    } catch (err) {
      setError(err.message || "Unexpected error.");
      setPending(false);
    }
  }

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      {error && <div className="form-error">{error}</div>}

      <div className="form-row">
        <label>Product Image</label>
        <div className="image-preview">
          {preview && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="Preview" />
          )}
        </div>
        <input type="file" accept="image/*" onChange={handleImageChange} />
        {uploading && <p className="hint" style={{ marginTop: 6 }}>Uploading image...</p>}
      </div>

      <div className="form-row">
        <label>Product Name</label>
        <input name="name" required defaultValue={product?.name || ""} placeholder="e.g. Pure Natural Hair Oil" />
      </div>

      <div className="form-row">
        <label>Description</label>
        <textarea name="description" rows={3} defaultValue={product?.description || ""} placeholder="A short description of the product and its ingredients" />
      </div>

      <div className="form-grid-2">
        <div className="form-row">
          <label>Current Price (EGP)</label>
          <input name="price" type="number" step="0.01" min="0" required defaultValue={product?.price ?? ""} />
        </div>
        <div className="form-row">
          <label>Original Price <span className="hint">(optional)</span></label>
          <input name="compare_at_price" type="number" step="0.01" min="0" defaultValue={product?.compare_at_price ?? ""} placeholder="Leave blank if no discount" />
        </div>
      </div>

      <div className="form-grid-2">
        <div className="form-row">
          <label>Size <span className="hint">(optional — for raw ingredients)</span></label>
          <input name="size_value" type="number" step="0.01" min="0" defaultValue={product?.size_value ?? ""} placeholder="e.g. 100" />
        </div>
        <div className="form-row">
          <label>Unit</label>
          <select name="unit" defaultValue={product?.unit || ""}>
            <option value="">None</option>
            <option value="ml">ml (oils)</option>
            <option value="g">g (butters)</option>
          </select>
        </div>
      </div>

      <div className="form-row">
        <label>Category</label>
        <select name="category" defaultValue={product?.category || ALL_CATEGORY_KEYS[0]}>
          {NAV_STRUCTURE.map((section) => (
            <optgroup label={section.label} key={section.key}>
              {section.subcategories.map((sub) => (
                <option key={sub.key} value={sub.key}>{sub.label}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <div className="form-row checkbox-row">
        <input type="checkbox" name="in_stock" id="in_stock" defaultChecked={product ? product.in_stock : true} />
        <label htmlFor="in_stock" style={{ margin: 0 }}>Currently in stock</label>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={pending || uploading}>
          {pending ? "Saving..." : isEdit ? "Save Changes" : "Add Product"}
        </button>
        <button type="button" className="btn btn-outline" onClick={() => router.push("/admin/products")}>Cancel</button>
      </div>
    </form>
  );
}
