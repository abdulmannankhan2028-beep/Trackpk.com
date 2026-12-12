// Every image dropped into src/home-images/ is picked up by its file name (any extension).
const files = import.meta.glob(
  "/src/home-images/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}",
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

export function homeImage(
  name: string,
  fileMap: Record<string, string> = files,
): string | undefined {
  const wanted = name.toLowerCase();
  const key = Object.keys(fileMap).find(
    (path) =>
      path
        .split("/")
        .pop()
        ?.replace(/\.[^.]+$/, "")
        .toLowerCase() === wanted,
  );
  return key ? fileMap[key] : undefined;
}
