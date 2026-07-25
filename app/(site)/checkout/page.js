import { getSettings } from "@/lib/db";
import CheckoutForm from "@/components/CheckoutForm";

export const dynamic = "force-dynamic";

export const metadata = { title: "إتمام الطلب | Dodo Natural" };

export default async function CheckoutPage() {
  const settings = await getSettings();
  const shippingFee = Number(settings.shipping_fee || 0);

  return (
    <div className="wrap">
      <div className="page-hero" style={{ textAlign: "right" }}>
        <h1>إتمام الطلب</h1>
      </div>
      <CheckoutForm shippingFee={shippingFee} />
    </div>
  );
}
