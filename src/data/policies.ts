import { STORE_CONFIG } from "@/data/store-config";

export type PolicyPage = { slug: string; title: string; paragraphs: string[] };

const contactLine = `For anything not covered here, message us on WhatsApp at ${STORE_CONFIG.whatsappBusinessNumber} or email ${STORE_CONFIG.email}.`;

export const POLICIES: PolicyPage[] = [
  {
    slug: "exchange-policy",
    title: "Exchange Policy",
    paragraphs: [
      "Need a different size or color? Contact us after your parcel arrives and we will confirm whether an exchange is possible.",
      "Items should be unworn, unwashed and in their original packaging.",
      contactLine,
    ],
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    paragraphs: [
      "We only use your name, phone number and address to confirm and deliver your order.",
      "Your details are sent to us in a WhatsApp message. This website does not store them.",
      contactLine,
    ],
  },
  {
    slug: "return-policy",
    title: "Return Policy",
    paragraphs: [
      "If something is wrong with your order, contact us as soon as it arrives so we can help.",
      "Return conditions are confirmed directly with you before any return is accepted.",
      contactLine,
    ],
  },
  {
    slug: "our-locations",
    title: "Our Locations",
    paragraphs: ["Store locations will be listed here soon.", contactLine],
  },
  {
    slug: "urgent-delivery",
    title: "Urgent Delivery",
    paragraphs: [
      "Need your order quickly? Mention it in the notes at checkout or message us on WhatsApp.",
      "Urgent delivery availability and any extra cost are confirmed before your order is sent.",
      contactLine,
    ],
  },
  {
    slug: "how-to-order",
    title: "How to Order",
    paragraphs: [
      "1. Choose a tracksuit and select your size (M, L, XL or XXL).",
      "2. Add it to your bag and tap “Continue to delivery details”.",
      "3. Enter your name, phone, city and address, then send the request on WhatsApp.",
      "4. We confirm availability and delivery with you. Pay cash on delivery.",
      contactLine,
    ],
  },
];

export function findPolicy(slug: string) {
  return POLICIES.find((policy) => policy.slug === slug);
}
