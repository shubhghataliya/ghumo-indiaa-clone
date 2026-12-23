"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpDown, Search, SearchX } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { CategoryTabs } from "./CategoryTabs";
import { PackageCard } from "./PackageCard";
import { categories, packages, type Category } from "@/data/packages";

type Filter = "all" | Category;
type Sort = "popular" | "price-asc" | "price-desc" | "duration";

const tabs: { id: Filter; label: string }[] = [{ id: "all", label: "All Tours" }, ...categories];
const isFilter = (v: string | null): v is Filter => !!v && tabs.some((t) => t.id === v);

export function PackagesExplorer() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const initial = params.get("category");
  const [filter, setFilter] = useState<Filter>(isFilter(initial) ? initial : "all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("popular");

  const changeFilter = (f: Filter) => {
    setFilter(f);
    const qs = f === "all" ? "" : `?category=${f}`;
    router.replace(`${pathname}${qs}`, { scroll: false });
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = packages.filter(
      (p) =>
        (filter === "all" || p.category === filter) &&
        (!q || p.title.toLowerCase().includes(q) || p.places.some((pl) => pl.toLowerCase().includes(q))),
    );
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "duration") sorted.sort((a, b) => b.days - a.days);
    if (sort === "popular") sorted.sort((a, b) => b.reviews - a.reviews);
    return sorted;
  }, [filter, query, sort]);

  return (
    <div>
      <CategoryTabs tabs={tabs} active={filter} onChange={changeFilter} layoutId="explorer-tab" />

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative w-full sm:max-w-sm">
          <span className="sr-only">Search packages</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by place, e.g. Taj Mahal"
            className="w-full rounded-full border border-navy/10 bg-white py-3 pl-12 pr-4 text-navy shadow-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15"
          />
        </label>
        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <p className="text-sm text-muted" aria-live="polite">
            Showing <strong className="text-navy">{results.length}</strong> {results.length === 1 ? "package" : "packages"}
          </p>
          <label className="relative">
            <span className="sr-only">Sort packages</span>
            <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-brand" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="appearance-none rounded-full border border-navy/10 bg-white py-3 pl-10 pr-6 text-sm font-medium text-navy shadow-sm outline-none focus:border-brand"
            >
              <option value="popular">Most popular</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="duration">Longest trips</option>
            </select>
          </label>
        </div>
      </div>

      <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {results.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <PackageCard pkg={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {results.length === 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-16 text-center">
          <SearchX className="mx-auto size-12 text-brand" />
          <p className="mt-4 font-display text-2xl font-medium text-navy">No packages found</p>
          <p className="mt-1 text-muted">Try another place or clear the search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              changeFilter("all");
            }}
            className="mt-6 rounded-full bg-navy px-6 py-2.5 text-white transition-colors hover:bg-brand"
          >
            Reset filters
          </button>
        </motion.div>
      )}
    </div>
  );
}

export function PackagesExplorerSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="skeleton h-[620px] rounded-2xl" />
      ))}
    </div>
  );
}
