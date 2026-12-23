import { ArrowButton } from "@/components/ui/ArrowButton";
import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { destinations, listingCount } from "@/data/destinations";
import { DestinationCard } from "./DestinationCard";

export function PopularDestinations() {
  const featured = destinations.filter((d) => d.category);
  return (
    <>
      <section className="bg-mist pb-20 pt-20 sm:pt-28">
        <div className="container-x">
          <div className="grid gap-8 border-b border-navy/15 pb-12 md:grid-cols-2 md:items-center">
            <SectionHeading eyebrow="Best Place For You" title="Popular Destinations" />
            <Reveal delay={0.1} className="md:pl-16">
              <p className="font-display text-2xl font-semibold text-navy">
                <span className="text-brand-soft">
                  <Counter to={850} suffix="+" />
                </span>{" "}
                Destinations
              </p>
              <p className="mt-2 text-lg leading-relaxed text-muted">
                Ghumo Indiaa is one of the most popular travel agencies for those who want to explore the world and make
                every trip an adventure.
              </p>
            </Reveal>
          </div>

          <div className="mx-auto mt-14 grid max-w-md gap-10 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {featured.map((d, i) => (
              <Reveal key={d.id} delay={i * 0.12} className={i === 2 ? "sm:col-span-2 sm:mx-auto sm:w-1/2 lg:col-span-1 lg:mx-0 lg:w-full" : ""}>
                <DestinationCard destination={d} listings={listingCount(d)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <div className="flex justify-center bg-white pt-6">
        <Reveal direction="scale">
          <ArrowButton href="/destinations">View All Destination</ArrowButton>
        </Reveal>
      </div>
    </>
  );
}
