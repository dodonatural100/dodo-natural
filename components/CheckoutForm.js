"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { placeOrder } from "@/lib/actions/orders";

const GOVERNORATES = [
  "القاهرة", "الجيزة", "الإسكندرية", "الدقهلية", "البحر الأحمر", "البحيرة",
  "الفيوم", "الغربية", "الإسماعيلية", "المنوفية", "المنيا", "القليوبية",
  "الوادي الجديد", "السويس", "أسوان", "أسيوط", "بني سويف", "بورسعيد",
  "دمياط", "الشرقية", "جنوب سيناء", "كفر الشيخ", "مطروح", "الأقصر",
  "قنا", "شمال سيناء", "سوهاج",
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
        setError(result.error || "حصل خطأ، حاولي تاني.");
        setPending(false);
        return;
      }
      clear();
      router.push(`/order/${result.token}`);
    } catch (err) {
      setError("حصل خطأ غير متوقع، حاولي تاني.");
      setPending(false);
    }
  }

  if (hydrated && items.length === 0) {
    return (
      <div className="empty-cart">
        <div className="empty-cart-emoji">🛍️</div>
        <h1>السلة فاضية</h1>
        <p>ضيفي منتجات للسلة الأول عشان تكملي الطلب.</p>
        <Link href="/products" className="btn btn-primary">تسوقي دلوقتي</Link>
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
            <label>الاسم الكامل</label>
            <input required value={form.customerName} onChange={(e) => update("customerName", e.target.value)} placeholder="اسمك بالكامل" />
          </div>
          <div className="form-row">
            <label>رقم الهاتف</label>
            <input required type="tel" dir="ltr" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="01xxxxxxxxx" />
          </div>
        </div>

        <div className="form-row">
          <label>البريد الإلكتروني <span className="hint">(اختياري، هنبعتلك نسخة من الفاتورة)</span></label>
          <input type="email" dir="ltr" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="example@email.com" />
        </div>

        <div className="form-row">
          <label>المحافظة</label>
          <select required value={form.governorate} onChange={(e) => update("governorate", e.target.value)}>
            <option value="" disabled>اختاري المحافظة</option>
            {GOVERNORATES.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>

        <div className="form-row">
          <label>العنوان بالتفصيل</label>
          <textarea required rows={3} value={form.address} onChange={(e) => update("address", e.target.value)} placeholder="المنطقة، الشارع، رقم العمارة، الدور، الشقة..." />
        </div>

        <div className="form-row">
          <label>ملاحظات <span className="hint">(اختياري)</span></label>
          <textarea rows={2} value={form.notes} onChange={(e) => update("notes", e.target.value)} placeholder="مثلاً: اتصلي قبل التوصيل" />
        </div>

        <button type="submit" className="btn btn-primary btn-block" disabled={pending}>
          {pending ? "جاري إرسال الطلب..." : "تأكيد الطلب"}
        </button>
      </form>

      <div className="order-summary-card">
        <h3>ملخص الطلب</h3>
        {items.map((it) => (
          <div className="summary-item" key={it.id}>
            <span>{it.name} × {it.qty}</span>
            <span>{(it.price * it.qty).toFixed(2)} ج.م</span>
          </div>
        ))}
        <div className="summary-row" style={{ marginTop: 10 }}>
          <span>الإجمالي الفرعي</span>
          <span>{subtotal.toFixed(2)} ج.م</span>
        </div>
        <div className="summary-row">
          <span>الشحن</span>
          <span>{shippingFee.toFixed(2)} ج.م</span>
        </div>
        <div className="summary-row total">
          <span>الإجمالي الكلي</span>
          <span>{total.toFixed(2)} ج.م</span>
        </div>
      </div>
    </div>
  );
}
