import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
};

export function SectionHeading({ eyebrow, title, align = "left", className, light }: Props) {
  return (
    <Reveal className={cn(align === "center" && "text-center", className)}>
      <p className={cn("font-sans text-lg sm:text-xl", light ? "text-white/85" : "text-navy")}>{eyebrow}</p>
      <h2
        className={cn(
          "mt-2 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.9rem]",
          light ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
    </Reveal>
  );
}
