"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { PlanePath } from "@/components/ui/PlanePath";

const ease = [0.22, 1, 0.36, 1] as const;
const words = ["Journey", "Your", "Dream", "Destination"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);

  return (
    <section ref={ref} className="relative bg-haze pb-16 sm:pb-24">
      <div className="relative h-[52vh] min-h-[340px] overflow-hidden sm:h-[62vh] lg:h-[70vh] lg:max-h-[640px]">
        <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
          <Image
            src="/images/hero-beach.jpg"
            alt="Turquoise sea and palm trees on a sunny tropical beach"
            fill
            priority
            quality={85}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/25" />
      </div>

      <div className="container-x relative -mt-40 sm:-mt-52 lg:-mt-56">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
          className="relative mx-auto max-w-[850px] overflow-hidden rounded-3xl bg-white px-5 pb-14 pt-14 text-center shadow-soft sm:px-12 sm:pb-[4.5rem] sm:pt-[4.5rem]"
        >
          <PlanePath className="absolute left-6 top-16 hidden h-64 w-36 sm:block lg:left-12" />
          <PlanePath flip className="absolute right-6 top-16 hidden h-64 w-36 sm:block lg:right-12" />

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease }}
            className="relative font-display text-lg tracking-tight text-navy sm:text-2xl"
          >
            Get unforgettable pleasure with us
          </motion.p>

          <h1 className="relative mx-auto mt-5 max-w-[640px] font-display text-[2.4rem] font-bold leading-[1.15] tracking-[-0.03em] text-navy sm:text-6xl lg:text-[4rem]">
            {words.map((w, i) => (
              <span key={w} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className={`inline-block ${w === "Dream" ? "bg-gradient-to-r from-brand to-[#ffa04d] bg-clip-text text-transparent" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.8, delay: 0.45 + i * 0.1, ease }}
                >
                  {w}
                </motion.span>
                {i < words.length - 1 && <span>&nbsp;</span>}
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.95, ease }}
            className="relative mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <ArrowButton href="/tour-packages" variant="blue">
              Explore Tours
            </ArrowButton>
            <ArrowButton href="/contact" variant="orange">
              Contact Us
            </ArrowButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
