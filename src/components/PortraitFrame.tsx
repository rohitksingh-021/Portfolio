"use client";

import Image from "next/image";
import { useState } from "react";

interface PortraitFrameProps {
  src: string | null;
  alt: string;
  label: string;
  caption: string;
  meta: string;
}

export function PortraitFrame({
  src,
  alt,
  label,
  caption,
  meta,
}: PortraitFrameProps) {
  const [hasError, setHasError] = useState(false);
  const showImage = Boolean(src) && !hasError;

  return (
    <figure className="group w-full max-w-[316px]">
      {showImage && src ? (
        <div className="relative pt-12">
          {/* Architectural Background Frame */}
          <div className="relative h-[276px] w-full border border-[#DEDDD7] bg-[#EFEDE7]/75">
            {/* Subtle Swiss crosshair grid */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-[#DEDDD7]/80"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 w-px bg-[#DEDDD7]/80"
            />

            {/* Top-left editorial label inside open quadrant */}
            <div className="relative z-10 flex items-center gap-2 p-3.5 text-[10px] uppercase tracking-[0.18em] text-[#77756F]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A3C66B]" />
              <span>{label}</span>
            </div>

            {/* Bottom-left subtle registration mark */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3.5 text-[9px] uppercase tracking-[0.16em] text-[#77756F]/70"
            >
              B&amp;W / 02.1
            </span>
          </div>

          {/* Out-of-frame monochrome cutout anchored flush to bottom & right border */}
          <div className="pointer-events-none absolute right-0 bottom-0 z-10 h-[324px] w-[212px]">
            <Image
              src={src}
              alt={alt}
              fill
              unoptimized
              priority
              sizes="212px"
              onError={() => setHasError(true)}
              className="origin-bottom-right object-contain object-bottom grayscale drop-shadow-[-6px_8px_16px_rgba(25,25,25,0.12)] transition-transform duration-500 ease-out group-hover:scale-[1.025]"
            />
          </div>

          {/* Crisp foreground right & bottom frame edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[276px] border-r border-b border-[#DEDDD7]"
          />
        </div>
      ) : (
        <div className="border border-[#DEDDD7] bg-[#EFEDE7]/55 p-3.5 sm:p-4">
          <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#77756F]">
            <span>{label}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#A3C66B]" />
          </div>

          <div className="relative aspect-square w-full overflow-hidden border border-[#DEDDD7] bg-[#F7F6F2]">
            <div className="relative flex h-full w-full flex-col items-center justify-between p-4">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 left-2.5 h-3 w-3 border-t border-l border-[#191919]/25"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2.5 right-2.5 h-3 w-3 border-t border-r border-[#191919]/25"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-2.5 left-2.5 h-3 w-3 border-b border-l border-[#191919]/25"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 bottom-2.5 h-3 w-3 border-r border-b border-[#191919]/25"
              />

              <div className="flex w-full items-center justify-between text-[9px] uppercase tracking-[0.18em] text-[#77756F]">
                <span>1:1 FRAME</span>
                <span>IMAGE SLOT</span>
              </div>

              <svg
                viewBox="0 0 120 120"
                className="my-auto h-28 w-28"
                fill="none"
                aria-hidden="true"
              >
                <line
                  x1="12"
                  y1="60"
                  x2="108"
                  y2="60"
                  stroke="#DEDDD7"
                  strokeWidth="0.9"
                />
                <line
                  x1="60"
                  y1="12"
                  x2="60"
                  y2="108"
                  stroke="#DEDDD7"
                  strokeWidth="0.9"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="40"
                  stroke="#191919"
                  strokeOpacity="0.18"
                  strokeDasharray="2.5 3"
                  strokeWidth="0.9"
                />
                <circle
                  cx="60"
                  cy="47"
                  r="13"
                  stroke="#191919"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />
                <path
                  d="M36 90 C38 74, 48 67, 60 67 C72 67, 82 74, 84 90"
                  stroke="#191919"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />
                <circle cx="88" cy="32" r="2.5" fill="#A3C66B" />
              </svg>

              <div className="text-center">
                <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#191919]/80">
                  Add Your Photo
                </p>
                <p className="mt-0.5 text-[10px] tracking-[0.04em] text-[#77756F]">
                  public/images/profile.png
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      <figcaption className="mt-3 flex items-center justify-between border-t border-[#DEDDD7] pt-2.5 text-[10px] uppercase tracking-[0.16em] text-[#77756F]">
        <span className="truncate text-[#191919]">{caption}</span>
        <span className="shrink-0">{meta}</span>
      </figcaption>
    </figure>
  );
}
