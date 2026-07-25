"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export default function CartPage() {
  const { items, removeItem, updateQty, subtotal, hydrated } = useCart();

  if (hydrated && items.length === 0) {
    return (
      <div className="wrap">
        <div className="empty-cart">
          <div className="empty-cart-emoji">🛍️</div>
          <h1>السلة فاضية</h1>
          <p>لسه ما ضفتيش أي منتج للسلة.</p>
          <Link href="/products" className="btn btn-primary">تسوقي دلوقتي</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap">
      <div className="page-hero" style={{ textAlign: "right" }}>
        <h1>سلة المشتريات</h1>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {items.map((it) => (
            <div className="cart-item" key={it.id}>
              <div className="cart-item-media">
                {it.image_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.image_url} alt={it.name} />
                ) : (
                  <span>🌿</span>
                )}
              </div>
              <div className="cart-item-info">
                <h4>{it.name}</h4>
                <div className="cart-item-price">{it.price.toFixed(2)} ج.م × {it.qty}</div>
              </div>
              <div className="cart-item-actions">
                <div className="qty-stepper">
                  <button onClick={() => updateQty(it.id, it.qty - 1)} aria-label="تقليل">−</button>
                  <span>{it.qty}</span>
                  <button onClick={() => updateQty(it.id, it.qty + 1)} aria-label="زيادة">+</button>
                </div>
                <button className="remove-btn" onClick={() => removeItem(it.id)}>حذف</button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>ملخص الطلب</h3>
          <div className="summary-row">
            <span>الإجمالي الفرعي</span>
            <span>{subtotal.toFixed(2)} ج.م</span>
          </div>
          <p style={{ fontSize: ".8rem", margin: "6px 0 16px" }}>هيتم حساب رسوم الشحن في صفحة إتمام الطلب.</p>
          <Link href="/checkout" className="btn btn-primary btn-block">متابعة الشراء</Link>
        </div>
      </div>
    </div>
  );
}
