"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, MotionConfig, type Variants } from "motion/react";
import type { Project } from "@/lib/content";

const backdrop: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

const panel: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 26,
      staggerChildren: 0.05,
      delayChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    y: 14,
    scale: 0.98,
    transition: { duration: 0.18, ease: "easeIn", staggerChildren: 0.02 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: [0.16, 1, 0.3, 1] },
  },
  exit: { opacity: 0, y: 6, transition: { duration: 0.12 } },
};

/** Shown until real screenshots are added to a project in lib/content.ts. */
const placeholderShots = [1, 2];

type Shot = { src: string; alt: string };

/**
 * Horizontal screenshot reel. Vertical wheel input is translated into
 * horizontal scrolling so a mouse is enough to move through the shots; once
 * the strip reaches either end the page keeps scrolling normally.
 */
function ScreenshotStrip({ shots }: { shots?: readonly Shot[] }) {
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;

      const max = strip.scrollWidth - strip.clientWidth;
      if (max <= 0) return;
      if (
        event.deltaY < 0 ? strip.scrollLeft <= 0 : strip.scrollLeft >= max - 1
      )
        return;

      event.preventDefault();
      strip.scrollLeft = Math.min(
        max,
        Math.max(0, strip.scrollLeft + event.deltaY),
      );
    };

    strip.addEventListener("wheel", onWheel, { passive: false });
    return () => strip.removeEventListener("wheel", onWheel);
  }, []);

  return (
    <div
      ref={stripRef}
      tabIndex={0}
      role="region"
      aria-label="Project screenshots"
      className="-mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-1"
    >
      {shots?.length
        ? shots.map((shot) => (
            <div
              key={shot.src}
              className="relative aspect-[16/10] w-[85%] shrink-0 snap-start overflow-hidden border border-line bg-surface sm:w-[20rem]"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 640px) 85vw, 20rem"
                className="object-cover object-top"
              />
            </div>
          ))
        : placeholderShots.map((shot) => (
            <div
              key={shot}
              className="flex aspect-[16/10] w-[85%] shrink-0 snap-start flex-col items-center justify-center gap-2 border border-dashed border-line bg-surface/40 text-center sm:w-[20rem]"
            >
              <span
                aria-hidden="true"
                className="text-sm leading-none text-line"
              >
                +
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-muted">
                screenshot {String(shot).padStart(2, "0")}
              </span>
              <span className="text-[9px] uppercase tracking-[0.16em] text-muted/50">
                placeholder
              </span>
            </div>
          ))}
    </div>
  );
}

/**
 * Case-study modal. Uses a native <dialog> so focus trapping, Escape, and
 * returning focus to the row you opened come from the browser; Motion handles
 * the entrance, exit, and staggered content.
 */
export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    closeRef.current?.focus();

    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = overflow;
      if (dialog.open) dialog.close();
    };
  }, []);

  const label = "text-[10px] uppercase tracking-[0.24em] text-accent";

  return (
    <MotionConfig reducedMotion="user">
      <dialog
        ref={ref}
        aria-labelledby="project-modal-title"
        onCancel={(event) => {
          event.preventDefault();
          onClose();
        }}
        className="fixed inset-0 m-auto h-fit w-[min(46rem,calc(100vw-2rem))] max-h-none bg-transparent p-0 backdrop:bg-transparent"
      >
        <motion.div
          aria-hidden="true"
          variants={backdrop}
          initial="hidden"
          animate="show"
          exit="exit"
          onClick={onClose}
          className="fixed inset-0 z-0 bg-black/75 backdrop-blur-sm"
        />

        <motion.div
          variants={panel}
          initial="hidden"
          animate="show"
          exit="exit"
          className="relative z-10 max-h-[88dvh] overflow-y-auto border border-line bg-bg p-6 sm:p-9"
        >
          <motion.div
            variants={item}
            className="flex items-start justify-between gap-6"
          >
            <div>
              <p className="text-[10px] uppercase tracking-[0.24em] text-muted">
                case study / {project.year}
              </p>
              <h2
                id="project-modal-title"
                className="mt-2 text-2xl tracking-[-0.02em] sm:text-3xl"
              >
                {project.title}
              </h2>
            </div>

            <motion.button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.92 }}
              className="-mr-1 -mt-1 grid h-8 w-8 shrink-0 place-items-center border border-line text-xs text-muted transition-colors hover:border-accent/60 hover:text-accent"
            >
              ✕
            </motion.button>
          </motion.div>

          <motion.ul variants={item} className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="border border-line px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] text-muted"
              >
                {tag}
              </li>
            ))}
          </motion.ul>

          <motion.p
            variants={item}
            className="mt-6 text-sm leading-relaxed text-muted"
          >
            {project.description}
          </motion.p>

          <div className="mt-8 grid gap-7 sm:grid-cols-2">
            <motion.div variants={item}>
              <h3 className={label}>problems found</h3>
              <ul className="mt-3 space-y-2.5">
                {project.problems.map((problem) => (
                  <li
                    key={problem}
                    className="flex gap-2.5 text-[13px] leading-relaxed text-muted"
                  >
                    <span aria-hidden="true" className="text-accent/60">
                      —
                    </span>
                    <span>{problem}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={item}>
              <h3 className={label}>solution</h3>
              <ul className="mt-3 space-y-2.5">
                {project.solution.map((point) => (
                  <li
                    key={point}
                    className="flex gap-2.5 text-[13px] leading-relaxed text-muted"
                  >
                    <span aria-hidden="true" className="text-accent/60">
                      —
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <motion.div variants={item} className="mt-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className={label}>screenshots</h3>
              <span className="text-[9px] uppercase tracking-[0.16em] text-muted/60">
                {project.screenshots?.length
                  ? `${project.screenshots.length} ${
                      project.screenshots.length === 1 ? "image" : "images"
                    }`
                  : "awaiting upload"}
              </span>
            </div>
            <div className="mt-3">
              <ScreenshotStrip shots={project.screenshots} />
            </div>
          </motion.div>

          {project.github || project.live ? (
            <motion.div
              variants={item}
              className="mt-9 flex flex-wrap gap-3 border-t border-line pt-6"
            >
              {project.live ? (
                <motion.a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                  className="inline-flex items-center gap-2 bg-accent px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#07070a] transition-colors hover:bg-fg"
                >
                  live site <span aria-hidden="true">↗</span>
                </motion.a>
              ) : null}
              {project.github ? (
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 0 }}
                  className="inline-flex items-center gap-2 border border-line px-4 py-2.5 text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:border-accent/60 hover:text-accent"
                >
                  github <span aria-hidden="true">↗</span>
                </motion.a>
              ) : null}
            </motion.div>
          ) : null}
        </motion.div>
      </dialog>
    </MotionConfig>
  );
}
