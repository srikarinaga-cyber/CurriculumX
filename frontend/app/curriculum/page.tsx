"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Clock,
  GraduationCap,
  Plus,
  Tag,
  X,
} from "lucide-react";
import AppShell from "@/components/AppShell";
import { useCurriculum } from "@/context/CurriculumContext";
import { BloomLevel, ReviewFlag } from "@/lib/types";

const BLOOM_LEVELS: BloomLevel[] = [
  "Remember",
  "Understand",
  "Apply",
  "Analyze",
  "Evaluate",
  "Create",
];

const BLOOM_COLORS: Record<BloomLevel, string> = {
  Remember: "bg-slate-500/15 text-slate-300 border-slate-500/30",
  Understand: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
  Apply: "bg-blue-500/15 text-blue-300 border-blue-500/30",
  Analyze: "bg-violet-500/15 text-violet-300 border-violet-500/30",
  Evaluate: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Create: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
};

export default function CurriculumPage() {
  const { analysis, updateModuleAnnotation } = useCurriculum();
  const [newTagByModule, setNewTagByModule] = useState<Record<string, string>>({});

  const totals = useMemo(() => {
    const credits = analysis.modules.reduce((s, m) => s + m.credits, 0);
    const hours = analysis.modules.reduce((s, m) => s + m.hours, 0);
    const tags = new Set(analysis.modules.flatMap((m) => m.skillTags)).size;
    return { credits, hours, tags };
  }, [analysis.modules]);

  function handleAddTag(moduleId: string, currentTags: string[]) {
    const val = (newTagByModule[moduleId] || "").trim();
    if (!val) return;
    if (!currentTags.includes(val)) {
      updateModuleAnnotation(moduleId, {
        skillTags: [...currentTags, val],
        reviewFlag: "Verified",
      });
    }
    setNewTagByModule((prev) => ({ ...prev, [moduleId]: "" }));
  }

  return (
    <AppShell
      title="Parsed Syllabus Explorer"
      subtitle="Structured Course Modules, Outcomes & Bloom Tags"
    >
      <div className="mb-6 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="section-kicker text-blue-400">STRUCTURED EXTRACTION</p>
          <h2 className="mt-1 text-2xl font-bold">{analysis.programTitle}</h2>
          <p className="mt-1 text-sm text-slate-400">
            Inspect extracted courses, prerequisites, learning outcomes, and refine Bloom levels or skill tags.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="metric-card">
            <b>{analysis.modules.length}</b>
            <span>Courses</span>
          </div>
          <div className="metric-card">
            <b>{totals.credits}</b>
            <span>Credits</span>
          </div>
          <div className="metric-card">
            <b>{totals.hours}h</b>
            <span>Contact Hrs</span>
          </div>
        </div>
      </div>

      {analysis.modules.length === 0 ? (
        <div className="glass rounded-2xl p-10 text-center">
          <GraduationCap className="mx-auto mb-3 text-blue-400" size={28} />
          <p className="font-semibold">No parsed modules yet</p>
          <p className="mt-1 text-sm text-slate-400">
            Upload a syllabus PDF or load a sample on the Overview dashboard.
          </p>
          <Link
            href="/"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white"
          >
            Go to Overview <ArrowRight size={14} />
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {analysis.modules.map((mod) => (
            <article
              key={mod.id}
              className="glass dynamic-card flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-blue-500/15 text-blue-400">
                      <BookOpen size={18} />
                    </div>
                    <div>
                      <span className="font-mono text-xs font-bold text-blue-300">
                        {mod.code}
                      </span>
                      <h3 className="text-base font-semibold text-white">
                        {mod.title}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${
                      BLOOM_COLORS[mod.bloomLevel]
                    }`}
                  >
                    Bloom: {mod.bloomLevel}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Clock size={12} className="text-slate-500" />
                    {mod.credits} Credits · {mod.hours} Hours
                  </span>
                  <span>
                    Confidence: <b className="text-slate-200">{Math.round(mod.confidence * 100)}%</b>
                  </span>
                  {mod.prerequisites.length > 0 && (
                    <span>
                      Prereqs:{" "}
                      <b className="text-slate-300">
                        {mod.prerequisites.join(", ")}
                      </b>
                    </span>
                  )}
                </div>

                {mod.units.length > 0 && (
                  <div className="mt-4">
                    <p className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                      Units &amp; Topics
                    </p>
                    <ul className="mt-1.5 space-y-1 text-xs text-slate-300">
                      {mod.units.slice(0, 4).map((u, idx) => (
                        <li key={idx} className="leading-5">
                          • {u}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {mod.learningOutcomes.length > 0 && (
                  <div className="mt-3 rounded-xl border border-white/7 bg-white/[0.02] p-3">
                    <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
                      Learning Outcomes
                    </p>
                    <ul className="mt-1 space-y-1 text-xs text-slate-300">
                      {mod.learningOutcomes.map((lo, idx) => (
                        <li key={idx}>{lo}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-4 border-t border-white/7 pt-3">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
                  <Tag size={12} />
                  Extracted Skill Tags
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {mod.skillTags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 rounded-md border border-blue-400/20 bg-blue-500/10 px-2 py-0.5 text-[11px] text-blue-200"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() =>
                          updateModuleAnnotation(mod.id, {
                            skillTags: mod.skillTags.filter((t) => t !== tag),
                            reviewFlag: "Verified",
                          })
                        }
                        aria-label={`Remove tag ${tag}`}
                        className="text-blue-300/70 hover:text-white"
                      >
                        <X size={10} />
                      </button>
                    </span>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={newTagByModule[mod.id] || ""}
                    onChange={(e) =>
                      setNewTagByModule((prev) => ({
                        ...prev,
                        [mod.id]: e.target.value,
                      }))
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddTag(mod.id, mod.skillTags);
                      }
                    }}
                    placeholder="Add skill tag..."
                    className="w-36 rounded-lg border border-white/10 bg-[#080C14] px-2.5 py-1 text-xs outline-none focus:border-blue-500/50"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddTag(mod.id, mod.skillTags)}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1 text-xs text-slate-300 hover:bg-white/5"
                  >
                    <Plus size={12} /> Add
                  </button>

                  <div className="ml-auto flex items-center gap-2">
                    <select
                      aria-label={`Bloom level for ${mod.code}`}
                      value={mod.bloomLevel}
                      onChange={(e) =>
                        updateModuleAnnotation(mod.id, {
                          bloomLevel: e.target.value as BloomLevel,
                          reviewFlag: "Verified",
                        })
                      }
                      className="rounded-lg border border-white/10 bg-[#0E1420] px-2 py-1 text-xs text-slate-300 outline-none"
                    >
                      {BLOOM_LEVELS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                    <select
                      aria-label={`Review flag for ${mod.code}`}
                      value={mod.reviewFlag}
                      onChange={(e) =>
                        updateModuleAnnotation(mod.id, {
                          reviewFlag: e.target.value as ReviewFlag,
                        })
                      }
                      className="rounded-lg border border-white/10 bg-[#0E1420] px-2 py-1 text-xs text-slate-300 outline-none"
                    >
                      <option value="Verified">Verified</option>
                      <option value="Needs Review">Needs Review</option>
                      <option value="Flagged">Flagged</option>
                    </select>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </AppShell>
  );
}
