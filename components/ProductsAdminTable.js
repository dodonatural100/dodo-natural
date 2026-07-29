"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteProduct } from "@/lib/actions/products";
import { categoryLabel } from "@/lib/categories";

export default function ProductsAdminTable({ products }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState(null);

  async function handleDelete(id, name) {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;
    setBusyId(id);
    try {
      await deleteProduct(id);
      router.refresh();
    } catch (err) {
      alert(err.message || "Failed to delete, please try again.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr><td colSpan={6} style={{ textAlign: "center", padding: 30 }}>No products yet — add your first one.</td></tr>
          ) : (
            products.map((p) => (
              <tr key={p.id}>
                <td>
                  {p.image_url && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image_url} alt={p.name} className="admin-thumb" />
                  )}
                </td>
                <td>{p.name}</td>
                <td>{categoryLabel(p.category)}</td>
                <td>EGP {Number(p.price).toFixed(2)}</td>
                <td><span className={`badge ${p.in_stock ? "badge-in" : "badge-out"}`}>{p.in_stock ? "In Stock" : "Out of Stock"}</span></td>
                <td style={{ display: "flex", gap: 10 }}>
                  <Link href={`/admin/products/${p.id}/edit`} className="icon-btn" aria-label="Edit">Edit</Link>
                  <button className="icon-btn" aria-label="Delete" disabled={busyId === p.id} onClick={() => handleDelete(p.id, p.name)}>Delete</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
