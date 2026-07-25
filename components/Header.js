"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image src="/logo.png" alt="دودو ناتشورال" width={58} height={58} className="brand-logo" priority />
        </Link>

        <nav className={`main-nav ${open ? "open" : ""}`}>
          <Link href="/products" onClick={() => setOpen(false)}>المنتجات</Link>
          <Link href="/#about" onClick={() => setOpen(false)}>قصتنا</Link>
          <Link href="/#why" onClick={() => setOpen(false)}>ليه دودو؟</Link>
          <Link href="/#contact" onClick={() => setOpen(false)}>تواصلي معنا</Link>
        </nav>

        <div className="header-actions">
          <Link href="/cart" className="cart-link" aria-label="السلة">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1.4" fill="currentColor" stroke="none" />
              <circle cx="18" cy="21" r="1.4" fill="currentColor" stroke="none" />
              <path d="M2.5 3h2l2.2 11.6a2 2 0 0 0 2 1.65h7.9a2 2 0 0 0 2-1.6L20.5 7H6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>
          <button className="nav-toggle" aria-label="فتح القائمة" onClick={() => setOpen((v) => !v)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
