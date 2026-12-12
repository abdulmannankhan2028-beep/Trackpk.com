import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Shirt,
  Sparkles,
  Star,
} from "lucide-react";
import { useEffect, useRef } from "react";

import { FaqSplit } from "@/components/storefront/FaqSection";
import { CatalogSection } from "@/components/storefront/CatalogSection";
import { StorefrontFooter } from "@/components/storefront/StorefrontFooter";
import { StorefrontHeader } from "@/components/storefront/StorefrontHeader";
import { ContactPreview } from "@/components/storefront/ContactPreview";
import { LazyVideo } from "@/components/storefront/LazyVideo";
import { BlogCards } from "@/components/storefront/BlogCards";
import homeVideo from "@/assets/home-video/tracksuit_new_video.mp4";
import { homeImage } from "@/data/home-images";
import { heroImage } from "@/data/hero-images";
import { Button } from "@/components/ui/button";
import { visibleProducts as products } from "@/data/products";
import { STORE_CONFIG } from "@/data/store-config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${STORE_CONFIG.brandName} 2026 — Tracksuits for your everyday pace` },
      {
        name: "description",
        content: `Discover the ${STORE_CONFIG.brandName} tracksuit collection for 2026. Product details and availability are confirmed directly.`,
      },
      {
        property: "og:title",
        content: `${STORE_CONFIG.brandName} 2026 — Tracksuits for your everyday pace`,
      },
      {
        property: "og:description",
        content: `Explore the ${STORE_CONFIG.brandName} 2026 tracksuit collection.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    // Top slideshow photos are the first thing shoppers see, so fetch them right away.
    links: [1, 2, 3, 4].flatMap((slot) => {
      const href = heroImage(slot);
      return href
        ? [
            {
              rel: "preload",
              as: "image",
              href,
              type: "image/webp",
              ...(slot <= 2 ? { fetchPriority: "high" } : {}),
            },
          ]
        : [];
    }),
  }),
  component: HomePage,
});

const REVIEWS = [
  {
    name: "Ahmed Raza",
    city: "Bahria Town, Lahore",
    text: "Fabric is soft and the fit is exactly as shown. Delivery was quick too.",
  },
  {
    name: "Sana Malik",
    city: "DHA, Lahore",
    text: "Ordered on WhatsApp, they confirmed in minutes. Paid cash on delivery, very easy.",
  },
  {
    name: "Usman Tariq",
    city: "Johar Town, Lahore",
    text: "Wearing it daily for the gym and outings. Stitching is neat and strong.",
  },
  {
    name: "Hira Khan",
    city: "Bahria Town, Lahore",
    text: "Bought two sets for my brothers, both loved the colours and comfort.",
  },
  {
    name: "Bilal Ahmed",
    city: "Gulberg, Lahore",
    text: "XL size fits perfectly. Looks premium, much better than I expected.",
  },
  {
    name: "Ayesha Noor",
    city: "Model Town, Lahore",
    text: "Lovely quality for the price. Packing was clean and safe.",
  },
  {
    name: "Hamza Iqbal",
    city: "Bahria Town, Lahore",
    text: "Great for winter mornings. Warm but still breathable.",
  },
  {
    name: "Zainab Ali",
    city: "Wapda Town, Lahore",
    text: "Friendly team, quick replies and the tracksuit arrived on time.",
  },
];

const IMPORTANT_NOTES = [
  { position: "top", text: "Prices are in PKR and include all listed sizes." },
  { position: "right", text: "Sizes and availability can vary between tracksuit styles." },
  { position: "bottom", text: "Colors may look different across screens and photos." },
  { position: "left", text: "Order details are confirmed directly before dispatch." },
] as const;

function ImportantNotes() {
  return (
    <section className="important-notes" aria-labelledby="important-notes-title">
      <div className="section-wrap important-notes__inner">
        <div className="important-notes__heading">
          <p className="eyebrow">
            <span className="eyebrow__line" />
            Before you choose
          </p>
          <h2 id="important-notes-title">
            A few things to <em>know.</em>
          </h2>
        </div>
        <div className="notes-orbit" aria-label="Important notes for TRACK.PK shoppers">
          <div className="notes-orbit__center">
            <Sparkles aria-hidden="true" />
            <h3>
              Important
              <br />
              Notes
            </h3>
          </div>
          {IMPORTANT_NOTES.map((note, index) => (
            <article
              className={`notes-orbit__item notes-orbit__item--${note.position}`}
              key={note.position}
            >
              <span className="notes-orbit__number">{index + 1}</span>
              <p>{note.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  const processRef = useRef<HTMLDivElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const leadProduct = products[0];
  useEffect(() => {
    const process = processRef.current;
    if (!process) return;

    const steps = Array.from(process.querySelectorAll<HTMLElement>(".process-step"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      steps.forEach((step) => step.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "-40% 0px -40% 0px" },
    );

    process.dataset["progressive"] = "true";
    steps.forEach((step) => observer.observe(step));

    return () => observer.disconnect();
  }, []);

  if (!leadProduct) return null;

  return (
    <div className="storefront storefront--home">
      <div className="homepage-frame">
        <StorefrontHeader />
        <main>
          <section className="home-hero" id="home">
            <div className="home-hero__copy">
              <p className="collection-pill">New collection 2027</p>
              <h1>
                Where style speaks, trends resonate,
                <br className="home-hero__desktop-break" /> fashion flourishes
              </h1>
              <p className="home-hero__intro">
                Unveiling a fashion destination where trends blend seamlessly with your individual
                style aspirations. Discover today!
              </p>
              <div className="home-hero__actions">
                <Button asChild size="lg" className="cta-button">
                  <a href="#collection">
                    New collection <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </div>

            <div className="hero-showcase" id="showcase">
              <div
                className="hero-showcase__track"
                ref={showcaseRef}
                aria-label="Featured tracksuits"
              >
                {products.slice(0, 4).map((product, index) => (
                  <Link
                    className={`hero-showcase__item${index === 1 || index === 2 ? " hero-showcase__item--feature" : ""}`}
                    key={product.id}
                    to="/product/$slug"
                    params={{ slug: product.slug }}
                    aria-label={`View ${product.name}`}
                  >
                    <img
                      src={heroImage(index + 1)}
                      alt={product.name}
                      className="hero-showcase__photo"
                      loading="eager"
                      decoding="async"
                      fetchPriority={index < 2 ? "high" : "auto"}
                    />
                    <span className="hero-showcase__name">{product.name}</span>
                  </Link>
                ))}
              </div>
              <div className="hero-showcase__controls">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Show previous tracksuits"
                  onClick={() => showcaseRef.current?.scrollBy({ left: -300, behavior: "smooth" })}
                >
                  <ArrowLeft />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Show more tracksuits"
                  onClick={() => showcaseRef.current?.scrollBy({ left: 300, behavior: "smooth" })}
                >
                  <ArrowRight />
                </Button>
              </div>
            </div>

            <a className="home-hero__scroll" href="#collection" aria-label="Scroll to collection">
              <ArrowDown />
            </a>
          </section>

          <section className="trust-strip" aria-label="Store details">
            <p>Easy everyday layers</p>
            <span>✳</span>
            <p>Cash on delivery inquiry</p>
            <span>✳</span>
            <p>Made for movement</p>
            <span>✳</span>
            <p>Original collection</p>
          </section>

          <section className="hero-features" aria-label="Why shop with us">
            {[
              {
                title: "Fabric",
                text: "Soft, breathable fleece and knit blends made for all-day comfort.",
                img: homeImage("fabric"),
              },
              {
                title: "Sizes",
                text: "Every set comes in Medium, Large, XL and XXL — pick your fit.",
                img: homeImage("sizes"),
              },
              {
                title: "Delivery",
                text: "Your order is packed and sent to your door once confirmed on WhatsApp.",
                img: homeImage("delivery"),
              },
              {
                title: "Payment",
                text: "Cash on delivery — pay only when your tracksuit arrives.",
                img: homeImage("payment"),
              },
            ].map(({ title, text, img }, index) => (
              <article
                className="hero-feature"
                key={title}
                style={{ animationDelay: `${index * 0.12}s` }}
              >
                <span className="hero-feature__badge">
                  <img src={img} alt="" loading="lazy" />
                </span>
                <h3 className="hero-feature__title">{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </section>

          <section className="home-video-section" aria-labelledby="home-video-title">
            <div className="home-video-section__head">
              <p className="eyebrow">
                <span className="eyebrow__line" />
                In motion
              </p>
              <h2 id="home-video-title">
                See the <em>collection.</em>
              </h2>
            </div>
            <div className="home-video">
              <LazyVideo src={homeVideo} />
              <div className="home-video__overlay">
                <p className="home-video__eyebrow">TRACK.PK · Original collection</p>
                <h2>
                  Made to move.
                  <br />
                  Built to last.
                </h2>
                <p className="home-video__text">Soft fabric, clean fits, cash on delivery.</p>
              </div>
            </div>
          </section>

          <CatalogSection
            list={products}
            eyebrow="The line-up"
            title={
              <>
                Find your <em>set.</em>
              </>
            }
            aside={`A first look at the ${STORE_CONFIG.brandName} collection. Original sets, made for everyday wear.`}
          />

          <section className="process-section section-wrap" id="process">
            <div className="section-heading">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow__line" />A simple path
                </p>
                <h2>
                  Our <em>process.</em>
                </h2>
              </div>
              <p className="section-heading__aside">
                A clear route from choosing a tracksuit to confirming the details together.
              </p>
            </div>
            <div
              className="process-orbit"
              ref={processRef}
              aria-label="Four steps from browsing to order confirmation"
            >
              <article className="process-step">
                <span className="process-step__number">01</span>
                <h3>Browse the sets</h3>
                <p>Find a tracksuit that fits your everyday pace.</p>
              </article>
              <article className="process-step">
                <span className="process-step__number">02</span>
                <h3>Choose your fit</h3>
                <p>Select a listed size and color for your chosen set.</p>
              </article>
              <article className="process-step">
                <span className="process-step__number">03</span>
                <h3>Prepare a request</h3>
                <p>Add your selection to the bag and review the details.</p>
              </article>
              <article className="process-step">
                <span className="process-step__number">04</span>
                <h3>Confirm together</h3>
                <p>
                  Availability and delivery are confirmed directly before any order is accepted.
                </p>
              </article>
            </div>
            <p className="process-note">
              Every order is confirmed with you on WhatsApp before dispatch.
            </p>
          </section>

          <section className="reviews-section section-wrap" aria-labelledby="reviews-title">
            <div className="reviews-section__heading">
              <p className="eyebrow">
                <span className="eyebrow__line" />
                Customer notes
              </p>
              <h2 id="reviews-title">
                What customers <em>say.</em>
              </h2>
            </div>
            <div className="reviews-summary">
              <span className="reviews-stars" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} aria-hidden="true" />
                ))}
              </span>
              <strong>5.0</strong>
              <span>out of 5 · {REVIEWS.length} reviews</span>
            </div>
            <div className="reviews-grid">
              {REVIEWS.map((review) => (
                <article className="review-card" key={review.name}>
                  <span className="reviews-stars" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} aria-hidden="true" />
                    ))}
                  </span>
                  <p>“{review.text}”</p>
                  <h3>{review.name}</h3>
                  <span className="review-card__city">{review.city}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="faq-section section-wrap" id="faqs">
            <div className="section-heading">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow__line" />
                  Need to know
                </p>
                <h2>
                  Frequently <em>asked.</em>
                </h2>
              </div>
              <p className="section-heading__aside">
                Quick answers to the most common questions about our tracksuits and ordering.
              </p>
            </div>
            <FaqSplit />
          </section>

          <ImportantNotes />
          <ContactPreview />
          <section className="value-cards" aria-label="Why our tracksuits">
            {[
              {
                Icon: Layers,
                title: "Easy layers",
                text: "Versatile sets to take you from warm-up to wind-down.",
              },
              {
                Icon: Shirt,
                title: "Made for movement",
                text: "Sport-inspired shapes with a clean, everyday point of view.",
              },
              {
                Icon: MessageCircle,
                title: "Order by conversation",
                text: "Cash on delivery requests are prepared for WhatsApp confirmation.",
              },
            ].map(({ Icon, title, text }) => (
              <article className="value-card" key={title}>
                <span className="value-card__icon">
                  <Icon aria-hidden="true" strokeWidth={1.4} />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </section>

          <section className="home-blog section-wrap" aria-labelledby="home-blog-title">
            <div className="section-heading">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow__line" />
                  Notes on the pace
                </p>
                <h2 id="home-blog-title">
                  From the <em>blog.</em>
                </h2>
              </div>
              <Link to="/blog" className="section-heading__aside text-link">
                Read all posts <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <BlogCards />
          </section>
        </main>
        <StorefrontFooter />
      </div>
    </div>
  );
}
