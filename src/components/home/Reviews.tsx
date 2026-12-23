"use client";

import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { LazyImage } from "@/components/ui/LazyImage";
import { PlanePath } from "@/components/ui/PlanePath";
import { Reveal } from "@/components/ui/Reveal";
import { useInView } from "@/hooks/useInView";
import { reviews } from "@/data/reviews";

const AUTOPLAY_MS = 6000;

export function Reviews() {
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const [ref, inView] = useInView<HTMLElement>({ once: false, threshold: 0.3 });

  const go = useCallback(
    (step: number) => setState(([i]) => [(i + step + reviews.length) % reviews.length, step]),
    [],
  );

  // Autoplay only while visible and not hovered.
  useEffect(() => {
    if (paused || !inView) return;
    const id = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, inView, go, index]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  const review = reviews[index];

  return (
    <section ref={ref} className="relative isolate overflow-hidden py-16 sm:py-24">
      <LazyImage
        src="/images/reviews-bg.jpg"
        alt=""
        sizes="100vw"
        className="!absolute inset-0 -z-10"
        imgClassName="object-[75%_center]"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-white/30 via-transparent to-transparent" />

      <div className="container-x">
        <Reveal direction="left" className="relative max-w-[600px] rounded-2xl bg-mist/90 p-6 backdrop-blur-sm sm:p-12">
          <PlanePath tone="dark" className="absolute right-8 top-6 hidden h-48 w-24 sm:block" />
          <p className="font-sans text-xl text-navy">Why Choose Us</p>
          <h2 className="mt-2 max-w-[380px] font-display text-3xl font-semibold leading-tight text-navy sm:text-[2.9rem]">
            Top Reviews For Our Clients
          </h2>

          <div
            className="relative mt-10"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            aria-roledescription="carousel"
            aria-label="Client reviews"
          >
            <div className="relative min-h-[360px] overflow-hidden sm:min-h-[320px]">
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.figure
                  key={index}
                  custom={dir}
                  variants={{
                    enter: (d: number) => ({ x: d > 0 ? 120 : -120, opacity: 0 }),
                    center: { x: 0, opacity: 1 },
                    exit: (d: number) => ({ x: d > 0 ? -120 : 120, opacity: 0 }),
                  }}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.4}
                  onDragEnd={onDragEnd}
                  className="cursor-grab rounded-2xl bg-white p-6 shadow-soft active:cursor-grabbing sm:p-8"
                  aria-live="polite"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5 text-brand" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="size-4" fill="currentColor" />
                      ))}
                    </div>
                    <Quote className="size-8 text-brand/25" fill="currentColor" />
                  </div>
                  <blockquote className="mt-4 text-[1.05rem] leading-7 text-navy">{review.text}</blockquote>
                  <figcaption className="mt-7 flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-full bg-gradient-to-br from-brand to-brand-soft font-display font-semibold text-white">
                      {review.name[0]}
                    </span>
                    <span>
                      <span className="block font-medium text-ink">{review.name}</span>
                      <span className="text-sm text-muted">{review.location}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex gap-2">
                {reviews.map((r, i) => (
                  <button
                    key={r.name}
                    type="button"
                    aria-label={`Show review ${i + 1}`}
                    aria-current={i === index}
                    onClick={() => setState([i, i > index ? 1 : -1])}
                    className={`h-2.5 rounded-full transition-all duration-300 ${i === index ? "w-8 bg-brand" : "w-2.5 bg-navy/25 hover:bg-navy/50"}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous review"
                  className="grid size-11 place-items-center rounded-full bg-white text-navy shadow transition-colors hover:bg-brand hover:text-white"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next review"
                  className="grid size-11 place-items-center rounded-full bg-navy text-white shadow transition-colors hover:bg-brand"
                >
                  <ChevronRight className="size-5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
