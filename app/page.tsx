/* eslint-disable @next/next/no-img-element */

import type { CSSProperties } from "react";
import ScrollEffects from "./components/ScrollEffects"; // ANIMATION: adjust path if needed


// SEO: JSON-LD so Google can show business info in results
const SITE_URL = "https://www.pakkarathjewels.com"; // CHANGE

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "JewelryStore",
  name: "Pakkarath Jewellers",
  url: SITE_URL,
  image: `${SITE_URL}/images/pakkarath-logo-transparent.png`,
  telephone: "+919037047916",
  foundingDate: "1996",
  description:
    "Trusted gold and silver jewellery from Kottappalla, Kerala. Established 1996.",
  sameAs: [
    "https://www.instagram.com/pakkarath_jewels_kottappalla_/",
    "https://maps.app.goo.gl/XiWiiPB321oR4FFT6",
  ],
  areaServed: ["Malappuram", "Palakkad"],
  // ADD when you have them: address (PostalAddress), geo, openingHours
};

const WA_NUMBER = "919037047916";
const wa = (text: string) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

// ANIMATION: sets the stagger index used by CSS (--i * 90ms delay)
const stagger = (i: number) => ({ "--i": i }) as CSSProperties;

const MAP_URL = "https://maps.app.goo.gl/XiWiiPB321oR4FFT6";
const INSTAGRAM_URL =
  "https://www.instagram.com/pakkarath_jewels_kottappalla_/";
const WA_GENERAL = wa(
  "Hello Pakkarath Jewellers, I would like to enquire about your jewellery collections."
);

const NAV = [
  { href: "#home", label: "Home" },
  { href: "#categories", label: "Categories" },
  { href: "#collections", label: "Collections" },
  { href: "#schemes", label: "Schemes" },
  { href: "#showrooms", label: "Showrooms" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const CATEGORIES = [
  // NOTE: rename GOLD.PNG -> gold.png before deploying (Linux is case-sensitive)
  { img: "/images/GOLD.PNG", alt: "Gold Jewellery", title: "Gold Jewellery" },
  { img: "/images/SILVER.png", alt: "Silver Jewellery", title: "Silver Jewellery" },
];

const COLLECTIONS = [
  { name: "Necklaces", img: "/images/necklace.png" },
  { name: "Bangles", img: "/images/bangles.png" },
  { name: "Rings", img: "/images/rings.png" },
  { name: "Earrings", img: "/images/earrings.png" },
  { name: "Bracelets", img: "/images/bracelets.png" },
  { name: "Chains", img: "/images/chains.png" },
  { name: "Anklets", img: "/images/anklets.png" },
  { name: "Drops", img: "/images/drops.png" },
  { name: "Studs", img: "/images/studs.png" },
];

const SCHEMES = [
  {
    number: "SCHEME 01",
    eyebrow: "PLAN AHEAD",
    title: "Advance Gold Booking Plan",
    description:
      "Start your gold jewellery booking with an affordable plan and enjoy the benefit of no making charges as per scheme terms.",
    details: [
      { label: "Starting Amount", value: "₹500" },
      { label: "Duration", value: "12 Months" },
      { label: "Making Charge", value: "No Making Charge" },
    ],
    link: wa(
      "Hello Pakkarath Jewellers, I would like to know more about the Advance Gold Booking Plan."
    ),
    featured: false,
  },
  {
    number: "SCHEME 02",
    eyebrow: "SAVE & CELEBRATE",
    title: "Swarnna Sambadya Padhathi 2026",
    description:
      "A planned jewellery savings scheme to help you prepare for your next special purchase.",
    details: [
      { label: "Monthly Amount", value: "₹2,000" },
      { label: "Duration", value: "24 Months" },
      { label: "Draw Prize", value: "₹48,000" },
    ],
    link: wa(
      "Hello Pakkarath Jewellers, I would like to know more about the Swarnna Sambadya Padhathi 2026."
    ),
    featured: true,
  },
];

const SHOWROOMS = [
  { number: "01", name: "Kalikavu", place: "Palakkad, Kerala" },
  { number: "02", name: "Pookottumpadam", place: "Palakkad, Kerala" },
  { number: "03", name: "Kothakurussy", place: "Palakkad, Kerala" },
];

function SectionHeading({
  eyebrow,
  title,
  intro,
  introClass,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  introClass?: string;
}) {
  return (
    // ANIMATION: headings fade up
    <div className="section-heading" data-reveal="up">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <div className="gold-line"></div>
      {intro && <p className={introClass}>{intro}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* ANIMATION: scroll-spy, reveal observer, header shadow */}
      <ScrollEffects />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <header className="main-header">
        <a href="#home" className="brand">
          <img
            src="/images/pakkarath-logo-transparent.png"
            alt="Pakkarath Jewellers Logo"
          />
        </a>

        <nav className="main-nav">
          {NAV.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              className={i === 0 ? "active" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a
            href={MAP_URL}
            className="header-icon"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Location"
            title="Kottappalla Location"
          >
            <svg viewBox="0 0 24 24">
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </a>

          <a
            href={INSTAGRAM_URL}
            className="header-icon"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            title="Instagram"
          >
            <svg viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="18" cy="6" r="1" />
            </svg>
          </a>

          <a
            href={WA_GENERAL}
            className="header-icon whatsapp-icon"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            title="WhatsApp"
          >
            <svg viewBox="0 0 24 24">
              <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3 20l1.2-4.7A8.5 8.5 0 1 1 20.5 11.5Z" />
              <path d="M8.5 8.5c.3 2.5 2.5 4.7 5 5l1.2-1.2 2 1c-.2 1.3-1.1 2-2.3 2-3.8-.3-7-3.5-7.3-7.3 0-1.2.7-2.1 2-2.3l1 2-1.6.8Z" />
            </svg>
          </a>

          <a
            href={WA_GENERAL}
            className="header-button"
            target="_blank"
            rel="noopener noreferrer"
          >
            Enquire Now <span>↗</span>
          </a>
        </div>
      </header>

      <main>
        {/* HERO — keeps its own CSS entrance animation (heroIn), no scroll reveal */}
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="section-eyebrow">ESTABLISHED 1996</p>
            <h1>Pakkarath Jewellers</h1>
            <p className="hero-malayalam">പരിശുദ്ധ സ്വർണ്ണത്തിന്റെ പവിത്ര നാമം</p>
            <p className="hero-description">
              Trusted gold and silver jewellery from Kottappalla, crafted with
              purity and care for every celebration.
            </p>

            <div className="hero-actions">
              <a href="#collections" className="hero-button">
                Explore collections
              </a>
              <a
                href={WA_GENERAL}
                className="hero-button-outline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="hero-emblem" aria-hidden="true">
            <svg
              viewBox="0 0 200 180"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinejoin="round"
            >
              <path d="M40 20H160L190 65L100 165L10 65Z" />
              <path d="M10 65H190" />
              <path d="M40 20L60 65L100 165L140 65L160 20" />
              <path d="M60 65L100 20L140 65" />
            </svg>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="section categories" id="categories">
          <SectionHeading eyebrow="EXPLORE OUR WORLD" title="Shop by Category" />

          <div className="category-grid">
            {CATEGORIES.map((c, i) => (
              <a
                key={c.title}
                href="#collections"
                className="category-card"
                data-reveal="up" // ANIMATION
                style={stagger(i)} // ANIMATION
              >
                <img src={c.img} alt={c.alt} className="category-image" />
                <h3>{c.title}</h3>
                <span>Explore Collection →</span>
              </a>
            ))}
          </div>
        </section>

        {/* COLLECTIONS */}
        <section className="section collections" id="collections">
          <SectionHeading
            eyebrow="CRAFTED TO PERFECTION"
            title="Featured Collections"
            intro="Discover jewellery designed to celebrate every moment."
            introClass="collection-intro"
          />

          <div className="collection-grid">
            {COLLECTIONS.map((c, i) => (
              <a
                key={c.name}
                href="#contact"
                className="collection-card"
                data-reveal="zoom" // ANIMATION
                style={stagger(i % 3)} // ANIMATION: stagger per row (3 columns)
              >
                <div className="collection-visual">
                  <img
                    src={`${c.img}`}
                    alt={`Designer Gold ${c.name}`}
                  />
                </div>
                <h3>{c.name}</h3>
              </a>
            ))}
          </div>
        </section>

        {/* SCHEMES */}
        <section className="section schemes-section" id="schemes">
          <SectionHeading
            eyebrow="PLAN YOUR GOLDEN FUTURE"
            title="Our Jewellery Schemes"
            intro="Make your dream jewellery purchases easier with Pakkarath Jewellers' savings and booking plans."
            introClass="scheme-intro"
          />

          <div className="scheme-grid">
            {SCHEMES.map((s, i) => (
              <article
                key={s.number}
                className={`scheme-card${s.featured ? " scheme-card-featured" : ""}`}
                data-reveal={i === 0 ? "left" : "right"} // ANIMATION: slide in from each side
              >
                <div className="scheme-card-top">
                  <span className="scheme-number">{s.number}</span>
                  <span className="scheme-symbol">✦</span>
                </div>

                <p className="scheme-eyebrow">{s.eyebrow}</p>
                <h3>{s.title}</h3>
                <p className="scheme-description">{s.description}</p>

                <div className="scheme-details">
                  {s.details.map((d) => (
                    <div key={d.label}>
                      <span>{d.label}</span>
                      <strong>{d.value}</strong>
                    </div>
                  ))}
                </div>

                <a
                  href={s.link}
                  className="scheme-button"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Enquire About This Scheme ↗
                </a>
              </article>
            ))}
          </div>

          <p className="scheme-note" data-reveal="up">
            For complete scheme details, eligibility and terms, please contact
            Pakkarath Jewellers.
          </p>
        </section>

        {/* FLAGSHIP SHOWROOM */}
        <section className="featured-showroom">
          <div className="featured-showroom-content" data-reveal="left">
            <p className="section-eyebrow">OUR FLAGSHIP SHOWROOM</p>
            <h2>Pakkarath Jewellers</h2>
            <h3>Kottappalla</h3>
            <div className="featured-gold-line"></div>

            <p className="featured-showroom-description">
              Experience timeless elegance, trusted quality and exceptional
              craftsmanship at our Kottappalla showroom.
            </p>

            <div className="showroom-established">
              <span>SHOWROOM ESTABLISHED</span>
              <strong>2006</strong>
            </div>

            <div className="featured-showroom-actions">
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="featured-map-button"
              >
                <span>⌖</span> View Location
              </a>

              <a
                href={WA_GENERAL}
                target="_blank"
                rel="noopener noreferrer"
                className="featured-whatsapp-button"
              >
                WhatsApp Enquiry ↗
              </a>
            </div>
          </div>

          <div
            className="featured-showroom-decoration"
            data-reveal="zoom" // ANIMATION
            style={stagger(2)} // ANIMATION: arrives slightly after the text
          >
            <div className="showroom-decoration-inner">
              <span className="decoration-small">PAKKARATH</span>
              <span className="decoration-large">2006</span>
              <span className="decoration-caption">KOTTAPPALLA SHOWROOM</span>
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="about-content" data-reveal="up">
            <p className="section-eyebrow">OUR STORY &amp; HERITAGE</p>
            <h2>About Pakkarath Jewellers</h2>
            <div className="gold-line"></div>

            <p>
              Rooted in a legacy established in 1996, Pakkarath has built its
              reputation on trust, quality and customer satisfaction. Pakkarath
              Jewellers, Kottappalla, began its journey in 2006, continuing this
              tradition with a commitment to purity, craftsmanship and
              excellence.
            </p>

            <div className="about-year">
              <strong>1996</strong>
              <span>PAKKARATH BRAND ESTABLISHED</span>
            </div>

            <div className="about-year">
              <strong>2006</strong>
              <span>KOTTAPPALLA SHOWROOM ESTABLISHED</span>
            </div>
          </div>
        </section>

        {/* OTHER SHOWROOMS */}
        <section className="section showrooms" id="showrooms">
          <SectionHeading
            eyebrow="OUR PRESENCE"
            title="Our Other Showrooms"
            intro="Visit Pakkarath Jewellers at our other locations."
            introClass="showroom-intro"
          />

          <div className="showroom-grid">
            {SHOWROOMS.map((s, i) => (
              <div
                key={s.number}
                className="showroom-card"
                data-reveal="up" // ANIMATION
                style={stagger(i)} // ANIMATION
              >
                <div className="showroom-icon">⌖</div>
                <span className="showroom-number">{s.number}</span>
                <h3>{s.name}</h3>
                <div className="showroom-divider"></div>
                <p>{s.place}</p>
                <span className="showroom-label">PAKKARATH JEWELLERS</span>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact-section" id="contact">
          {/* ANIMATION: wrapper added so the section background stays put while content reveals */}
          <div data-reveal="up">
            <p className="section-eyebrow">WE ARE HERE FOR YOU</p>
            <h2>Find Your Timeless Elegance</h2>
            <p>
              Connect with Pakkarath Jewellers for enquiries and personal
              assistance.
            </p>

            <a
              href={WA_GENERAL}
              className="hero-button"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Enquiry →
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>PAKKARATH JEWELLERS</p>
        <span>പരിശുദ്ധ സ്വർണ്ണത്തിന്റെ പവിത്ര നാമം</span>

        <div className="footer-socials">
          <a href={MAP_URL} target="_blank" rel="noopener noreferrer" aria-label="Location">⌖</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">◎</a>
          <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">◉</a>
        </div>

        <small>© 2026 Pakkarath Jewellers. All Rights Reserved.</small>
      </footer>
    </>
  );
}