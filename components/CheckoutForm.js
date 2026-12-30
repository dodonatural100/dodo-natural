"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { placeOrder } from "@/lib/actions/orders";

const GOVERNORATES = [
  "Cairo", "Giza", "Alexandria", "Dakahlia", "Red Sea", "Beheira",
  "Fayoum", "Gharbia", "Ismailia", "Monufia", "Minya", "Qalyubia",
  "New Valley", "Suez", "Aswan", "Assiut", "Beni Suef", "Port Said",
  "Damietta", "Sharqia", "South Sinai", "Kafr El Sheikh", "Matrouh",
  "Luxor", "Qena", "North Sinai", "Sohag",
];

export default function CheckoutForm({ shippingFee }) {
  const { items, subtotal, clear, hydrated } = useCart();
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    customerName: "",
    phone: "",
    email: "",
    governorate: "",
    address: "",
    notes: "",
  });

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setPending(true);
    try {
      const result = await placeOrder({
        ...form,
        items: items.map((it) => ({ id: it.id, qty: it.qty })),
      });
      if (!result.success) {
        setError(result.error || "Something went wrong, please try again.");
        setPending(false);
        return;
      }
      clear();
      router.push(`/order/${result.token}`);
    } catch (err) {
      setError("Unexpected error, please try again.");
      setPending(false);
    }
  }

  if (hydrated && items.length === 0) {
    return (
      <div className="empty-cart">
        <h1>Your Cart is Empty <span lang="ar" dir="rtl">سلتك فارغة</span></h1>
        <p>Add some products to your cart before checking out. <span lang="ar" dir="rtl">أضف منتجات إلى سلتك أولًا.</span></p>
        <Link href="/products" className="btn btn-primary">Shop Now · تسوّق الآن</Link>
      </div>
    );
  }

  const total = subtotal + shippingFee;

  return (
    <div className="checkout-layout">
      <form className="checkout-form" onSubmit={handleSubmit}>
        {error && <div className="form-error">{error}</div>}

        <div className="form-grid-2">
          <div className="form-row">
            <label>Full Name <span lang="ar" dir="rtl">الاسم بالكامل</span></label>
            <input required value={form.customerName} onChange={(e) => update("customerName", e.target.value)} placeholder="Your full name" />
          </div>
          <div className="form-row">
            <label>Phone Number <span lang="ar" dir="rtl">رقم الهاتف</span></label>
            <input required type="tel" dir="ltr" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="01xxxxxxxxx" />
          </div>
        </div>

        <div className="form-row">
          <label>Email <span lang="ar" dir="rtl">البريد الإلكتروني</span> <span className="hint">(optional — we&apos;ll send you a copy of your invoice · اختياري لإرسال الفاتورة)</span></label>
          <input type="email" dir="ltr" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="example@email.com" />
        </div>

        <div className="form-row">
          <label>Governorate <span lang="ar" dir="rtl">المحافظة</span></label>
          <select required value={form.governorate} onChange={(e) => update("governorate", e.target.value)}>
            <option value="" disabled>Select your governorate · اختر المحافظة</option>
            {GOVERNORATES.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>

        <div className="form-row">
          <label>Full Address <span lang="ar" dir="rtl">العنوان بالتفصيل</span></label>
          <textarea required rows={3} value={form.address} onChange={(e) => update("address", e.target.value)} placeholder="Area, street, building number, floor, apartment..." />
        </div>

        <div className="form-row">
          <label>Notes <span lang="ar" dir="rtl">ملاحظات</span> <span className="hint">(optional · اختياري)</span></label>
          <textarea rows={2} value={form.notes} onChange={(e) => update("notes", e.target.value)} placeholder="e.g. Call before delivery" />
        </div>

        <button type="submit" className="btn btn-primary btn-block" disabled={pending}>
          {pending ? "Placing your order... · جارٍ إرسال الطلب" : "Confirm Order · تأكيد الطلب"}
        </button>
      </form>

      <div className="order-summary-card">
        <h3>Order Summary <span lang="ar" dir="rtl">ملخص الطلب</span></h3>
        {items.map((it) => (
          <div className="summary-item" key={it.id}>
            <span>{it.name} × {it.qty}</span>
            <span>EGP {(it.price * it.qty).toFixed(2)}</span>
          </div>
        ))}
        <div className="summary-row" style={{ marginTop: 10 }}>
          <span>Subtotal <small lang="ar" dir="rtl">المجموع الفرعي</small></span>
          <span>EGP {subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-row">
          <span>Shipping <small lang="ar" dir="rtl">الشحن</small></span>
          <span>EGP {shippingFee.toFixed(2)}</span>
        </div>
        <div className="summary-row total">
          <span>Total <small lang="ar" dir="rtl">الإجمالي</small></span>
          <span>EGP {total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
