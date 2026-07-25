"use server";

import crypto from "crypto";
import { getPool, ensureSchema, getSettings } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { sendAdminOrderEmail, sendCustomerOrderEmail } from "@/lib/mail";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function placeOrder(input) {
  await ensureSchema();
  const db = getPool();

  const customerName = String(input?.customerName || "").trim();
  const phone = String(input?.phone || "").trim();
  const email = String(input?.email || "").trim();
  const governorate = String(input?.governorate || "").trim();
  const address = String(input?.address || "").trim();
  const notes = String(input?.notes || "").trim();
  const cartItems = Array.isArray(input?.items) ? input.items : [];

  if (!customerName) return { success: false, error: "الاسم مطلوب." };
  if (!phone || phone.replace(/\D/g, "").length < 10)
    return { success: false, error: "رقم هاتف صحيح مطلوب." };
  if (email && !EMAIL_RE.test(email))
    return { success: false, error: "البريد الإلكتروني غير صحيح." };
  if (!governorate) return { success: false, error: "المحافظة مطلوبة." };
  if (!address) return { success: false, error: "العنوان مطلوب." };
  if (cartItems.length === 0) return { success: false, error: "السلة فاضية." };

  // Re-derive prices & names from the database — never trust the client.
  const ids = cartItems.map((it) => Number(it.id)).filter(Number.isFinite);
  if (ids.length === 0) return { success: false, error: "السلة فاضية." };

  const { rows: products } = await db.query(
    `SELECT id, name, price, in_stock FROM products WHERE id = ANY($1::int[])`,
    [ids]
  );
  const productById = new Map(products.map((p) => [p.id, p]));

  const items = [];
  for (const it of cartItems) {
    const product = productById.get(Number(it.id));
    if (!product || !product.in_stock) continue;
    const qty = Math.max(1, Math.min(50, Number(it.qty) || 1));
    items.push({ product_id: product.id, name: product.name, price: Number(product.price), qty });
  }

  if (items.length === 0) {
    return { success: false, error: "المنتجات دي مش متاحة دلوقتي، حدّثي السلة." };
  }

  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0);
  const settings = await getSettings();
  const shippingFee = Number(settings.shipping_fee || 0);
  const total = subtotal + shippingFee;
  const publicToken = crypto.randomUUID();

  const { rows } = await db.query(
    `INSERT INTO orders
      (public_token, customer_name, phone, email, governorate, address, notes, items, subtotal, shipping_fee, total)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
     RETURNING id, public_token, created_at`,
    [
      publicToken,
      customerName,
      phone,
      email || null,
      governorate,
      address,
      notes || null,
      JSON.stringify(items),
      subtotal,
      shippingFee,
      total,
    ]
  );

  const order = {
    id: rows[0].id,
    created_at: rows[0].created_at,
    customer_name: customerName,
    phone,
    email: email || null,
    governorate,
    address,
    notes,
    items,
    subtotal,
    shipping_fee: shippingFee,
    total,
  };

  const notifyEmail = settings.admin_notify_email;
  let adminSent = false;
  let customerSent = false;

  try {
    if (notifyEmail) {
      await sendAdminOrderEmail(order, notifyEmail);
      adminSent = true;
    }
  } catch (err) {
    console.error("Admin order email failed:", err.message);
  }

  try {
    if (order.email) {
      await sendCustomerOrderEmail(order);
      customerSent = true;
    }
  } catch (err) {
    console.error("Customer order email failed:", err.message);
  }

  if (adminSent || customerSent) {
    await db.query(
      "UPDATE orders SET admin_email_sent=$1, customer_email_sent=$2 WHERE id=$3",
      [adminSent, customerSent, order.id]
    );
  }

  return { success: true, token: rows[0].public_token };
}

export async function updateOrderStatus(id, status) {
  await requireAdmin();
  await ensureSchema();
  const allowed = ["جديد", "قيد التجهيز", "تم الشحن", "تم التسليم", "ملغي"];
  if (!allowed.includes(status)) return { success: false, error: "حالة غير صحيحة." };

  const db = getPool();
  await db.query("UPDATE orders SET status=$1 WHERE id=$2", [status, id]);
  return { success: true };
}
