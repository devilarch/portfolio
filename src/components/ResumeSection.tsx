"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Award, Bot, Briefcase, ExternalLink, GraduationCap, ShieldAlert, ShieldCheck, Terminal } from "lucide-react";
import {
  ACHIEVEMENTS,
  AUTOMATION_PILLARS,
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  SKILL_CATEGORIES,
} from "@/data/portfolio";
import { TiltCard } from "./TiltCard";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function ResumeSection() {
  const [activeSkillTab, setActiveSkillTab] = useState<string>("all");
  const reduceMotion = useReducedMotion();

  const visibleCategories =
    activeSkillTab === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === activeSkillTab);

  const headingMotion = reduceMotion
    ? { initial: { opacity: 0 }, whileInView: { opacity: 1 }, transition: { duration: 0.2 } }
    : {
        initial: { opacity: 0, y: 12 },
        whileInView: { opacity: 1, y: 0 },
        transition: { duration: 0.34, ease: EASE_OUT },
      };

  return (
    <>
      {/* SKILLS SECTION */}
      <section id="skills" className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <motion.div {...headingMotion} viewport={{ once: true, amount: 0.2 }}>
            <p className="font-mono text-xs uppercase tracking-widest text-[#00ff88]">
              01 // Technical Arsenal
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Skills, AI Tooling &amp; Security Stack
            </h2>
          </motion.div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={activeSkillTab === "all"}
              onClick={() => setActiveSkillTab("all")}
              className={`pressable rounded-md border px-3 py-1.5 font-mono text-xs ${
                activeSkillTab === "all"
                  ? "border-[#00ff88]/50 bg-[#00ff88]/10 text-[#00ff88]"
                  : "border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((cat) => {
              const active = activeSkillTab === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSkillTab(cat.id)}
                  className={`pressable rounded-md border px-3 py-1.5 font-mono text-xs ${
                    active
                      ? cat.accent === "red"
                        ? "border-[#ff2e4c]/50 bg-[#ff2e4c]/10 text-[#ff2e4c]"
                        : "border-[#00ff88]/50 bg-[#00ff88]/10 text-[#00ff88]"
                      : "border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((cat, idx) => (
            <TiltCard
              key={cat.id}
              accent={cat.accent}
              revealDelay={Math.min(idx * 0.035, 0.14)}
              className="p-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-zinc-300">
                  {cat.label}
                </h3>
                <span
                  className={`h-2 w-2 rounded-full ${
                    cat.accent === "red" ? "bg-[#ff2e4c]" : "bg-[#00ff88]"
                  }`}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className={`rounded-md border px-2.5 py-1 font-mono text-xs ${
                      cat.accent === "red"
                        ? "border-[#ff2e4c]/20 bg-[#ff2e4c]/[0.06] text-zinc-200"
                        : "border-[#00ff88]/20 bg-[#00ff88]/[0.05] text-zinc-200"
                    }`}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Custom AI Skills & Automated Pentesting Edge */}
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {AUTOMATION_PILLARS.map((pillar, idx) => (
            <TiltCard
              key={pillar.title}
              accent={pillar.accent}
              revealDelay={idx * 0.05}
              className="p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {pillar.accent === "red" ? (
                    <ShieldCheck className="h-4 w-4 text-[#ff2e4c]" />
                  ) : (
                    <Bot className="h-4 w-4 text-[#00ff88]" />
                  )}
                  <h3 className="text-base font-semibold text-white">{pillar.title}</h3>
                </div>
                <span
                  className={`rounded border px-2 py-0.5 font-mono text-[10px] ${
                    pillar.accent === "red"
                      ? "border-[#ff2e4c]/30 bg-[#ff2e4c]/10 text-[#ff2e4c]"
                      : "border-[#00ff88]/30 bg-[#00ff88]/10 text-[#00ff88]"
                  }`}
                >
                  {pillar.tag}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">{pillar.description}</p>
              <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-zinc-300">
                {pillar.bullets.map((b, i) => (
                  <li key={i} className="flex gap-2">
                    <span
                      className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                        pillar.accent === "red" ? "bg-[#ff2e4c]" : "bg-[#00ff88]"
                      }`}
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* RESUME SECTION */}
      <section id="resume" className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:px-10">
        <div className="mb-8">
          <motion.div {...headingMotion} viewport={{ once: true, amount: 0.2 }}>
            <p className="font-mono text-xs uppercase tracking-widest text-[#ff2e4c]">
              02 // Curriculum Vitae
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Experience &amp; Credentials
            </h2>
          </motion.div>
        </div>

        {/* Experience Cards */}
        <div className="grid gap-5 lg:grid-cols-2">
          {EXPERIENCE.map((exp, idx) => {
            const isSecurity = exp.type === "freelance";
            return (
              <TiltCard
                key={exp.company}
                accent={isSecurity ? "red" : "green"}
                revealDelay={idx * 0.05}
                className="p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      {isSecurity ? (
                        <ShieldAlert className="h-4 w-4 text-[#ff2e4c]" />
                      ) : (
                        <Briefcase className="h-4 w-4 text-[#00ff88]" />
                      )}
                      <h3 className="text-lg font-semibold text-white">{exp.company}</h3>
                    </div>
                    <p className="mt-0.5 font-mono text-xs text-zinc-400">{exp.role}</p>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                      isSecurity
                        ? "border-[#ff2e4c]/30 bg-[#ff2e4c]/10 text-[#ff2e4c]"
                        : "border-[#00ff88]/30 bg-[#00ff88]/10 text-[#00ff88]"
                    }`}
                  >
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-300">
                  {exp.highlights.map((bullet, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                          isSecurity ? "bg-[#ff2e4c]" : "bg-[#00ff88]"
                        }`}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Education & Achievements */}
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <TiltCard accent="green" className="p-6">
            <div className="flex items-center gap-2 text-[#00ff88]">
              <GraduationCap className="h-4 w-4" />
              <h3 className="font-mono text-xs uppercase tracking-wider">Education</h3>
            </div>
            <p className="mt-3 text-base font-semibold text-white">{EDUCATION.degree}</p>
            <p className="mt-1 text-sm text-zinc-400">{EDUCATION.institution}</p>
            <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3 font-mono text-xs">
              <span className="text-zinc-400">{EDUCATION.period}</span>
              <span className="text-[#00ff88]">CGPA {EDUCATION.cgpa}</span>
            </div>
          </TiltCard>

          <TiltCard accent="red" revealDelay={0.05} className="p-6">
            <div className="flex items-center gap-2 text-[#ff2e4c]">
              <Award className="h-4 w-4" />
              <h3 className="font-mono text-xs uppercase tracking-wider">Achievements</h3>
            </div>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-zinc-300">
              {ACHIEVEMENTS.map((item, i) => (
                <li key={i} className="flex gap-2">
                  <span className="font-mono text-[#ff2e4c]">0{i + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </TiltCard>
        </div>

        {/* Verified Certifications (Full-Width Balanced Grid) */}
        <TiltCard accent="green" className="mt-5 p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[#00ff88]">
              <Terminal className="h-4 w-4" />
              <h3 className="font-mono text-xs uppercase tracking-wider">
                Verified Certifications ({CERTIFICATIONS.length})
              </h3>
            </div>
            <span className="font-mono text-[11px] text-zinc-500">
              Microsoft · GitHub (GH-300 / GH-500) · Anthropic (CCDA / CCFA) · SAP GenAI
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.name}
                className="flex min-w-0 flex-col justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] p-3.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="min-w-0 break-words text-xs font-medium leading-snug text-zinc-100">
                    {cert.name}
                  </p>
                  {cert.code ? (
                    <span
                      className={`shrink-0 rounded border px-1.5 py-0.5 font-mono text-[10px] ${
                        cert.accent === "red"
                          ? "border-[#ff2e4c]/30 bg-[#ff2e4c]/10 text-[#ff2e4c]"
                          : "border-[#00ff88]/30 bg-[#00ff88]/10 text-[#00ff88]"
                      }`}
                    >
                      {cert.code}
                    </span>
                  ) : null}
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2 font-mono text-[11px] text-zinc-500">
                  <span>
                    {cert.issuer} · {cert.date}
                  </span>
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="pressable inline-flex shrink-0 items-center gap-1 rounded border border-[#00ff88]/25 bg-[#00ff88]/[0.06] px-2 py-0.5 text-[10px] text-[#00ff88] hover:bg-[#00ff88]/15"
                    >
                      Verify
                      <ExternalLink className="h-2.5 w-2.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </TiltCard>
      </section>
    </>
  );
}
