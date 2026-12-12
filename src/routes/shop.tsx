import { createFileRoute } from "@tanstack/react-router";

import { CatalogSection } from "@/components/storefront/CatalogSection";
import { StorePage } from "@/components/storefront/StorePage";
import { visibleProducts as products } from "@/data/products";
import { STORE_CONFIG } from "@/data/store-config";

type ShopSearch = { q?: string | undefined; wishlist?: boolean | undefined };

export const Route = createFileRoute("/shop")({
  validateSearch: (search: Record<string, unknown>): ShopSearch => {
    const q = search["q"];
    const wishlist = search["wishlist"];
    return {
      q: typeof q === "string" && q.trim() ? q.trim() : undefined,
      wishlist: wishlist === true || wishlist === "true" ? true : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: `Shop all tracksuits — ${STORE_CONFIG.brandName}` },
      {
        name: "description",
        content: `Browse all 50 ${STORE_CONFIG.brandName} tracksuits in sizes M, L, XL and XXL. Cash on delivery by WhatsApp.`,
      },
      { property: "og:title", content: `Shop all tracksuits — ${STORE_CONFIG.brandName}` },
      {
        property: "og:description",
        content: `Browse the full ${STORE_CONFIG.brandName} tracksuit collection.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const { q, wishlist } = Route.useSearch();
  return (
    <StorePage>
      <CatalogSection
        headingLevel="h1"
        list={products}
        query={q ?? ""}
        onlyWishlist={Boolean(wishlist)}
        eyebrow={wishlist ? "Your saved sets" : "All tracksuits"}
        title={
          wishlist ? (
            <>
              Your <em>wishlist.</em>
            </>
          ) : (
            <>
              Shop the <em>collection.</em>
            </>
          )
        }
        aside="Use the search and heart icons at the top to find or save a set."
      />
    </StorePage>
  );
}
