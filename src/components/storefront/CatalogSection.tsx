import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";

import { ProductCard } from "@/components/storefront/ProductCard";
import { SORT_OPTIONS, filterAndSortProducts, type CatalogSort } from "@/data/catalog-filter";
import type { StoreProduct } from "@/data/products";
import { useWishlist } from "@/stores/wishlist";

type CatalogSectionProps = {
  list: StoreProduct[];
  eyebrow: string;
  title: ReactNode;
  aside?: ReactNode;
  query?: string;
  onlyWishlist?: boolean;
  headingLevel?: "h1" | "h2";
};

export function CatalogSection({
  list,
  eyebrow,
  title,
  aside,
  query = "",
  onlyWishlist = false,
  headingLevel = "h2",
}: CatalogSectionProps) {
  const wishlist = useWishlist();
  const [sort, setSort] = useState<CatalogSort>("featured");
  const [category, setCategory] = useState("all");
  const categories = useMemo(
    () => Array.from(new Set(list.map((product) => product.category))),
    [list],
  );
  const visibleProducts = useMemo(
    () =>
      filterAndSortProducts(list, {
        query,
        sort,
        category,
        onlyIds: onlyWishlist ? wishlist.ids : null,
      }),
    [list, query, sort, category, onlyWishlist, wishlist.ids],
  );
  const Heading = headingLevel;

  return (
    <section className="collection-section section-wrap" id="collection">
      <p className="catalog-fabric-note">
        Every TRACK.PK set is made from premium China-imported fabric.
      </p>
      <div className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="eyebrow__line" />
            {eyebrow}
          </p>
          <Heading>{title}</Heading>
        </div>
        {aside ? <p className="section-heading__aside">{aside}</p> : null}
      </div>
      <div className="catalog-toolbar">
        {query ? (
          <Link to="/shop" className="catalog-toolbar__chip">
            Results for “{query}” <X aria-hidden="true" />
          </Link>
        ) : null}
        {onlyWishlist ? (
          <Link to="/shop" className="catalog-toolbar__chip">
            Wishlist only <X aria-hidden="true" />
          </Link>
        ) : null}
        <label className="catalog-toolbar__sort">
          <span>Sort by</span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as CatalogSort)}
            aria-label="Sort by"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <span className="catalog-toolbar__count">{visibleProducts.length} products</span>
      </div>
      <div className="category-slider" role="tablist" aria-label="Filter by type">
        {["all", ...categories].map((value) => (
          <button
            key={value}
            type="button"
            role="tab"
            aria-selected={category === value}
            className={`category-slider__chip${category === value ? " is-active" : ""}`}
            onClick={() => setCategory(value)}
          >
            {value === "all" ? "All sets" : value}
          </button>
        ))}
      </div>
      {visibleProducts.length === 0 ? (
        <p className="catalog-empty">
          {onlyWishlist
            ? "Your wishlist is empty. Tap the heart on any product to save it."
            : "No products match your search."}
        </p>
      ) : null}
      <div className="product-grid">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
