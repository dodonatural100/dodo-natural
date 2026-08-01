import { getSettings } from "@/lib/db";
import { CartProvider } from "@/lib/cart-context";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }) {
  const settings = await getSettings();

  return (
    <CartProvider>
      <div className="topbar">{settings.topbar_text || "Free shipping across Egypt on orders over EGP 500"}</div>
      <Header />
      {children}
      <Footer whatsapp={settings.whatsapp_number} />
      <WhatsAppFloat whatsapp={settings.whatsapp_number} />
    </CartProvider>
  );
}
