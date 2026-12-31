"use client";

import { ArrowUp } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <footer className="bg-[#F7F6F2] py-12">
      <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-8 px-5 sm:px-6 md:flex-row md:items-end md:px-10 lg:px-14">
        <div>
          <p className="font-display text-xs font-medium uppercase tracking-[0.18em] text-[#191919]">
            {PORTFOLIO.identity.name}
          </p>
          <p className="mt-2 text-sm text-[#77756F]">
            {PORTFOLIO.footer.tagline}
          </p>
          <p className="mt-3 text-xs text-[#77756F]">
            © {year} {PORTFOLIO.identity.name} · {PORTFOLIO.footer.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={PORTFOLIO.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium uppercase tracking-[0.14em] text-[#77756F] transition-colors hover:text-[#191919]"
          >
            GitHub
          </a>
          <a
            href={PORTFOLIO.contact.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium uppercase tracking-[0.14em] text-[#77756F] transition-colors hover:text-[#191919]"
          >
            LinkedIn
          </a>
          <a
            href={PORTFOLIO.contact.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium uppercase tracking-[0.14em] text-[#77756F] transition-colors hover:text-[#191919]"
          >
            Instagram
          </a>
          <a
            href={`mailto:${PORTFOLIO.contact.email}`}
            className="text-xs font-medium uppercase tracking-[0.14em] text-[#77756F] transition-colors hover:text-[#191919]"
          >
            Email
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-1.5 border border-[#DEDDD7] px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#191919] transition-colors hover:border-[#191919]"
          >
            <span>Top</span>
            <ArrowUp className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
