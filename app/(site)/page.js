import Link from "next/link";
import Image from "next/image";
import { getPublicProducts, getSettings } from "@/lib/db";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Keep the homepage intentionally edited: a compact collection feels curated,
  // and new products can be added through the existing admin without placeholders.
  const [products, settings] = await Promise.all([getPublicProducts(), getSettings()]);
  const waLink = `https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(
    "Hello Dodo Natural, I would like to ask about your products.\nمرحبًا دودو ناتشورال، أود الاستفسار عن منتجاتكم."
  )}`;

  return (
    <>
      <section className="quiet-hero" id="top">
        <div className="quiet-hero-art">
          {/* The hero can be an admin-uploaded Vercel Blob URL, so use a plain img
              instead of Next Image's hostname allowlist. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={settings.hero_image || "/hero-banner.jpg"}
            alt="Botanical illustration in Dodo Natural's warm neutral palette"
            className="quiet-hero-image"
          />
          <div className="quiet-hero-mark">
            <Image
            src="/official-logo-no-name.svg"
            alt="Dodo Natural"
            width={104}
            height={104}
/>
          </div>
        </div>
        <div className="quiet-hero-copy">
          <p className="eyebrow">Small batches, crafted with care</p>
          <h1>Care, made<br /><em>thoughtfully.</em></h1>
          <p className="quiet-hero-ar" lang="ar" dir="rtl">عناية بتفاصيل تستحق الاهتمام.</p>
          <p className="quiet-hero-description">
            Thoughtful hair and skin care, made in small batches.
            <span lang="ar" dir="rtl"> منتجات للعناية بالشعر والبشرة، تُحضّر بعناية وفي دفعات صغيرة.</span>
          </p>
          <div className="hero-actions quiet-hero-actions">
            <Link href="/products" className="btn btn-primary">Explore the collection <span aria-hidden="true">↗</span></Link>
            <Link href="/#about" className="quiet-text-link">Our approach <span lang="ar" dir="rtl">طريقتنا</span></Link>
          </div>
          <p className="quiet-hero-note">DODO NATURAL <span>·</span> EVERYDAY CARE, CONSIDERED</p>
        </div>
      </section>

      <section className="collection-section section" id="products">
        <div className="wrap">
          <div className="collection-heading">
            <div>
              <p className="eyebrow">The collection <span lang="ar" dir="rtl">· مجموعتنا</span></p>
              <h2 className="section-title">A considered few.</h2>
              <p className="collection-ar" lang="ar" dir="rtl">اختيارات مختارة بعناية لروتينك اليومي.</p>
            </div>
            <p className="collection-intro">Discover our current edit of hair and skin essentials. <span lang="ar" dir="rtl">اكتشفي المنتجات المتاحة حاليًا للعناية بالشعر والبشرة.</span></p>
          </div>

          {products.length === 0 ? (
            <div className="collection-empty">
              <p className="eyebrow">Coming soon <span lang="ar" dir="rtl">· قريبًا</span></p>
              <h3>Our collection is being prepared.</h3>
              <p lang="ar" dir="rtl">نعمل على تجهيز مجموعتنا. تواصلي معنا لمعرفة المتاح.</p>
              <a href={waLink} className="btn btn-outline" target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a>
            </div>
          ) : (
            <div className={`product-grid collection-grid count-${products.length}`}>
              {products.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          )}
          <div className="collection-bottom">
            <Link href="/products" className="btn btn-outline">View the collection <span lang="ar" dir="rtl">عرض المنتجات</span></Link>
            <span>Made with care. Chosen with intention. <span lang="ar" dir="rtl">عناية في كل تفصيلة.</span></span>
          </div>
        </div>
      </section>

      <section className="brand-story section" id="about">
        <div className="wrap brand-story-inner">
          <div className="brand-story-symbol">
            <Image
            src="/official-logo-no-name.svg"
            alt="Dodo Natural botanical logo"
            width={190}
            height={190}
/>
            <span>BE NATURAL · BE YOU</span>
          </div>
          <div className="brand-story-copy">
            <p className="eyebrow">A little about us <span lang="ar" dir="rtl">· حكايتنا</span></p>
            <h2 className="section-title">Less noise.<br /><em>More thoughtful care.</em></h2>
            <p>At Dodo Natural, we believe everyday care should feel simple, considered, and personal. We focus on thoughtful formulas, useful products, and the small details that make a routine your own.</p>
            <p lang="ar" dir="rtl">في دودو ناتشورال، بنؤمن إن العناية اليومية لازم تكون بسيطة ومدروسة وقريبة من احتياجاتك. بنهتم بتركيبات منتجاتنا، وفايدتها، والتفاصيل الصغيرة اللي بتفرق في روتينك.</p>
          </div>
        </div>
      </section>

      <section className="promise-section section" id="why">
        <div className="wrap">
          <div className="promise-heading">
            <p className="eyebrow">The Dodo approach <span lang="ar" dir="rtl">· أسلوبنا</span></p>
            <h2 className="section-title">Small details make<br />a meaningful difference.</h2>
          </div>
          <div className="promise-grid">
            <article><span>01</span><h3>Thoughtful choices</h3><p>Products selected and developed with care. <span lang="ar" dir="rtl">اختيارات ومنتجات بنهتم بتفاصيلها.</span></p></article>
            <article><span>02</span><h3>Small-batch care</h3><p>A personal approach, with attention to every batch. <span lang="ar" dir="rtl">اهتمام بالتفاصيل في كل دفعة.</span></p></article>
            <article><span>03</span><h3>Here to help</h3><p>Questions about a product? We are happy to help. <span lang="ar" dir="rtl">عندك سؤال؟ إحنا هنا نساعدك.</span></p></article>
          </div>
        </div>
      </section>

      <section className="quiet-cta" id="contact">
        <div className="wrap quiet-cta-inner">
          <p className="eyebrow">A little help goes a long way <span lang="ar" dir="rtl">· يسعدنا نساعدك</span></p>
          <h2>Not sure where to begin?</h2>
          <p lang="ar" dir="rtl">اسألينا عن المنتجات المناسبة لاحتياجاتك.</p>
          <a href={waLink} className="btn btn-light" target="_blank" rel="noopener noreferrer">Talk to us on WhatsApp</a>
        </div>
      </section>
    </>
  );
}
