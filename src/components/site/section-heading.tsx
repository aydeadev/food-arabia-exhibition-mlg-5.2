import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

/**
 * SectionHeading — Standardized editorial heading block.
 * Creates consistent hierarchy and rhythm across all pages.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <p className="eyebrow mb-4">{eyebrow}</p>
        </Reveal>
      )}
      
      <Reveal delay={0.1}>
        <h2 className="text-3xl font-bold leading-tight md:text-4xl lg:text-[2.75rem]">
          {title}
        </h2>
      </Reveal>
      
      {description && (
        <Reveal delay={0.2}>
          <p className="mt-5 text-base leading-relaxed md:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}