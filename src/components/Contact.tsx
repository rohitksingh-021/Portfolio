"use client";

import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { PORTFOLIO } from "@/data/portfolio";
import { Reveal } from "./MotionPrimitives";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto link remains primary.
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-b border-[#DEDDD7] bg-[#F7F6F2] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 lg:px-14">
        <Reveal className="min-w-0">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-5 bg-[#191919]/35" aria-hidden="true" />
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#77756F]">
              {PORTFOLIO.contact.label}
            </p>
          </div>
          <h2 className="font-display mt-5 max-w-4xl text-[2.1rem] font-medium leading-[1.06] tracking-[-0.035em] text-[#191919] sm:text-5xl lg:text-6xl">
            {PORTFOLIO.contact.headlineLines.map((line, idx) => (
              <span key={idx} className="block">
                {line}
              </span>
            ))}
          </h2>
        </Reveal>

        <Reveal
          delay={0.08}
          className="mt-14 grid grid-cols-1 gap-10 border-t border-[#DEDDD7] pt-10 lg:grid-cols-12"
        >
          {/* Direct Email & Phone */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#77756F]">
                Email
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PORTFOLIO.contact.email}`}
                  className="group inline-flex min-w-0 items-center gap-2.5 font-display text-lg font-medium tracking-[-0.02em] text-[#191919] transition-colors hover:text-[#77756F] sm:text-2xl"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#A3C66B]" />
                  <span className="break-all sm:break-normal">
                    {PORTFOLIO.contact.email}
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 border border-[#DEDDD7] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#77756F] transition-colors hover:border-[#191919] hover:text-[#191919]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#A3C66B]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#77756F]">
                Phone
              </p>
              <a
                href={`tel:${PORTFOLIO.contact.phone.replace(/\s+/g, "")}`}
                className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-[#191919] transition-colors hover:text-[#77756F]"
              >
                <Phone className="h-3.5 w-3.5 text-[#77756F]" />
                <span>{PORTFOLIO.contact.phone}</span>
              </a>
            </div>
          </div>

          {/* Verified Profiles */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-7">
            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#77756F]">
                GitHub
              </p>
              <a
                href={PORTFOLIO.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 inline-flex items-center gap-1.5 font-display text-lg font-medium text-[#191919] transition-colors hover:text-[#77756F]"
              >
                <span>rohitksingh-021</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#77756F]">
                LinkedIn
              </p>
              <a
                href={PORTFOLIO.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 inline-flex items-center gap-1.5 font-display text-lg font-medium text-[#191919] transition-colors hover:text-[#77756F]"
              >
                <span>rohitksingh021</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#77756F]">
                Instagram
              </p>
              <a
                href={PORTFOLIO.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-3 inline-flex items-center gap-1.5 font-display text-lg font-medium text-[#191919] transition-colors hover:text-[#77756F]"
              >
                <span>@{PORTFOLIO.contact.instagramHandle}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
