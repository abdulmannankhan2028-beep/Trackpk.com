import { visibleProducts } from "@/data/products";

/** After the page has loaded, quietly fetch every shown product photo so scrolling and hover swaps are instant. */
export function warmProductImages() {
  if (typeof window === "undefined") return;
  const urls = Array.from(
    new Set(
      visibleProducts.flatMap((product) =>
        product.images
          .filter((image) => image.src && !image.placeholder)
          .map((image) => image.src as string),
      ),
    ),
  );
  let cancelled = false;
  const idle = (cb: () => void) =>
    "requestIdleCallback" in window
      ? window.requestIdleCallback(cb, { timeout: 2000 })
      : globalThis.setTimeout(cb, 200);
  const start = () => {
    let i = 0;
    const next = () => {
      if (cancelled || i >= urls.length) return;
      // Load a few at a time so the photos on screen keep priority.
      urls.slice(i, i + 4).forEach((url) => {
        const img = new Image();
        img.decoding = "async";
        img.src = url;
      });
      i += 4;
      idle(next);
    };
    idle(next);
  };
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
  return () => {
    cancelled = true;
    window.removeEventListener("load", start);
  };
}
