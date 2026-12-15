import React from "react";

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  pictureClassName?: string;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
}

/**
 * Renders AVIF and WebP `<source>` variants before the JPEG/PNG `<img>` fallback
 * for local `/images/*` assets, preserving layout dimensions and aspect ratios.
 */
export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  className = "",
  pictureClassName = "block w-full h-full",
  loading = "lazy",
  fetchPriority
}) => {
  const isLocalOptimizable =
    src.startsWith("/images/") && /\.(jpe?g|png)$/i.test(src);

  const avifSrc = isLocalOptimizable
    ? src.replace(/\.(jpe?g|png)$/i, ".avif")
    : null;
  const webpSrc = isLocalOptimizable
    ? src.replace(/\.(jpe?g|png)$/i, ".webp")
    : null;

  return (
    <picture className={pictureClassName}>
      {avifSrc && <source srcSet={avifSrc} type="image/avif" />}
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={loading === "eager" ? "sync" : "async"}
        fetchPriority={fetchPriority}
        className={className}
      />
    </picture>
  );
};
