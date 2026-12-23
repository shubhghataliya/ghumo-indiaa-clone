import { Hero } from "@/components/home/Hero";
import { PopularDestinations } from "@/components/home/PopularDestinations";
import { AboutTogether } from "@/components/home/AboutTogether";
import { PackagesShowcase } from "@/components/home/PackagesShowcase";
import { Reviews } from "@/components/home/Reviews";

export default function HomePage() {
  return (
    <>
      <Hero />
      <PopularDestinations />
      <AboutTogether />
      <PackagesShowcase />
      <Reviews />
    </>
  );
}
