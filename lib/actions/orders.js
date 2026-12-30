"use server";

import crypto from "crypto";
import { getPool, ensureSchema, getSettings, getPublicProducts } from "@/lib/db";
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

  if (!customerName) return { success: false, error: "Name is required." };
  if (!phone || phone.replace(/\D/g, "").length < 10)
    return { success: false, error: "A valid phone number is required." };
  if (email && !EMAIL_RE.test(email))
    return { success: false, error: "Invalid email address." };
  if (!governorate) return { success: false, error: "Governorate is required." };
  if (!address) return { success: false, error: "Address is required." };
  if (cartItems.length === 0) return { success: false, error: "Your cart is empty." };
  if (cartItems.length > 20) return { success: false, error: "Too many different products in one order." };
  if (customerName.length > 120 || phone.length > 30 || email.length > 254 || governorate.length > 100 || address.length > 500 || notes.length > 1000) {
    return { success: false, error: "One or more fields are too long. Please review your details." };
  }

  // Re-derive prices & names from the public collection — never trust the client.
  const ids = cartItems.map((it) => Number(it.id)).filter((id) => Number.isInteger(id) && id > 0);
  if (ids.length === 0 || ids.length !== cartItems.length || new Set(ids).size !== ids.length) {
    return { success: false, error: "Please refresh your cart and try again." };
  }
  const products = await getPublicProducts();
  const productById = new Map(products.map((p) => [p.id, p]));

  const items = [];
  for (const it of cartItems) {
    const product = productById.get(Number(it.id));
    // Never silently drop unavailable cart lines: the customer must confirm
    // the revised cart before an order can be placed.
    if (!product || !product.in_stock) {
      return { success: false, error: "One or more products in your cart are no longer available. Please review your cart." };
    }
    const requestedQty = Number(it.qty);
    if (!Number.isInteger(requestedQty) || requestedQty < 1 || requestedQty > 50) {
      return { success: false, error: "Please check the quantity in your cart." };
    }
    const qty = requestedQty;
    items.push({ product_id: product.id, name: product.name, price: Number(product.price), qty });
  }

  if (items.length === 0) {
    return { success: false, error: "These products are no longer available — please update your cart." };
  }

  const subtotal = items.reduce((sum, it) => sum + it.price * it.qty, 0);
  const settings = await getSettings();
  const shippingFee = Number(settings.shipping_fee || 0);
  if (!Number.isFinite(shippingFee) || shippingFee < 0) {
    return { success: false, error: "Shipping is temporarily unavailable. Please contact us on WhatsApp." };
  }
  const total = subtotal + shippingFee;
  const publicToken = crypto.randomUUID();

  const { rows } = await db.query(
    `INSERT INTO orders
      (public_token, customer_name, phone, email, governorate, address, notes, items, subtotal, shipping_fee, total, status)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)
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
      "New",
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
  const allowed = ["New", "Processing", "Shipped", "Delivered", "Cancelled"];
  if (!allowed.includes(status)) return { success: false, error: "Invalid status." };

  const db = getPool();
  await db.query("UPDATE orders SET status=$1 WHERE id=$2", [status, id]);
  return { success: true };
}

export async function resendCustomerEmail(orderId) {
  await requireAdmin();
  await ensureSchema();
  const db = getPool();
  const { rows } = await db.query("SELECT * FROM orders WHERE id=$1", [orderId]);
  const order = rows[0];
  if (!order) return { success: false, error: "Order not found." };
  if (!order.email) return { success: false, error: "No email address on file for this order." };

  try {
    await sendCustomerOrderEmail(order);
    await db.query("UPDATE orders SET customer_email_sent=true WHERE id=$1", [orderId]);
    return { success: true };
  } catch (err) {
    return { success: false, error: "Send failed: " + err.message };
  }
}
