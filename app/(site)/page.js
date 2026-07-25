import Link from "next/link";
import Image from "next/image";
import { getProducts, getSettings } from "@/lib/db";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [products, settings] = await Promise.all([getProducts({ limit: 6 }), getSettings()]);
  const waLink = `https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(
    "أهلاً، عايزة أسأل عن منتجات دودو ناتشورال"
  )}`;

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="hero" id="top">
        <svg className="hero-swirl" viewBox="0 0 600 300" fill="none" aria-hidden="true">
          <path d="M300 260 C300 150, 250 40, 170 30 C120 24, 100 60, 130 80 C155 97, 180 75, 160 55" stroke="url(#swirlGrad)" strokeWidth="3" strokeLinecap="round" />
          <path d="M300 260 C300 150, 350 40, 430 30 C480 24, 500 60, 470 80 C445 97, 420 75, 440 55" stroke="url(#swirlGrad)" strokeWidth="3" strokeLinecap="round" />
          <defs>
            <linearGradient id="swirlGrad" x1="0" y1="0" x2="600" y2="0">
              <stop offset="0" stopColor="#C81E70" />
              <stop offset="1" stopColor="#E97A1F" />
            </linearGradient>
          </defs>
        </svg>
        <div className="hero-inner">
          <p className="eyebrow">طبيعي ١٠٠٪ • بدون كيماويات</p>
          <h1 className="hero-title">جمالك يبدأ من <span className="grad-text">الطبيعة</span></h1>
          <p className="hero-sub">منتجات دودو ناتشورال للعناية بالشعر والبشرة، مصنوعة بعناية من زيوت وخلاصات طبيعية خالصة، عشان بشرتك وشعرك يستاهلوا الأحسن.</p>
          <div className="hero-actions">
            <Link href="/products" className="btn btn-primary">اكتشفي المنتجات</Link>
            <a href={waLink} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.35 5.08L2 22l5.05-1.32A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.7 0-3.3-.47-4.66-1.29l-.33-.2-3 .78.8-2.92-.21-.3A7.94 7.94 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8zm4.4-5.6c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.43-.58 1.63-1.15.2-.56.2-1.04.14-1.15-.06-.1-.22-.16-.46-.28z" /></svg>
              اطلبي واتساب
            </a>
          </div>
        </div>
      </section>

      {/* ===== Trust strip ===== */}
      <section className="trust">
        <div className="trust-inner">
          <div className="trust-item"><span>🌿</span>مكونات طبيعية خالصة</div>
          <div className="trust-item"><span>🧪</span>بدون بارابين أو كبريتات</div>
          <div className="trust-item"><span>✋</span>صناعة يدوية بعناية</div>
          <div className="trust-item"><span>🚚</span>توصيل لكل المحافظات</div>
        </div>
      </section>

      {/* ===== Featured products ===== */}
      <section className="section" id="products">
        <div className="wrap">
          <p className="eyebrow center">تشكيلتنا</p>
          <h2 className="section-title center">منتجات دودو ناتشورال</h2>
          <div className="section-divider" aria-hidden="true">
            <svg viewBox="0 0 200 20"><path d="M0 10 C50 -5, 150 25, 200 10" stroke="url(#dividerGrad)" strokeWidth="2" fill="none" /><defs><linearGradient id="dividerGrad" x1="0" x2="200"><stop offset="0" stopColor="#C81E70" /><stop offset="1" stopColor="#E97A1F" /></linearGradient></defs></svg>
          </div>

          {products.length === 0 ? (
            <p className="empty-note">هنضيف المنتجات قريب.</p>
          ) : (
            <div className="product-grid">
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}

          <div style={{ textAlign: "center", marginTop: 40 }}>
            <Link href="/products" className="btn btn-outline">تصفحي كل المنتجات</Link>
          </div>
        </div>
      </section>

      {/* ===== About ===== */}
      <section className="section about" id="about">
        <div className="wrap about-inner">
          <div className="about-media">
            <div className="about-blob"></div>
            <Image src="/logo.png" alt="دودو ناتشورال" width={200} height={200} className="about-logo" />
          </div>
          <div className="about-copy">
            <p className="eyebrow">قصتنا</p>
            <h2 className="section-title">ليه دودو ناتشورال؟</h2>
            <p>بدأنا دودو ناتشورال من إيماننا إن الطبيعة بتدينا كل حاجة محتاجينها لبشرة وشعر صحي وجميل. كل منتج بنصنعه بنختار مكوناته بعناية، من زيوت نباتية نقية وخلاصات أعشاب طبيعية، من غير أي إضافات كيميائية أو مواد حافظة ضارة.</p>
            <p>هدفنا إننا نوصلك أفضل نسخة من نفسك، بطريقة طبيعية وآمنة، مع الاهتمام بأدق التفاصيل من أول اختيار المكون لحد وصول المنتج لبيتك.</p>
            <Link href="/products" className="btn btn-outline">تسوقي دلوقتي</Link>
          </div>
        </div>
      </section>

      {/* ===== Why us ===== */}
      <section className="section why" id="why">
        <div className="wrap">
          <p className="eyebrow center">التزامنا</p>
          <h2 className="section-title center">فرق دودو ناتشورال</h2>
          <div className="section-divider" aria-hidden="true">
            <svg viewBox="0 0 200 20"><path d="M0 10 C50 -5, 150 25, 200 10" stroke="url(#dividerGrad2)" strokeWidth="2" fill="none" /><defs><linearGradient id="dividerGrad2" x1="0" x2="200"><stop offset="0" stopColor="#C81E70" /><stop offset="1" stopColor="#E97A1F" /></linearGradient></defs></svg>
          </div>
          <div className="why-grid">
            <div className="why-card">
              <div className="why-icon">🌱</div>
              <h3>مكونات نقية</h3>
              <p>كل مكون بنستخدمه بنختاره بعناية من مصادر طبيعية موثوقة، من غير حشو أو بدائل صناعية.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">🧴</div>
              <h3>وصفات مدروسة</h3>
              <p>تركيباتنا بتتظبط بعناية لتناسب أنواع البشرة والشعر المختلفة، وبنطورها باستمرار.</p>
            </div>
            <div className="why-card">
              <div className="why-icon">💚</div>
              <h3>رعاية حقيقية</h3>
              <p>بنرد على استفساراتك ونساعدك تختاري المنتج المناسب لاحتياجك، مش مجرد بيع.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Testimonials ===== */}
      <section className="section testimonials">
        <div className="wrap">
          <p className="eyebrow center">آراء العملاء</p>
          <h2 className="section-title center">تجارب حقيقية</h2>
          <div className="testi-grid">
            <blockquote className="testi-card">
              <p>&ldquo;زيت الشعر غيرلي حياتي، شعري بقى أنعم وأقوى من بعد أول شهر استخدام.&rdquo;</p>
              <cite>— سارة م.</cite>
            </blockquote>
            <blockquote className="testi-card">
              <p>&ldquo;كريم الترطيب خفيف وبيتمتص بسرعة، وريحته حلوة جدًا وطبيعية.&rdquo;</p>
              <cite>— منة ع.</cite>
            </blockquote>
            <blockquote className="testi-card">
              <p>&ldquo;التعامل محترم والتوصيل سريع، والمنتجات فعلاً فرق معايا.&rdquo;</p>
              <cite>— ياسمين ك.</cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-band">
        <div className="wrap cta-inner">
          <h2>جاهزة تبدئي رحلتك مع الطبيعة؟</h2>
          <p>تواصلي معانا دلوقتي وهنساعدك تختاري المنتج المناسب ليكي.</p>
          <a href={waLink} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.35 5.08L2 22l5.05-1.32A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.7 0-3.3-.47-4.66-1.29l-.33-.2-3 .78.8-2.92-.21-.3A7.94 7.94 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8zm4.4-5.6c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.43-.58 1.63-1.15.2-.56.2-1.04.14-1.15-.06-.1-.22-.16-.46-.28z" /></svg>
            كلمينا على واتساب
          </a>
        </div>
      </section>
    </>
  );
}
