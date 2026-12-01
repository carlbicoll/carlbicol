import type { ReactNode } from "react";
import Reveal from "./reveal";

type SectionProps = {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export default function Section({
  id,
  index,
  title,
  children,
  className = "",
}: SectionProps) {
  return (
    <section id={id} className={`relative py-20 sm:py-28 ${className}`}>
      <div className="shell">
        <Reveal className="mb-10 flex items-baseline gap-4 border-b border-line pb-4 sm:mb-14">
          <span className="text-[11px] tracking-[0.2em] text-accent">
            {index}
          </span>
          <h2 className="text-[11px] uppercase tracking-[0.3em] text-fg">
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
