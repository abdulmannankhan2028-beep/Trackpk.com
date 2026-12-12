import type { ReactNode } from "react";

import { StorefrontFooter } from "@/components/storefront/StorefrontFooter";
import { StorefrontHeader } from "@/components/storefront/StorefrontHeader";

/** Shared dark page shell: header, page content, footer. */
export function StorePage({ children }: { children: ReactNode }) {
  return (
    <div className="storefront storefront--home">
      <div className="homepage-frame">
        <StorefrontHeader />
        <main>{children}</main>
        <StorefrontFooter />
      </div>
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="section-heading page-intro">
      <div>
        <p className="eyebrow">
          <span className="eyebrow__line" />
          {eyebrow}
        </p>
        <h1>{title}</h1>
      </div>
      {children ? <p className="section-heading__aside">{children}</p> : null}
    </div>
  );
}
