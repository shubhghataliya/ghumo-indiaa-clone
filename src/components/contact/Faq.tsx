"use client";

import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/cn";

const faqs = [
  { q: "How do I book a tour package?", a: "Click “Book Now” on any package, fill in your details and preferred date. Our team will call you within 24 hours to confirm availability and share payment options." },
  { q: "Can I customise an itinerary?", a: "Absolutely. Every package can be tailored — add destinations, upgrade hotels or change the pace. Just tell us what you have in mind via the contact form." },
  { q: "What is your cancellation policy?", a: "Free cancellation up to 15 days before departure. Cancellations within 15 days are charged according to hotel and transport partner policies." },
  { q: "Do you arrange pickups from airports and railway stations?", a: "Yes — pickups and drops from Delhi airport, major railway stations and hotels in the NCR are included in most packages." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={cn("rounded-2xl border bg-white transition-colors", isOpen ? "border-brand/40 shadow-soft" : "border-navy/10")}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg font-medium text-navy"
              >
                {f.q}
                <span className={cn("grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300", isOpen ? "rotate-45 bg-brand text-white" : "bg-mist text-navy")}>
                  <Plus className="size-4" />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-6 leading-relaxed text-muted">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
