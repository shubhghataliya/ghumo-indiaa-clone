"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { Mail, Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/ui/Logo";
import { useLenis } from "@/components/providers/SmoothScroll";
import { socials } from "@/components/ui/SocialIcons";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

export function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const { scrollY, scrollYProgress } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > 320 && y > prev && !open);
  });

  // Freeze page scroll while the mobile drawer is open.
  useEffect(() => {
    if (open) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  }, [open, lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div
          className={cn(
            "mx-auto flex h-[68px] max-w-[1200px] items-center justify-between gap-2 rounded-b-2xl bg-white px-3.5 transition-all duration-300 sm:h-[76px] sm:px-9",
            scrolled ? "shadow-[0_12px_30px_-12px_rgb(20_37_76/0.25)] bg-white/95 backdrop-blur" : "shadow-[0_4px_14px_-6px_rgb(20_37_76/0.12)]",
          )}
        >
          <Logo />

          <nav aria-label="Primary" className="hidden lg:block" onMouseLeave={() => setHovered(null)}>
            <ul className="flex items-center gap-2">
              {navLinks.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <li key={link.href} onMouseEnter={() => setHovered(link.href)} className="relative">
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative z-10 block px-4 py-2 font-display text-[1.1rem] font-medium transition-colors duration-200",
                        active ? "text-brand" : "text-navy hover:text-brand",
                      )}
                    >
                      {link.label}
                    </Link>
                    {hovered === link.href && (
                      <motion.span
                        layoutId="nav-hover"
                        className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand"
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/contact"
              className="whitespace-nowrap rounded-full bg-[#ff6a13] px-4 py-2.5 text-xs font-medium sm:text-sm text-white shadow-glow-orange transition-transform duration-300 hover:-translate-y-0.5 sm:px-7 sm:py-3.5"
            >
              Contact Us
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="grid size-10 shrink-0 place-items-center rounded-lg border-2 border-navy text-navy transition-colors hover:bg-navy hover:text-white lg:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
        <motion.div
          aria-hidden
          style={{ scaleX: scrollYProgress }}
          className="mx-auto h-[3px] max-w-[1180px] origin-left rounded-full bg-gradient-to-r from-brand to-sky-light"
        />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[60] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button aria-label="Close menu" className="absolute inset-0 bg-ink/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-white p-6 shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
            >
              <div className="flex items-center justify-between">
                <Logo onClick={() => setOpen(false)} />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  className="grid size-10 place-items-center rounded-full bg-mist text-navy transition-colors hover:bg-brand hover:text-white"
                >
                  <X className="size-5" />
                </button>
              </div>

              <ul className="mt-10 space-y-1">
                {navLinks.map((link, i) => {
                  const active = isActive(pathname, link.href);
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.06 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-3.5 font-display text-xl font-medium transition-colors",
                          active ? "bg-brand-50 text-brand" : "text-navy hover:bg-mist",
                        )}
                      >
                        {link.label}
                        {active && <span className="size-2 rounded-full bg-brand" />}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-auto space-y-3 border-t border-navy/10 pt-6 text-sm text-navy">
                <a href={site.phoneHref} className="flex items-center gap-3 hover:text-brand">
                  <Phone className="size-4 text-brand" /> {site.phone}
                </a>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-brand">
                  <Mail className="size-4 text-brand" /> {site.email}
                </a>
                <div className="flex gap-2 pt-2">
                  {socials.map(({ label, href, Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="grid size-9 place-items-center rounded-full bg-mist text-navy transition-colors hover:bg-brand hover:text-white"
                    >
                      <Icon className="size-4" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
