import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { POLICIES } from "@/data/policies";
import { STORE_CONFIG, whatsappUrl } from "@/data/store-config";

export function StorefrontFooter() {
  return (
    <footer className="store-footer">
      <div className="store-footer__main">
        <div className="store-footer__brand">
          <Link to="/" className="store-wordmark store-wordmark--footer">
            {STORE_CONFIG.brandName}
            <span className="store-wordmark__dot">.</span>
          </Link>
          <p>Keep your own pace.</p>
          <span>Tracksuits for everyday movement.</span>
        </div>
        <div className="store-footer__column">
          <h2>Shop</h2>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/sale">Sale</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/faqs">FAQs</Link>
        </div>
        <div className="store-footer__column">
          <h2>Policies</h2>
          {POLICIES.slice(0, 3).map((policy) => (
            <Link key={policy.slug} to="/policies/$slug" params={{ slug: policy.slug }}>
              {policy.title}
            </Link>
          ))}
          <Link to="/contact">Contact Us</Link>
          {POLICIES.slice(3).map((policy) => (
            <Link key={policy.slug} to="/policies/$slug" params={{ slug: policy.slug }}>
              {policy.title}
            </Link>
          ))}
        </div>
        <div className="store-footer__column">
          <h2>Contact</h2>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" /> WhatsApp {STORE_CONFIG.whatsappBusinessNumber}
          </a>
          <a href={`tel:${STORE_CONFIG.phone}`}>
            <Phone aria-hidden="true" /> {STORE_CONFIG.phone}
          </a>
          <a href={`mailto:${STORE_CONFIG.email}`}>
            <Mail aria-hidden="true" /> {STORE_CONFIG.email}
          </a>
          <a
            href={`https://maps.google.com/?q=${encodeURIComponent(STORE_CONFIG.address)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin aria-hidden="true" /> {STORE_CONFIG.address}
          </a>
          <h2 className="store-footer__social-title">Social Media</h2>
          <div className="store-footer__social">
            <a
              href={STORE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow on Facebook"
              data-tip="Follow on Facebook"
              className="is-facebook"
            >
              <Facebook />
            </a>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              data-tip="Chat on WhatsApp"
              className="is-whatsapp"
            >
              <MessageCircle />
            </a>
            <a
              href={STORE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow on Instagram"
              data-tip="Follow on Instagram"
              className="is-instagram"
            >
              <Instagram />
            </a>
          </div>
        </div>
      </div>
      <div className="store-footer__bottom">
        <span>© 2026 {STORE_CONFIG.brandName}</span>
        <span>Cash on delivery · order by WhatsApp</span>
      </div>
    </footer>
  );
}
