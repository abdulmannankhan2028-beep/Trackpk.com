import { createFileRoute } from "@tanstack/react-router";

import { BlogCards } from "@/components/storefront/BlogCards";
import { PageIntro, StorePage } from "@/components/storefront/StorePage";
import { STORE_CONFIG } from "@/data/store-config";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: `Blog — ${STORE_CONFIG.brandName}` },
      {
        name: "description",
        content: `Style and care notes from ${STORE_CONFIG.brandName}: how to wear, wash and choose the right tracksuit.`,
      },
      { property: "og:title", content: `Blog — ${STORE_CONFIG.brandName}` },
      {
        property: "og:description",
        content: `Style and care notes from ${STORE_CONFIG.brandName}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <StorePage>
      <section className="section-wrap page-section">
        <PageIntro
          eyebrow="Notes on the pace"
          title={
            <>
              The <em>blog.</em>
            </>
          }
        >
          Simple tips on fit, care and style.
        </PageIntro>
        <BlogCards />
      </section>
    </StorePage>
  );
}
