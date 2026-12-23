"use client";

import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { LazyImage } from "@/components/ui/LazyImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLenis } from "@/components/providers/SmoothScroll";
import { cn } from "@/lib/cn";

const photos = [
  { src: "/images/about-lake.jpg", alt: "Turquoise mountain lake with a canoe", span: "lg:col-span-2 lg:row-span-2" },
  { src: "/images/dest-rajasthan.jpg", alt: "Hawa Mahal in Jaipur", span: "" },
  { src: "/images/blog-kerala.jpg", alt: "Houseboat on the Kerala backwaters", span: "" },
  { src: "/images/about-team.jpg", alt: "Friends photographing hot-air balloons", span: "lg:col-span-2" },
  { src: "/images/blog-golden-temple.jpg", alt: "Golden Temple at dusk", span: "" },
  { src: "/images/pkg-taj-arch.jpg", alt: "Taj Mahal framed by an arch", span: "" },
  { src: "/images/about-street.jpg", alt: "Traveller walking down a narrow old-town lane", span: "lg:col-span-2" },
];

/** Bento photo gallery with a keyboard-navigable lightbox. */
export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const lenis = useLenis();

  useEffect(() => {
    if (open === null) return;
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % photos.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [open, lenis]);

  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length));

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Moments From The Road" title="Our Travel Gallery" align="center" />
        <div className="mt-14 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 lg:grid-cols-4">
          {photos.map((p, i) => (
            <Reveal key={p.src} delay={(i % 4) * 0.08} direction="scale" className={cn("h-full", p.span)}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${p.alt}`}
                className="group relative block h-full w-full overflow-hidden rounded-2xl"
              >
                <LazyImage src={p.src} alt={p.alt} sizes="(min-width: 1024px) 50vw, 50vw" className="h-full w-full" imgClassName="group-hover:scale-110" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute bottom-3 left-4 translate-y-2 text-left text-sm font-medium text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {p.alt}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[80] grid place-items-center bg-ink/90 p-4 backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
          >
            <motion.div
              key={open}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative aspect-[3/2] w-full max-w-5xl overflow-hidden rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={photos[open].src} alt={photos[open].alt} fill sizes="90vw" quality={85} className="object-cover" />
              <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5 text-white">{photos[open].alt}</p>
            </motion.div>
            <button type="button" aria-label="Close" onClick={() => setOpen(null)} className="absolute right-5 top-5 grid size-11 place-items-center rounded-full bg-white/15 text-white hover:bg-brand">
              <X className="size-5" />
            </button>
            <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }} className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-brand sm:left-6">
              <ChevronLeft className="size-5" />
            </button>
            <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }} className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/15 text-white hover:bg-brand sm:right-6">
              <ChevronRight className="size-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
