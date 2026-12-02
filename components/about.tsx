import { site } from "@/lib/content";
import Reveal from "./reveal";
import Section from "./section";

export default function About() {
  return (
    <Section id="about" index="02" title="about">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-20">
        <div className="space-y-5">
          {site.bio.map((paragraph, index) => (
            <Reveal key={index} delay={index * 80}>
              <p className="max-w-2xl text-sm leading-[1.85] text-muted sm:text-[15px]">
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <dl className="divide-y divide-line border-y border-line">
            {site.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-baseline justify-between gap-4 py-3"
              >
                <dt className="text-[10px] uppercase tracking-[0.2em] text-muted">
                  {stat.label}
                </dt>
                <dd className="text-[11px] uppercase tracking-[0.14em] text-fg">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[10px] uppercase leading-relaxed tracking-[0.18em] text-muted">
            graduated from → {site.experience[0]?.org}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
