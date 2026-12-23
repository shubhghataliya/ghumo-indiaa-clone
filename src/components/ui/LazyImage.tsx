"use client";

import Image from "next/image";
import { useState } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";

type LazyImageProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  quality?: 75 | 85;
};

/**
 * Image that only mounts once it is near the viewport (IntersectionObserver),
 * shows a shimmer skeleton while loading and fades in when decoded.
 * The wrapper must define the size (e.g. aspect ratio or fixed height).
 */
export function LazyImage({
  src,
  alt,
  className,
  imgClassName,
  sizes = "100vw",
  priority = false,
  quality = 75,
}: LazyImageProps) {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: "300px 0px", threshold: 0 });
  const [loaded, setLoaded] = useState(false);
  const show = priority || inView;

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      {!loaded && <div aria-hidden className="skeleton absolute inset-0" />}
      {show && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          quality={quality}
          priority={priority}
          onLoad={() => setLoaded(true)}
          className={cn(
            "object-cover transition-[opacity,transform] duration-700 ease-out",
            loaded ? "opacity-100" : "opacity-0",
            imgClassName,
          )}
        />
      )}
    </div>
  );
}
