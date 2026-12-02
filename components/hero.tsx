import Image from "next/image";
import { site } from "@/lib/content";
import Magnetic from "./magnetic";
import Reveal from "./reveal";
import TiltCard from "./tilt-card";

const marqueeItems = [
  ...site.skills.flatMap((group) => group.items.map((item) => item.name)),
];

function Corner({ position }: { position: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute h-3 w-3 border-accent/70 ${position}`}
    />
  );
}

function Portrait() {
  return (
    <figure className="mx-auto w-full max-w-[17rem] lg:mx-0">
      <TiltCard
        max={12}
        className="relative aspect-[4/5] overflow-hidden border border-line bg-surface"
      >
        {site.photo ? (
          <Image
            src={site.photo}
            alt={site.name}
            fill
            sizes="(max-width: 1024px) 60vw, 17rem"
            priority
            className="object-cover grayscale transition-[filter] duration-700 hover:grayscale-0"
          />
        ) : (
          <div className="relative flex h-full flex-col items-center justify-center gap-5">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-70"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.055) 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(90,162,255,0.14),transparent_65%)]"
            />
            <span className="relative text-5xl font-semibold tracking-[-0.04em] text-accent">
              {site.initials}
            </span>
            <span className="relative text-[9px] uppercase tracking-[0.3em] text-muted">
              photo pending
            </span>
          </div>
        )}

        <Corner position="left-2 top-2 border-l border-t" />
        <Corner position="right-2 top-2 border-r border-t" />
        <Corner position="bottom-2 left-2 border-b border-l" />
        <Corner position="bottom-2 right-2 border-b border-r" />
      </TiltCard>
      <figcaption className="mt-2.5 flex items-center justify-between text-[9px] uppercase tracking-[0.22em] text-muted">
        <span>fig. 01</span>
        <span>{site.initials} / operator</span>
      </figcaption>
    </figure>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-20rem] h-[36rem] w-[70rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[150px]"
      />

      <div className="shell relative">
        <Reveal className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.26em] text-muted">
          <span className="text-accent">[ portfolio ]</span>
          <span className="hidden text-line sm:inline">/</span>
          <span>{site.location}</span>
          <span className="ml-auto flex items-center gap-2">
            {site.available ? <span className="pulse-dot" /> : null}
            <span>{site.available ? "open to work" : "unavailable"}</span>
          </span>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_17rem] lg:items-end lg:gap-16">
          <div>
            <Reveal delay={80}>
              <h1 className="max-w-[18ch] text-balance text-[clamp(2.3rem,7.4vw,5.4rem)] uppercase leading-[0.92] tracking-[-0.035em]">
                {site.name}
                <span className="caret" aria-hidden="true" />
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-accent sm:text-xs">
                {">"} {site.role}
              </p>
            </Reveal>

            <Reveal delay={220}>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-[15px]">
                {site.tagline}
              </p>
            </Reveal>

            <Reveal
              delay={300}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-3 bg-accent px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#07070a] transition-colors hover:bg-fg"
                >
                  start a conversation
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </a>
              </Magnetic>
              <a
                href={site.resumeUrl}
                download
                className="inline-flex items-center gap-2 border border-line px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-accent/60 hover:text-accent"
              >
                résumé
                <span aria-hidden="true">↓</span>
              </a>
            </Reveal>
          </div>

          <Reveal delay={380}>
            <Portrait />
          </Reveal>
        </div>
      </div>

      <div className="marquee mt-14 border-y border-line bg-surface/40 sm:mt-20">
        <div className="marquee-track py-3">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center gap-6 pr-6 text-[10px] uppercase tracking-[0.24em] text-muted"
            >
              {marqueeItems.map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-6 transition-colors duration-200 hover:text-accent"
                >
                  {item}
                  <span className="text-accent/60">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
