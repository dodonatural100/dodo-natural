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

const ALLOWED_IMAGE_KEYS = ["hero_image", "category_image_hair-care", "category_image_body-care", "category_image_face-care", "category_image_ingredients"];

export async function updateSiteImage(imageKey, formData) {
  await requireAdmin();
  await ensureSchema();

  if (!ALLOWED_IMAGE_KEYS.includes(imageKey)) {
    return { success: false, error: "Invalid image key." };
  }

  const file = formData.get("image");
  if (!file || typeof file === "string" || file.size === 0) {
    return { success: false, error: "Please choose an image." };
  }

  const { put } = await import("@vercel/blob");
  const safeName = file.name?.replace(/[^a-zA-Z0-9.\-_]/g, "-") || "image";
  const blob = await put(`site/${imageKey}-${Date.now()}-${safeName}`, file, {
    access: "public",
  });

  const db = getPool();
  await db.query(
    `INSERT INTO settings (key, value) VALUES ($1, $2)
     ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
    [imageKey, blob.url]
  );

  return { success: true, url: blob.url };
}
