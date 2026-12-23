import { Compass } from "lucide-react";
import { ArrowButton } from "@/components/ui/ArrowButton";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center bg-mist px-5 pt-28 text-center">
      <div>
        <Compass className="mx-auto size-16 animate-[spin_8s_linear_infinite] text-brand" />
        <p className="mt-6 font-display text-8xl font-bold text-navy">404</p>
        <h1 className="mt-2 font-display text-3xl font-semibold text-navy">Looks like you&apos;ve wandered off the map</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ArrowButton href="/" variant="blue">Back to Home</ArrowButton>
          <ArrowButton href="/tour-packages">Explore Tours</ArrowButton>
        </div>
      </div>
    </section>
  );
}
