"use client";

import { ArrowLeft, Download, Printer } from "lucide-react";
import Link from "next/link";
import { RESUME } from "@/data/resume";

export function ResumePrintBar() {
  return (
    <div className="print:hidden border-b border-[#DEDDD7] bg-[#EFEDE7]/80">
      <div className="mx-auto flex max-w-[900px] flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link
          href="/#resume"
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#77756F] transition-colors hover:text-[#191919]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 border border-[#DEDDD7] bg-[#F7F6F2] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#191919] transition-colors hover:border-[#191919]"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Print</span>
          </button>

          <a
            href={RESUME.pdfHref}
            download="Rohit-Kumar-Singh-Resume.pdf"
            className="inline-flex items-center gap-2 border border-[#191919] bg-[#191919] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F7F6F2] transition-colors hover:border-[#A3C66B] hover:bg-[#A3C66B] hover:text-[#191919]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>
    </div>
  );
}
