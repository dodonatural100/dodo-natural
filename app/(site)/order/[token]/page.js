import { notFound } from "next/navigation";
import Link from "next/link";
import { getOrderByToken, getSettings } from "@/lib/db";

export const dynamic = "force-dynamic";
export const metadata = { title: "Order Confirmation", robots: { index: false, follow: false } };

export default async function OrderConfirmationPage({ params }) {
  const { token } = await params;
  const [order, settings] = await Promise.all([getOrderByToken(token), getSettings()]);
  if (!order) notFound();

  const waText = encodeURIComponent(`Hi! I just placed order #${order.id} on the website.`);
  const waLink = `https://wa.me/${settings.whatsapp_number}?text=${waText}`;

  return (
    <div className="wrap">
      <div className="confirm-box">
        <div className="confirm-symbol" aria-hidden="true">✓</div>
        <p className="eyebrow">THANK YOU · شكرًا لثقتك</p>
        <h1>Your Order Was Placed Successfully <span lang="ar" dir="rtl">تم استلام طلبك بنجاح</span></h1>
        <p className="confirm-order-id">
          Order <strong>#{order.id}</strong> <span lang="ar" dir="rtl">رقم الطلب</span>
          {order.email && <> — we&apos;ll email you a copy of your invoice</>}
        </p>

        <div className="invoice-card">
          <table className="invoice-table">
            <thead>
              <tr><th>Product · المنتج</th><th>Qty · الكمية</th><th>Price · السعر</th></tr>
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
          <div className="summary-row"><span>Subtotal · المجموع الفرعي</span><span>EGP {Number(order.subtotal).toFixed(2)}</span></div>
          <div className="summary-row"><span>Shipping · الشحن</span><span>EGP {Number(order.shipping_fee).toFixed(2)}</span></div>
          <div className="summary-row total"><span>Total · الإجمالي</span><span>EGP {Number(order.total).toFixed(2)}</span></div>
        </div>

        <p style={{ marginBottom: 24 }}>We&apos;ll contact you soon at <strong dir="ltr">{order.phone}</strong> to confirm delivery. <span lang="ar" dir="rtl">سنتواصل معك قريبًا لتأكيد التوصيل.</span></p>

        <div className="hero-actions">
          <a href={waLink} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">Confirm on WhatsApp · تأكيد عبر واتساب</a>
          <Link href="/products" className="btn btn-outline">Continue Shopping · مواصلة التسوق</Link>
        </div>
      </div>
    </div>
  );
}
