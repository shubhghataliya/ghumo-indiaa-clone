import { Award, Compass, Headphones, HeartHandshake } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const items = [
  { icon: Compass, title: "Expert Local Guides", text: "Certified guides who bring every monument and market to life with stories." },
  { icon: HeartHandshake, title: "Tailor-made Trips", text: "Every itinerary can be customised around your pace, budget and interests." },
  { icon: Headphones, title: "24/7 Support", text: "A real person is always a call away — before, during and after your trip." },
  { icon: Award, title: "Award-winning Service", text: "Rated 4.9/5 by thousands of families, couples and solo travellers." },
];

export function WhyChooseUs() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading eyebrow="Why Choose Us" title="Travel With Confidence" align="center" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-3xl bg-white p-7 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-card">
                <span aria-hidden className="absolute -right-10 -top-10 size-32 rounded-full bg-brand-50 transition-transform duration-500 group-hover:scale-150" />
                <span className="relative grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-soft text-white shadow-glow-orange">
                  <Icon className="size-7" />
                </span>
                <h3 className="relative mt-6 font-display text-xl font-medium text-navy">{title}</h3>
                <p className="relative mt-2 leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
