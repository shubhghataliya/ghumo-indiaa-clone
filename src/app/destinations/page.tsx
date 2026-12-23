import type { Metadata } from "next";
import { DestinationCard } from "@/components/home/DestinationCard";
import { PageBanner } from "@/components/ui/PageBanner";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { destinations, listingCount } from "@/data/destinations";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Explore every destination Ghumo Indiaa travels to — from Delhi and Agra to Rajasthan, Kerala and Kashmir.",
};

export default function DestinationsPage() {
  return (
    <>
      <PageBanner title="Destinations" crumbs={[{ label: "Destinations" }]} />
      <section className="bg-mist pb-24 pt-16">
        <div className="container-x">
          <SectionHeading eyebrow="Best Place For You" title="All Destinations" align="center" />
          <div className="mx-auto mt-14 grid max-w-md gap-10 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {destinations.map((d, i) => (
              <Reveal key={d.id} delay={(i % 3) * 0.1}>
                <DestinationCard destination={d} listings={listingCount(d)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
