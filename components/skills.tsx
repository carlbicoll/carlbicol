import { site, type SkillLevel } from "@/lib/content";
import Reveal from "./reveal";
import Section from "./section";

const LEVELS: Record<SkillLevel, number> = {
  core: 3,
  working: 2,
  familiar: 1,
};

const levelLabel: Record<SkillLevel, string> = {
  core: "core",
  working: "working",
  familiar: "familiar",
};

const totalSkills = site.skills.reduce(
  (sum, group) => sum + group.items.length,
  0,
);

function Level({ level }: { level: SkillLevel }) {
  const filled = LEVELS[level];
  return (
    <span className="flex items-center gap-0.5" aria-hidden="true">
      {[0, 1, 2].map((slot) => (
        <span
          key={slot}
          className={`h-[3px] w-1.5 ${
            slot < filled ? "bg-accent/80" : "bg-line"
          }`}
        />
      ))}
    </span>
  );
}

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
              <h3 className="flex items-baseline gap-2 text-[10px] uppercase tracking-[0.24em] text-muted">
                <span className="text-accent/70">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-line" aria-hidden="true">
                  /
                </span>
                <span>{group.group}</span>
                <span className="ml-auto tracking-[0.18em] text-muted/60">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </h3>

              <ul className="mt-4 space-y-2">
                {group.items.map((skill) => (
                  <li
                    key={skill.name}
                    className="group/item flex items-center gap-2 text-[13px] leading-snug text-fg"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-3 shrink-0 origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover/item:scale-x-100"
                    />
                    <span className="transition-[color,transform] duration-300 ease-out group-hover/item:translate-x-0.5 group-hover/item:text-accent">
                      {skill.name}
                    </span>
                    <span className="ml-auto pl-3">
                      <Level level={skill.level} />
                    </span>
                    <span className="sr-only">{levelLabel[skill.level]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[9px] uppercase tracking-[0.18em] text-muted">
        <span>
          {totalSkills} tools / {site.skills.length} groups
        </span>
        <span className="flex items-center gap-1.5">
          <Level level="core" /> core
        </span>
        <span className="flex items-center gap-1.5">
          <Level level="working" /> working
        </span>
        <span className="flex items-center gap-1.5">
          <Level level="familiar" /> familiar
        </span>
      </div>
    </Section>
  );
}
