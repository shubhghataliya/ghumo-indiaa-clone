import Link from "next/link";
import { Plane } from "lucide-react";
import { cn } from "@/lib/cn";

/** Wordmark recreated in type: navy "ghumo" + orange "indiaa" with a small plane and pin. */
export function Logo({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} aria-label="Ghumo Indiaa – home" className={cn("relative inline-flex items-end font-logo leading-none", className)}>
      <span className="text-[1.4rem] sm:text-[1.75rem] font-bold tracking-tight text-navy">ghum</span>
      <span className="relative text-[1.4rem] sm:text-[1.75rem] font-bold text-navy">
        o
        <span aria-hidden className="absolute -top-2 left-1/2 size-2 -translate-x-1/2 rounded-full border-2 border-navy bg-white" />
      </span>
      <span className="text-[1.4rem] sm:text-[1.75rem] font-bold tracking-tight text-brand">indiaa</span>
      <Plane aria-hidden className="absolute -top-2.5 right-[26%] size-4 -rotate-12 text-brand" fill="currentColor" strokeWidth={1} />
    </Link>
  );
}
