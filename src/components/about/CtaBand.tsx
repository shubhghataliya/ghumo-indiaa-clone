import Image from "next/image";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Reveal } from "@/components/ui/Reveal";

export function CtaBand() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-x">
        <Reveal direction="scale" className="relative isolate overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-16 sm:py-20">
          <Image src="/images/page-banner.jpg" alt="" fill sizes="(min-width: 1240px) 1200px, 100vw" className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy/90 to-navy/60" />
          <p className="text-lg text-white/85">Ready for your next adventure?</p>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-3xl font-semibold leading-tight text-white sm:text-5xl">
            Let&apos;s plan the trip you&apos;ll talk about for years
          </h2>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ArrowButton href="/tour-packages" variant="orange">Explore Tours</ArrowButton>
            <ArrowButton href="/contact" variant="blue">Talk to an Expert</ArrowButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
