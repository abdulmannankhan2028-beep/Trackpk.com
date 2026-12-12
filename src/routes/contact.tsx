import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { ContactPreview } from "@/components/storefront/ContactPreview";
import { PageIntro, StorePage } from "@/components/storefront/StorePage";
import { STORE_CONFIG, whatsappUrl } from "@/data/store-config";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact — ${STORE_CONFIG.brandName}` },
      {
        name: "description",
        content: `Contact ${STORE_CONFIG.brandName} on WhatsApp, phone or email, and follow us on Facebook and Instagram.`,
      },
      { property: "og:title", content: `Contact — ${STORE_CONFIG.brandName}` },
      {
        property: "og:description",
        content: `Reach ${STORE_CONFIG.brandName} on WhatsApp, phone or email.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const cards = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: STORE_CONFIG.whatsappBusinessNumber,
      href: whatsappUrl(),
      external: true,
    },
    {
      icon: Phone,
      label: "Phone",
      value: STORE_CONFIG.phone,
      href: `tel:${STORE_CONFIG.phone}`,
      external: false,
    },
    {
      icon: Mail,
      label: "Email",
      value: STORE_CONFIG.email,
      href: `mailto:${STORE_CONFIG.email}`,
      external: false,
    },
    {
      icon: MapPin,
      label: "Visit us",
      value: STORE_CONFIG.address,
      href: `https://maps.google.com/?q=${encodeURIComponent(STORE_CONFIG.address)}`,
      external: true,
    },
    {
      icon: Facebook,
      label: "Facebook",
      value: "Follow us",
      href: STORE_CONFIG.facebookUrl,
      external: true,
    },
    {
      icon: Instagram,
      label: "Instagram",
      value: "Follow us",
      href: STORE_CONFIG.instagramUrl,
      external: true,
    },
  ];
  return (
    <StorePage>
      <section className="section-wrap page-section">
        <PageIntro
          eyebrow="Talk to us"
          title={
            <>
              Get in <em>touch.</em>
            </>
          }
        >
          Message us for sizes, orders and delivery.
        </PageIntro>
        <div className="contact-grid">
          {cards.map(({ icon: Icon, label, value, href, external }) => (
            <a
              key={label}
              className="contact-card"
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Icon aria-hidden="true" />
              <span>{label}</span>
              <strong>{value}</strong>
            </a>
          ))}
        </div>
      </section>
      <ContactPreview />
    </StorePage>
  );
}
