import type { Metadata } from "next";
import { Suspense } from "react";
import { PageBanner } from "@/components/ui/PageBanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PackagesExplorer, PackagesExplorerSkeleton } from "@/components/packages/PackagesExplorer";

export const metadata: Metadata = {
  title: "Tour Packages",
  description: "Affordable Delhi, Agra and Rajasthan tour packages with handpicked hotels, transport and guides.",
};

export default function TourPackagesPage() {
  return (
    <>
      <PageBanner title="Tour Packages" crumbs={[{ label: "Tour Packages" }]} />
      <section className="bg-mist pb-24 pt-16 sm:pt-20">
        <div className="container-x">
          <SectionHeading eyebrow="Best Packages" title="Affordable Packages" align="center" className="mb-10" />
          <div className="mx-auto max-w-[1140px]">
            <Suspense fallback={<PackagesExplorerSkeleton />}>
              <PackagesExplorer />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
