"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { CategoryTabs } from "@/components/packages/CategoryTabs";
import { PackageCard } from "@/components/packages/PackageCard";
import { categories, packages, type Category } from "@/data/packages";

export function PackagesShowcase() {
  const [active, setActive] = useState<Category>("delhi");
  const list = packages.filter((p) => p.category === active);

  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Best Packages" title="Affordable Packages" align="center" />
        <Reveal delay={0.1} className="mx-auto mt-10 max-w-[1140px]">
          <CategoryTabs tabs={categories} active={active} onChange={setActive} />
        </Reveal>

        <div className="mx-auto mt-10 max-w-[1100px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              role="tabpanel"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {list.map((p, i) => (
                <motion.div
                  key={p.slug}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.5 }}
                >
                  <PackageCard pkg={p} />
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <Reveal className="mt-14 flex justify-center">
          <ArrowButton href={`/tour-packages?category=${active}`} variant="blue">
            View All Packages
          </ArrowButton>
        </Reveal>
      </div>
    </section>
  );
}
