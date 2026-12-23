import { Suspense } from "react";
import { DetailSkeleton } from "@/components/ui/DetailSkeleton";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, User } from "lucide-react";
import { BlogCard } from "@/components/blog/BlogCard";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { ArrowButton } from "@/components/ui/ArrowButton";
import { Reveal } from "@/components/ui/Reveal";
import { blogs, formatDate, getBlog } from "@/data/blogs";

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps<"/tour-blogs/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlog(slug);
  return blog ? { title: blog.title, description: blog.excerpt } : {};
}

export default function BlogPostPage({ params }: PageProps<"/tour-blogs/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <BlogPostPageContent params={params} />
    </Suspense>
  );
}

async function BlogPostPageContent({ params }: Pick<PageProps<"/tour-blogs/[slug]">, "params">) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) notFound();
  const recent = blogs.filter((b) => b.slug !== blog.slug).slice(0, 3);

  return (
    <>
      <section className="bg-white pb-10 pt-32 sm:pt-40">
        <div className="container-x max-w-4xl">
          <Reveal>
            <Link href="/tour-blogs" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-brand">
              <ArrowLeft className="size-4" /> All articles
            </Link>
            <span className="mt-6 block w-fit rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand">{blog.category}</span>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-navy sm:text-5xl">{blog.title}</h1>
            <div className="mt-5 flex flex-wrap gap-5 text-muted">
              <span className="inline-flex items-center gap-1.5"><User className="size-4 text-sky" />{blog.author}</span>
              <span className="inline-flex items-center gap-1.5"><CalendarDays className="size-4 text-sky" />{formatDate(blog.date)}</span>
              <span className="inline-flex items-center gap-1.5"><Clock className="size-4 text-sky" />{blog.readTime} min read</span>
            </div>
          </Reveal>
        </div>
        <Reveal direction="scale" className="container-x mt-10 max-w-5xl">
          <div className="relative aspect-[16/8] overflow-hidden rounded-3xl">
            <Image src={blog.image} alt={blog.title} fill priority quality={85} sizes="(min-width: 1024px) 1000px, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </section>

      <article className="bg-white pb-16">
        <div className="container-x max-w-3xl">
          <p className="text-xl leading-9 text-navy">{blog.excerpt}</p>
          {blog.body.map((block, i) => (
            <Reveal key={i} className="mt-8">
              {block.heading && <h2 className="mb-3 font-display text-2xl font-semibold text-navy">{block.heading}</h2>}
              <p className="text-lg leading-8 text-muted">{block.text}</p>
            </Reveal>
          ))}
          <div className="mt-12 flex flex-col gap-6 rounded-2xl bg-mist p-6 sm:flex-row sm:items-center sm:justify-between">
            <ShareButtons title={blog.title} />
            <ArrowButton href="/tour-packages" variant="solid" className="!py-2 !text-base">
              Plan this trip
            </ArrowButton>
          </div>
        </div>
      </article>

      <section className="bg-mist py-16 sm:py-24">
        <div className="container-x">
          <h2 className="font-display text-3xl font-semibold text-navy sm:text-4xl">Keep reading</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((b, i) => (
              <Reveal key={b.slug} delay={i * 0.1}>
                <BlogCard blog={b} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
