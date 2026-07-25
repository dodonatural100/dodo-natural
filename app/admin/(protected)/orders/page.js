import { getOrders } from "@/lib/db";
import OrdersTable from "@/components/OrdersTable";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const orders = await getOrders();

  return (
    <div>
      <div className="admin-header">
        <h1>الطلبات</h1>
      </div>
      <OrdersTable orders={orders} />
    </div>
  );
}
