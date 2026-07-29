import { notFound } from "next/navigation";
import Link from "next/link";
import { getOrderById } from "@/lib/db";
import OrderStatusControl from "@/components/OrderStatusControl";
import EmailStatusCard from "@/components/EmailStatusCard";

export const dynamic = "force-dynamic";

export default async function AdminOrderDetailPage({ params }) {
  const { id } = await params;
  const order = await getOrderById(id);
  if (!order) notFound();

  return (
    <div>
      <div className="admin-header">
        <h1>Order #{order.id}</h1>
        <Link href="/admin/orders" className="btn btn-outline">← All Orders</Link>
      </div>

      <div className="order-detail-grid">
        <div>
          <div className="order-detail-card">
            <h3>Customer Details</h3>
            <div className="info-line"><strong>Name:</strong> {order.customer_name}</div>
            <div className="info-line"><strong>Phone:</strong> <span dir="ltr">{order.phone}</span></div>
            {order.email && <div className="info-line"><strong>Email:</strong> {order.email}</div>}
            <div className="info-line"><strong>Governorate:</strong> {order.governorate}</div>
            <div className="info-line"><strong>Address:</strong> {order.address}</div>
            {order.notes && <div className="info-line"><strong>Notes:</strong> {order.notes}</div>}
            <div className="info-line"><strong>Order Date:</strong> {new Date(order.created_at).toLocaleString("en-GB")}</div>
          </div>

          <div className="order-detail-card">
            <h3>Invoice</h3>
            <table className="invoice-table">
              <thead><tr><th>Product</th><th>Qty</th><th>Price</th></tr></thead>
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
        </div>

        <div>
          <div className="order-detail-card">
            <h3>Status</h3>
            <OrderStatusControl orderId={order.id} currentStatus={order.status} />
          </div>
          <EmailStatusCard order={order} />
        </div>
      </div>
    </div>
  );
}
