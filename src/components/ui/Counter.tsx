"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { useInView } from "@/hooks/useInView";

/** Counts up from 0 when scrolled into view (IntersectionObserver-triggered). */
export function Counter({ to, suffix = "", duration = 1.8 }: { to: number; suffix?: string; duration?: number }) {
  const [wrapRef, inView] = useInView<HTMLSpanElement>({ threshold: 0.6 });
  const textRef = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || !textRef.current) return;
    const node = textRef.current;
    if (reduce) {
      node.textContent = `${to.toLocaleString("en-IN")}${suffix}`;
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => (node.textContent = `${Math.round(v).toLocaleString("en-IN")}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, to, suffix, duration, reduce]);

  return (
    <span ref={wrapRef}>
      <span ref={textRef}>0{suffix}</span>
    </span>
  );
}
