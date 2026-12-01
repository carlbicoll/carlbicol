import { site } from "@/lib/content";
import Clock from "./clock";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="shell flex flex-col gap-4 py-8 text-[9px] uppercase tracking-[0.2em] text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © 2026 {site.name}
          <span className="hidden sm:inline">
            {" "}
            <span className="text-line">/</span> all rights reserved
          </span>
        </p>

        <p className="hidden sm:block">built with next.js + tailwind</p>

        <div className="flex items-center gap-5">
          <span className="flex items-center gap-2">
            <span className="text-line">local</span>
            <Clock timeZone={site.timeZone} className="text-fg" />
          </span>
          <a
            href="#top"
            className="transition-colors hover:text-accent"
            aria-label="Back to top"
          >
            top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
