"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const STATUSES = ["الكل", "جديد", "قيد التجهيز", "تم الشحن", "تم التسليم", "ملغي"];
const BADGE_CLASS = {
  "جديد": "badge-new",
  "قيد التجهيز": "badge-processing",
  "تم الشحن": "badge-shipped",
  "تم التسليم": "badge-delivered",
  "ملغي": "badge-cancelled",
};

export default function OrdersTable({ orders }) {
  const [filter, setFilter] = useState("الكل");

  const visible = useMemo(() => {
    if (filter === "الكل") return orders;
    return orders.filter((o) => o.status === filter);
  }, [orders, filter]);

  return (
    <div>
      <div className="status-tabs">
        {STATUSES.map((s) => (
          <button key={s} className={filter === s ? "active" : ""} onClick={() => setFilter(s)}>{s}</button>
        ))}
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>رقم الطلب</th>
              <th>الاسم</th>
              <th>الهاتف</th>
              <th>الإجمالي</th>
              <th>الحالة</th>
              <th>التاريخ</th>
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: "center", padding: 30 }}>مفيش طلبات هنا.</td></tr>
            ) : (
              visible.map((o) => (
                <tr key={o.id}>
                  <td><Link href={`/admin/orders/${o.id}`}>#{o.id}</Link></td>
                  <td>{o.customer_name}</td>
                  <td dir="ltr">{o.phone}</td>
                  <td>{Number(o.total).toFixed(2)} ج.م</td>
                  <td><span className={`badge ${BADGE_CLASS[o.status] || ""}`}>{o.status}</span></td>
                  <td>{new Date(o.created_at).toLocaleDateString("ar-EG")}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
