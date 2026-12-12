import { createFileRoute } from "@tanstack/react-router";
import { PageIntro, StorePage } from "@/components/storefront/StorePage";
import { FaqSplit } from "@/components/storefront/FaqSection";
import { STORE_CONFIG } from "@/data/store-config";

export const Route = createFileRoute("/faqs")({
  head: () => ({
    meta: [
      { title: `FAQs — ${STORE_CONFIG.brandName}` },
      {
        name: "description",
        content: `Answers about ${STORE_CONFIG.brandName} sizes, prices, ordering by WhatsApp and cash on delivery.`,
      },
      { property: "og:title", content: `FAQs — ${STORE_CONFIG.brandName}` },
      {
        property: "og:description",
        content: `Answers about sizes, prices and ordering at ${STORE_CONFIG.brandName}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FaqsPage,
});

function FaqsPage() {
  return (
    <StorePage>
      <section className="faq-section section-wrap page-section" id="faqs">
        <PageIntro
          eyebrow="Need to know"
          title={
            <>
              Frequently <em>asked questions.</em>
            </>
          }
        >
          Quick answers to the most common questions about our tracksuits and ordering.
        </PageIntro>
        <FaqSplit />
      </section>
    </StorePage>
  );
}
