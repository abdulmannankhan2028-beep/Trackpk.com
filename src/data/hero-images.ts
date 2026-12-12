// Top slideshow photos live in src/hero-images/, separate from product photos.
// Named hero-photo-1 … hero-photo-4 (any image type); the matching .placeholder.webp is the placeholder.
const photos = import.meta.glob(
  [
    "/src/hero-images/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}",
    "!/src/hero-images/*.placeholder.webp",
  ],
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

const placeholders = import.meta.glob("/src/hero-images/*.placeholder.webp", {
  eager: true,
  query: "?url",
  import: "default",
}) as Record<string, string>;

function find(map: Record<string, string>, wanted: string) {
  const key = Object.keys(map).find(
    (path) =>
      path
        .split("/")
        .pop()
        ?.toLowerCase()
        .replace(/\.[^.]+$/, "")
        .replace(/\.placeholder$/, "")
        .replace(/[^a-z0-9]/g, "") === wanted,
  );
  return key ? map[key] : undefined;
}

export function heroImage(
  slot: number,
  photoMap: Record<string, string> = photos,
  placeholderMap: Record<string, string> = placeholders,
) {
  const wanted = `herophoto${slot}`;
  return find(photoMap, wanted) ?? find(placeholderMap, wanted);
}
