import { createFileRoute } from "@tanstack/react-router";

import { CatalogSection } from "@/components/storefront/CatalogSection";
import { StorePage } from "@/components/storefront/StorePage";
import { visibleProducts as products } from "@/data/products";
import { STORE_CONFIG } from "@/data/store-config";

export const Route = createFileRoute("/sale")({
  head: () => ({
    meta: [
      { title: `Sale — ${STORE_CONFIG.brandName} tracksuits` },
      {
        name: "description",
        content: `${STORE_CONFIG.brandName} tracksuits with 20% off or more. Cash on delivery by WhatsApp.`,
      },
      { property: "og:title", content: `Sale — ${STORE_CONFIG.brandName} tracksuits` },
      {
        property: "og:description",
        content: `Tracksuits with 20% off or more at ${STORE_CONFIG.brandName}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SalePage,
});

const saleProducts = products.filter((product) => product.discountPercent >= 20);

function SalePage() {
  return (
    <StorePage>
      <CatalogSection
        headingLevel="h1"
        list={saleProducts}
        eyebrow="On sale now"
        title={
          <>
            The <em>sale.</em>
          </>
        }
        aside="Sets with 20% off or more."
      />
    </StorePage>
  );
}
