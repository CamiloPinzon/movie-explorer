"use client";
import Image from "next/image";
import { useState } from "react";

type OptimizedImageProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
};

export default function OptimizedImage({
  src,
  alt,
  width = 300,
  height = 450,
  priority = false,
}: OptimizedImageProps) {
  const FALLBACK_SRC = `/movie-placeholder.svg`;
  const validSrc = src && src !== "N/A" ? src : FALLBACK_SRC;
  const [imgSrc, setImgSrc] = useState(validSrc);

  const handleError = () => {
    console.log("Image failed to load:", imgSrc);
    setImgSrc(FALLBACK_SRC);
  };

  return (
    <Image
      src={imgSrc}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      onError={handleError}
    />
  );
}
