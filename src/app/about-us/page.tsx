import type { Metadata } from "next";
import { AboutTogether } from "@/components/home/AboutTogether";
import { Reviews } from "@/components/home/Reviews";
import { CtaBand } from "@/components/about/CtaBand";
import { Gallery } from "@/components/about/Gallery";
import { Stats } from "@/components/about/Stats";
import { WhyChooseUs } from "@/components/about/WhyChooseUs";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { PageBanner } from "@/components/ui/PageBanner";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Ghumo Indiaa — a Greater Noida travel agency crafting unforgettable journeys across India.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" crumbs={[{ label: "About Us" }]} />
      <div className="flex justify-center bg-mist pb-4">
        <ArrowButton href="/destinations">View All Destination</ArrowButton>
      </div>
      <AboutTogether />
      <Stats />
      <WhyChooseUs />
      <Gallery />
      <Reviews />
      <CtaBand />
    </>
  );
}
