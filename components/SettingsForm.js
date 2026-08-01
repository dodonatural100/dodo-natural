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
    topbar_text: settings.topbar_text || "Free shipping across Egypt on orders over EGP 500",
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
    try {
      const result = await updateSettings(form);
      if (!result.success) {
        setError(result.error || "Something went wrong, please try again.");
        return;
      }
      setSaved(true);
      router.refresh();
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err.message || "Something went wrong, please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="admin-form" onSubmit={handleSubmit}>
      {error && <div className="form-error">{error}</div>}
      {saved && <div className="success-note">Settings saved</div>}

      <div className="form-row">
        <label>Store Name</label>
        <input value={form.store_name} onChange={(e) => update("store_name", e.target.value)} />
      </div>

      <div className="form-row">
        <label>Top Banner Text <span className="hint">the strip shown above the header on every page</span></label>
        <input value={form.topbar_text} onChange={(e) => update("topbar_text", e.target.value)} placeholder="Free shipping across Egypt on orders over EGP 500" />
      </div>

      <div className="form-row">
        <label>WhatsApp Number <span className="hint">(international format, no + — e.g. 201026439597)</span></label>
        <input dir="ltr" value={form.whatsapp_number} onChange={(e) => update("whatsapp_number", e.target.value)} />
      </div>

      <div className="form-row">
        <label>Shipping Fee (EGP) <span className="hint">shown as a separate line on every invoice</span></label>
        <input type="number" step="0.01" min="0" value={form.shipping_fee} onChange={(e) => update("shipping_fee", e.target.value)} />
      </div>

      <div className="form-row">
        <label>Order Notification Email</label>
        <input type="email" dir="ltr" value={form.admin_notify_email} onChange={(e) => update("admin_notify_email", e.target.value)} placeholder="Dodonatural100@gmail.com" />
      </div>

      <button type="submit" className="btn btn-primary" disabled={pending}>
        {pending ? "Saving..." : "Save Settings"}
      </button>
    </form>
  );
}
