import type { Metadata } from "next";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { PageBanner } from "@/components/ui/PageBanner";

export const metadata: Metadata = {
  title: "Tour Blogs",
  description: "Travel guides, culture stories and practical tips for exploring India.",
};

export default function TourBlogsPage() {
  return (
    <>
      <PageBanner
        title="Tour Blogs"
        crumbs={[{ label: "Tour Blogs" }]}
        subtitle="Stories, guides and tips from the road to help you plan your next Indian adventure."
      />
      <section className="bg-mist pb-24 pt-14">
        <div className="container-x">
          <BlogExplorer />
        </div>
      </section>
    </>
  );
}
