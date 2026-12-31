import type { ProjectVisualKind } from "@/data/projects";

interface ProjectVisualProps {
  kind: ProjectVisualKind;
  compact?: boolean;
}

export function ProjectVisual({ kind, compact = false }: ProjectVisualProps) {
  switch (kind) {
    case "grasim-rag":
      return (
        <div className="relative flex h-full w-full min-w-0 flex-col justify-between bg-[#EFEDE7] p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DEDDD7] pb-3 text-[10px] uppercase tracking-[0.16em] text-[#77756F]">
            <span>RAG PIPELINE · ENTERPRISE KNOWLEDGE</span>
            <span className="inline-flex items-center gap-1.5 text-[#191919]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A3C66B]" />
              RBAC SCOPED
            </span>
          </div>

          <div className="my-auto grid grid-cols-1 gap-4 py-5 md:grid-cols-12 md:items-center">
            {/* Left: Document Corpus */}
            <div className="min-w-0 space-y-2 md:col-span-4">
              {["SOP_Boiler_v4.2.pdf", "Safety_Manual_2025.pdf", "Incident_Log_09.pdf"].map(
                (doc, idx) => (
                  <div
                    key={doc}
                    className="flex items-center justify-between gap-2 border border-[#DEDDD7] bg-[#F7F6F2] px-3 py-2 text-[11px]"
                  >
                    <span className="truncate font-medium text-[#191919]">
                      {doc}
                    </span>
                    <span className="shrink-0 text-[10px] text-[#77756F]">
                      {idx === 0 ? "OCR" : idx === 1 ? "VEC" : "IDX"}
                    </span>
                  </div>
                ),
              )}
            </div>

            {/* Middle: Vector & Hybrid Search SVG Bridge */}
            <div className="hidden md:col-span-3 md:flex md:flex-col md:items-center md:justify-center">
              <svg viewBox="0 0 120 72" className="h-16 w-full" fill="none">
                <path
                  d="M4 14 C44 14, 44 36, 76 36"
                  stroke="#191919"
                  strokeOpacity="0.3"
                  strokeWidth="1"
                />
                <path
                  d="M4 36 L76 36"
                  stroke="#191919"
                  strokeOpacity="0.65"
                  strokeWidth="1.2"
                />
                <path
                  d="M4 58 C44 58, 44 36, 76 36"
                  stroke="#191919"
                  strokeOpacity="0.3"
                  strokeWidth="1"
                />
                <rect x="76" y="22" width="40" height="28" fill="#191919" />
                <text
                  x="96"
                  y="39"
                  textAnchor="middle"
                  fill="#F7F6F2"
                  fontSize="8"
                  letterSpacing="0.8"
                >
                  HYBRID
                </text>
              </svg>
              <span className="mt-1 text-[10px] uppercase tracking-[0.14em] text-[#77756F]">
                Semantic + Lexical
              </span>
            </div>

            {/* Right: Grounded Synthesis */}
            <div className="min-w-0 border border-[#191919]/20 bg-[#F7F6F2] p-4 md:col-span-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-[#77756F]">
                <span>Grounded Answer</span>
                <span className="border border-[#A3C66B] bg-[#A3C66B]/20 px-1.5 py-0.5 text-[9px] font-medium text-[#191919]">
                  Citations
                </span>
              </div>
              <div className="mt-3 space-y-1.5">
                <div className="h-2 w-11/12 bg-[#191919]/80" />
                <div className="h-2 w-full bg-[#191919]/20" />
                <div className="h-2 w-4/5 bg-[#191919]/20" />
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5 text-[10px] text-[#77756F]">
                <span className="border border-[#DEDDD7] px-2 py-0.5">
                  SOP Diff
                </span>
                <span className="border border-[#DEDDD7] px-2 py-0.5">
                  Incident Match
                </span>
                <span className="border border-[#DEDDD7] px-2 py-0.5">
                  Quiz Gen
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DEDDD7] pt-3 text-[10px] uppercase tracking-[0.16em] text-[#77756F]">
            <span>FastAPI · Next.js · PostgreSQL · Redis</span>
            <span>Docker</span>
          </div>
        </div>
      );

    case "financial-twin":
      return (
        <div className="relative flex h-full w-full min-w-0 flex-col justify-between bg-[#EFEDE7] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] text-[#77756F]">
            <span>8-AGENT FINANCIAL TWIN</span>
            <span className="font-medium text-[#191919]">VITALITY SCORE</span>
          </div>

          <div className="my-auto py-4">
            <svg viewBox="0 0 360 150" className="w-full" fill="none">
              {[30, 65, 100, 135].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="360"
                  y2={y}
                  stroke="#DEDDD7"
                  strokeWidth="1"
                />
              ))}
              <path
                d="M12 122 C90 112, 170 76, 344 20"
                stroke="#A3C66B"
                strokeWidth="2"
              />
              <path
                d="M12 122 C95 116, 185 92, 344 52"
                stroke="#191919"
                strokeWidth="1.8"
              />
              <path
                d="M12 122 C100 124, 195 114, 344 96"
                stroke="#77756F"
                strokeDasharray="4 4"
                strokeWidth="1.2"
              />
              <circle cx="12" cy="122" r="3.5" fill="#191919" />
              <circle
                cx="152"
                cy="91"
                r="3.5"
                fill="#F7F6F2"
                stroke="#191919"
                strokeWidth="1.5"
              />
              <circle
                cx="268"
                cy="44"
                r="4"
                fill="#A3C66B"
                stroke="#191919"
                strokeWidth="1.2"
              />
              <circle cx="344" cy="20" r="3.5" fill="#191919" />
            </svg>

            <div className="mt-2 grid grid-cols-3 gap-2 border-t border-[#DEDDD7] pt-3 text-[10px]">
              <div className="min-w-0">
                <p className="truncate uppercase tracking-[0.12em] text-[#77756F]">
                  Wealth GPS
                </p>
                <p className="mt-0.5 truncate font-medium text-[#191919]">
                  Goal Routing
                </p>
              </div>
              <div className="min-w-0">
                <p className="truncate uppercase tracking-[0.12em] text-[#77756F]">
                  Simulator
                </p>
                <p className="mt-0.5 truncate font-medium text-[#191919]">
                  What-If Paths
                </p>
              </div>
              <div className="min-w-0">
                <p className="truncate uppercase tracking-[0.12em] text-[#77756F]">
                  Orchestrator
                </p>
                <p className="mt-0.5 truncate font-medium text-[#191919]">
                  8 Agents
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DEDDD7] pt-2.5 text-[10px] uppercase tracking-[0.16em] text-[#77756F]">
            <span>Next.js 15 · FastAPI</span>
            <span>Pydantic v2</span>
          </div>
        </div>
      );

    case "intern-records":
      return (
        <div className="relative flex h-full w-full min-w-0 flex-col justify-between bg-[#EFEDE7] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] text-[#77756F]">
            <span>TRAINING DEPT · ADMIN PORTAL</span>
            <span className="text-[#191919]">CENTRAL LEDGER</span>
          </div>

          <div className="my-auto space-y-2 py-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border border-[#DEDDD7] bg-[#F7F6F2] px-3 py-2 text-[10px] uppercase tracking-[0.14em] text-[#77756F]">
              <span>Department Filter</span>
              <span className="text-[#191919]">Date Range Active</span>
            </div>
            {[
              { role: "IT Systems", status: "Active" },
              { role: "Operations", status: "Completed" },
              { role: "Engineering", status: "Active" },
            ].map((row, idx) => (
              <div
                key={row.role}
                className="flex items-center justify-between gap-2 border border-[#DEDDD7] bg-[#F7F6F2] px-3 py-2.5 text-[11px]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="text-[10px] tabular-nums text-[#77756F]">
                    0{idx + 1}
                  </span>
                  <span className="truncate font-medium text-[#191919]">
                    {row.role}
                  </span>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className="text-[10px] text-[#77756F]">{row.status}</span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      idx === 1 ? "bg-[#A3C66B]" : "bg-[#191919]/40"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DEDDD7] pt-2.5 text-[10px] uppercase tracking-[0.16em] text-[#77756F]">
            <span>Registration · Portal · Lookup</span>
            <span>Hindalco</span>
          </div>
        </div>
      );

    case "skill-gap":
      return (
        <div className="relative flex h-full w-full min-w-0 flex-col justify-between bg-[#EFEDE7] p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DEDDD7] pb-3 text-[10px] uppercase tracking-[0.16em] text-[#77756F]">
            <span>WORKFORCE INTELLIGENCE · MATRIX</span>
            <span className="text-[#191919]">IT DEPARTMENT</span>
          </div>

          <div className="my-auto grid grid-cols-1 gap-4 py-5 md:grid-cols-12 md:items-center">
            <div className="min-w-0 space-y-3 md:col-span-8">
              {[
                { label: "Core Systems & Automation", current: 78, target: 92 },
                { label: "Cloud & Modern Web Tooling", current: 64, target: 88 },
                { label: "Data & Operational Analytics", current: 70, target: 90 },
              ].map((bar) => (
                <div key={bar.label} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span className="font-medium text-[#191919]">
                      {bar.label}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.12em] text-[#77756F]">
                      Gap Mapped
                    </span>
                  </div>
                  <div className="relative h-2 w-full bg-[#DEDDD7]">
                    <div
                      className="h-full bg-[#191919]"
                      style={{ width: `${bar.current}%` }}
                    />
                    <div
                      className="absolute top-0 h-full bg-[#A3C66B]/80"
                      style={{
                        left: `${bar.current}%`,
                        width: `${bar.target - bar.current}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="min-w-0 border border-[#DEDDD7] bg-[#F7F6F2] p-4 md:col-span-4">
              <p className="text-[10px] uppercase tracking-[0.16em] text-[#77756F]">
                Output
              </p>
              <p className="font-display mt-2 text-lg font-medium text-[#191919]">
                Targeted Upskilling
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#77756F]">
                Maps departmental capability gaps to structured training roadmaps.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DEDDD7] pt-3 text-[10px] uppercase tracking-[0.16em] text-[#77756F]">
            <span>Baseline vs Current Readiness</span>
            <span>Workforce Planning</span>
          </div>
        </div>
      );

    case "scribeshield":
      return (
        <div className="relative flex h-full w-full min-w-0 flex-col justify-between bg-[#EFEDE7] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] text-[#77756F]">
            <span>AMBIENT CLINICAL AI · EDGE + CLOUD</span>
            <span className="inline-flex items-center gap-1.5 text-[#191919]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A3C66B]" />
              ABDM FHIR R4
            </span>
          </div>

          <div className="my-auto space-y-3 py-4">
            <div className="grid grid-cols-1 gap-2 text-[11px] sm:grid-cols-2">
              <div className="min-w-0 border border-[#DEDDD7] bg-[#F7F6F2] p-3">
                <p className="text-[9px] uppercase tracking-[0.14em] text-[#77756F]">
                  Offline Edge
                </p>
                <p className="mt-1 font-medium text-[#191919]">
                  Whisper.cpp + Ollama
                </p>
              </div>
              <div className="min-w-0 border border-[#DEDDD7] bg-[#F7F6F2] p-3">
                <p className="text-[9px] uppercase tracking-[0.14em] text-[#77756F]">
                  Cloud Router
                </p>
                <p className="mt-1 font-medium text-[#191919]">
                  Multi-Model Gemini
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border border-[#191919]/20 bg-[#F7F6F2] px-3 py-2.5 text-[11px]">
              <span className="font-medium text-[#191919]">
                SOAP · SNOMED CT · ICD-10 · हिंदी Slip
              </span>
              <span className="border border-[#A3C66B] bg-[#A3C66B]/20 px-1.5 py-0.5 text-[9px] font-medium text-[#191919]">
                SQLite Sync
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DEDDD7] pt-2.5 text-[10px] uppercase tracking-[0.16em] text-[#77756F]">
            <span>Hindi · Hinglish · English</span>
            <span>DPDP Zero-Egress</span>
          </div>
        </div>
      );

    case "blooming-flower":
      return (
        <div
          className={`relative flex h-full w-full min-w-0 flex-col justify-between bg-[#EFEDE7] ${
            compact ? "p-5" : "p-6"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.16em] text-[#77756F]">
            <span>MEDIAPIPE HANDS · CANVAS</span>
            <span className="text-[#191919]">60 FPS LERP</span>
          </div>

          <div className="my-auto flex items-center justify-center py-3">
            <svg viewBox="0 0 260 130" className="h-32 w-full" fill="none">
              <line
                x1="20"
                y1="115"
                x2="240"
                y2="115"
                stroke="#DEDDD7"
                strokeWidth="1"
              />
              <path
                d="M130 115 C128 85, 134 62, 130 34"
                stroke="#191919"
                strokeWidth="1.6"
              />
              <path
                d="M130 82 C112 72, 102 64, 96 52"
                stroke="#191919"
                strokeOpacity="0.55"
                strokeWidth="1.1"
              />
              <path
                d="M131 70 C148 62, 158 54, 166 44"
                stroke="#191919"
                strokeOpacity="0.55"
                strokeWidth="1.1"
              />
              <path
                d="M130 34 C114 26, 114 10, 130 6 C146 10, 146 26, 130 34 Z"
                stroke="#191919"
                strokeWidth="1.4"
                fill="#A3C66B"
                fillOpacity="0.28"
              />
              <path
                d="M130 34 C106 30, 102 16, 114 10"
                stroke="#191919"
                strokeWidth="1.2"
              />
              <path
                d="M130 34 C154 30, 158 16, 146 10"
                stroke="#191919"
                strokeWidth="1.2"
              />
              <circle cx="96" cy="52" r="2.5" fill="#A3C66B" />
              <circle cx="166" cy="44" r="2.5" fill="#191919" />
              <circle cx="72" cy="30" r="1.5" fill="#77756F" />
              <circle cx="188" cy="24" r="1.5" fill="#77756F" />
            </svg>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DEDDD7] pt-2.5 text-[10px] uppercase tracking-[0.16em] text-[#77756F]">
            <span>L-Pinch: Bloom · R-Pinch: Grow</span>
            <span>Wind Physics</span>
          </div>
        </div>
      );
  }
}
