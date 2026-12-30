"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import { NAV_STRUCTURE } from "@/lib/categories";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const { count } = useCart();

  function closeAll() {
    setOpen(false);
    setMobileExpanded(null);
  }

  return (
    <header className="site-header" aria-label="Main navigation">
      <div className="wrap header-inner">
        <Link href="/" className="brand" onClick={closeAll}>
         <Image
            src="/official-logo-no-name.svg"
            alt="Dodo Natural"
            width={54}
            height={54}
            className="brand-logo"
            priority
          />
          <span className="brand-name">Dodo Natural</span>
        </Link>

        <nav id="primary-navigation" className={`main-nav ${open ? "open" : ""}`}>
          {NAV_STRUCTURE.map((section) => (
            <div className="nav-dropdown" key={section.key}>
              <button
                className="nav-dropdown-trigger"
                aria-expanded={mobileExpanded === section.key}
                aria-haspopup="true"
                onClick={() => setMobileExpanded((cur) => (cur === section.key ? null : section.key))}
              >
                {section.label}
                <span className="nav-caret">▾</span>
              </button>
              <div className={`nav-dropdown-menu ${mobileExpanded === section.key ? "mobile-open" : ""}`}>
                {section.subcategories.map((sub) => (
                  <Link key={sub.key} href={`/products?category=${sub.key}`} onClick={closeAll}>
                    {sub.label}
                  </Link>
                ))}
                <Link href={`/products?section=${section.key}`} onClick={closeAll} className="nav-dropdown-viewall">
                  View all {section.label} · عرض الكل
                </Link>
              </div>
            </div>
          ))}
          <Link href="/products" onClick={closeAll}>Shop All <span lang="ar" dir="rtl">كل المنتجات</span></Link>
          <Link href="/#about" onClick={closeAll}>About <span lang="ar" dir="rtl">عنّا</span></Link>
          <Link href="/#contact" onClick={closeAll}>Contact <span lang="ar" dir="rtl">تواصل</span></Link>
        </nav>

        <div className="header-actions">
          <Link href="/cart" className="cart-link" aria-label="Cart">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1.4" fill="currentColor" stroke="none" />
              <circle cx="18" cy="21" r="1.4" fill="currentColor" stroke="none" />
              <path d="M2.5 3h2l2.2 11.6a2 2 0 0 0 2 1.65h7.9a2 2 0 0 0 2-1.6L20.5 7H6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>
          <button className="nav-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen((v) => !v)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  );
}
