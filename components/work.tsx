import { site, type Project } from "@/lib/content";
import Reveal from "./reveal";
import Section from "./section";

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const className =
    "group grid grid-cols-[1.75rem_minmax(0,1fr)_auto] items-start gap-4 border-b border-line py-7 transition-colors hover:bg-accent/[0.035] sm:gap-6 sm:py-8";

  const body = (
    <>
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
        {project.href ? (
          <span className="inline-block transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
            ↗
          </span>
        ) : (
          "soon"
        )}
      </span>
    </>
  );

  if (project.href) {
    return (
      <a
        href={project.href}
        target="_blank"
        rel="noreferrer"
        className={className}
      >
        {body}
      </a>
    );
  }

  return <div className={className}>{body}</div>;
}

export default function Work() {
  return (
    <Section id="projects" index="02" title="selected work">
      <Reveal className="mb-8">
        <p className="max-w-lg text-sm leading-relaxed text-muted">
          A few things I&apos;ve built while studying. Case studies are on the
          way — the source for each is on{" "}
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
            <ProjectRow project={project} index={index} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
