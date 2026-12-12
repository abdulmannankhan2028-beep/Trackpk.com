import { ChevronDown, MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { LazyVideo } from "@/components/storefront/LazyVideo";
import faqVideo from "@/assets/home-video/tracksuit_floating_video.mp4";
import { STORE_CONFIG, whatsappUrl } from "@/data/store-config";

export const FAQS = [
  {
    q: "Which sizes are available?",
    a: "Every tracksuit is listed in Medium (M), Large (L), Extra Large (XL) and XXL. Message us if you are unsure which fits you best.",
  },
  {
    q: "How do I order a tracksuit?",
    a: `Choose your product, size and color, then add it to your bag. At checkout, enter your delivery details and send the request on WhatsApp (${STORE_CONFIG.whatsappBusinessNumber}).`,
  },
  { q: "Do you offer cash on delivery?", a: "Yes. You pay in cash when your parcel arrives." },
  {
    q: "When is my order confirmed?",
    a: "Your order is accepted once we confirm stock and delivery details with you on WhatsApp.",
  },
  {
    q: "Can I exchange my size?",
    a: "Yes, contact us after your parcel arrives. Items must be unworn, unwashed and in their original packaging.",
  },
  {
    q: "Are prices and colors final?",
    a: "Final price, color and availability are confirmed with you on WhatsApp before your order is sent.",
  },
];

export function FaqSplit() {
  return (
    <div className="faq-split">
      <aside className="faq-split__card">
        <LazyVideo src={faqVideo} />
        <div className="faq-split__overlay">
          <span>Still have questions?</span>
          <h3>We're a message away</h3>
          <Button asChild size="sm" className="faq-split__button">
            <a href={whatsappUrl()} target="_blank" rel="noreferrer">
              <MessageCircle /> Ask on WhatsApp
            </a>
          </Button>
        </div>
      </aside>
      <div className="faq-tinted">
        {FAQS.map((item) => (
          <details className="faq-tinted__item" key={item.q}>
            <summary>
              {item.q}
              <ChevronDown aria-hidden="true" />
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
