import { notFound } from "next/navigation";
import Link from "next/link";
import { getOrderByToken, getSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function OrderConfirmationPage({ params }) {
  const { token } = await params;
  const [order, settings] = await Promise.all([getOrderByToken(token), getSettings()]);
  if (!order) notFound();

  const waText = encodeURIComponent(`أهلاً، أنا أكدت طلب رقم #${order.id} على الموقع.`);
  const waLink = `https://wa.me/${settings.whatsapp_number}?text=${waText}`;

  return (
    <div className="wrap">
      <div className="confirm-box">
        <div className="confirm-icon">🎉</div>
        <h1>تم استلام طلبك بنجاح</h1>
        <p className="confirm-order-id">
          رقم الطلب <strong>#{order.id}</strong>
          {order.email && <> — هنبعتلك نسخة من الفاتورة على إيميلك</>}
        </p>

        <div className="invoice-card">
          <table className="invoice-table">
            <thead>
              <tr><th>المنتج</th><th>الكمية</th><th>السعر</th></tr>
            </thead>
            <tbody>
              {order.items.map((it, i) => (
                <tr key={i}>
                  <td>{it.name}</td>
                  <td>{it.qty}</td>
                  <td>{(it.price * it.qty).toFixed(2)} ج.م</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="summary-row"><span>الإجمالي الفرعي</span><span>{Number(order.subtotal).toFixed(2)} ج.م</span></div>
          <div className="summary-row"><span>الشحن</span><span>{Number(order.shipping_fee).toFixed(2)} ج.م</span></div>
          <div className="summary-row total"><span>الإجمالي الكلي</span><span>{Number(order.total).toFixed(2)} ج.م</span></div>
        </div>

        <p style={{ marginBottom: 24 }}>هنتواصل معاكي قريب على رقم <strong dir="ltr">{order.phone}</strong> لتأكيد التوصيل.</p>

        <div className="hero-actions">
          <a href={waLink} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">تأكيد الطلب على واتساب</a>
          <Link href="/products" className="btn btn-outline">متابعة التسوق</Link>
        </div>
      </div>
    </div>
  );
}
