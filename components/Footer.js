import Image from "next/image";
import { SOCIAL_LINKS } from "@/lib/social";
import { NAV_STRUCTURE } from "@/lib/categories";

export default function Footer({ whatsapp }) {
  const waLink = whatsapp ? `https://wa.me/${whatsapp}` : "#";

  return (
    <footer className="site-footer" id="contact">
      <div className="footer-topline" aria-hidden="true"><span>DODO NATURAL</span><span>SMALL BATCHES · CRAFTED WITH CARE</span></div>
      <div className="wrap footer-inner">
        <div className="footer-brand">
           <Image
            src="/official logo copy.svg"
            alt="Dodo Natural"
            width={52}
            height={52}
            className="footer-logo"
          />
          <p>Thoughtful hair &amp; skin care, made with care. <span lang="ar" dir="rtl">عناية بالشعر والبشرة بتفاصيل مدروسة.</span></p>
          <span className="footer-tagline">Small batches, crafted with care <span lang="ar" dir="rtl">دفعات صغيرة، بعناية في كل تفصيلة</span></span>
        </div>
        <div className="footer-links">
          <h4>Shop <span lang="ar" dir="rtl">تسوّق</span></h4>
          {NAV_STRUCTURE.map((section) => (
            <a key={section.key} href={`/products?section=${section.key}`}>{section.label}</a>
          ))}
        </div>
        <div className="footer-links">
          <h4>Company <span lang="ar" dir="rtl">عن البراند</span></h4>
          <a href="/#about">Our Story · حكايتنا</a>
          <a href="/#why">Why Dodo · ليه دودو</a>
          <a href={waLink} target="_blank" rel="noopener noreferrer">Contact Us · تواصل معنا</a>
        </div>
        <div className="footer-social">
          <h4>Follow Us <span lang="ar" dir="rtl">تابعنا</span></h4>
          <div className="social-icons">
            <a href={SOCIAL_LINKS.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M13.5 21v-7.7h2.6l.4-3h-3v-1.9c0-.87.24-1.46 1.5-1.46h1.6V4.2c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.9 1.42-3.9 4V10.3H7.8v3h2.6V21h3.1z" />
              </svg>
            </a>
            <a href={SOCIAL_LINKS.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href={waLink} aria-label="WhatsApp" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.35 5.08L2 22l5.05-1.32A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.7 0-3.3-.47-4.66-1.29l-.33-.2-3 .78.8-2.92-.21-.3A7.94 7.94 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8zm4.4-5.6c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.43-.58 1.63-1.15.2-.56.2-1.04.14-1.15-.06-.1-.22-.16-.46-.28z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Dodo Natural — All rights reserved.</span><span lang="ar" dir="rtl">جميع الحقوق محفوظة لدودو ناتشورال</span></div>
    </footer>
  );
}
