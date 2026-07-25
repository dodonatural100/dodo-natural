import { notFound } from "next/navigation";
import Link from "next/link";
import { getOrderById } from "@/lib/db";
import OrderStatusControl from "@/components/OrderStatusControl";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetailPage({ params }) {
  const { id } = await params;
  const order = await getOrderById(id);
  if (!order) notFound();

  return (
    <div>
      <div className="admin-header">
        <h1>طلب #{order.id}</h1>
        <Link href="/admin/orders" className="btn btn-outline">→ كل الطلبات</Link>
      </div>

      <div className="order-detail-grid">
        <div>
          <div className="order-detail-card">
            <h3>بيانات العميل</h3>
            <div className="info-line"><strong>الاسم:</strong> {order.customer_name}</div>
            <div className="info-line"><strong>الهاتف:</strong> <span dir="ltr">{order.phone}</span></div>
            {order.email && <div className="info-line"><strong>الإيميل:</strong> {order.email}</div>}
            <div className="info-line"><strong>المحافظة:</strong> {order.governorate}</div>
            <div className="info-line"><strong>العنوان:</strong> {order.address}</div>
            {order.notes && <div className="info-line"><strong>ملاحظات:</strong> {order.notes}</div>}
            <div className="info-line"><strong>تاريخ الطلب:</strong> {new Date(order.created_at).toLocaleString("ar-EG")}</div>
          </div>

          <div className="order-detail-card">
            <h3>الفاتورة</h3>
            <table className="invoice-table">
              <thead><tr><th>المنتج</th><th>الكمية</th><th>السعر</th></tr></thead>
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
        </div>

        <div className="order-detail-card">
          <h3>الحالة</h3>
          <OrderStatusControl orderId={order.id} currentStatus={order.status} />
        </div>
      </div>
    </div>
  );
}
