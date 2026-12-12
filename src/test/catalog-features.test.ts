import { describe, expect, it } from "vitest";

import { filterAndSortProducts } from "@/data/catalog-filter";
import { compareAtPrice, products } from "@/data/products";
import { toggleWishlistId } from "@/stores/wishlist";

describe("catalog features", () => {
  it("every product offers sizes M, L, XL and XXL", () => {
    for (const product of products) expect(product.sizes).toEqual(["M", "L", "XL", "XXL"]);
  });

  it("the crossed-out price matches the % off badge", () => {
    expect(compareAtPrice(12000, 20)).toBe(15000);
    for (const product of products) expect(product.compareAtPkr).toBeGreaterThan(product.pricePkr);
  });

  it("sorts price low to high and high to low", () => {
    const asc = filterAndSortProducts(products, { sort: "price-asc" });
    expect(asc).toHaveLength(47);
    expect(asc[0]!.pricePkr).toBeLessThanOrEqual(asc[46]!.pricePkr);
    const desc = filterAndSortProducts(products, { sort: "price-desc" });
    expect(desc[0]!.pricePkr).toBeGreaterThanOrEqual(desc[46]!.pricePkr);
  });

  it("search finds products by name", () => {
    const found = filterAndSortProducts(products, { query: "relay" });
    expect(found.map((p) => p.name)).toEqual(["Relay Track Set"]);
  });

  it("wishlist filter shows only saved products", () => {
    const ids = toggleWishlistId(toggleWishlistId([], "stride-core"), "stride-pace");
    expect(filterAndSortProducts(products, { onlyIds: ids })).toHaveLength(2);
    expect(toggleWishlistId(ids, "stride-core")).toEqual(["stride-pace"]);
  });
});

describe("type filter", () => {
  it("shows only sets of the chosen type, and all sets for 'all'", () => {
    const training = filterAndSortProducts(products, { category: "Training" });
    expect(training.length).toBeGreaterThan(0);
    expect(training.every((p) => p.category === "Training")).toBe(true);
    expect(filterAndSortProducts(products, { category: "all" })).toHaveLength(products.length);
  });
});
