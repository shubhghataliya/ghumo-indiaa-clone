"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

type Direction = "up" | "down" | "left" | "right" | "scale" | "fade";

const offsets: Record<Direction, { x?: number; y?: number; scale?: number }> = {
  up: { y: 40 },
  down: { y: -40 },
  left: { x: -50 },
  right: { x: 50 },
  scale: { scale: 0.92 },
  fade: {},
};

type RevealProps = {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "span";
};

/** Animates children into view once they intersect the viewport (IntersectionObserver + Motion). */
export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.7,
  className,
  as = "div",
}: RevealProps) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;
  const hidden = reduce ? { opacity: 0 } : { opacity: 0, ...offsets[direction] };

  return (
    <MotionTag
      ref={ref}
      className={className}
      initial={hidden}
      animate={inView ? { opacity: 1, x: 0, y: 0, scale: 1 } : hidden}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  );
}
