"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  Download,
  FileText,
  Filter,
  FlaskConical,
  Gauge,
  LayoutGrid,
  List,
  Loader2,
  Search,
  SlidersHorizontal,
  Sparkles,
  Upload,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import AppShell from "@/components/AppShell";
import CustomTrackModal from "@/components/CustomTrackModal";
import { useCurriculum } from "@/context/CurriculumContext";
import {
  buildRoadmapMarkdown,
  triggerFileDownload,
} from "@/lib/benchmarkExporter";
import { SAMPLE_SYLLABI } from "@/lib/taxonomies";
import { SkillStatus } from "@/lib/types";

export default function Dashboard() {
  const {
    syllabusText,
    setSyllabusText,
    sourceName,
    selectedTrackId,
    customTrack,
    availableTracks,
    analysis,
    loading,
    pdfStatus,
    error,
    setError,
    loadSample,
    uploadPdfFile,
    analyzeSyllabus,
    selectTrack,
    saveCustomTrack,
    updateSkillMappingAnnotation,
  } = useCurriculum();

  const [statusFilter, setStatusFilter] = useState<"All" | SkillStatus>("All");
  const [domainFilter, setDomainFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [customModalOpen, setCustomModalOpen] = useState(false);

  const pieData = useMemo(
    () => [
      { name: "Covered", value: analysis.counts.covered, color: "#22C55E" },
      { name: "Partial", value: analysis.counts.partial, color: "#F59E0B" },
      { name: "Missing", value: analysis.counts.missing, color: "#EF4444" },
    ],
    [analysis.counts]
  );

  const domains = useMemo(
    () => ["All", ...Array.from(new Set(analysis.matrix.map((m) => m.domain)))],
    [analysis.matrix]
  );

  const filteredMatrix = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return analysis.matrix.filter((item) => {
      if (statusFilter !== "All" && item.status !== statusFilter) return false;
      if (domainFilter !== "All" && item.domain !== domainFilter) return false;
      if (!q) return true;
      return (
        item.targetSkill.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q) ||
        item.matchedModules.some((m) => m.toLowerCase().includes(q)) ||
        item.matchedTopics.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [analysis.matrix, statusFilter, domainFilter, searchQuery]);

  function handleExportRoadmap() {
    const md = buildRoadmapMarkdown(analysis);
    triggerFileDownload(md, "curriculumx-roadmap.md", "text/markdown");
  }

  return (
    <AppShell
      title="Syllabus & Skill-Gap Intelligence"
      subtitle="Overview Workspace"
    >
      {/* Top Input + Target Role Row */}
      <section className="mb-6 grid gap-4 xl:grid-cols-[1.35fr_.65fr]">
        <div className="glass rounded-2xl p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="section-kicker">SYLLABUS INGESTION &amp; PARSING</p>
              <h2 className="mt-1 font-semibold">
                Upload PDF, paste syllabus, or load a sample
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {SAMPLE_SYLLABI.map((s) => (
                <button
                  key={s.id}
                  onClick={() => loadSample(s.id)}
                  disabled={loading}
                  title={s.subtitle}
                  className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs transition ${
                    sourceName === s.title
                      ? "border-blue-400/40 bg-blue-500/15 text-blue-200"
                      : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-blue-400/30 hover:bg-blue-500/10"
                  }`}
                >
                  <Sparkles size={12} className="text-blue-400" />
                  {s.title}
                </button>
              ))}
            </div>
          </div>

          <textarea
            value={syllabusText}
            onChange={(e) => setSyllabusText(e.target.value)}
            className="h-36 w-full resize-y rounded-xl border border-white/10 bg-[#080C14] p-4 font-mono text-xs leading-6 text-slate-300 outline-none transition focus:border-blue-500/60"
            placeholder="Paste course titles, units, topics, learning outcomes (CO1, CO2), prerequisites, credits/hours..."
          />

          <div className="mt-3 flex flex-wrap items-center gap-2.5">
            <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-200 transition hover:border-blue-400/40 hover:bg-white/5">
              <Upload size={14} className="text-blue-400" />
              <span>Upload Syllabus PDF</span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) uploadPdfFile(file);
                  e.target.value = "";
                }}
              />
            </label>

            <select
              value={selectedTrackId}
              onChange={(e) => selectTrack(e.target.value)}
              aria-label="Target career role or study track"
              className="rounded-lg border border-white/10 bg-[#0E1420] px-3 py-2 text-xs text-slate-200 outline-none focus:border-blue-500/50"
            >
              {availableTracks.map((track) => (
                <option key={track.id} value={track.id}>
                  {track.name} ({track.category})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setCustomModalOpen(true)}
              className="flex items-center gap-1.5 rounded-lg border border-violet-400/25 bg-violet-500/10 px-3 py-2 text-xs text-violet-200 transition hover:bg-violet-500/20"
            >
              <SlidersHorizontal size={13} />
              Custom Role
            </button>

            <button
              onClick={() => analyzeSyllabus()}
              disabled={loading}
              className="ml-auto flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_30px_rgba(59,130,246,.22)] transition hover:brightness-110 disabled:opacity-60"
            >
              {loading ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Search size={14} />
              )}
              {loading ? "Parsing & Mapping..." : "Analyze Syllabus"}
            </button>
          </div>

          {pdfStatus && (
            <p className="mt-2.5 flex items-center gap-1.5 text-xs text-emerald-300">
              <FileText size={13} />
              {pdfStatus}
            </p>
          )}
        </div>

        {/* Target Role & Extracted Summary Card */}
        <div className="glass flex flex-col justify-between rounded-2xl p-5">
          <div>
            <p className="section-kicker">TARGET BENCHMARK TRACK</p>
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-violet-400/20 bg-violet-500/8 px-3.5 py-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-violet-500/15 text-violet-300">
                <BriefcaseBusiness size={18} />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  {analysis.targetRole}
                </p>
                <p className="text-[11px] text-slate-400">
                  {analysis.matrix.length} evaluated skills ·{" "}
                  {analysis.modules.length} parsed courses
                </p>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="stat-chip">
                <b className="text-emerald-400">{analysis.counts.covered}</b>
                <span>Covered</span>
              </div>
              <div className="stat-chip">
                <b className="text-amber-400">{analysis.counts.partial}</b>
                <span>Partial</span>
              </div>
              <div className="stat-chip">
                <b className="text-rose-400">{analysis.counts.missing}</b>
                <span>Skill Gap</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-white/7 pt-3 text-xs">
            <Link
              href="/curriculum"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-slate-300 hover:border-blue-400/40 hover:text-blue-300"
            >
              <BookOpen size={13} />
              {analysis.modules.length} Modules
            </Link>
            <Link
              href="/benchmarks"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 text-slate-300 hover:border-violet-400/40 hover:text-violet-300"
            >
              <FlaskConical size={13} />
              Export JSON / CSV
            </Link>
          </div>
        </div>
      </section>

      {error && (
        <div className="mb-5 flex items-center justify-between rounded-xl border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          <span>{error}</span>
          <button
            onClick={() => setError("")}
            className="ml-4 text-amber-300 underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Charts Row */}
      <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-[.65fr_1.35fr]">
        <div className="glass rounded-2xl p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="section-kicker">MATCH SCORE</p>
              <h2 className="mt-1 font-semibold">Target Readiness</h2>
            </div>
            <Gauge size={18} className="text-blue-400" />
          </div>
          <div className="mt-4 flex items-center gap-5">
            <div className="relative h-36 w-36 shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { value: analysis.readiness },
                      { value: Math.max(0, 100 - analysis.readiness) },
                    ]}
                    dataKey="value"
                    innerRadius={52}
                    outerRadius={66}
                    startAngle={90}
                    endAngle={-270}
                    stroke="none"
                  >
                    <Cell fill="#3B82F6" />
                    <Cell fill="#171D2A" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <b className="text-3xl">{analysis.readiness}%</b>
                  <p className="text-[10px] tracking-wider text-slate-500">
                    MATCH
                  </p>
                </div>
              </div>
            </div>
            <div className="flex-1 space-y-3">
              {pieData.map((d) => (
                <div
                  key={d.name}
                  className="flex items-center justify-between text-xs"
                >
                  <span className="flex items-center gap-2 text-slate-400">
                    <i
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: d.color }}
                    />
                    {d.name}
                  </span>
                  <b className="text-slate-200">{d.value}</b>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <div className="flex items-start justify-between">
            <div>
              <p className="section-kicker">DOMAIN COVERAGE</p>
              <h2 className="mt-1 font-semibold">
                Syllabus Depth vs. Role Demand
              </h2>
            </div>
            <BarChart3 size={18} className="text-violet-400" />
          </div>
          <div className="mt-3 h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analysis.breakdown} barGap={5}>
                <CartesianGrid stroke="#FFFFFF0A" vertical={false} />
                <XAxis
                  dataKey="domain"
                  tick={{ fill: "#94A3B8", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: "#64748B", fontSize: 10 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    background: "#101620",
                    border: "1px solid #ffffff18",
                    borderRadius: "10px",
                    fontSize: 12,
                  }}
                />
                <Bar
                  dataKey="academic"
                  fill="#3B82F6"
                  radius={[5, 5, 0, 0]}
                  name="Syllabus coverage %"
                />
                <Bar
                  dataKey="demand"
                  fill="#8B5CF6"
                  radius={[5, 5, 0, 0]}
                  name="Target demand %"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Interactive Filterable Skill Matrix */}
      <section className="glass mb-6 rounded-2xl p-5">
        <div className="mb-4 flex flex-col gap-3 border-b border-white/7 pb-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="section-kicker">INTERACTIVE SKILL MATRIX</p>
            <h2 className="mt-1 font-semibold">
              Covered, Partial &amp; Missing Skill Breakdown
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["All", "Covered", "Partial", "Missing"] as const).map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  statusFilter === st
                    ? "bg-blue-500/20 text-blue-300 ring-1 ring-blue-400/40"
                    : "border border-white/10 text-slate-400 hover:bg-white/5"
                }`}
              >
                {st}
              </button>
            ))}

            <select
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value)}
              aria-label="Filter by domain"
              className="rounded-lg border border-white/10 bg-[#0E1420] px-2.5 py-1.5 text-xs text-slate-300 outline-none"
            >
              {domains.map((d) => (
                <option key={d} value={d}>
                  {d === "All" ? "All domains" : d}
                </option>
              ))}
            </select>

            <div className="relative">
              <Filter
                size={12}
                className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skill or module..."
                className="w-44 rounded-lg border border-white/10 bg-[#080C14] py-1.5 pl-7 pr-2.5 text-xs text-slate-200 outline-none focus:border-blue-500/50"
              />
            </div>

            <div className="flex rounded-lg border border-white/10 p-0.5">
              <button
                onClick={() => setViewMode("cards")}
                aria-label="Card view"
                className={`rounded-md p-1.5 ${
                  viewMode === "cards"
                    ? "bg-white/10 text-white"
                    : "text-slate-500"
                }`}
              >
                <LayoutGrid size={14} />
              </button>
              <button
                onClick={() => setViewMode("table")}
                aria-label="Table view"
                className={`rounded-md p-1.5 ${
                  viewMode === "table"
                    ? "bg-white/10 text-white"
                    : "text-slate-500"
                }`}
              >
                <List size={14} />
              </button>
            </div>
          </div>
        </div>

        {filteredMatrix.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-500">
            No skills match the selected filters.
          </div>
        ) : viewMode === "cards" ? (
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {filteredMatrix.map((item) => (
              <article
                key={item.id}
                className="dynamic-card flex flex-col justify-between rounded-xl border border-white/8 bg-white/[0.025] p-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                        {item.domain} · {item.priority}
                      </span>
                      <h3 className="mt-1 text-sm font-semibold text-white">
                        {item.targetSkill}
                      </h3>
                    </div>
                    <span className={`status ${item.status.toLowerCase()}`}>
                      {item.status === "Missing" ? "Gap" : item.status}
                    </span>
                  </div>

                  <p className="mt-2.5 text-xs leading-5 text-slate-400">
                    {item.gapReason}
                  </p>

                  {item.matchedModules.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.matchedModules.slice(0, 2).map((m) => (
                        <span
                          key={m}
                          className="rounded-md border border-blue-400/20 bg-blue-500/10 px-2 py-0.5 text-[10px] text-blue-300"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 border-t border-white/7 pt-3">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>
                      Depth: <b className="text-slate-200">{item.depthRating}</b>/
                      {item.requiredDepth}
                    </span>
                    <span>
                      Bloom:{" "}
                      <b className="text-violet-300">
                        {item.bloomDetected ?? "—"}
                      </b>{" "}
                      → {item.bloomTarget}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/7">
                    <div
                      className={`h-full rounded-full ${
                        item.status === "Covered"
                          ? "bg-emerald-500"
                          : item.status === "Partial"
                          ? "bg-amber-500"
                          : "bg-rose-500"
                      }`}
                      style={{
                        width: `${Math.min(
                          100,
                          Math.max(8, Math.round((item.depthRating / 5) * 100))
                        )}%`,
                      }}
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2 text-[10px]">
                    <span className="text-slate-500">
                      Similarity {(item.matchScore * 100).toFixed(0)}%
                    </span>
                    <select
                      aria-label={`Override status for ${item.targetSkill}`}
                      value={item.status}
                      onChange={(e) =>
                        updateSkillMappingAnnotation(item.id, {
                          status: e.target.value as SkillStatus,
                          reviewFlag: "Verified",
                        })
                      }
                      className="rounded-md border border-white/10 bg-[#0E1420] px-2 py-0.5 text-[10px] text-slate-300 outline-none"
                    >
                      <option value="Covered">Mark Covered</option>
                      <option value="Partial">Mark Partial</option>
                      <option value="Missing">Mark Gap</option>
                    </select>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-white/7 text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Target Skill</th>
                  <th className="px-4 py-3 font-medium">Domain</th>
                  <th className="px-4 py-3 font-medium">Matched Course</th>
                  <th className="px-4 py-3 font-medium">Depth</th>
                  <th className="px-4 py-3 font-medium">Bloom</th>
                  <th className="px-4 py-3 font-medium">Score</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredMatrix.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-white/5 text-slate-300 hover:bg-white/[0.02]"
                  >
                    <td className="px-4 py-3 font-medium text-white">
                      {row.targetSkill}
                    </td>
                    <td className="px-4 py-3 text-slate-400">{row.domain}</td>
                    <td className="px-4 py-3 text-slate-400">
                      {row.matchedModules[0] ?? "Not identified"}
                    </td>
                    <td className="px-4 py-3">
                      {row.depthRating}/{row.requiredDepth}
                    </td>
                    <td className="px-4 py-3 text-violet-300">
                      {row.bloomDetected ?? "—"} → {row.bloomTarget}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-md bg-blue-500/10 px-2 py-0.5 text-blue-300">
                        {row.matchScore.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`status ${row.status.toLowerCase()}`}>
                        {row.status === "Missing" ? "Gap" : row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Bottom Row: Roadmap Preview + Career Fit Summary */}
      <section className="grid gap-4 xl:grid-cols-[1.35fr_.65fr]">
        <div className="glass rounded-2xl p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="section-kicker">PERSONALIZED ROADMAP</p>
              <h2 className="mt-1 font-semibold">
                {analysis.roadmapConfig.timelineWeeks}-Week Action Plan (
                {analysis.roadmapConfig.weeklyHours} hrs/wk)
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleExportRoadmap}
                className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:border-blue-400/40"
              >
                <Download size={13} />
                Markdown
              </button>
              <Link
                href="/roadmap"
                className="flex items-center gap-1.5 rounded-lg bg-blue-600/90 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
              >
                Configure Plan
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {analysis.roadmap.slice(0, 6).map((phase) => (
              <article
                key={phase.id}
                className="group rounded-xl border border-white/8 bg-white/[0.025] p-4 transition hover:-translate-y-0.5 hover:border-blue-400/25"
              >
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="rounded-lg bg-blue-500/15 px-2.5 py-1 text-[11px] font-bold text-blue-300">
                    {phase.durationLabel}
                  </span>
                  <CheckCircle2
                    size={15}
                    className={
                      phase.completed ? "text-emerald-400" : "text-slate-600"
                    }
                  />
                </div>
                <h3 className="text-sm font-semibold">{phase.title}</h3>
                <p className="mt-1.5 text-[11px] text-slate-500">
                  {phase.focusSkills.join(" • ")}
                </p>
                <p className="mt-2.5 text-xs leading-5 text-slate-400">
                  <strong className="text-slate-300">Project:</strong>{" "}
                  {phase.miniProject.title}
                </p>
                <p className="mt-2.5 border-t border-white/7 pt-2.5 text-[11px] text-violet-300">
                  {phase.milestone}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="glass rounded-2xl p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="section-kicker">MULTI-TRACK FIT</p>
              <h2 className="mt-1 font-semibold">Best-Matching Roles</h2>
            </div>
            <Link
              href="/careers"
              className="text-xs font-medium text-blue-400 hover:underline"
            >
              Compare all →
            </Link>
          </div>
          <div className="space-y-3">
            {analysis.careerMatches.slice(0, 4).map((match) => (
              <button
                key={match.trackId}
                onClick={() => selectTrack(match.trackId)}
                className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition ${
                  match.trackId === analysis.targetTrackId
                    ? "border-blue-400/35 bg-blue-500/10"
                    : "border-white/7 bg-white/[0.025] hover:bg-white/5"
                }`}
              >
                <div className="min-w-0 pr-3">
                  <p className="truncate text-sm font-medium text-white">
                    {match.trackName}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {match.coveredCount} covered · {match.partialCount} partial ·{" "}
                    {match.missingCount} gap
                  </p>
                </div>
                <span className="shrink-0 text-lg font-bold text-blue-400">
                  {match.fitPercentage}%
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {customModalOpen && (
        <CustomTrackModal
          initialTrack={customTrack}
          onClose={() => setCustomModalOpen(false)}
          onSave={saveCustomTrack}
        />
      )}
    </AppShell>
  );
}
