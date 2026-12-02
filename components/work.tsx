"use client";

import { AnimatePresence } from "motion/react";
import { useState } from "react";
import { site, type Project } from "@/lib/content";
import ProjectModal from "./project-modal";
import Reveal from "./reveal";
import Section from "./section";

function ProjectRow({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group grid w-full grid-cols-[1.75rem_minmax(0,1fr)_auto] items-start gap-4 border-b border-line py-7 text-left transition-colors hover:bg-accent/[0.035] sm:gap-6 sm:py-8"
    >
      <span className="pt-1 text-[10px] tracking-[0.2em] text-muted">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h3 className="text-lg tracking-[-0.01em] transition-colors group-hover:text-accent sm:text-2xl">
            {project.title}
          </h3>
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted">
            {project.year}
          </span>
        </div>
        <p className="mt-2 max-w-xl text-xs leading-relaxed text-muted sm:text-[13px]">
          {project.summary}
        </p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="border border-line px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-muted transition-colors group-hover:border-accent/40 group-hover:text-accent/80"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <span className="pt-1 text-[10px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-accent">
        <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5">
          →
        </span>
      </span>
    </button>
  );
}

export default function Work() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const active = openIndex === null ? null : site.projects[openIndex];

  return (
    <Section id="projects" index="01" title="selected work">
      <Reveal className="mb-8">
        <p className="max-w-lg text-sm leading-relaxed text-muted">
          A few things I&apos;ve built while studying. Open a project for the
          problem, the approach, and the links — or browse the source on{" "}
          <a
            href={site.socials[0]?.href ?? "#"}
            target="_blank"
            rel="noreferrer"
            className="text-fg underline decoration-line underline-offset-4 transition-colors hover:text-accent"
          >
            GitHub
          </a>
          .
        </p>
      </Reveal>

      <div className="border-t border-line">
        {site.projects.map((project, index) => (
          <Reveal key={project.title} delay={index * 70}>
            <ProjectRow
              project={project}
              index={index}
              onOpen={() => setOpenIndex(index)}
            />
          </Reveal>
        ))}
      </div>

      <AnimatePresence>
        {active ? (
          <ProjectModal
            key={active.title}
            project={active}
            onClose={() => setOpenIndex(null)}
          />
        ) : null}
      </AnimatePresence>
    </Section>
  );
}
