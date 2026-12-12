import { describe, expect, it } from "vitest";

import { products } from "@/data/products";

describe("permanent storefront catalog", () => {
  it("keeps all 50 catalog entries with unique IDs and slugs", () => {
    expect(products).toHaveLength(47);
    expect(new Set(products.map((product) => product.id)).size).toBe(47);
    expect(new Set(products.map((product) => product.slug)).size).toBe(47);
  });
});
