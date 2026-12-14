"use client";

import React, { useMemo } from "react";
import {
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Download,
  Hammer,
  Target,
} from "lucide-react";
import AppShell from "@/components/AppShell";
import { useCurriculum } from "@/context/CurriculumContext";
import {
  buildRoadmapMarkdown,
  triggerFileDownload,
} from "@/lib/benchmarkExporter";

const TIMELINE_OPTIONS = [
  { label: "4 Weeks (Sprint)", weeks: 4 },
  { label: "8 Weeks (Standard)", weeks: 8 },
  { label: "12 Weeks (Quarter)", weeks: 12 },
  { label: "6 Months (24 Weeks)", weeks: 24 },
];

const HOURS_OPTIONS = [5, 10, 15, 20];

export default function RoadmapPage() {
  const {
    analysis,
    availableTracks,
    selectedTrackId,
    selectTrack,
    roadmapConfig,
    updateRoadmapConfig,
    toggleRoadmapPhase,
  } = useCurriculum();

  const progress = useMemo(() => {
    if (analysis.roadmap.length === 0) return 0;
    const done = analysis.roadmap.filter((p) => p.completed).length;
    return Math.round((done / analysis.roadmap.length) * 100);
  }, [analysis.roadmap]);

  const totalStudyHours = useMemo(
    () => analysis.roadmap.reduce((sum, p) => sum + p.estimatedHours, 0),
    [analysis.roadmap]
  );

  function exportMarkdown() {
    const md = buildRoadmapMarkdown(analysis);
    triggerFileDownload(md, "curriculumx-roadmap.md", "text/markdown");
  }

  function exportJson() {
    const json = JSON.stringify(
      {
        targetRole: analysis.targetRole,
        programTitle: analysis.programTitle,
        readiness: analysis.readiness,
        config: analysis.roadmapConfig,
        phases: analysis.roadmap,
      },
      null,
      2
    );
    triggerFileDownload(json, "curriculumx-roadmap.json", "application/json");
  }

  return (
    <AppShell
      title="Personalized Roadmap Generator"
      subtitle="Time-Bound Study Plan, Mini-Projects & Milestones"
    >
      {/* Controls & Progress */}
      <section className="glass mb-6 rounded-2xl p-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="section-kicker text-blue-400">ROADMAP CONFIGURATION</p>
            <h2 className="mt-1 text-xl font-bold">
              {analysis.targetRole} Upskilling Plan
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Tailored from {analysis.counts.missing} skill gaps and{" "}
              {analysis.counts.partial} partial skills (~{totalStudyHours} total study hours).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-blue-400/20 bg-blue-500/10 px-4 py-2.5 text-center">
              <p className="text-[10px] text-slate-400 uppercase">Completion</p>
              <p className="text-lg font-bold text-blue-300">{progress}%</p>
            </div>
            <button
              onClick={exportMarkdown}
              className="flex items-center gap-1.5 rounded-xl border border-white/10 px-3.5 py-2.5 text-xs font-medium text-slate-200 hover:border-blue-400/40"
            >
              <Download size={14} /> Export Markdown
            </button>
            <button
              onClick={exportJson}
              className="flex items-center gap-1.5 rounded-xl border border-violet-400/25 bg-violet-500/10 px-3.5 py-2.5 text-xs font-medium text-violet-200 hover:bg-violet-500/20"
            >
              <Download size={14} /> Export JSON
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-3 border-t border-white/7 pt-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
              <Target size={12} /> Target Role / Track
            </label>
            <select
              value={selectedTrackId}
              onChange={(e) => selectTrack(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0E1420] px-3 py-2 text-xs text-slate-200 outline-none"
            >
              {availableTracks.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
              <Calendar size={12} /> Timeline
            </label>
            <select
              value={roadmapConfig.timelineWeeks}
              onChange={(e) =>
                updateRoadmapConfig({ timelineWeeks: Number(e.target.value) })
              }
              className="w-full rounded-xl border border-white/10 bg-[#0E1420] px-3 py-2 text-xs text-slate-200 outline-none"
            >
              {TIMELINE_OPTIONS.map((opt) => (
                <option key={opt.weeks} value={opt.weeks}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
              <Clock size={12} /> Weekly Commitment
            </label>
            <select
              value={roadmapConfig.weeklyHours}
              onChange={(e) =>
                updateRoadmapConfig({ weeklyHours: Number(e.target.value) })
              }
              className="w-full rounded-xl border border-white/10 bg-[#0E1420] px-3 py-2 text-xs text-slate-200 outline-none"
            >
              {HOURS_OPTIONS.map((hrs) => (
                <option key={hrs} value={hrs}>
                  {hrs} hours / week
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
              <Hammer size={12} /> Prioritization Mode
            </label>
            <select
              value={roadmapConfig.focusMode}
              onChange={(e) =>
                updateRoadmapConfig({
                  focusMode: e.target.value as "all-gaps" | "core-first",
                })
              }
              className="w-full rounded-xl border border-white/10 bg-[#0E1420] px-3 py-2 text-xs text-slate-200 outline-none"
            >
              <option value="all-gaps">Close All Gaps (Balanced)</option>
              <option value="core-first">Core Requirements First</option>
            </select>
          </div>
        </div>

        <div className="mt-3">
          <input
            type="text"
            value={roadmapConfig.goalStatement}
            onChange={(e) =>
              updateRoadmapConfig({ goalStatement: e.target.value })
            }
            placeholder="Describe your personal career or study goal..."
            className="w-full rounded-xl border border-white/10 bg-[#080C14] px-3.5 py-2 text-xs text-slate-300 outline-none focus:border-blue-500/50"
          />
        </div>
      </section>

      {/* Phases Grid */}
      <div className="grid gap-4 lg:grid-cols-2">
        {analysis.roadmap.map((phase) => (
          <article
            key={phase.id}
            className={`glass dynamic-card flex flex-col justify-between rounded-2xl p-5 ${
              phase.completed ? "border-emerald-400/30 bg-emerald-500/[0.04]" : ""
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-violet-500/15 text-xs font-bold text-violet-300">
                    {phase.label}
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-slate-400">
                      {phase.durationLabel} · ~{phase.estimatedHours} hrs
                    </p>
                    <h3 className="text-base font-semibold text-white">
                      {phase.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleRoadmapPhase(phase.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                    phase.completed
                      ? "border-emerald-400/30 bg-emerald-500/15 text-emerald-300"
                      : "border-white/10 text-slate-400 hover:border-blue-400/40 hover:text-white"
                  }`}
                >
                  {phase.completed ? (
                    <>
                      <CheckCircle2 size={14} /> Completed
                    </>
                  ) : (
                    <>
                      <Circle size={14} /> Mark Done
                    </>
                  )}
                </button>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {phase.focusSkills.map((sk) => (
                  <span
                    key={sk}
                    className="rounded-md border border-blue-400/20 bg-blue-500/10 px-2 py-0.5 text-[11px] text-blue-300"
                  >
                    {sk}
                  </span>
                ))}
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    Recommended Topics
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-300">
                    {phase.recommendedTopics.map((t, i) => (
                      <li key={i}>• {t}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                    Practice Tasks
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-slate-300">
                    {phase.practiceTasks.map((t, i) => (
                      <li key={i}>• {t}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-white/8 bg-white/[0.025] p-3.5">
                <p className="text-[10px] font-bold tracking-wider text-violet-300 uppercase">
                  Hands-On Mini-Project: {phase.miniProject.title}
                </p>
                <p className="mt-1 text-xs leading-5 text-slate-300">
                  {phase.miniProject.description}
                </p>
                <p className="mt-2 text-[11px] text-slate-400">
                  <strong>Deliverables:</strong>{" "}
                  {phase.miniProject.deliverables.join(" · ")}
                </p>
              </div>
            </div>

            <div className="mt-4 border-t border-white/7 pt-3 text-xs text-emerald-300">
              <strong>Milestone:</strong> {phase.milestone}
            </div>
          </article>
        ))}
      </div>
    </AppShell>
  );
}
