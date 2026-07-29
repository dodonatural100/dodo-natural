import { notFound } from "next/navigation";
import Link from "next/link";
import { getOrderByToken, getSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function OrderConfirmationPage({ params }) {
  const { token } = await params;
  const [order, settings] = await Promise.all([getOrderByToken(token), getSettings()]);
  if (!order) notFound();

  const waText = encodeURIComponent(`Hi! I just placed order #${order.id} on the website.`);
  const waLink = `https://wa.me/${settings.whatsapp_number}?text=${waText}`;

  return (
    <div className="wrap">
      <div className="confirm-box">
        <h1>Your Order Was Placed Successfully</h1>
        <p className="confirm-order-id">
          Order <strong>#{order.id}</strong>
          {order.email && <> — we&apos;ll email you a copy of your invoice</>}
        </p>

        <div className="invoice-card">
          <table className="invoice-table">
            <thead>
              <tr><th>Product</th><th>Qty</th><th>Price</th></tr>
            </thead>
            <tbody>
              {order.items.map((it, i) => (
                <tr key={i}>
                  <td>{it.name}</td>
                  <td>{it.qty}</td>
                  <td>EGP {(it.price * it.qty).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="summary-row"><span>Subtotal</span><span>EGP {Number(order.subtotal).toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping</span><span>EGP {Number(order.shipping_fee).toFixed(2)}</span></div>
          <div className="summary-row total"><span>Total</span><span>EGP {Number(order.total).toFixed(2)}</span></div>
        </div>

        <p style={{ marginBottom: 24 }}>We&apos;ll contact you soon at <strong dir="ltr">{order.phone}</strong> to confirm delivery.</p>

        <div className="hero-actions">
          <a href={waLink} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">Confirm on WhatsApp</a>
          <Link href="/products" className="btn btn-outline">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
