"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ExternalLink, GitFork, Github, Radio, Search, Star } from "lucide-react";
import { CURATED_REPO_NAMES, FEATURED_PROJECTS, GitHubRepo, INITIAL_GITHUB_REPOS } from "@/data/portfolio";
import { TiltCard } from "./TiltCard";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ProjectsSection() {
  const [repos, setRepos] = useState<GitHubRepo[]>(INITIAL_GITHUB_REPOS);
  const [syncStatus, setSyncStatus] = useState<"syncing" | "live" | "cached">("syncing");
  const [languageFilter, setLanguageFilter] = useState<string>("all");
  const [query, setQuery] = useState("");
  const reduceMotion = useReducedMotion();

  const headingMotion = reduceMotion
    ? { initial: { opacity: 0 }, whileInView: { opacity: 1 }, transition: { duration: 0.2 } }
    : {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        transition: { duration: 0.34, ease: EASE_OUT },
      };

  useEffect(() => {
    let cancelled = false;

    async function fetchLiveRepos() {
      try {
        const res = await fetch(
          "https://api.github.com/users/devilarch/repos?sort=pushed&per_page=100",
          { headers: { Accept: "application/vnd.github+json" } }
        );
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        const data: GitHubRepo[] = await res.json();
        const curatedSet = new Set<string>(CURATED_REPO_NAMES);
        const curatedRepos = data
          .filter((r) => !r.fork && curatedSet.has(r.name))
          .sort(
            (a, b) =>
              CURATED_REPO_NAMES.indexOf(a.name as (typeof CURATED_REPO_NAMES)[number]) -
              CURATED_REPO_NAMES.indexOf(b.name as (typeof CURATED_REPO_NAMES)[number])
          );

        if (!cancelled && curatedRepos.length > 0) {
          setRepos(curatedRepos);
          setSyncStatus("live");
        }
      } catch {
        if (!cancelled) {
          setSyncStatus("cached");
        }
      }
    }

    fetchLiveRepos();
    return () => {
      cancelled = true;
    };
  }, []);

  const languages = useMemo(() => {
    const set = new Set<string>();
    repos.forEach((r) => {
      if (r.language) set.add(r.language);
    });
    return ["all", "live", ...Array.from(set)];
  }, [repos]);

  const filteredRepos = useMemo(() => {
    return repos.filter((repo) => {
      if (languageFilter === "live" && !repo.homepage) return false;
      if (
        languageFilter !== "all" &&
        languageFilter !== "live" &&
        repo.language !== languageFilter
      ) {
        return false;
      }
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay = `${repo.name} ${repo.description ?? ""} ${repo.language ?? ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [repos, languageFilter, query]);

  return (
    <section id="projects" className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
      {/* Featured Resume Architecture Projects */}
      <motion.div {...headingMotion} viewport={{ once: true, amount: 0.2 }} className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-[#00ff88]">
          03 // Featured Systems
        </p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Flagship Engineering Projects
        </h2>
      </motion.div>

      <div className="grid gap-5 md:grid-cols-2">
        {FEATURED_PROJECTS.map((project, idx) => (
          <TiltCard
            key={project.title}
            accent={project.accent}
            revealDelay={idx * 0.04}
            className="flex flex-col p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`rounded border px-2 py-0.5 font-mono text-[11px] ${
                  project.accent === "red"
                    ? "border-[#ff2e4c]/30 bg-[#ff2e4c]/10 text-[#ff2e4c]"
                    : "border-[#00ff88]/30 bg-[#00ff88]/10 text-[#00ff88]"
                }`}
              >
                {project.date}
              </span>
              <div className="flex items-center gap-2">
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pressable inline-flex items-center gap-1 rounded border border-[#00ff88]/30 bg-[#00ff88]/10 px-2 py-0.5 font-mono text-[10px] text-[#00ff88] hover:bg-[#00ff88]/20"
                  >
                    Live
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                ) : null}
                <span className="font-mono text-[11px] text-zinc-500">ARCHITECTURE</span>
              </div>
            </div>

            <h3 className="mt-3 text-lg font-semibold text-white">{project.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.summary}</p>

            <ul className="mt-4 flex-1 space-y-2 text-xs leading-relaxed text-zinc-300">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex gap-2">
                  <span
                    className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                      project.accent === "red" ? "bg-[#ff2e4c]" : "bg-[#00ff88]"
                    }`}
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-4">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </TiltCard>
        ))}
      </div>

      {/* Live GitHub Projects */}
      <div className="mt-16">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <p className="font-mono text-xs uppercase tracking-widest text-[#ff2e4c]">
                04 // GitHub Feed (@devilarch)
              </p>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                  syncStatus === "live"
                    ? "border-[#00ff88]/30 bg-[#00ff88]/10 text-[#00ff88]"
                    : "border-white/10 bg-white/[0.04] text-zinc-400"
                }`}
              >
                <Radio className="h-2.5 w-2.5" />
                {syncStatus === "live"
                  ? "LIVE SYNCED"
                  : syncStatus === "syncing"
                    ? "SYNCING..."
                    : "SNAPSHOT"}
              </span>
            </div>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Live GitHub Repositories
            </h2>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter repos..."
              aria-label="Filter GitHub repositories"
              className="w-full rounded-lg border border-white/[0.08] bg-[#07080a] py-2 pl-9 pr-3 font-mono text-xs text-zinc-100 placeholder-zinc-600 focus:border-[#00ff88]/50 focus:outline-none"
            />
          </div>
        </div>

        {/* Language & Live Demo Filters */}
        <div className="mb-6 flex flex-wrap gap-1.5">
          {languages.map((lang) => {
            const active = languageFilter === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => setLanguageFilter(lang)}
                className={`pressable rounded-md border px-2.5 py-1 font-mono text-xs ${
                  active
                    ? lang === "live"
                      ? "border-[#ff2e4c]/50 bg-[#ff2e4c]/10 text-[#ff2e4c]"
                      : "border-[#00ff88]/50 bg-[#00ff88]/10 text-[#00ff88]"
                    : "border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                }`}
              >
                {lang === "all" ? "All Repos" : lang === "live" ? "Live Deployments" : lang}
              </button>
            );
          })}
        </div>

        {/* Repos Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredRepos.map((repo, idx) => (
            <TiltCard
              key={repo.name}
              accent={repo.homepage ? "green" : idx % 3 === 0 ? "red" : "green"}
              revealDelay={Math.min(idx * 0.035, 0.14)}
              className="flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex min-w-0 items-start justify-between gap-2">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex min-w-0 flex-1 items-center gap-2 font-mono text-sm font-semibold text-white hover:text-[#00ff88]"
                  >
                    <Github className="h-4 w-4 shrink-0 text-zinc-400 group-hover:text-[#00ff88]" />
                    <span className="truncate">{repo.name}</span>
                  </a>

                  {repo.homepage ? (
                    <a
                      href={repo.homepage}
                      target="_blank"
                      rel="noreferrer"
                      className="pressable inline-flex shrink-0 items-center gap-1 rounded border border-[#00ff88]/30 bg-[#00ff88]/10 px-2 py-0.5 font-mono text-[10px] text-[#00ff88] hover:bg-[#00ff88]/20"
                    >
                      Live
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  ) : null}
                </div>

                <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-zinc-400">
                  {repo.description || "Repository by @devilarch on GitHub."}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3 font-mono text-[11px] text-zinc-500">
                <div className="flex items-center gap-3">
                  {repo.language ? (
                    <span className="inline-flex items-center gap-1.5 text-zinc-300">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          repo.language === "TypeScript" || repo.language === "JavaScript"
                            ? "bg-[#00ff88]"
                            : "bg-[#ff2e4c]"
                        }`}
                      />
                      {repo.language}
                    </span>
                  ) : (
                    <span>Code</span>
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3 w-3" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3 w-3" />
                    {repo.forks_count}
                  </span>
                </div>

                <span>{repo.pushed_at.slice(0, 10)}</span>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
