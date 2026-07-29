"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { resendCustomerEmail } from "@/lib/actions/orders";

export default function EmailStatusCard({ order }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  async function handleResend() {
    setPending(true);
    setMessage("");
    try {
      const result = await resendCustomerEmail(order.id);
      setMessage(result.success ? "Resent successfully" : result.error);
      router.refresh();
    } catch (err) {
      setMessage(err.message || "Something went wrong, please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="order-detail-card">
      <h3>Email Status</h3>
      <div className="info-line">
        <strong>Email to you:</strong> {order.admin_email_sent ? "Sent" : "Not sent"}
      </div>
      <div className="info-line">
        <strong>Email to customer:</strong>{" "}
        {!order.email ? "No email on file" : order.customer_email_sent ? "Sent" : "Not sent"}
      </div>

      {order.email && !order.customer_email_sent && (
        <div style={{ marginTop: 14 }}>
          <p className="hint" style={{ marginBottom: 8 }}>
            If the customer says they didn&apos;t receive it, ask them to check their Spam/Junk folder first, then try resending from here.
          </p>
          <button className="btn btn-outline" onClick={handleResend} disabled={pending}>
            {pending ? "Sending..." : "Resend Invoice to Customer"}
          </button>
          {message && <p style={{ marginTop: 8, fontSize: ".85rem" }}>{message}</p>}
        </div>
      )}
    </div>
  );
}
