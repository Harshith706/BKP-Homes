"use client";

import Image from "next/image";
import { useState } from "react";

type RemoteImageProps = {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

export default function RemoteImage({
  src,
  alt,
  className,
  sizes = "100vw",
  priority = false,
}: RemoteImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-warm-beige via-ivory to-champagne/20 ${className ?? ""}`}
      >
        <span className="px-6 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-walnut/50">
          Image unavailable
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
