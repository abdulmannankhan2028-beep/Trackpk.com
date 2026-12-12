import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { STORE_CONFIG } from "@/data/store-config";

// Customer Care section, shown on the homepage and the Contact page.
export function ContactPreview() {
  return (
    <section className="stride-contact" aria-labelledby="stride-contact-title">
      <div className="stride-contact__inner">
        <div className="stride-contact__copy">
          <p className="stride-contact__eyebrow">TRACK.PK · CUSTOMER CARE</p>
          <h2 id="stride-contact-title">
            Everyday pace.
            <br />
            Personal support.
          </h2>
          <p>
            Questions about fit, fabric, or a tracksuit? Reach our team directly — we reply fast.
          </p>
          <Link className="stride-contact__link" to="/contact">
            Contact customer care <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="stride-contact__panel" aria-label="TRACK.PK contact details">
          <p className="stride-contact__panel-label">OFFICIAL STORE CONTACT</p>
          <h3>Reach TRACK.PK</h3>
          <div className="stride-contact__rows">
            <a href={`tel:${STORE_CONFIG.phone}`}>
              <Phone aria-hidden="true" />
              <span>
                <strong>Phone &amp; WhatsApp</strong>
                <small>{STORE_CONFIG.phone}</small>
              </span>
            </a>
            <a href={`mailto:${STORE_CONFIG.email}`}>
              <Mail aria-hidden="true" />
              <span>
                <strong>Email enquiries</strong>
                <small>{STORE_CONFIG.email}</small>
              </span>
            </a>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(STORE_CONFIG.address)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin aria-hidden="true" />
              <span>
                <strong>Visit us</strong>
                <small>{STORE_CONFIG.address}</small>
              </span>
            </a>
            <Link to="/contact">
              <MessageCircle aria-hidden="true" />
              <span>
                <strong>Order support</strong>
                <small>Open contact page</small>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
