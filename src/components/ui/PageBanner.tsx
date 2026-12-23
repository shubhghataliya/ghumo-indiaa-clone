import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { PlanePath } from "./PlanePath";

type Props = {
  title: string;
  crumbs?: { label: string; href?: string }[];
  subtitle?: string;
};

/** Inner-page hero: large navy title with breadcrumb (mirrors the reference's sub-page headers). */
export function PageBanner({ title, crumbs = [], subtitle }: Props) {
  return (
    <section className="relative overflow-hidden bg-white pb-10 pt-32 sm:pb-14 sm:pt-36">
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-white to-mist"
      />
      <PlanePath className="absolute -top-2 right-[6%] hidden h-48 w-28 md:block" />
      <div className="container-x relative">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-sm text-muted">
            <Link href="/" className="transition-colors hover:text-brand">
              Home
            </Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="size-3.5" />
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-brand">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-brand">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
          <h1 className="font-display text-5xl font-semibold tracking-tight text-navy sm:text-6xl lg:text-7xl">{title}</h1>
          {subtitle && <p className="mt-4 max-w-2xl text-lg text-muted">{subtitle}</p>}
        </Reveal>
      </div>
    </section>
  );
}
