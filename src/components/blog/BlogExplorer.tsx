"use client";

import { AnimatePresence, motion } from "motion/react";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { BlogCard } from "./BlogCard";
import { blogCategories, blogs } from "@/data/blogs";
import { cn } from "@/lib/cn";

const PAGE = 3;

export function BlogExplorer() {
  const [cat, setCat] = useState<(typeof blogCategories)[number]>("All");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs.filter(
      (b) => (cat === "All" || b.category === cat) && (!q || `${b.title} ${b.excerpt}`.toLowerCase().includes(q)),
    );
  }, [cat, query]);

  const showFeatured = cat === "All" && !query;
  const [featured, ...rest] = filtered;
  const grid = showFeatured ? rest : filtered;

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Blog categories">
          {blogCategories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              onClick={() => {
                setCat(c);
                setVisible(PAGE);
              }}
              className={cn(
                "relative shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-colors",
                cat === c ? "text-white" : "bg-white text-navy hover:text-brand",
              )}
            >
              {cat === c && <motion.span layoutId="blog-cat" className="absolute inset-0 rounded-full bg-navy" />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
        <label className="relative w-full md:max-w-xs">
          <span className="sr-only">Search articles</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles"
            className="w-full rounded-full border border-navy/10 bg-white py-2.5 pl-12 pr-4 outline-none focus:border-brand focus:ring-4 focus:ring-brand/15"
          />
        </label>
      </div>

      {showFeatured && featured && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mt-10">
          <BlogCard blog={featured} featured />
        </motion.div>
      )}

      <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {grid.slice(0, visible).map((b) => (
            <motion.div
              key={b.slug}
              layout
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <BlogCard blog={b} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && <p className="py-16 text-center text-lg text-muted">No articles match your search.</p>}

      {grid.length > visible && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE)}
            className="rounded-full bg-brand px-8 py-3 font-display font-medium text-white shadow-glow-orange transition-transform hover:-translate-y-0.5"
          >
            Load more articles
          </button>
        </div>
      )}
    </div>
  );
}
