import { site } from "@/lib/content";
import Reveal from "./reveal";
import Section from "./section";

export default function Experience() {
  return (
    <Section id="path" index="04" title="path & credentials">
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-20">
        <ol className="space-y-9 border-l border-line">
          {site.experience.map((item, index) => (
            <li
              key={`${item.period}-${item.role}`}
              className="relative pl-6 sm:pl-8"
            >
              <span
                aria-hidden="true"
                className="absolute left-[-3.5px] top-1.5 h-[7px] w-[7px] rounded-full border border-accent bg-bg"
              />
              <Reveal delay={index * 70}>
                <span className="text-[10px] uppercase tracking-[0.2em] text-accent">
                  {item.period}
                </span>
                <h3 className="mt-2 text-base tracking-[-0.01em] sm:text-lg">
                  {item.role}
                </h3>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-muted">
                  {item.org}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-2 text-[13px] leading-relaxed text-muted"
                    >
                      <span aria-hidden="true" className="text-accent/50">
                        –
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={140}>
          <h3 className="text-[10px] uppercase tracking-[0.24em] text-muted">
            certifications
          </h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {site.certifications.map((cert, index) => (
              <li key={`${cert.name}-${index}`}>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`Verify ${cert.name} (opens in a new tab)`}
                  className="group flex gap-3 py-3.5 transition-colors hover:bg-accent/[0.035]"
                >
                  <span className="pt-0.5 text-[10px] text-accent/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="flex items-start justify-between gap-3 text-[13px] leading-snug text-fg">
                      <span>{cert.name}</span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 whitespace-nowrap text-[9px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-accent"
                      >
                        verify ↗
                      </span>
                    </p>
                    <p className="mt-1 text-[9px] uppercase tracking-[0.18em] text-muted">
                      {cert.issuer} · {cert.year}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.resumeUrl}
            download
            className="mt-5 inline-flex items-center gap-2 border border-line px-4 py-2.5 text-[10px] uppercase tracking-[0.18em] text-muted transition-colors hover:border-accent/60 hover:text-accent"
          >
            download résumé <span aria-hidden="true">↓</span>
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
