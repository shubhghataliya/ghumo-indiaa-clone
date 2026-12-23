import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";

const stats = [
  { value: 850, suffix: "+", label: "Destinations" },
  { value: 12000, suffix: "+", label: "Happy Travellers" },
  { value: 120, suffix: "+", label: "Tour Packages" },
  { value: 10, suffix: "+", label: "Years of Experience" },
];

export function Stats() {
  return (
    <section className="relative overflow-hidden bg-navy py-16 text-white sm:py-20">
      <div aria-hidden className="absolute -left-24 -top-24 size-72 rounded-full bg-brand/20 blur-3xl" />
      <div aria-hidden className="absolute -bottom-24 right-0 size-72 rounded-full bg-sky/25 blur-3xl" />
      <div className="container-x relative grid grid-cols-2 gap-8 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="text-center">
            <p className="font-display text-4xl font-semibold text-brand sm:text-5xl">
              <Counter to={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-white/80">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
