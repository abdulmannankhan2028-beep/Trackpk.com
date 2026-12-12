import type { ProductView } from "@/data/products";

// Every photo dropped into src/product-images/<NN-slug>/ is picked up automatically.
// Each slot has its own name, e.g. product-01-main, product-01-photo-2, product-01-photo-3, product-01-photo-4.
// A real photo always wins; until one exists, the slot's own .placeholder.webp is shown.
const photos = import.meta.glob(
  [
    "/src/product-images/*/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}",
    "!/src/product-images/*/*.placeholder.webp",
  ],
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const placeholders = import.meta.glob("/src/product-images/*/*.placeholder.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

export type ResolvedImage = { src: string; placeholder: boolean };

const baseName = (file: string) =>
  file
    .toLowerCase()
    .replace(/\.[^.]+$/, "")
    .replace(/\.placeholder$/, "")
    .replace(/[^a-z0-9]/g, "");

export function resolveLocalImages(
  folder: string,
  views: ProductView[],
  photoMap: Record<string, string> = photos,
  placeholderMap: Record<string, string> = placeholders,
) {
  const prefix = `/src/product-images/${folder}/`;
  const result: Partial<Record<ProductView, ResolvedImage>> = {};
  const unnamed: string[] = [];

  for (const path of Object.keys(photoMap).sort()) {
    if (!path.startsWith(prefix) || !photoMap[path]) continue;
    const base = baseName(path.slice(prefix.length));
    const view = views.find((v) => base.endsWith(v));
    if (view && !result[view]) result[view] = { src: photoMap[path], placeholder: false };
    else unnamed.push(photoMap[path]);
  }

  // Photos with any other name fill the main slot first, then the empty extra slots.
  for (const view of views) {
    const next = result[view] ? undefined : unnamed.shift();
    if (next) result[view] = { src: next, placeholder: false };
  }

  // Slots still empty show their own drag-and-drop placeholder.
  for (const path of Object.keys(placeholderMap)) {
    if (!path.startsWith(prefix) || !placeholderMap[path]) continue;
    const base = baseName(path.slice(prefix.length));
    const view = views.find((v) => base.endsWith(v));
    if (view && !result[view]) result[view] = { src: placeholderMap[path], placeholder: true };
  }
  return result;
}
