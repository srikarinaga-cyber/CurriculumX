"use client";

import React, { useMemo, useState } from "react";
import {
  Check,
  Copy,
  Download,
  FileSpreadsheet,
  FileJson,
  RotateCcw,
} from "lucide-react";
import AppShell from "@/components/AppShell";
import { useCurriculum } from "@/context/CurriculumContext";
import {
  buildBenchmarkJson,
  buildModulesCsv,
  buildSkillMappingsCsv,
  triggerFileDownload,
} from "@/lib/benchmarkExporter";
import { BloomLevel, ReviewFlag, SkillStatus } from "@/lib/types";

const BLOOMS: BloomLevel[] = [
  "Remember",
  "Understand",
  "Apply",
  "Analyze",
  "Evaluate",
  "Create",
];

const FLAG_STYLES: Record<ReviewFlag, string> = {
  Verified: "border-emerald-400/30 bg-emerald-500/12 text-emerald-300",
  "Needs Review": "border-amber-400/30 bg-amber-500/12 text-amber-300",
  Flagged: "border-rose-400/30 bg-rose-500/12 text-rose-300",
};

export default function BenchmarksPage() {
  const {
    analysis,
    updateModuleAnnotation,
    updateSkillMappingAnnotation,
    resetToCleanAnalysis,
  } = useCurriculum();

  const [activeTab, setActiveTab] = useState<"skills" | "modules" | "preview">(
    "skills"
  );
  const [previewFormat, setPreviewFormat] = useState<
    "json" | "skills-csv" | "modules-csv"
  >("json");
  const [copied, setCopied] = useState(false);

  const annotationStats = useMemo(() => {
    const total = analysis.modules.length + analysis.matrix.length;
    const verified =
      analysis.modules.filter((m) => m.reviewFlag === "Verified").length +
      analysis.matrix.filter((m) => m.reviewFlag === "Verified").length;
    const flagged =
      analysis.modules.filter((m) => m.reviewFlag === "Flagged").length +
      analysis.matrix.filter((m) => m.reviewFlag === "Flagged").length;
    const needsReview = total - verified - flagged;
    return {
      total,
      verified,
      needsReview,
      flagged,
      pct: Math.round((verified / Math.max(1, total)) * 100),
    };
  }, [analysis.modules, analysis.matrix]);

  const jsonOutput = useMemo(() => buildBenchmarkJson(analysis), [analysis]);
  const skillsCsvOutput = useMemo(
    () => buildSkillMappingsCsv(analysis),
    [analysis]
  );
  const modulesCsvOutput = useMemo(() => buildModulesCsv(analysis), [analysis]);

  const activePreviewText =
    previewFormat === "json"
      ? jsonOutput
      : previewFormat === "skills-csv"
      ? skillsCsvOutput
      : modulesCsvOutput;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(activePreviewText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  }

  return (
    <AppShell
      title="Annotation & Research Benchmark Export"
      subtitle="Human-in-the-Loop Dataset Curation (JSON / CSV)"
    >
      {/* Top Export & Stats Header */}
      <section className="glass mb-6 rounded-2xl p-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="section-kicker text-fuchsia-400">
              RESEARCH DATASET WORKBENCH
            </p>
            <h2 className="mt-1 text-xl font-bold">
              Refine annotations &amp; export benchmark dataset
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              Correct parsed Bloom tags, skill mappings, depth ratings, and review flags before exporting structured JSON or CSV.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() =>
                triggerFileDownload(
                  jsonOutput,
                  "curriculumx-benchmark.json",
                  "application/json"
                )
              }
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-3.5 py-2 text-xs font-semibold text-white"
            >
              <FileJson size={14} /> Export JSON
            </button>
            <button
              onClick={() =>
                triggerFileDownload(
                  skillsCsvOutput,
                  "curriculumx-skill-mappings.csv",
                  "text/csv"
                )
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-blue-400/40"
            >
              <FileSpreadsheet size={14} /> Skills CSV
            </button>
            <button
              onClick={() =>
                triggerFileDownload(
                  modulesCsvOutput,
                  "curriculumx-syllabus-entities.csv",
                  "text/csv"
                )
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-violet-400/40"
            >
              <Download size={14} /> Entities CSV
            </button>
            <button
              onClick={resetToCleanAnalysis}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2 text-xs text-slate-400 hover:text-white"
              title="Re-run raw parser and reset manual edits"
            >
              <RotateCcw size={13} /> Reset
            </button>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          <div className="stat-chip">
            <b className="text-blue-300">{annotationStats.pct}%</b>
            <span>Annotator Verified</span>
          </div>
          <div className="stat-chip">
            <b className="text-emerald-400">{annotationStats.verified}</b>
            <span>Verified Entities</span>
          </div>
          <div className="stat-chip">
            <b className="text-amber-400">{annotationStats.needsReview}</b>
            <span>Needs Review</span>
          </div>
          <div className="stat-chip">
            <b className="text-rose-400">{annotationStats.flagged}</b>
            <span>Flagged for Audit</span>
          </div>
        </div>
      </section>

      {/* Evaluation Metrics Comparison */}
      <section className="mb-6 grid gap-4 md:grid-cols-2">
        <div className="glass rounded-2xl p-5">
          <p className="section-kicker">LEXICAL BASELINE (TF-IDF)</p>
          <div className="mt-3 grid grid-cols-3 gap-3">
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
        <div className="glass rounded-2xl p-5">
          <p className="section-kicker text-violet-400">
            ONTOLOGY + SEMANTIC MATCHER
          </p>
          <div className="mt-3 grid grid-cols-3 gap-3">
            <div className="metric">
              <span>Precision</span>
              <b className="text-violet-400">
                {analysis.metrics.semantic.precision}%
              </b>
            </div>
            <div className="metric">
              <span>Recall</span>
              <b className="text-violet-400">
                {analysis.metrics.semantic.recall}%
              </b>
            </div>
            <div className="metric">
              <span>F1 Score</span>
              <b className="text-violet-400">{analysis.metrics.semantic.f1}%</b>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs: Skill Annotations | Module Annotations | Dataset Preview */}
      <section className="glass overflow-hidden rounded-2xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 px-5 py-3.5">
          <div className="flex flex-wrap gap-2">
            {[
              { id: "skills", label: `Skill Mappings (${analysis.matrix.length})` },
              { id: "modules", label: `Syllabus Entities (${analysis.modules.length})` },
              { id: "preview", label: "Dataset Preview (JSON / CSV)" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() =>
                  setActiveTab(tab.id as "skills" | "modules" | "preview")
                }
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  activeTab === tab.id
                    ? "bg-blue-500/20 text-blue-300 ring-1 ring-blue-400/40"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-[11px] text-slate-500">
            Edits update readiness &amp; exports live
          </span>
        </div>

        {activeTab === "skills" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-white/8 text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Target Skill</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Depth (0–5)</th>
                  <th className="px-4 py-3 font-medium">Review Flag</th>
                  <th className="px-4 py-3 font-medium">Annotator Note</th>
                </tr>
              </thead>
              <tbody>
                {analysis.matrix.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-white/5 text-slate-300"
                  >
                    <td className="px-4 py-3">
                      <p className="font-medium text-white">{row.targetSkill}</p>
                      <p className="text-[10px] text-slate-500">
                        {row.domain} · Score {row.matchScore.toFixed(2)}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={row.status}
                        onChange={(e) =>
                          updateSkillMappingAnnotation(row.id, {
                            status: e.target.value as SkillStatus,
                            reviewFlag: "Verified",
                          })
                        }
                        className="rounded-lg border border-white/10 bg-[#0E1420] px-2.5 py-1 text-xs outline-none"
                      >
                        <option value="Covered">Covered</option>
                        <option value="Partial">Partial</option>
                        <option value="Missing">Missing</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min={0}
                        max={5}
                        value={row.depthRating}
                        onChange={(e) =>
                          updateSkillMappingAnnotation(row.id, {
                            depthRating: Math.max(
                              0,
                              Math.min(5, Number(e.target.value) || 0)
                            ),
                            reviewFlag: "Verified",
                          })
                        }
                        className="w-16 rounded-lg border border-white/10 bg-[#080C14] px-2 py-1 text-center text-xs outline-none"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={row.reviewFlag}
                        onChange={(e) =>
                          updateSkillMappingAnnotation(row.id, {
                            reviewFlag: e.target.value as ReviewFlag,
                          })
                        }
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium outline-none ${
                          FLAG_STYLES[row.reviewFlag]
                        }`}
                      >
                        <option value="Verified">Verified</option>
                        <option value="Needs Review">Needs Review</option>
                        <option value="Flagged">Flagged</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={row.annotatorNote}
                        onChange={(e) =>
                          updateSkillMappingAnnotation(row.id, {
                            annotatorNote: e.target.value,
                          })
                        }
                        placeholder="Add curation rationale..."
                        className="w-full min-w-[180px] rounded-lg border border-white/10 bg-[#080C14] px-2.5 py-1 text-xs outline-none focus:border-blue-500/50"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "modules" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-white/8 text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Course Module</th>
                  <th className="px-4 py-3 font-medium">Credits</th>
                  <th className="px-4 py-3 font-medium">Bloom Level</th>
                  <th className="px-4 py-3 font-medium">Review Flag</th>
                  <th className="px-4 py-3 font-medium">Annotator Note</th>
                </tr>
              </thead>
              <tbody>
                {analysis.modules.map((mod) => (
                  <tr
                    key={mod.id}
                    className="border-b border-white/5 text-slate-300"
                  >
                    <td className="px-4 py-3">
                      <p className="font-medium text-white">
                        {mod.code}: {mod.title}
                      </p>
                      <p className="mt-0.5 text-[10px] text-slate-500">
                        Tags: {mod.skillTags.join(", ")}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min={1}
                        max={12}
                        value={mod.credits}
                        onChange={(e) =>
                          updateModuleAnnotation(mod.id, {
                            credits: Math.max(1, Number(e.target.value) || 3),
                          })
                        }
                        className="w-16 rounded-lg border border-white/10 bg-[#080C14] px-2 py-1 text-center text-xs outline-none"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={mod.bloomLevel}
                        onChange={(e) =>
                          updateModuleAnnotation(mod.id, {
                            bloomLevel: e.target.value as BloomLevel,
                            reviewFlag: "Verified",
                          })
                        }
                        className="rounded-lg border border-white/10 bg-[#0E1420] px-2.5 py-1 text-xs outline-none"
                      >
                        {BLOOMS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={mod.reviewFlag}
                        onChange={(e) =>
                          updateModuleAnnotation(mod.id, {
                            reviewFlag: e.target.value as ReviewFlag,
                          })
                        }
                        className={`rounded-lg border px-2.5 py-1 text-xs font-medium outline-none ${
                          FLAG_STYLES[mod.reviewFlag]
                        }`}
                      >
                        <option value="Verified">Verified</option>
                        <option value="Needs Review">Needs Review</option>
                        <option value="Flagged">Flagged</option>
                      </select>
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={mod.annotatorNote}
                        onChange={(e) =>
                          updateModuleAnnotation(mod.id, {
                            annotatorNote: e.target.value,
                          })
                        }
                        placeholder="Add entity annotation note..."
                        className="w-full min-w-[180px] rounded-lg border border-white/10 bg-[#080C14] px-2.5 py-1 text-xs outline-none focus:border-blue-500/50"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "preview" && (
          <div className="p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "json", label: "JSON (Full Benchmark)" },
                  { id: "skills-csv", label: "CSV (Skill Mappings)" },
                  { id: "modules-csv", label: "CSV (Syllabus Entities)" },
                ].map((fmt) => (
                  <button
                    key={fmt.id}
                    onClick={() =>
                      setPreviewFormat(
                        fmt.id as "json" | "skills-csv" | "modules-csv"
                      )
                    }
                    className={`rounded-lg px-3 py-1.5 text-xs ${
                      previewFormat === fmt.id
                        ? "bg-violet-500/20 text-violet-200 ring-1 ring-violet-400/40"
                        : "border border-white/10 text-slate-400 hover:text-white"
                    }`}
                  >
                    {fmt.label}
                  </button>
                ))}
              </div>

              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:border-blue-400/40"
              >
                {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                {copied ? "Copied" : "Copy Output"}
              </button>
            </div>

            <pre className="max-h-[460px] overflow-auto rounded-xl border border-white/8 bg-[#070B12] p-4 font-mono text-[11px] leading-5 text-slate-300">
              {activePreviewText}
            </pre>
          </div>
        )}
      </section>
    </AppShell>
  );
}
