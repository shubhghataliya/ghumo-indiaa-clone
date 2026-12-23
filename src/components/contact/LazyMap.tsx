"use client";

import { MapPin } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import { site } from "@/data/site";

/** Google Map iframe that is only injected once the block scrolls near the viewport. */
export function LazyMap() {
  const [ref, inView] = useInView<HTMLDivElement>({ rootMargin: "200px 0px", threshold: 0 });
  return (
    <div ref={ref} className="relative h-full min-h-[360px] overflow-hidden rounded-3xl bg-mist shadow-card">
      {inView ? (
        <iframe
          title="Ghumo Indiaa office location"
          src={site.mapEmbed}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="skeleton absolute inset-0 grid place-items-center">
          <MapPin className="size-10 text-brand" />
        </div>
      )}
    </div>
  );
}
