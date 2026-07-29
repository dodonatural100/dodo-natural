"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateOrderStatus } from "@/lib/actions/orders";

const STATUSES = ["New", "Processing", "Shipped", "Delivered", "Cancelled"];

export default function OrderStatusControl({ orderId, currentStatus }) {
  const router = useRouter();
  const [status, setStatus] = useState(currentStatus);
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave() {
    setPending(true);
    setSaved(false);
    try {
      const result = await updateOrderStatus(orderId, status);
      if (result.success) {
        setSaved(true);
        router.refresh();
        setTimeout(() => setSaved(false), 2000);
      }
    } catch (err) {
      // no-op — UI simply stops showing "Saving..." below
    } finally {
      setPending(false);
    }
  }

  return (
    <div>
      <div className="form-row">
        <label>Order Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>
      <button className="btn btn-primary btn-block" onClick={handleSave} disabled={pending}>
        {pending ? "Saving..." : saved ? "Saved" : "Save Status"}
      </button>
    </div>
  );
}
