import Image from "next/image";

export default function Footer({ whatsapp }) {
  const waLink = whatsapp ? `https://wa.me/${whatsapp}` : "#";

  return (
    <footer className="site-footer" id="contact">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <Image src="/logo.png" alt="دودو ناتشورال" width={52} height={52} className="footer-logo" />
          <p>منتجات طبيعية للعناية بالشعر والبشرة</p>
        </div>
        <div className="footer-links">
          <h4>روابط سريعة</h4>
          <a href="/products">المنتجات</a>
          <a href="/#about">قصتنا</a>
          <a href="/#why">ليه دودو؟</a>
          <a href={waLink} target="_blank" rel="noopener noreferrer">تواصلي معنا</a>
        </div>
        <div className="footer-social">
          <h4>تابعينا</h4>
          <div className="social-icons">
            <a href="#" aria-label="فيسبوك" target="_blank" rel="noopener noreferrer">f</a>
            <a href="#" aria-label="انستجرام" target="_blank" rel="noopener noreferrer">◎</a>
            <a href={waLink} aria-label="واتساب" target="_blank" rel="noopener noreferrer">w</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">© {new Date().getFullYear()} Dodo Natural — جميع الحقوق محفوظة</div>
    </footer>
  );
}
