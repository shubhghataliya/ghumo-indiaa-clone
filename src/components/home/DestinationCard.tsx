import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LazyImage } from "@/components/ui/LazyImage";
import type { Destination } from "@/data/destinations";

type Props = { destination: Destination; listings: number };

/** Arched (pill-shaped) destination card from the "Popular Destinations" section. */
export function DestinationCard({ destination, listings }: Props) {
  const href = destination.category ? `/tour-packages?category=${destination.category}` : "/contact";
  return (
    <Link
      href={href}
      className="group block rounded-[999px] bg-white p-2.5 shadow-card transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-25px_rgb(20_37_76/0.35)]"
    >
      <LazyImage
        src={destination.image}
        alt={`${destination.name} – ${destination.blurb}`}
        sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 90vw"
        className="aspect-[5/4] rounded-t-[999px]"
        imgClassName="group-hover:scale-110"
      />
      <div className="pb-10 pt-6 text-center">
        <h3 className="font-sans text-2xl font-medium text-navy">{destination.name}</h3>
        <p className="mt-1 text-lg text-muted">
          {listings > 0 ? `${listings} listing` : "Coming soon"}
        </p>
        <span className="mx-auto mt-5 grid size-9 place-items-center rounded-full bg-gradient-to-br from-sky-light to-sky-soft text-white transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
          <ArrowUpRight className="size-5" />
        </span>
      </div>
    </Link>
  );
}
