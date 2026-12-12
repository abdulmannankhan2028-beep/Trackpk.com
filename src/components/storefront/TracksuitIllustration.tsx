import type { StoreProduct } from "@/data/products";
import type { ProductView } from "@/data/products";
import { ProductPhoto } from "@/components/storefront/ProductPhoto";

export function TracksuitIllustration({
  product,
  className,
  detail = false,
  closeup = false,
  view = "main",
}: {
  product: StoreProduct;
  className?: string;
  detail?: boolean;
  closeup?: boolean;
  view?: ProductView;
}) {
  const image = product.images.find((item) => item.view === view);

  return (
    <div
      className={`track-art track-art--${product.artStyle}${detail ? " track-art--detail" : ""}${closeup ? " track-art--closeup" : ""}${className ? ` ${className}` : ""}`}
    >
      {image?.src ? (
        <ProductPhoto
          className="track-art__photo"
          src={image.src}
          alt={`${product.name} ${image.label.toLowerCase()} view`}
          filename={image.filename}
        />
      ) : null}
      <div className="track-art__caption">
        <span>{product.category}</span>
        <span>DESIGN STUDY / 01</span>
      </div>
      {!image?.src ? (
        <svg
          className="track-art__illustration"
          viewBox="0 0 520 560"
          role="img"
          aria-label={`${product.name} tracksuit illustration`}
        >
          <ellipse className="track-art__shadow" cx="273" cy="488" rx="170" ry="18" />
          <g className="track-art__garment">
            <path d="M145 110 202 74l36 20 38-20 58 36-29 70-31-17v165H152V163l-30 17-28-70 51-36Z" />
            <path
              className="track-art__detail"
              d="m202 74 36 20 38-20-14 58-24 24-24-24-12-58Zm36 20v62m-80-18 18 8v70m111-70-18 8v70M151 294h123M158 315h111"
            />
            <path d="m205 324 33 13 36-13 15 28-12 116-7 33h-50l-6-106-9 106h-50l-7-33-12-116 15-28Z" />
            <path
              className="track-art__detail"
              d="m238 337-4 54 15 25m25-82 10 74m-123-75 9 75m-7 34h47m17 0h48"
            />
          </g>
        </svg>
      ) : null}
      <span className="track-art__sample">TRACK.PK · ORIGINAL COLOR</span>
    </div>
  );
}
