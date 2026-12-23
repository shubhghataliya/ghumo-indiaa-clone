import { Suspense } from "react";
import { DetailSkeleton } from "@/components/ui/DetailSkeleton";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, Check, ChevronRight, MapPin, Moon, Star, Users } from "lucide-react";
import { BookingForm } from "@/components/packages/BookingForm";
import { PackageCard } from "@/components/packages/PackageCard";
import { Reveal } from "@/components/ui/Reveal";
import { categories, formatINR, getPackage, packages } from "@/data/packages";

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tour-packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackage(slug);
  return pkg ? { title: pkg.title, description: pkg.overview } : {};
}

export default function PackageDetailPage({ params }: PageProps<"/tour-packages/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <PackageDetailPageContent params={params} />
    </Suspense>
  );
}

async function PackageDetailPageContent({ params }: Pick<PageProps<"/tour-packages/[slug]">, "params">) {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) notFound();

  const category = categories.find((c) => c.id === pkg.category)!;
  const related = packages.filter((p) => p.category === pkg.category && p.slug !== pkg.slug).slice(0, 3);
  // Spread the listed places over the trip days to build a simple day-by-day plan.
  const perDay = Math.ceil(pkg.places.length / pkg.days);
  const itinerary = Array.from({ length: pkg.days }, (_, d) => pkg.places.slice(d * perDay, d * perDay + perDay)).map(
    (stops, d) => (stops.length ? stops : d === pkg.days - 1 ? ["Departure & drop-off"] : ["Leisure day"]),
  );

  const facts = [
    { icon: CalendarDays, label: "Duration", value: `${pkg.days} Days` },
    { icon: Moon, label: "Nights", value: pkg.nights ? `${pkg.nights} Nights` : "Day trip" },
    { icon: Users, label: "Group", value: pkg.groupLabel },
    { icon: Star, label: "Rating", value: `${pkg.rating.toFixed(1)} (${pkg.reviews})` },
  ];

  return (
    <>
      <section className="relative isolate flex min-h-[460px] items-end overflow-hidden pb-12 pt-36 sm:min-h-[540px]">
        <Image src={pkg.image} alt={pkg.title} fill priority quality={85} sizes="100vw" className="-z-20 object-cover" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink/90 via-ink/40 to-ink/10" />
        <div className="container-x text-white">
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-sm text-white/75">
              <Link href="/" className="hover:text-brand">Home</Link>
              <ChevronRight className="size-3.5" />
              <Link href="/tour-packages" className="hover:text-brand">Tour Packages</Link>
              <ChevronRight className="size-3.5" />
              <Link href={`/tour-packages?category=${category.id}`} className="hover:text-brand">{category.label}</Link>
            </nav>
            <h1 className="max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-6xl">{pkg.title}</h1>
            <p className="mt-4 flex items-center gap-2 text-lg text-white/85">
              <MapPin className="size-5 text-brand" /> {pkg.places.slice(0, 4).join(" · ")}
              {pkg.places.length > 4 && " …"}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-14 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_380px]">
          <div className="space-y-8">
            <Reveal className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="rounded-2xl bg-white p-4 shadow-sm">
                  <Icon className="size-5 text-brand" />
                  <p className="mt-2 text-xs uppercase tracking-wider text-muted">{label}</p>
                  <p className="font-display font-medium text-navy">{value}</p>
                </div>
              ))}
            </Reveal>

            <Reveal className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-navy">Tour Overview</h2>
              <p className="mt-3 text-lg leading-8 text-muted">{pkg.overview}</p>
            </Reveal>

            <Reveal className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-navy">Itinerary</h2>
              <ol className="mt-6 space-y-0">
                {itinerary.map((stops, i) => (
                  <li key={i} className="relative flex gap-5 pb-7 last:pb-0">
                    {i < itinerary.length - 1 && (
                      <span aria-hidden className="absolute left-[19px] top-10 h-[calc(100%-2.5rem)] border-l-2 border-dashed border-brand/40" />
                    )}
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-brand font-display text-sm font-semibold text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="pt-1.5">
                      <p className="font-display text-lg font-medium text-navy">Day {i + 1}</p>
                      <p className="text-muted">{stops.join(", ")}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-navy">What&apos;s Included</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {pkg.inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-3 text-navy">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                      <Check className="size-4" />
                    </span>
                    {inc}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <aside id="booking" className="scroll-mt-28">
            <Reveal direction="right" className="rounded-3xl bg-white p-6 shadow-card lg:sticky lg:top-28 sm:p-7">
              <p className="text-sm text-muted">Starting from</p>
              <p className="font-display text-4xl font-semibold text-brand">
                ₹ {formatINR(pkg.price)}
                <span className="text-base font-normal text-navy"> / person</span>
              </p>
              <hr className="my-5 border-navy/10" />
              <BookingForm pkg={pkg} />
            </Reveal>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-white py-16 sm:py-24">
          <div className="container-x">
            <Reveal>
              <p className="text-xl text-navy">More in {category.label}</p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-navy sm:text-4xl">You may also like</h2>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.slug} delay={i * 0.1}>
                  <PackageCard pkg={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
