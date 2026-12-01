import { site } from "@/lib/content";
import Reveal from "./reveal";
import Section from "./section";

export default function Skills() {
  return (
    <Section id="stack" index="03" title="stack">
      <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {site.skills.map((group, index) => (
          <Reveal
            key={group.group}
            delay={index * 80}
            className="bg-bg transition-colors hover:bg-surface"
          >
            <div className="h-full p-6">
              <h3 className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-muted">
                <span className="text-accent/60" aria-hidden="true">
                  ■
                </span>
                {group.group}
              </h3>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="text-[13px] leading-snug text-fg transition-colors hover:text-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
