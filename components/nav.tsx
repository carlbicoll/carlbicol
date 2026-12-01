"use client";

import { useEffect, useState } from "react";
import { nav, site } from "@/lib/content";
import Clock from "./clock";

const nameParts = site.name.split(/\s+/).filter((part) => !part.endsWith("."));
const shortName = `${nameParts[0] ?? ""} ${
  nameParts[nameParts.length - 1] ?? ""
}`
  .trim()
  .toLowerCase();
const city = site.location.split(",")[0]?.toLowerCase() ?? "";

export default function Nav() {
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const inView = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (inView) setActive(inView.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      frame = 0;
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <div className="shell flex h-14 items-center justify-between gap-3">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="grid h-6 w-6 place-items-center border border-accent/40 text-[10px] text-accent transition-colors group-hover:border-accent">
            {site.initials}
          </span>
          <span className="hidden text-[11px] lowercase tracking-[0.2em] text-muted transition-colors group-hover:text-fg sm:inline">
            {shortName}
          </span>
        </a>

        <nav aria-label="Sections" className="flex items-center gap-3.5 sm:gap-6">
          {nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              className={`text-[10px] uppercase tracking-[0.18em] transition-colors sm:text-[11px] ${
                active === item.id
                  ? "text-accent underline decoration-accent/50 underline-offset-4"
                  : "text-muted hover:text-fg"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-muted lg:flex">
          {site.available ? <span className="pulse-dot" /> : null}
          <span>{site.available ? "available" : "unavailable"}</span>
          <span className="text-line">/</span>
          <span>{city}</span>
          <Clock timeZone={site.timeZone} className="text-fg" />
        </div>
      </div>

      <div className="h-px w-full bg-line/60">
        <div
          className="h-px origin-left bg-accent transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>
    </header>
  );
}
