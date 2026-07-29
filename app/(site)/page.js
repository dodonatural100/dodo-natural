import Link from "next/link";
import Image from "next/image";
import { getProducts, getSettings } from "@/lib/db";
import ProductCard from "@/components/ProductCard";
import { NAV_STRUCTURE } from "@/lib/categories";

export const dynamic = "force-dynamic";

const PROMO_TILES = [
  { title: "Formulated From Nature", text: "Every ingredient chosen for a reason.", href: "/#about", cta: "Our Story" },
  { title: "Free From Additives", text: "No sulfates, parabens, or synthetic fragrance.", href: "/#why", cta: "Our Promise" },
  { title: "Made By Hand", text: "Small batches, crafted with care.", href: "/products", cta: "Shop Now" },
];

export default async function HomePage() {
  const [products, settings] = await Promise.all([getProducts({ limit: 8 }), getSettings()]);
  const waLink = `https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(
    "Hi! I have a question about Dodo Natural products."
  )}`;

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="hero" id="top">
        {settings.hero_image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={settings.hero_image} alt="" className="hero-bg" />
        ) : (
          <div className="hero-bg-placeholder" />
        )}
        <div className="hero-overlay" />
        <div className="hero-inner">
          <h1 className="hero-title">formulated from nature</h1>
          <p className="hero-sub">All natural hair and skin care lives here.</p>
          <div className="hero-actions">
            <Link href="/products" className="btn btn-primary">Shop All</Link>
          </div>
        </div>
      </section>

      {/* ===== Promo tiles ===== */}
      <section className="promo-row">
        {PROMO_TILES.map((tile) => (
          <Link href={tile.href} className="promo-tile" key={tile.title}>
            <div className="promo-fallback" />
            <div className="promo-tile-content">
              <h3>{tile.title}</h3>
              <p>{tile.text}</p>
              <span className="promo-link">{tile.cta}</span>
            </div>
          </Link>
        ))}
      </section>

      {/* ===== Shop by category ===== */}
      <section className="section">
        <div className="wrap">
          <p className="eyebrow center">Shop by Category</p>
          <h2 className="section-title center">Find What You Need</h2>
          <p className="section-lead">Gentle, effective formulas for hair, body, and face — made from ingredients you can pronounce.</p>
          <div className="cat-strip">
            {NAV_STRUCTURE.map((section) => (
              <Link href={`/products?section=${section.key}`} className="cat-card" key={section.key}>
                <div className="cat-card-media">
                  {settings[`category_image_${section.key}`] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={settings[`category_image_${section.key}`]} alt={section.label} />
                  )}
                </div>
                <h3>{section.label}</h3>
                <span>Shop Now</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Featured products ===== */}
      <section className="section section-tint" id="products">
        <div className="wrap">
          <p className="eyebrow center">Our Collection</p>
          <h2 className="section-title center">Bestsellers</h2>
          <p className="section-lead">A few favourites to start with.</p>

          {products.length === 0 ? (
            <p className="empty-note">New products coming soon.</p>
          ) : (
            <div className="product-grid">
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}

          <div style={{ textAlign: "center", marginTop: 56 }}>
            <Link href="/products" className="btn btn-outline">View All Products</Link>
          </div>
        </div>
      </section>

      {/* ===== About ===== */}
      <section className="section" id="about">
        <div className="wrap about-inner">
          <div className="about-media">
            <Image src="/logo.png" alt="Dodo Natural" width={230} height={230} className="about-logo" />
          </div>
          <div className="about-copy">
            <p className="eyebrow">Our Story</p>
            <h2 className="section-title">Safer care, from the ground up</h2>
            <p>Dodo Natural began with a simple belief: nature already gives us everything our skin and hair need to thrive. Every product is made with carefully chosen plant oils and botanical extracts — never harsh chemicals or synthetic preservatives.</p>
            <p>We craft in small batches and pay attention to every detail, from sourcing each ingredient to the moment your order reaches your door.</p>
            <Link href="/products" className="btn btn-outline">Shop the Range</Link>
          </div>
        </div>
      </section>

      {/* ===== Why us ===== */}
      <section className="section section-tint" id="why">
        <div className="wrap">
          <p className="eyebrow center">Our Promise</p>
          <h2 className="section-title center">What we leave out matters</h2>
          <p className="section-lead">We keep our formulas short, honest, and gentle enough for the whole family.</p>
          <div className="why-grid">
            <div className="why-card">
              <div className="why-rule" />
              <h3>Pure Ingredients</h3>
              <p>Sourced from trusted natural suppliers — no fillers, no synthetic substitutes, nothing hidden.</p>
            </div>
            <div className="why-card">
              <div className="why-rule" />
              <h3>Thoughtful Formulas</h3>
              <p>Balanced for different hair and skin types, and refined continuously based on real feedback.</p>
            </div>
            <div className="why-card">
              <div className="why-rule" />
              <h3>Real Care</h3>
              <p>We help you find what actually suits you — not just whatever we&apos;d like to sell.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Testimonials ===== */}
      <section className="section">
        <div className="wrap">
          <p className="eyebrow center">Customer Love</p>
          <h2 className="section-title center">Real Experiences</h2>
          <div className="testi-grid" style={{ marginTop: 50 }}>
            <blockquote className="testi-card">
              <p>&ldquo;This hair oil changed my routine completely — my hair is softer and stronger after one month.&rdquo;</p>
              <cite>Sara M.</cite>
            </blockquote>
            <blockquote className="testi-card">
              <p>&ldquo;The moisturizer is lightweight, absorbs fast, and smells incredible. Truly natural.&rdquo;</p>
              <cite>Mona A.</cite>
            </blockquote>
            <blockquote className="testi-card">
              <p>&ldquo;Great service and fast delivery. These products really made a difference for me.&rdquo;</p>
              <cite>Yasmine K.</cite>
            </blockquote>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-band">
        <div className="wrap cta-inner">
          <h2>Not sure where to start?</h2>
          <p>Message us and we&apos;ll help you find the right products for your hair and skin.</p>
          <a href={waLink} className="btn btn-light" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
        </div>
      </section>
    </>
  );
}
