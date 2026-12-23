import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { Faq } from "@/components/contact/Faq";
import { LazyMap } from "@/components/contact/LazyMap";
import { PageBanner } from "@/components/ui/PageBanner";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Ghumo Indiaa — address, email, phone and enquiry form.",
};

const info = [
  { icon: MapPin, title: "Address", value: site.address },
  { icon: Mail, title: "Email Us", value: site.email, href: `mailto:${site.email}` },
  { icon: Phone, title: "Call Us", value: site.phone, href: site.phoneHref },
  { icon: Clock, title: "Office Hours", value: "Mon – Sat, 9:30 AM – 7:00 PM" },
];

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact" crumbs={[{ label: "Contact" }]} />

      <section className="bg-white py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-14">
          <Reveal direction="left" className="h-full">
            <LazyMap />
          </Reveal>
          <Reveal direction="right">
            <h2 className="font-display text-4xl font-semibold text-navy">Contact Info</h2>
            <ul className="mt-8 space-y-6">
              {info.map(({ icon: Icon, title, value, href }) => (
                <li key={title} className="flex gap-5">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand">
                    <Icon className="size-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-medium text-ink">{title}</h3>
                    {href ? (
                      <a href={href} className="text-lg text-ink transition-colors hover:text-brand">{value}</a>
                    ) : (
                      <p className="text-lg text-ink">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-6 py-3 font-medium text-white shadow-lg shadow-emerald-500/30 transition-transform hover:-translate-y-0.5"
            >
              <MessageCircle className="size-5" /> Chat on WhatsApp
            </a>
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <ContactForm />
          </Reveal>
          <div>
            <SectionHeading eyebrow="Need Help?" title="Frequently Asked Questions" className="mb-8" />
            <Reveal delay={0.1}>
              <Faq />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
