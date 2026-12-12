import { describe, expect, it } from "vitest";

import { heroImage } from "@/data/hero-images";
import { resolveLocalImages } from "@/data/product-images";
import { products, visibleProducts } from "@/data/products";

const base = "/src/product-images/01-core-track-set/";
const four = ["main", "photo2", "photo3", "photo4"] as const;
const svgs = {
  [`${base}product-01-main.placeholder.webp`]: "s-main",
  [`${base}product-01-photo-2.placeholder.webp`]: "s2",
  [`${base}product-01-photo-3.placeholder.webp`]: "s3",
  [`${base}product-01-photo-4.placeholder.webp`]: "s4",
};

describe("product photo slots", () => {
  it("products 1–40 have a main photo plus 3 more, each with its own file name", () => {
    expect(products).toHaveLength(47);
    for (const p of products.slice(0, 37)) expect(p.images.map((i) => i.view)).toEqual([...four]);
    expect(products[0]?.images.map((i) => i.filename)).toEqual([
      "product-01-main.webp",
      "product-01-photo-2.webp",
      "product-01-photo-3.webp",
      "product-01-photo-4.webp",
    ]);
    const names = products.flatMap((p) => p.images.map((i) => i.filename));
    expect(new Set(names).size).toBe(names.length);
  });

  it("product 4 is removed for good", () => {
    expect(products.some((p) => p.slug === "training-track-set")).toBe(false);
  });

  it("products 1–37 (minus 4) are listed, model photos first, the rest stay in code", () => {
    expect(visibleProducts).toHaveLength(34);
    expect(visibleProducts.slice(0, 4).map((p) => p.slug)).toEqual([
      "core-track-set",
      "pace-zip-tracksuit",
      "motion-everyday-set",
      "velocity-track-set",
    ]);
    expect(products.find((p) => p.slug === "velocity-track-set")?.images[0]?.filename).toBe(
      "product-05-main.webp",
    );
    expect(products).toHaveLength(47);
  });

  it("placeholders are WebP, not SVG", () => {
    expect(
      products
        .flatMap((p) => p.images)
        .filter((i) => i.placeholder)
        .every((i) => i.src?.includes(".placeholder.webp") || i.src?.startsWith("data:")),
    ).toBe(true);
  });

  it("products 41–50 have only a main photo", () => {
    for (const p of products.slice(39)) expect(p.images.map((i) => i.view)).toEqual(["main"]);
  });

  it("every product shows a main image (photo or placeholder)", () => {
    expect(products.every((p) => p.photo)).toBe(true);
  });

  it("empty slots show their own placeholder", () => {
    const r = resolveLocalImages("01-core-track-set", [...four], {}, svgs);
    expect(r.photo3).toEqual({ src: "s3", placeholder: true });
  });

  it("a dropped photo replaces the placeholder of the slot with the same name", () => {
    const r = resolveLocalImages(
      "01-core-track-set",
      [...four],
      { [`${base}product-01-main.jpeg`]: "m", [`${base}Product-01-Photo-2.PNG`]: "p2" },
      svgs,
    );
    expect(r.main).toEqual({ src: "m", placeholder: false });
    expect(r.photo2).toEqual({ src: "p2", placeholder: false });
    expect(r.photo4).toEqual({ src: "s4", placeholder: true });
  });
});

describe("hero photos", () => {
  it("come from their own hero-photo files, not product photos", () => {
    expect(heroImage(2, { "/src/hero-images/hero-photo-2.jpg": "h2" }, {})).toBe("h2");
    expect(heroImage(3, {}, { "/src/hero-images/hero-photo-3.placeholder.webp": "hs3" })).toBe(
      "hs3",
    );
    expect(heroImage(1)).toBeTruthy();
    expect(heroImage(1)).not.toBe(products[0]?.photo);
  });
});
