"use client";

import { ArrowUpRight, RefreshCw, Star } from "lucide-react";
import { useState } from "react";
import type { GitHubActivityData } from "@/lib/github";
import { formatRelativeDate } from "@/lib/utils";
import { Reveal } from "./MotionPrimitives";

interface GithubActivityProps {
  initialData: GitHubActivityData;
}

export function GithubActivity({ initialData }: GithubActivityProps) {
  const [data, setData] = useState<GitHubActivityData>(initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRefresh = async () => {
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/github", { cache: "no-store" });
      if (!response.ok) {
        throw new Error("Unable to refresh GitHub data");
      }
      const nextData = (await response.json()) as GitHubActivityData;
      setData(nextData);
    } catch {
      setError("Live GitHub API unavailable; showing verified snapshot.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="github"
      className="scroll-mt-16 border-b border-[#DEDDD7] bg-[#F7F6F2] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-6 md:px-10 lg:px-14">
        <Reveal className="flex flex-col justify-between gap-6 border-b border-[#DEDDD7] pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#77756F]">
              OPEN SOURCE / GITHUB TELEMETRY
            </p>
            <h2 className="font-display mt-3 text-2xl font-medium tracking-[-0.025em] text-[#191919] sm:text-3xl">
              Public repositories & recent commits.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading}
              className="inline-flex items-center gap-2 border border-[#DEDDD7] px-3 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#77756F] transition-colors hover:border-[#191919] hover:text-[#191919] disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3 w-3 ${loading ? "animate-spin" : ""}`}
              />
              <span>
                {data.source === "live" ? "Live API" : "Snapshot"}
              </span>
            </button>

            <a
              href={data.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border border-[#191919] bg-[#191919] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F7F6F2] transition-colors hover:border-[#A3C66B] hover:bg-[#A3C66B] hover:text-[#191919]"
            >
              <span>Explore my GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>

        {error ? (
          <p className="mt-4 text-xs text-[#77756F]" role="status">
            {error}
          </p>
        ) : null}

        {/* Verified GitHub Metrics */}
        <Reveal
          delay={0.08}
          className="grid grid-cols-2 border-b border-[#DEDDD7] md:grid-cols-4"
        >
          <div className="border-r border-b border-[#DEDDD7] py-6 pr-4 md:border-b-0">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756F]">
              Public Repos
            </p>
            <p className="font-display mt-2 text-3xl font-medium tabular-nums text-[#191919]">
              {data.publicRepos}
            </p>
          </div>
          <div className="border-b border-[#DEDDD7] py-6 pl-4 md:border-r md:border-b-0 md:px-6">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756F]">
              Followers
            </p>
            <p className="font-display mt-2 text-3xl font-medium tabular-nums text-[#191919]">
              {data.followers}
            </p>
          </div>
          <div className="border-r border-[#DEDDD7] py-6 pr-4 md:px-6">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756F]">
              Total Stars
            </p>
            <p className="font-display mt-2 text-3xl font-medium tabular-nums text-[#191919]">
              {data.totalStars}
            </p>
          </div>
          <div className="py-6 pl-4 md:pl-6">
            <p className="text-[10px] uppercase tracking-[0.18em] text-[#77756F]">
              Primary Languages
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {data.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="inline-flex items-center gap-1.5 border border-[#DEDDD7] bg-[#EFEDE7]/70 px-2 py-0.5 text-[11px] text-[#191919]"
                >
                  <span>{lang.name}</span>
                  <span className="tabular-nums text-[#77756F]">
                    {lang.percentage}%
                  </span>
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Recently Updated Repositories */}
        <Reveal delay={0.14} className="mt-8">
          <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.18em] text-[#77756F]">
            Recently Updated Repositories
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {data.recentRepos.map((repo) => (
              <a
                key={repo.id}
                href={repo.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between border border-[#DEDDD7] bg-[#F7F6F2] p-5 transition-colors hover:border-[#191919]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-base font-medium text-[#191919] transition-transform duration-200 group-hover:translate-x-0.5">
                      {repo.name}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#77756F] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#191919]" />
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#77756F]">
                    {repo.description || "Public repository on GitHub."}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#DEDDD7] pt-3 text-[11px] text-[#77756F]">
                  <div className="flex items-center gap-3">
                    {repo.language ? (
                      <span className="inline-flex items-center gap-1.5 text-[#191919]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#A3C66B]" />
                        {repo.language}
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <Star className="h-3 w-3" />
                      {repo.stars}
                    </span>
                  </div>
                  <span>Updated {formatRelativeDate(repo.pushedAt)}</span>
                </div>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
