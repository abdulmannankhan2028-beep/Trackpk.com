type ProductPhotoProps = {
  src?: string;
  alt: string;
  filename: string;
  className: string;
  width?: number;
  height?: number;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
};

export function ProductPhoto({
  src,
  alt,
  filename,
  className,
  width = 768,
  height = 1024,
  loading = "lazy",
  fetchPriority = "auto",
}: ProductPhotoProps) {
  if (src) {
    return (
      <img
        className={className}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
      />
    );
  }

  return (
    <div
      className={`${className} product-photo-placeholder`}
      role="img"
      aria-label={`${alt} — photo placeholder: ${filename}`}
      data-filename={filename}
    >
      <span aria-hidden="true">{filename}</span>
    </div>
  );
}
