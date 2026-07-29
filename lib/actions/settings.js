"use server";

import { getPool, ensureSchema } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export async function updateSettings(data) {
  await requireAdmin();
  await ensureSchema();

  const whatsapp = String(data?.whatsapp_number || "").replace(/\D/g, "");
  const shippingFee = Number(data?.shipping_fee);
  const notifyEmail = String(data?.admin_notify_email || "").trim();
  const storeName = String(data?.store_name || "").trim();

  if (!whatsapp || whatsapp.length < 10) {
    return { success: false, error: "Invalid WhatsApp number." };
  }
  if (!Number.isFinite(shippingFee) || shippingFee < 0) {
    return { success: false, error: "Invalid shipping fee." };
  }
  if (notifyEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(notifyEmail)) {
    return { success: false, error: "Invalid email address." };
  }

  const db = getPool();
  await db.query(
    `INSERT INTO settings (key, value) VALUES
      ('whatsapp_number', $1), ('shipping_fee', $2), ('admin_notify_email', $3), ('store_name', $4)
     ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
    [whatsapp, String(shippingFee), notifyEmail, storeName || "Dodo Natural"]
  );

  return { success: true };
}
