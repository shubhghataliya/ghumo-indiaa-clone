import Link from "next/link";
import { ArrowRight, CalendarDays, Clock } from "lucide-react";
import { LazyImage } from "@/components/ui/LazyImage";
import { formatDate, type Blog } from "@/data/blogs";
import { cn } from "@/lib/cn";

export function BlogCard({ blog, featured = false }: { blog: Blog; featured?: boolean }) {
  return (
    <article
      className={cn(
        "group flex h-full overflow-hidden rounded-2xl bg-white shadow-[0_6px_24px_-14px_rgb(20_37_76/0.25)] transition-all duration-500 hover:-translate-y-1 hover:shadow-card",
        featured ? "flex-col lg:flex-row" : "flex-col",
      )}
    >
      <Link href={`/tour-blogs/${blog.slug}`} tabIndex={-1} aria-hidden className={cn("relative block", featured && "lg:w-[55%]")}>
        <LazyImage
          src={blog.image}
          alt=""
          sizes={featured ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"}
          className={cn("aspect-[16/10]", featured && "lg:h-full lg:aspect-auto lg:min-h-[380px]")}
          imgClassName="group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-brand px-3 py-1 text-xs font-medium text-white">{blog.category}</span>
      </Link>
      <div className={cn("flex flex-1 flex-col p-6", featured && "lg:justify-center lg:p-10")}>
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-4 text-sky" />
            {formatDate(blog.date)}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4 text-sky" />
            {blog.readTime} min read
          </span>
        </div>
        <h3 className={cn("mt-3 font-display font-medium leading-snug text-navy", featured ? "text-3xl lg:text-4xl" : "text-xl")}>
          <Link href={`/tour-blogs/${blog.slug}`} className="transition-colors hover:text-brand">
            {blog.title}
          </Link>
        </h3>
        <p className={cn("mt-3 text-muted", featured ? "text-lg leading-8" : "line-clamp-2")}>{blog.excerpt}</p>
        <Link
          href={`/tour-blogs/${blog.slug}`}
          className="mt-auto inline-flex w-fit items-center gap-2 pt-5 font-display font-medium text-brand"
        >
          Read more <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" />
        </Link>
      </div>
    </article>
  );
}
