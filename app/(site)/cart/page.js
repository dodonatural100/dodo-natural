"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart-context";


export default function CartPage() {
  const { items, removeItem, updateQty, subtotal, hydrated } = useCart();

  if (hydrated && items.length === 0) {
    return (
      <div className="wrap">
        <div className="empty-cart">
          <h1>Your Cart is Empty <span lang="ar" dir="rtl">سلتك فارغة</span></h1>
          <p>You haven&apos;t added any products yet. <span lang="ar" dir="rtl">لم تضف أي منتجات إلى سلتك بعد.</span></p>
          <Link href="/products" className="btn btn-primary">Shop Now · تسوّق الآن</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap">
      <div className="page-hero" style={{ textAlign: "left" }}>
        <h1>Your Cart <span lang="ar" dir="rtl">سلة التسوق</span></h1>
      </div>

      <div className="cart-layout">
        <div className="cart-list">
          {items.map((it) => (
            <div className="cart-item" key={it.id}>
              <div className="cart-item-media">
                {it.image_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={it.image_url} alt={it.name} />
                )}
              </div>
              <div className="cart-item-info">
                <h4>{it.name}</h4>
                <div className="cart-item-price">EGP {it.price.toFixed(2)} × {it.qty}</div>
              </div>
              <div className="cart-item-actions">
                <div className="qty-stepper">
                  <button onClick={() => updateQty(it.id, it.qty - 1)} aria-label="Decrease">−</button>
                  <span>{it.qty}</span>
                  <button onClick={() => updateQty(it.id, it.qty + 1)} aria-label="Increase">+</button>
                </div>
                <button className="remove-btn" onClick={() => removeItem(it.id)}>Remove · إزالة</button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary <span lang="ar" dir="rtl">ملخص الطلب</span></h3>
          <div className="summary-row">
            <span>Subtotal <small lang="ar" dir="rtl">المجموع الفرعي</small></span>
            <span>EGP {subtotal.toFixed(2)}</span>
          </div>
          <p style={{ fontSize: ".8rem", margin: "6px 0 16px" }}>Shipping will be calculated at checkout. <span lang="ar" dir="rtl">سيتم احتساب الشحن عند إتمام الطلب.</span></p>
          <Link href="/checkout" className="btn btn-primary btn-block">Proceed to Checkout · إتمام الطلب</Link>
        </div>
      </div>
    </div>
  );
}
