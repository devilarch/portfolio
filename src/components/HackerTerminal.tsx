"use client";

import { useState, useRef } from "react";
import { Terminal as TerminalIcon, Check, Copy } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  CURATED_REPO_NAMES,
  FEATURED_PROJECTS,
  PROFILE,
  SKILL_CATEGORIES,
} from "@/data/portfolio";

interface LogEntry {
  cmd: string;
  lines: { text: string; tone?: "green" | "red" | "muted" | "default" }[];
}

const ALL_COMMANDS = [
  "whoami",
  "neofetch",
  "ls projects",
  "cat skills",
  "cat certs",
  "cat achievements",
  "contact",
  "uname -a",
  "clear",
  "help",
];

const QUICK_COMMANDS = ["whoami", "neofetch", "ls projects", "cat skills", "help"] as const;

export function HackerTerminal() {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);
  const [cmdHistory, setCmdHistory] = useState<string[]>(["whoami"]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [currentEntry, setCurrentEntry] = useState<LogEntry | null>({
    cmd: "whoami",
    lines: [
      { text: `${PROFILE.name} (@${PROFILE.handle}) — ${PROFILE.location}`, tone: "green" },
      { text: "MERN/MEAN Engineer · AI Systems · AppSec & Pentesting", tone: "default" },
      { text: "200+ NCIIPC Vulns | GH-300 & GH-500 | Claude CCDA & CCFA", tone: "red" },
    ],
  });

  const inputRef = useRef<HTMLInputElement>(null);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    setCmdHistory((prev) => [trimmed, ...prev.slice(0, 29)]);
    setHistoryIdx(-1);

    if (cmd === "clear") {
      setCurrentEntry(null);
      return;
    }

    let lines: LogEntry["lines"] = [];

    if (cmd === "whoami") {
      lines = [
        { text: `${PROFILE.name} (@${PROFILE.handle})`, tone: "green" },
        { text: `${PROFILE.title} — ${PROFILE.location}`, tone: "default" },
        { text: "Currently: Software Developer (MERN/MEAN & AI) @ Cognizant Pvt. Ltd.", tone: "muted" },
      ];
    } else if (cmd === "neofetch") {
      lines = [
        { text: "devilarch@oled-terminal", tone: "green" },
        { text: "-----------------------", tone: "muted" },
        { text: `Host:     ${PROFILE.location}`, tone: "default" },
        { text: "Role:     MERN/MEAN · AppSec · AI Systems Engineer", tone: "default" },
        { text: "Stack:    Node.js / Express / MongoDB / React / Angular / Redis", tone: "green" },
        { text: "AI/Certs: Claude Code, Codex, Antigravity | GH-300/500, CCDA/CCFA", tone: "green" },
        { text: "Security: 200+ NCIIPC Vulns | Automated PoC Skills | Top 4% THM", tone: "red" },
      ];
    } else if (cmd === "ls projects" || cmd === "ls") {
      lines = [
        { text: "Flagship Systems:", tone: "muted" },
        ...FEATURED_PROJECTS.map((p) => ({
          text: `  [SYS] ${p.title} (${p.stack.slice(0, 3).join(", ")})`,
          tone: "green" as const,
        })),
        { text: "Curated GitHub (@devilarch):", tone: "muted" },
        { text: `  ${CURATED_REPO_NAMES.join("  ")}`, tone: "default" },
      ];
    } else if (cmd === "cat skills" || cmd === "skills") {
      lines = SKILL_CATEGORIES.map((cat) => ({
        text: `[${cat.label}] ${cat.items.join(", ")}`,
        tone: cat.accent === "red" ? "red" : "green",
      }));
    } else if (cmd === "cat certs" || cmd === "certs") {
      lines = CERTIFICATIONS.map((c) => ({
        text: `✓ ${c.name} (${c.date})`,
        tone: "green",
      }));
    } else if (cmd === "cat achievements" || cmd === "achievements") {
      lines = ACHIEVEMENTS.map((a, i) => ({
        text: `0${i + 1}. ${a}`,
        tone: i < 2 ? "red" : "green",
      }));
    } else if (cmd === "contact") {
      lines = [
        { text: `Location: ${PROFILE.location}`, tone: "default" },
        { text: `Email:    ${PROFILE.email}`, tone: "green" },
        { text: `GitHub:   ${PROFILE.github}`, tone: "default" },
        { text: `LinkedIn: ${PROFILE.linkedin}`, tone: "default" },
      ];
    } else if (cmd === "uname -a" || cmd === "uname") {
      lines = [
        {
          text: "Linux devilarch 6.12.0-appsec #1 SMP PREEMPT_DYNAMIC arm64 GNU/Linux",
          tone: "green",
        },
      ];
    } else if (cmd.startsWith("sudo")) {
      lines = [
        {
          text: "Permission denied: nice try. Report valid vulns to NCIIPC instead.",
          tone: "red",
        },
      ];
    } else if (cmd === "help") {
      lines = [
        { text: "Commands (Tab autocomplete, Up/Down history):", tone: "muted" },
        { text: "  whoami | neofetch | ls projects | cat skills", tone: "green" },
        { text: "  cat certs | cat achievements | contact | clear", tone: "red" },
      ];
    } else {
      lines = [
        {
          text: `bash: ${cmd}: command not found. Type 'help' for available commands.`,
          tone: "red",
        },
      ];
    }

    setCurrentEntry({ cmd: trimmed, lines });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = ALL_COMMANDS.find((c) => c.startsWith(val));
      if (match) setInput(match);
    }
  };

  const copyEmail = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      className="w-full min-w-0 max-w-full cursor-text overflow-hidden rounded-xl border border-white/[0.1] bg-[#050608]/60 shadow-2xl shadow-black/80 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-xl transition-[border-color] duration-150 focus-within:border-[#00ff88]/40"
    >
      {/* Terminal Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] px-3 py-2.5 sm:px-4">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff2e4c]" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#00ff88]" />
          <span className="ml-1.5 flex items-center gap-1.5 font-mono text-xs text-zinc-400">
            <TerminalIcon className="h-3.5 w-3.5 text-[#00ff88]" />
            devilarch@oled:~
          </span>
        </div>

        <button
          type="button"
          onClick={copyEmail}
          className="pressable inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300 hover:border-[#00ff88]/40 hover:text-[#00ff88]"
        >
          {copied ? (
            <>
              <Check className="h-3 w-3 text-[#00ff88]" />
              copied
            </>
          ) : (
            <>
              <Copy className="h-3 w-3" />
              <span className="hidden sm:inline">{PROFILE.email}</span>
              <span className="sm:hidden">Copy Email</span>
            </>
          )}
        </button>
      </div>

      {/* Quick command chips (zero animation delay on click/key) */}
      <div className="flex flex-wrap gap-1.5 border-b border-white/[0.06] bg-black/50 px-3 py-2 sm:px-4">
        {QUICK_COMMANDS.map((cmd) => {
          const isActive = currentEntry?.cmd.toLowerCase() === cmd;
          return (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                runCommand(cmd);
                inputRef.current?.focus();
              }}
              className={`pressable rounded border px-2.5 py-1 font-mono text-[11px] ${
                isActive
                  ? "border-[#00ff88]/50 bg-[#00ff88]/10 text-[#00ff88]"
                  : "border-white/[0.08] bg-white/[0.02] text-zinc-400 hover:border-[#00ff88]/40 hover:text-[#00ff88]"
              }`}
            >
              $ {cmd}
            </button>
          );
        })}
      </div>

      {/* Main Terminal Body: single active output + inline prompt */}
      <div className="min-h-[210px] overflow-y-auto px-3 py-3 font-mono text-xs leading-relaxed sm:min-h-[230px] sm:px-4">
        {currentEntry ? (
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-zinc-300">
              <span className="text-[#00ff88]">❯</span>
              <span>{currentEntry.cmd}</span>
            </div>
            <div className="space-y-0.5 pl-4">
              {currentEntry.lines.map((line, idx) => {
                const colorClass =
                  line.tone === "green"
                    ? "text-[#00ff88]"
                    : line.tone === "red"
                      ? "text-[#ff2e4c]"
                      : line.tone === "muted"
                        ? "text-zinc-500"
                        : "text-zinc-300";
                return (
                  <p key={idx} className={`break-words ${colorClass}`}>
                    {line.text}
                  </p>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* Inline Shell Prompt inside the main terminal */}
        <form
          onSubmit={handleSubmit}
          className={`flex min-w-0 items-center gap-1.5 font-mono text-xs sm:gap-2 ${currentEntry ? "mt-3" : ""}`}
        >
          <span className="shrink-0 text-[#ff2e4c]">
            <span className="hidden sm:inline">root@</span>devilarch
          </span>
          <span className="shrink-0 text-zinc-500">:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            placeholder="type command..."
            aria-label="Interactive portfolio terminal"
            className="min-w-0 flex-1 bg-transparent text-base text-zinc-100 placeholder-zinc-600 focus:outline-none sm:text-xs"
          />
        </form>
      </div>
    </div>
  );
}
