import { getSettings } from "@/lib/db";
import CheckoutForm from "@/components/CheckoutForm";

export const dynamic = "force-dynamic";

export const metadata = { title: "Checkout", robots: { index: false, follow: false } };

export default async function CheckoutPage() {
  const settings = await getSettings();
  const shippingFee = Number(settings.shipping_fee || 0);

  return (
    <div className="wrap">
      <div className="page-hero" style={{ textAlign: "left" }}>
        <h1>Complete Your Order <span lang="ar" dir="rtl">إتمام الطلب</span></h1>
        <p className="page-intro">A few details and your order will be on its way. <span lang="ar" dir="rtl">اكتب بياناتك وسنتواصل معك لتأكيد الطلب.</span></p>
      </div>
      <CheckoutForm shippingFee={shippingFee} />
    </div>
  );
}
