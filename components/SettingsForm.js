"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateSettings } from "@/lib/actions/settings";

export default function SettingsForm({ settings }) {
  const router = useRouter();
  const [form, setForm] = useState({
    whatsapp_number: settings.whatsapp_number || "",
    shipping_fee: settings.shipping_fee || "0",
    admin_notify_email: settings.admin_notify_email || "",
    store_name: settings.store_name || "Dodo Natural",
  });
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaved(false);
    setPending(true);
    const result = await updateSettings(form);
    setPending(false);
    if (!result.success) {
      setError(result.error || "حصل خطأ، حاولي تاني.");
      return;
    }
    setSaved(true);
    router.refresh();
    setTimeout(() => setSaved(false), 2500);
  }

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      {error && <div className="form-error">{error}</div>}
      {saved && <div className="success-note">تم حفظ الإعدادات ✓</div>}

      <div className="form-row">
        <label>اسم المتجر</label>
        <input value={form.store_name} onChange={(e) => update("store_name", e.target.value)} />
      </div>

      <div className="form-row">
        <label>رقم الواتساب <span className="hint">(بصيغة دولية بدون + — مثال: 201026439597)</span></label>
        <input dir="ltr" value={form.whatsapp_number} onChange={(e) => update("whatsapp_number", e.target.value)} />
      </div>

      <div className="form-row">
        <label>رسوم الشحن (ج.م) <span className="hint">تظهر كخانة منفصلة في كل فاتورة</span></label>
        <input type="number" step="0.01" min="0" value={form.shipping_fee} onChange={(e) => update("shipping_fee", e.target.value)} />
      </div>

      <div className="form-row">
        <label>الإيميل اللي بيوصله إشعار الطلبات</label>
        <input type="email" dir="ltr" value={form.admin_notify_email} onChange={(e) => update("admin_notify_email", e.target.value)} placeholder="Dodonatural100@gmail.com" />
      </div>

      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? "جاري الحفظ..." : "حفظ الإعدادات"}
      </button>
    </form>
  );
}
