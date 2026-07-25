"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { deleteProduct } from "@/lib/actions/products";

const CATEGORY_LABEL = { hair: "للشعر", skin: "للبشرة" };

export default function ProductsAdminTable({ products }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState(null);

  async function handleDelete(id, name) {
    if (!window.confirm(`متأكدة إنك عايزة تحذفي "${name}"؟`)) return;
    setBusyId(id);
    await deleteProduct(id);
    setBusyId(null);
    router.refresh();
  }

  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th></th>
            <th>الاسم</th>
            <th>الفئة</th>
            <th>السعر</th>
            <th>الحالة</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr><td colSpan={6} style={{ textAlign: "center", padding: 30 }}>لسه مفيش منتجات، ضيفي أول منتج.</td></tr>
          ) : (
            products.map((p) => (
              <tr key={p.id}>
                <td>
                  {p.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={p.image_url} alt={p.name} className="admin-thumb" />
                  ) : (
                    <div className="admin-thumb" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>🌿</div>
                  )}
                </td>
                <td>{p.name}</td>
                <td>{CATEGORY_LABEL[p.category] || p.category}</td>
                <td>{Number(p.price).toFixed(2)} ج.م</td>
                <td><span className={`badge ${p.in_stock ? "badge-in" : "badge-out"}`}>{p.in_stock ? "متوفر" : "غير متوفر"}</span></td>
                <td style={{ display: "flex", gap: 6 }}>
                  <Link href={`/admin/products/${p.id}/edit`} className="icon-btn" aria-label="تعديل">✏️</Link>
                  <button className="icon-btn" aria-label="حذف" disabled={busyId === p.id} onClick={() => handleDelete(p.id, p.name)}>🗑️</button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
