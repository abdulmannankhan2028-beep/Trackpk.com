import { Link, createFileRoute, notFound } from "@tanstack/react-router";

import { PageIntro, StorePage } from "@/components/storefront/StorePage";
import { findPolicy } from "@/data/policies";
import { STORE_CONFIG } from "@/data/store-config";

export const Route = createFileRoute("/policies/$slug")({
  loader: ({ params }) => {
    const policy = findPolicy(params.slug);
    if (!policy) throw notFound();
    return { policy };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.policy.title} — ${STORE_CONFIG.brandName}`
      : `Page unavailable — ${STORE_CONFIG.brandName}`;
    const description =
      loaderData?.policy.paragraphs[0] ?? `${STORE_CONFIG.brandName} store information.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: PolicyPageView,
});

function PolicyPageView() {
  const { policy } = Route.useLoaderData();
  return (
    <StorePage>
      <section className="section-wrap page-section">
        <PageIntro eyebrow="Store information" title={policy.title} />
        <div className="policy-body">
          {policy.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Link to="/contact" className="policy-body__link">
            Contact us
          </Link>
        </div>
      </section>
    </StorePage>
  );
}
