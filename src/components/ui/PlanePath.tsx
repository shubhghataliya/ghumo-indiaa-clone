"use client";

import { motion } from "motion/react";
import { Plane, MapPin } from "lucide-react";
import { useId } from "react";
import { useInView } from "@/hooks/useInView";
import { cn } from "@/lib/cn";

type Props = {
  className?: string;
  /** Mirror the drawing horizontally. */
  flip?: boolean;
  tone?: "light" | "dark";
};

/** Decorative dashed flight path with a plane and a map pin, drawn on scroll. */
export function PlanePath({ className, flip, tone = "light" }: Props) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 });
  const stroke = tone === "light" ? "#c3c8d2" : "#14254c";
  const maskId = `plane-path-${useId().replace(/:/g, "")}`;
  const d = "M30 22 C 0 70, -6 140, 60 150 S 150 170, 120 220 S 40 250, 20 250";

  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none", flip && "-scale-x-100", className)}>
      <svg viewBox="0 0 160 260" fill="none" className="h-full w-full overflow-visible">
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse">
            {/* The mask reveals the dashed line progressively, so the dashes survive the draw animation. */}
            <motion.path
              d={d}
              stroke="white"
              strokeWidth="6"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: inView ? 1 : 0 }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
            />
          </mask>
        </defs>
        <path d={d} stroke={stroke} strokeWidth="2.5" strokeDasharray="6 7" strokeLinecap="round" mask={`url(#${maskId})`} />
      </svg>
      <Plane
        className={cn("absolute left-[8%] top-0 size-8 -rotate-45 animate-fly", tone === "light" ? "text-[#b9bfcb]" : "text-ink")}
        fill="currentColor"
        strokeWidth={1}
      />
      <MapPin
        className={cn("absolute left-[66%] top-[50%] size-6 rotate-[-25deg]", tone === "light" ? "text-[#b9bfcb]" : "text-ink")}
        strokeWidth={2.2}
      />
    </div>
  );
}
