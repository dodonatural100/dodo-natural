"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { logoutAdmin } from "@/lib/actions/adminAuth";

const NAV = [
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/images", label: "Site Images" },
  { href: "/admin/settings", label: "Settings" },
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
          <Image
          src="/official-logo-no-name.svg"
          alt="Dodo Natural"
          width={40}
          height={40}
/>
          <span>Admin Panel</span>
        </div>
        <nav className="admin-nav">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={pathname?.startsWith(item.href) ? "active" : ""}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <Link href="/" target="_blank" className="view-site-link">View Site</Link>
          <button onClick={handleLogout} className="logout-btn">Log Out</button>
        </div>
      </aside>
      <main className="admin-content">{children}</main>
    </div>
  );
}
