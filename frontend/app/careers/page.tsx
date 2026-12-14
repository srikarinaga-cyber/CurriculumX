"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  GraduationCap,
  SlidersHorizontal,
} from "lucide-react";
import AppShell from "@/components/AppShell";
import CustomTrackModal from "@/components/CustomTrackModal";
import { useCurriculum } from "@/context/CurriculumContext";

export default function CareersPage() {
  const router = useRouter();
  const {
    analysis,
    availableTracks,
    customTrack,
    selectTrack,
    saveCustomTrack,
  } = useCurriculum();
  const [customOpen, setCustomOpen] = useState(false);

  async function handleSelectAndPlan(trackId: string) {
    await selectTrack(trackId);
    router.push("/roadmap");
  }

  return (
    <AppShell
      title="Career & Graduate Track Explorer"
      subtitle="Multi-Track Syllabus Fit & Role Alignment"
    >
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="section-kicker text-violet-400">CAREER INTELLIGENCE</p>
          <h2 className="mt-1 text-2xl font-bold">
            Compare fit across roles &amp; study tracks
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Live match scores computed against{" "}
            <strong className="text-slate-200">{analysis.programTitle}</strong>.
          </p>
        </div>

        <button
          onClick={() => setCustomOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-violet-400/30 bg-violet-500/15 px-4 py-2.5 text-xs font-semibold text-violet-200 hover:bg-violet-500/25"
        >
          <SlidersHorizontal size={14} />
          Customize Target Role
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {analysis.careerMatches.map((match) => {
          const track = availableTracks.find((t) => t.id === match.trackId);
          const isActive = match.trackId === analysis.targetTrackId;

          return (
            <article
              key={match.trackId}
              className={`glass dynamic-card flex flex-col justify-between rounded-2xl p-5 ${
                isActive ? "border-blue-400/40 ring-1 ring-blue-400/25" : ""
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-500/15 text-blue-400">
                      {match.category === "Graduate Track" ? (
                        <GraduationCap size={20} />
                      ) : (
                        <BriefcaseBusiness size={20} />
                      )}
                    </div>
                    <div>
                      <span className="text-[10px] font-bold tracking-wider text-slate-500 uppercase">
                        {match.category}
                      </span>
                      <h3 className="text-lg font-semibold text-white">
                        {match.trackName}
                      </h3>
                    </div>
                  </div>

                  <span className="rounded-full border border-emerald-400/25 bg-emerald-500/12 px-3 py-1 text-xs font-bold text-emerald-300">
                    {match.fitPercentage}% fit
                  </span>
                </div>

                {track?.description && (
                  <p className="mt-3 text-xs leading-5 text-slate-400">
                    {track.description}
                  </p>
                )}

                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="stat-chip">
                    <b className="text-emerald-400">{match.coveredCount}</b>
                    <span>Covered</span>
                  </div>
                  <div className="stat-chip">
                    <b className="text-amber-400">{match.partialCount}</b>
                    <span>Partial</span>
                  </div>
                  <div className="stat-chip">
                    <b className="text-rose-400">{match.missingCount}</b>
                    <span>Skill Gap</span>
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-xs">
                  <p className="text-slate-400">
                    <strong className="text-emerald-300">Strengths:</strong>{" "}
                    {match.topStrengths.length > 0
                      ? match.topStrengths.join(", ")
                      : "Build foundational coverage"}
                  </p>
                  <p className="text-slate-400">
                    <strong className="text-rose-300">Top Gaps:</strong>{" "}
                    {match.topGaps.length > 0
                      ? match.topGaps.join(", ")
                      : "No critical gaps detected"}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/7 pt-4">
                <button
                  type="button"
                  onClick={() => selectTrack(match.trackId)}
                  className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                    isActive
                      ? "text-emerald-300"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <CheckCircle2 size={14} />
                  {isActive ? "Active Target Track" : "Set as Active Track"}
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectAndPlan(match.trackId)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600/90 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-500"
                >
                  Generate Roadmap <ArrowRight size={13} />
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {customOpen && (
        <CustomTrackModal
          initialTrack={customTrack}
          onClose={() => setCustomOpen(false)}
          onSave={saveCustomTrack}
        />
      )}
    </AppShell>
  );
}
