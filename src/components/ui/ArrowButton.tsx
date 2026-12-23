import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "orange" | "blue" | "solid";

const variants: Record<Variant, string> = {
  orange: "bg-gradient-to-r from-brand-soft to-[#ff9a52] shadow-glow-orange",
  blue: "bg-gradient-to-r from-sky-soft to-sky-light shadow-glow-blue",
  solid: "bg-brand shadow-glow-orange",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

/** Pill CTA with a circular arrow badge – the signature button of the design. */
export function ArrowButton({ href, children, variant = "orange", className }: Props) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-4 rounded-full py-3 pl-6 pr-3 font-display text-base font-medium text-white transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0 sm:text-lg",
        variants[variant],
        className,
      )}
    >
      <span className="underline decoration-1 underline-offset-4 group-hover:decoration-2">{children}</span>
      <span className="grid size-9 place-items-center rounded-full bg-white/25 transition-transform duration-300 group-hover:rotate-45">
        <ArrowUpRight className="size-5" strokeWidth={2.5} />
      </span>
    </Link>
  );
}
