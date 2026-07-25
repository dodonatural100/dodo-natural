"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { logoutAdmin } from "@/lib/actions/adminAuth";

const NAV = [
  { href: "/admin/orders", label: "الطلبات", icon: "🧾" },
  { href: "/admin/products", label: "المنتجات", icon: "🌿" },
  { href: "/admin/settings", label: "الإعدادات", icon: "⚙️" },
];

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    await logoutAdmin();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <Image src="/logo.png" alt="دودو ناتشورال" width={40} height={40} />
          <span>لوحة التحكم</span>
        </div>
        <nav className="admin-nav">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname?.startsWith(item.href) ? "active" : ""}
            >
              <span className="admin-nav-icon">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <Link href="/" target="_blank" className="view-site-link">↗ عرض الموقع</Link>
          <button onClick={handleLogout} className="logout-btn">تسجيل الخروج</button>
        </div>
      </aside>
      <main className="admin-content">{children}</main>
    </div>
  );
}
