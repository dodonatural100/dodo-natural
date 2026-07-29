"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const STATUSES = ["All", "New", "Processing", "Shipped", "Delivered", "Cancelled"];
const BADGE_CLASS = {
  "New": "badge-new",
  "Processing": "badge-processing",
  "Shipped": "badge-shipped",
  "Delivered": "badge-delivered",
  "Cancelled": "badge-cancelled",
};

export default function OrdersTable({ orders }) {
  const [filter, setFilter] = useState("All");

  const visible = useMemo(() => {
    if (filter === "All") return orders;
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
              <th>Order #</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Total</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr><td colSpan={6} style={{ textAlign: "center", padding: 30 }}>No orders here.</td></tr>
            ) : (
              visible.map((o) => (
                <tr key={o.id}>
                  <td><Link href={`/admin/orders/${o.id}`}>#{o.id}</Link></td>
                  <td>{o.customer_name}</td>
                  <td dir="ltr">{o.phone}</td>
                  <td>EGP {Number(o.total).toFixed(2)}</td>
                  <td><span className={`badge ${BADGE_CLASS[o.status] || ""}`}>{o.status}</span></td>
                  <td>{new Date(o.created_at).toLocaleDateString("en-GB")}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
