"use client";

import React, { useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import {
  BloomLevel,
  SkillPriority,
  TargetSkillRequirement,
  TargetTrack,
} from "@/lib/types";

const DOMAINS = [
  "Core AI/ML",
  "Programming & CS",
  "Data & Engineering",
  "MLOps & Cloud",
  "Research & Math",
];

const BLOOMS: BloomLevel[] = [
  "Remember",
  "Understand",
  "Apply",
  "Analyze",
  "Evaluate",
  "Create",
];

export default function CustomTrackModal({
  initialTrack,
  onClose,
  onSave,
}: {
  initialTrack: TargetTrack;
  onClose: () => void;
  onSave: (track: TargetTrack) => Promise<void>;
}) {
  const [name, setName] = useState(initialTrack.name);
  const [description, setDescription] = useState(initialTrack.description);
  const [skills, setSkills] = useState<TargetSkillRequirement[]>(
    initialTrack.requiredSkills
  );

  const [newSkill, setNewSkill] = useState("");
  const [newDomain, setNewDomain] = useState(DOMAINS[0]);
  const [newKeywords, setNewKeywords] = useState("");
  const [newDepth, setNewDepth] = useState(4);
  const [newPriority, setNewPriority] = useState<SkillPriority>("Core");
  const [newBloom, setNewBloom] = useState<BloomLevel>("Apply");

  function handleAddSkill() {
    const trimmed = newSkill.trim();
    if (!trimmed) return;
    const kwList = newKeywords
      .split(",")
      .map((k) => k.trim().toLowerCase())
      .filter(Boolean);
    const entry: TargetSkillRequirement = {
      id: `custom-${Date.now()}`,
      skill: trimmed,
      domain: newDomain,
      requiredDepth: newDepth,
      priority: newPriority,
      keywords: kwList.length > 0 ? kwList : [trimmed.toLowerCase()],
      bloomTarget: newBloom,
    };
    setSkills((prev) => [...prev, entry]);
    setNewSkill("");
    setNewKeywords("");
  }

  function handleRemoveSkill(id: string) {
    setSkills((prev) => prev.filter((s) => s.id !== id));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || skills.length === 0) return;
    await onSave({
      id: initialTrack.id || "custom-role",
      name: name.trim(),
      category: "Custom",
      description:
        description.trim() || "Custom user-defined target role taxonomy.",
      requiredSkills: skills,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        aria-label="Close custom role builder"
        className="fixed inset-0 bg-black/65 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="glass relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B101C]">
        <div className="flex items-center justify-between border-b border-white/8 px-6 py-4">
          <div>
            <p className="section-kicker">CUSTOM TAXONOMY BUILDER</p>
            <h2 className="mt-1 text-lg font-semibold">
              Define Custom Target Role / Study Track
            </h2>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 space-y-5 overflow-y-auto p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">
                Target Role / Track Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-xl border border-white/10 bg-[#080C14] px-3 py-2 text-sm outline-none focus:border-blue-500/60"
                placeholder="e.g., Robotics Perception Engineer"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-400">
                Short Description
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#080C14] px-3 py-2 text-sm outline-none focus:border-blue-500/60"
                placeholder="Target competency profile"
              />
            </div>
          </div>

          <div className="rounded-xl border border-white/8 bg-white/[0.02] p-4">
            <p className="text-xs font-semibold text-slate-300">
              Add Required Skill
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                placeholder="Skill name (e.g., ROS2 & SLAM)"
                className="rounded-lg border border-white/10 bg-[#080C14] px-3 py-2 text-xs outline-none focus:border-blue-500/60"
              />
              <input
                type="text"
                value={newKeywords}
                onChange={(e) => setNewKeywords(e.target.value)}
                placeholder="Keywords (comma-separated: slam, lidar, c++)"
                className="rounded-lg border border-white/10 bg-[#080C14] px-3 py-2 text-xs outline-none focus:border-blue-500/60"
              />
              <select
                value={newDomain}
                onChange={(e) => setNewDomain(e.target.value)}
                className="rounded-lg border border-white/10 bg-[#0E1420] px-3 py-2 text-xs outline-none"
              >
                {DOMAINS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <div className="flex gap-2">
                <select
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value as SkillPriority)}
                  className="flex-1 rounded-lg border border-white/10 bg-[#0E1420] px-2 py-2 text-xs outline-none"
                >
                  <option value="Core">Core</option>
                  <option value="Recommended">Recommended</option>
                  <option value="Advanced">Advanced</option>
                </select>
                <select
                  value={newBloom}
                  onChange={(e) => setNewBloom(e.target.value as BloomLevel)}
                  className="flex-1 rounded-lg border border-white/10 bg-[#0E1420] px-2 py-2 text-xs outline-none"
                >
                  {BLOOMS.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
                <input
                  type="number"
                  min={1}
                  max={5}
                  value={newDepth}
                  onChange={(e) => setNewDepth(Number(e.target.value) || 3)}
                  title="Required depth (1-5)"
                  className="w-14 rounded-lg border border-white/10 bg-[#080C14] px-2 py-2 text-center text-xs outline-none"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={handleAddSkill}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-blue-400/30 bg-blue-500/15 px-3 py-1.5 text-xs font-medium text-blue-300 hover:bg-blue-500/25"
            >
              <Plus size={14} /> Add Skill to Role
            </button>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold text-slate-400">
              Configured Skills ({skills.length})
            </p>
            <div className="space-y-2">
              {skills.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.02] px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-medium text-slate-200">{s.skill}</p>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {s.domain} · {s.priority} · Target Depth {s.requiredDepth}/5 ·{" "}
                      {s.bloomTarget}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(s.id)}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-red-500/10 hover:text-red-400"
                    aria-label={`Remove ${s.skill}`}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 border-t border-white/8 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 px-4 py-2 text-xs text-slate-300 hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={skills.length === 0}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2 text-xs font-semibold text-white disabled:opacity-50"
            >
              Save &amp; Run Gap Analysis
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
