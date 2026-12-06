"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Download, Github, Linkedin, Mail, MapPin, ShieldCheck } from "lucide-react";
import { GitHubBackground3D } from "@/components/GitHubBackground3D";
import { HackerTerminal } from "@/components/HackerTerminal";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ResumeSection } from "@/components/ResumeSection";
import { TiltCard } from "@/components/TiltCard";
import { METRICS, PROFILE } from "@/data/portfolio";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export default function Home() {
  const reduceMotion = useReducedMotion();

  const entrance = (delay: number, y = 12) =>
    reduceMotion
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.2, delay } }
      : {
          initial: { opacity: 0, y, scale: 0.98 },
          animate: { opacity: 1, y: 0, scale: 1 },
          transition: { duration: 0.36, delay, ease: EASE_OUT },
        };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-black text-zinc-100">
      {/* Subtle OLED ambient grid + scroll-reactive 3D GitHub background */}
      <div className="cyber-grid pointer-events-none fixed inset-0 z-0 opacity-50" />
      <GitHubBackground3D />

      {/* Minimal Sticky Navigation */}
      <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-black/80 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-3 sm:px-6 lg:px-10">
          <a href="#" className="flex items-center gap-2 font-mono text-sm font-semibold text-white">
            <span className="h-2 w-2 rounded-full bg-[#00ff88]" />
            <span>devilarch</span>
            <span className="text-zinc-600">/</span>
            <span className="text-zinc-400">fahim</span>
          </a>

          <nav className="hidden items-center gap-6 font-mono text-xs text-zinc-400 sm:flex">
            <a href="#about" className="hover:text-white">
              about
            </a>
            <a href="#skills" className="hover:text-white">
              skills
            </a>
            <a href="#resume" className="hover:text-white">
              resume
            </a>
            <a href="#projects" className="hover:text-white">
              projects
            </a>
            <a href="#contact" className="hover:text-white">
              contact
            </a>
          </nav>

          <a
            href={PROFILE.resumeUrl}
            download="Fahim_Ahmad_Resume.pdf"
            className="pressable inline-flex items-center gap-1.5 rounded-md border border-[#00ff88]/35 bg-[#00ff88]/10 px-3 py-1.5 font-mono text-xs text-[#00ff88] hover:bg-[#00ff88]/15"
          >
            <Download className="h-3 w-3" />
            Resume
          </a>
        </div>

        {/* Mobile Quick-Jump Nav Strip */}
        <nav
          aria-label="Mobile navigation"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto border-t border-white/[0.06] px-4 py-2 font-mono text-xs text-zinc-400 sm:hidden"
        >
          {["about", "skills", "resume", "projects", "contact"].map((sec) => (
            <a
              key={sec}
              href={`#${sec}`}
              className="pressable shrink-0 rounded-md border border-white/[0.08] bg-white/[0.02] px-3 py-1 text-zinc-300"
            >
              #{sec}
            </a>
          ))}
        </nav>
      </header>

      <main className="relative z-10">
        {/* HERO SECTION */}
        <section id="about" className="mx-auto w-full max-w-[1440px] px-4 pb-16 pt-10 sm:px-6 sm:pt-16 lg:px-10">
          <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Choreographed Lead -> Support -> CTAs */}
            <div className="min-w-0 lg:col-span-6">
              <motion.div
                {...entrance(0, 6)}
                className="inline-flex items-center gap-2 rounded-full border border-[#00ff88]/25 bg-[#00ff88]/[0.06] px-3 py-1 font-mono text-xs text-[#00ff88]"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>MERN/MEAN · AI Workflows · AppSec Researcher</span>
              </motion.div>

              <motion.h1
                {...entrance(0.05, 14)}
                className="mt-5 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl"
              >
                {PROFILE.name}
                <span className="text-[#ff2e4c]">.</span>
              </motion.h1>

              <motion.p
                {...entrance(0.11, 10)}
                className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg"
              >
                {PROFILE.summary}
              </motion.p>

              <motion.div
                {...entrance(0.16, 8)}
                className="mt-6 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#projects"
                  className="pressable inline-flex items-center gap-2 rounded-lg bg-[#00ff88] px-4 py-2.5 font-mono text-xs font-semibold text-black hover:bg-[#00ff88]/90"
                >
                  Explore Projects
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="pressable inline-flex items-center gap-2 rounded-lg border border-white/[0.12] bg-black/60 px-4 py-2.5 font-mono text-xs text-zinc-200 backdrop-blur-sm hover:border-white/25"
                >
                  <Github className="h-3.5 w-3.5" />
                  github.com/devilarch
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="pressable inline-flex items-center gap-2 rounded-lg border border-[#ff2e4c]/30 bg-[#ff2e4c]/[0.08] px-4 py-2.5 font-mono text-xs text-[#ff2e4c] backdrop-blur-sm hover:bg-[#ff2e4c]/15"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              </motion.div>

              <motion.div
                {...entrance(0.2, 6)}
                className="mt-6 flex flex-wrap items-center gap-4 font-mono text-xs text-zinc-400"
              >
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-[#ff2e4c]" />
                  {PROFILE.location}
                </span>
                <span>•</span>
                <span>Cognizant (MERN/MEAN &amp; AI Backend)</span>
              </motion.div>
            </div>

            {/* Right Column: Interactive Hacker Terminal floating over the 3D GitHub background */}
            <motion.div {...entrance(0.12, 10)} className="min-w-0 lg:col-span-6">
              <HackerTerminal />
            </motion.div>
          </div>

          {/* Metrics Strip */}
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {METRICS.map((m, idx) => (
              <TiltCard
                key={m.label}
                accent={m.accent}
                revealDelay={0.16 + idx * 0.035}
                className="p-4 sm:p-5"
              >
                <p
                  className={`font-mono text-2xl font-bold sm:text-3xl ${
                    m.accent === "red" ? "text-[#ff2e4c]" : "text-[#00ff88]"
                  }`}
                >
                  {m.value}
                </p>
                <p className="mt-1 text-sm font-medium text-white">{m.label}</p>
                <p className="mt-0.5 font-mono text-[11px] text-zinc-500">{m.sub}</p>
              </TiltCard>
            ))}
          </div>
        </section>

        {/* SKILLS & RESUME */}
        <ResumeSection />

        {/* FEATURED & LIVE GITHUB PROJECTS */}
        <ProjectsSection />
      </main>

      {/* CONTACT FOOTER */}
      <footer
        id="contact"
        className="relative z-10 border-t border-white/[0.08] bg-[#030405]/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-sm"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[#00ff88]">
              05 // Connect
            </p>
            <h2 className="mt-1 text-xl font-semibold text-white">
              Open to Full-Stack (MERN/MEAN), Backend &amp; AppSec Roles
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              {PROFILE.location} · {PROFILE.phone}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="pressable inline-flex items-center gap-2 rounded-lg border border-[#00ff88]/35 bg-[#00ff88]/10 px-4 py-2 font-mono text-xs text-[#00ff88] hover:bg-[#00ff88]/15"
            >
              <Mail className="h-3.5 w-3.5" />
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="pressable inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-white/[0.03] px-4 py-2 font-mono text-xs text-zinc-300 hover:border-white/25"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="pressable inline-flex items-center gap-2 rounded-lg border border-[#ff2e4c]/30 bg-[#ff2e4c]/10 px-4 py-2 font-mono text-xs text-[#ff2e4c] hover:bg-[#ff2e4c]/15"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
