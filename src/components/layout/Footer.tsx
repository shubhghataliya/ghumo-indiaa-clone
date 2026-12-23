import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footerLinks, site } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/ui/Reveal";
import { socials } from "@/components/ui/SocialIcons";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden text-white">
      <Image
        src="/images/footer-bg.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-teal-night/90 via-teal-night/85 to-[#0a2326]/95" />

      <div className="container-x py-16 sm:py-20">
        <Reveal className="flex flex-col gap-6 border-b border-white/15 pb-10 md:flex-row md:items-center md:justify-between">
          <div className="inline-flex w-fit rounded-md bg-white px-4 py-2.5">
            <Logo className="scale-90" />
          </div>
          <div className="w-full max-w-md">
            <p className="mb-3 font-display text-lg font-medium">Get travel deals in your inbox</p>
            <NewsletterForm />
          </div>
        </Reveal>

        <div className="grid gap-12 pt-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.1fr] lg:gap-16">
          <Reveal delay={0.05}>
            <h3 className="font-display text-2xl font-semibold">About</h3>
            <p className="mt-6 max-w-sm text-[1.05rem] leading-8 text-white/90">{site.description}</p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-white/25 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:bg-brand"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <h3 className="font-display text-2xl font-semibold">Menu</h3>
            <ul className="mt-6 space-y-3">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center font-display font-medium text-white/75 transition-colors hover:text-brand"
                  >
                    <span className="h-px w-0 bg-brand transition-all duration-300 group-hover:mr-2 group-hover:w-4" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.19}>
            <h3 className="font-display text-2xl font-semibold">Get in touch</h3>
            <ul className="mt-6 space-y-6 text-[1.05rem]">
              <li className="flex items-start gap-4">
                <MapPin className="mt-1 size-6 shrink-0 text-brand" fill="currentColor" stroke="#0f2f33" />
                <span className="leading-8">{site.address}</span>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-4 transition-colors hover:text-brand">
                  <Mail className="size-6 shrink-0 text-brand" strokeWidth={1.5} />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={site.phoneHref} className="flex items-center gap-4 transition-colors hover:text-brand">
                  <Phone className="size-6 shrink-0 text-brand" strokeWidth={1.5} />
                  {site.phone}
                </a>
              </li>
            </ul>
          </Reveal>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-sm text-white/60 sm:flex-row">
          <p>© 2026 Ghumo Indiaa. All rights reserved.</p>
          <p>Crafted with care for curious travellers.</p>
        </div>
      </div>
    </footer>
  );
}
