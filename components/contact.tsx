"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/content";
import CopyEmail from "./copy-email";
import Reveal from "./reveal";
import Section from "./section";

const fieldClass =
  "w-full border border-line bg-transparent px-3 py-2.5 text-sm text-fg placeholder:text-muted/60 transition-colors focus:border-accent/60 focus:outline-none";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = encodeURIComponent(
      `Portfolio enquiry${name ? ` — ${name}` : ""}`,
    );
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);

    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <Section id="contact" index="05" title="contact">
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <Reveal>
            <h3 className="text-[clamp(1.8rem,4.2vw,3rem)] leading-[1.02] tracking-[-0.035em]">
              let&apos;s build
              <br />
              something<span className="text-accent">.</span>
            </h3>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              I&apos;m looking for a first full-time role or a freelance project.
              Recruiters, studios, small businesses — email is the fastest way to
              reach me and I reply within a day or two.
            </p>
          </Reveal>

          <Reveal delay={140} className="mt-7">
            <CopyEmail email={site.email} size="lg" />
          </Reveal>

          <Reveal delay={200} className="mt-8">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {site.socials.map((social) => {
                const external = social.href.startsWith("http");
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noreferrer" : undefined}
                      className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
                    >
                      {social.label}
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-[9px] uppercase tracking-[0.22em] text-muted"
                >
                  name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="your name"
                  className={fieldClass}
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-[9px] uppercase tracking-[0.22em] text-muted"
                >
                  email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className={fieldClass}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-[9px] uppercase tracking-[0.22em] text-muted"
              >
                message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="what are you building?"
                className={`${fieldClass} resize-y`}
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="group inline-flex items-center gap-3 bg-accent px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#07070a] transition-colors hover:bg-fg"
              >
                send message
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </button>
              <p className="text-[9px] uppercase leading-relaxed tracking-[0.16em] text-muted">
                opens your mail app · nothing stored
              </p>
            </div>

            <p aria-live="polite" className="min-h-4 text-[10px] text-accent">
              {sent ? "draft opened — hit send in your mail app." : ""}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
