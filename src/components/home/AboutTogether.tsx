import { Route, ShieldCheck, Star, Wallet } from "lucide-react";
import { LazyImage } from "@/components/ui/LazyImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const features = [
  { icon: Route, title: "Exclusive Trips", text: "Thoughtfully designed itineraries that go beyond the usual tourist trail." },
  { icon: ShieldCheck, title: "Safe & Trusted", text: "Verified hotels, licensed drivers and 24/7 on-trip support." },
  { icon: Wallet, title: "Best Price", text: "Transparent, affordable pricing with no hidden charges." },
];

/** "Lets Go Together" split section — shared by Home and About pages. */
export function AboutTogether({ withFeatures = true }: { withFeatures?: boolean }) {
  return (
    <section className="overflow-hidden bg-white py-20 sm:py-28">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal direction="left" className="relative mx-auto w-full max-w-[460px]">
          <div aria-hidden className="absolute -left-6 top-8 h-full w-[78%] rounded-full bg-gradient-to-b from-[#ffdcc2] to-[#ffefe2]" />
          <LazyImage
            src="/images/traveller.jpg"
            alt="Backpacker walking through a green Himalayan valley"
            sizes="(min-width: 1024px) 460px, 90vw"
            className="relative aspect-[4/5] rounded-t-full rounded-b-[2.5rem] shadow-card"
          />
          <div className="absolute -bottom-6 right-0 flex animate-float items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-card sm:-right-6">
            <span className="grid size-11 place-items-center rounded-full bg-brand-50 text-brand">
              <Star className="size-5" fill="currentColor" />
            </span>
            <div>
              <p className="font-display text-xl font-semibold text-navy">4.9 / 5</p>
              <p className="text-sm text-muted">2,000+ happy travellers</p>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading eyebrow="Lets Go Together" title="We Take You The Places, You Make The Memory" />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted">
              We take you on unforgettable journeys, where every moment is yours to cherish. Explore new destinations
              and create lasting memories that will stay with you forever — adventure awaits!
            </p>
          </Reveal>

          {withFeatures && (
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {features.map(({ icon: Icon, title, text }, i) => (
                <Reveal as="li" key={title} delay={0.15 + i * 0.1}>
                  <div className="group h-full rounded-2xl border border-navy/10 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-card">
                    <span className="grid size-14 place-items-center rounded-full bg-gradient-to-br from-[#ffd2b0] to-[#ffe9d8] text-navy transition-colors duration-300 group-hover:from-navy group-hover:to-navy-700 group-hover:text-white">
                      <Icon className="size-6" />
                    </span>
                    <h3 className="mt-4 font-sans text-lg font-medium text-navy">{title}</h3>
                    <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
