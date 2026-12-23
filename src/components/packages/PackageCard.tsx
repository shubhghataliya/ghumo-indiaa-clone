"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { CalendarDays, ChevronDown, Star, User, Users } from "lucide-react";
import { useState } from "react";
import { LazyImage } from "@/components/ui/LazyImage";
import { formatINR, type TourPackage } from "@/data/packages";

const VISIBLE = 6;

export function PackageCard({ pkg }: { pkg: TourPackage }) {
  const [expanded, setExpanded] = useState(false);
  const extra = pkg.places.length - VISIBLE;
  const shown = expanded ? pkg.places : pkg.places.slice(0, VISIBLE);
  const href = `/tour-packages/${pkg.slug}`;
  const GroupIcon = pkg.groupLabel === "Per Person" ? User : Users;

  return (
    <article className="group flex h-full flex-col rounded-2xl bg-white p-5 shadow-[0_6px_24px_-14px_rgb(20_37_76/0.25)] transition-shadow duration-500 hover:shadow-card">
      <Link href={href} className="relative block overflow-hidden rounded-xl" tabIndex={-1} aria-hidden>
        <LazyImage
          src={pkg.image}
          alt=""
          sizes="(min-width: 1024px) 330px, (min-width: 640px) 45vw, 90vw"
          className="aspect-[6/7] rounded-xl"
          imgClassName="group-hover:scale-105"
        />
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[0.95rem] font-medium text-navy shadow">
          <Star className="size-4 text-brand" fill="currentColor" /> {pkg.rating.toFixed(1)}
        </span>
      </Link>

      <div className="mt-3 flex items-center gap-3 rounded-lg bg-mist px-4 py-3 text-[0.95rem] text-muted">
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="size-4 text-sky" /> {pkg.days} Days
        </span>
        <span aria-hidden className="size-2 rounded-full border-2 border-brand" />
        <span className="inline-flex items-center gap-1.5">
          <GroupIcon className="size-4 text-sky" /> {pkg.groupLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-1 pt-5 sm:px-3">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-[1.6rem] font-medium leading-tight text-navy">
            <Link href={href} className="transition-colors hover:text-brand">
              {pkg.title}
            </Link>
          </h3>
          <p className="shrink-0 text-right font-display leading-tight">
            <span className="block text-xl font-medium text-brand">₹ {formatINR(pkg.price)}/</span>
            <span className="text-sm text-navy">Only</span>
          </p>
        </div>

        <ul className="mt-3 list-disc space-y-1 pl-10 font-display font-medium text-navy marker:text-navy">
          <AnimatePresence initial={false}>
            {shown.map((place, i) => (
              <motion.li
                key={`${place}-${i}`}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
              >
                {place}
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        {extra > 0 && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="mt-2 inline-flex w-fit items-center gap-1 pl-5 text-sm font-medium text-sky transition-colors hover:text-brand"
          >
            {expanded ? "Show less" : `+${extra} more places`}
            <ChevronDown className={`size-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
        )}

        <div className="mt-auto pt-6">
          <Link
            href={`${href}#booking`}
            className="inline-flex rounded-full bg-brand px-6 py-2.5 text-[0.95rem] font-medium text-white shadow-[0_6px_14px_-4px_rgb(255_123_13/0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff8f33]"
          >
            Book Now
          </Link>
        </div>
      </div>
    </article>
  );
}
