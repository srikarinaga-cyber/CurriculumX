"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BriefcaseBusiness,
  FlaskConical,
  Gauge,
  GraduationCap,
  Map,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useCurriculum } from "@/context/CurriculumContext";

const NAV_ITEMS = [
  { href: "/", label: "Overview & Gaps", icon: Gauge },
  { href: "/curriculum", label: "Parsed Syllabus", icon: GraduationCap },
  { href: "/roadmap", label: "Roadmap Generator", icon: Map },
  { href: "/careers", label: "Career Tracks", icon: BriefcaseBusiness },
  { href: "/benchmarks", label: "Benchmark & Export", icon: FlaskConical },
];

export default function AppShell({
  title,
  subtitle = "Academic & Career Intelligence",
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { analysis, theme, toggleTheme } = useCurriculum();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [metricsOpen, setMetricsOpen] = useState(false);

  const navContent = (
    <>
      <div className="mb-8 flex items-center justify-between px-2">
        <Link href="/" className="flex items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 text-white shadow-[0_0_24px_rgba(59,130,246,.35)]">
            <GraduationCap size={20} />
          </div>
          <span className="text-lg font-bold tracking-tight">
            Curriculum<span className="text-blue-400">X</span>
          </span>
        </Link>
        <button
          className="rounded-lg p-1 text-slate-400 hover:text-white lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
          aria-label="Close navigation"
        >
          <X size={18} />
        </button>
      </div>

      <nav className="space-y-1 text-sm">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 transition ${
                active
                  ? "bg-blue-500/15 font-medium text-blue-300 ring-1 ring-blue-500/25"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={17} />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-xl border border-white/8 bg-white/[0.03] p-3.5">
        <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
          Active Workspace
        </p>
        <p className="mt-1 truncate text-sm font-medium text-slate-200">
          {analysis.programTitle}
        </p>
        <div className="mt-2 flex items-center justify-between text-xs text-slate-400">
          <span className="truncate">{analysis.targetRole}</span>
          <span className="ml-2 shrink-0 rounded-md bg-blue-500/15 px-1.5 py-0.5 font-semibold text-blue-300">
            {analysis.readiness}%
          </span>
        </div>
      </div>
    </>
  );

  return (
    <main
      data-theme={theme}
      className={`min-h-screen ${
        theme === "light" ? "theme-light" : "theme-dark"
      } text-slate-100`}
    >
      {/* Desktop Sidebar */}
      <aside className="fixed left-0 top-0 z-30 hidden h-screen w-[248px] flex-col border-r border-white/7 bg-[#0B101C]/95 px-4 py-5 lg:flex">
        {navContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close menu backdrop"
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="fixed left-0 top-0 flex h-screen w-[264px] flex-col border-r border-white/10 bg-[#0B101C] px-4 py-5 shadow-2xl">
            {navContent}
          </aside>
        </div>
      )}

      <div className="lg:ml-[248px]">
        <header className="sticky top-0 z-20 flex h-[68px] items-center justify-between border-b border-white/7 bg-[#090D16]/85 px-5 backdrop-blur-xl lg:px-8">
          <div className="flex items-center gap-3">
            <button
              className="rounded-lg border border-white/10 p-2 text-slate-300 lg:hidden"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={18} />
            </button>
            <div>
              <p className="text-[11px] text-slate-500">{subtitle}</p>
              <h1 className="text-base font-semibold tracking-tight">{title}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden rounded-lg border border-white/8 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-400 md:inline-flex">
              {analysis.modules.length} modules · {analysis.matrix.length} target skills
            </span>
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-300 transition hover:border-blue-400/40 hover:text-blue-400"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button
              onClick={() => setMetricsOpen(true)}
              className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-300 transition hover:border-violet-400/40"
            >
              <FlaskConical size={15} className="text-violet-400" />
              <span className="hidden sm:inline">Model metrics</span>
            </button>
          </div>
        </header>

        <div className="mx-auto max-w-[1440px] p-5 lg:p-8">{children}</div>
      </div>

      {/* Model Metrics Drawer */}
      {metricsOpen && (
        <>
          <button
            aria-label="Close metrics"
            className="fixed inset-0 z-40 bg-black/55 backdrop-blur-sm"
            onClick={() => setMetricsOpen(false)}
          />
          <aside className="fixed right-0 top-0 z-50 flex h-screen w-full max-w-md flex-col border-l border-white/10 bg-[#0B101C] p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <p className="section-kicker">RESEARCH BENCHMARK</p>
                <h2 className="mt-1 text-lg font-semibold">Evaluation Metrics</h2>
              </div>
              <button
                onClick={() => setMetricsOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-6 space-y-4 overflow-y-auto pr-1">
              <div className="rounded-xl border border-white/8 p-4">
                <p className="text-sm font-medium">Lexical TF-IDF Baseline</p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="metric">
                    <span>Precision</span>
                    <b>{analysis.metrics.tfidf.precision}%</b>
                  </div>
                  <div className="metric">
                    <span>Recall</span>
                    <b>{analysis.metrics.tfidf.recall}%</b>
                  </div>
                  <div className="metric">
                    <span>F1 Score</span>
                    <b>{analysis.metrics.tfidf.f1}%</b>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-violet-400/20 bg-violet-500/5 p-4">
                <p className="text-sm font-medium text-violet-200">
                  CurriculumX Semantic Matcher
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="metric">
                    <span>Precision</span>
                    <b className="text-violet-300">
                      {analysis.metrics.semantic.precision}%
                    </b>
                  </div>
                  <div className="metric">
                    <span>Recall</span>
                    <b className="text-violet-300">
                      {analysis.metrics.semantic.recall}%
                    </b>
                  </div>
                  <div className="metric">
                    <span>F1 Score</span>
                    <b className="text-violet-300">{analysis.metrics.semantic.f1}%</b>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4 text-xs text-slate-400">
                <p className="font-medium text-slate-200">Extraction Summary</p>
                <ul className="mt-2 space-y-1.5">
                  <li>Engine: {analysis.metrics.engine}</li>
                  <li>
                    Parsed Course Modules: {analysis.metrics.parsedModuleCount}
                  </li>
                  <li>
                    Extracted Concepts &amp; Tags:{" "}
                    {analysis.metrics.extractedConceptCount}
                  </li>
                  <li>
                    Thresholds: Covered ≥ 0.64 (depth-aligned), Partial ≥ 0.36, Gap &lt; 0.36
                  </li>
                </ul>
              </div>

              <Link
                href="/benchmarks"
                onClick={() => setMetricsOpen(false)}
                className="flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-xs font-semibold text-white"
              >
                Open Annotation &amp; Benchmark Export
              </Link>
            </div>
          </aside>
        </>
      )}
    </main>
  );
}
