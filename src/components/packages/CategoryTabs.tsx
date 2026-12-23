"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

type Tab<T extends string> = { id: T; label: string };

type Props<T extends string> = {
  tabs: Tab<T>[];
  active: T;
  onChange: (id: T) => void;
  className?: string;
  layoutId?: string;
};

/** Pill tab bar: active tab is black, the rest are glowing orange pills (as in the reference). */
export function CategoryTabs<T extends string>({ tabs, active, onChange, className, layoutId = "tab-pill" }: Props<T>) {
  return (
    <div
      role="tablist"
      aria-label="Package categories"
      className={cn("no-scrollbar flex gap-2.5 overflow-x-auto rounded-full bg-white p-3 sm:p-5", className)}
    >
      {tabs.map((t) => {
        const isActive = t.id === active;
        return (
          <button
            key={t.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(t.id)}
            className={cn(
              "relative shrink-0 rounded-full px-5 py-2.5 font-display text-base font-medium transition-[color,box-shadow,transform] duration-300 hover:-translate-y-0.5 sm:text-lg",
              isActive ? "text-white" : "bg-brand text-navy shadow-[0_4px_16px_rgb(255_123_13/0.5)]",
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full bg-black shadow-[0_4px_14px_rgb(0_0_0/0.35)]"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative">{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}
