import { AnalysisResult } from "./types";

function escapeCsvCell(value: string | number | boolean | null | undefined): string {
  const str = value === null || value === undefined ? "" : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildBenchmarkJson(analysis: AnalysisResult): string {
  const verifiedModules = analysis.modules.filter((m) => m.reviewFlag === "Verified").length;
  const verifiedMappings = analysis.matrix.filter((m) => m.reviewFlag === "Verified").length;
  const flaggedItems =
    analysis.modules.filter((m) => m.reviewFlag === "Flagged").length +
    analysis.matrix.filter((m) => m.reviewFlag === "Flagged").length;

  const payload = {
    schemaVersion: "curriculumx-benchmark/v1.0",
    exportedAt: new Date().toISOString(),
    datasetMetadata: {
      analysisId: analysis.id,
      sourceName: analysis.sourceName,
      programTitle: analysis.programTitle,
      targetRole: analysis.targetRole,
      targetTrackId: analysis.targetTrackId,
      matcherEngine: analysis.metrics.engine,
    },
    annotationSummary: {
      totalModules: analysis.modules.length,
      verifiedModules,
      totalSkillMappings: analysis.matrix.length,
      verifiedMappings,
      flaggedForAudit: flaggedItems,
      completionRate: Math.round(
        ((verifiedModules + verifiedMappings) /
          Math.max(1, analysis.modules.length + analysis.matrix.length)) *
          100
      ),
    },
    readinessSummary: {
      readinessPercentage: analysis.readiness,
      counts: analysis.counts,
      domainBreakdown: analysis.breakdown,
      evaluationMetrics: analysis.metrics,
    },
    extractedModules: analysis.modules,
    skillGapMappings: analysis.matrix,
    roadmapPlan: {
      config: analysis.roadmapConfig,
      phases: analysis.roadmap,
    },
  };

  return JSON.stringify(payload, null, 2);
}

export function buildSkillMappingsCsv(analysis: AnalysisResult): string {
  const headers = [
    "analysis_id",
    "program_title",
    "target_role",
    "skill_id",
    "target_skill",
    "domain",
    "status",
    "match_score",
    "depth_rating",
    "required_depth",
    "priority",
    "bloom_detected",
    "bloom_target",
    "matched_modules",
    "matched_topics",
    "review_flag",
    "annotator_note",
  ];

  const rows = analysis.matrix.map((row) => [
    analysis.id,
    analysis.programTitle,
    analysis.targetRole,
    row.id,
    row.targetSkill,
    row.domain,
    row.status,
    row.matchScore.toFixed(3),
    row.depthRating,
    row.requiredDepth,
    row.priority,
    row.bloomDetected ?? "None",
    row.bloomTarget,
    row.matchedModules.join(" | "),
    row.matchedTopics.join(" | "),
    row.reviewFlag,
    row.annotatorNote,
  ]);

  return [headers, ...rows]
    .map((line) => line.map(escapeCsvCell).join(","))
    .join("\n");
}

export function buildModulesCsv(analysis: AnalysisResult): string {
  const headers = [
    "analysis_id",
    "program_title",
    "module_id",
    "course_code",
    "course_title",
    "credits",
    "hours",
    "bloom_level",
    "skill_tags",
    "prerequisites",
    "topics",
    "learning_outcomes",
    "confidence",
    "review_flag",
    "annotator_note",
  ];

  const rows = analysis.modules.map((mod) => [
    analysis.id,
    analysis.programTitle,
    mod.id,
    mod.code,
    mod.title,
    mod.credits,
    mod.hours,
    mod.bloomLevel,
    mod.skillTags.join(" | "),
    mod.prerequisites.join(" | "),
    mod.topics.join(" | "),
    mod.learningOutcomes.join(" | "),
    mod.confidence.toFixed(2),
    mod.reviewFlag,
    mod.annotatorNote,
  ]);

  return [headers, ...rows]
    .map((line) => line.map(escapeCsvCell).join(","))
    .join("\n");
}

export function buildRoadmapMarkdown(analysis: AnalysisResult): string {
  const lines = [
    `# CurriculumX Personalized Roadmap — ${analysis.targetRole}`,
    "",
    `- **Program:** ${analysis.programTitle}`,
    `- **Readiness Score:** ${analysis.readiness}% (${analysis.counts.covered} Covered, ${analysis.counts.partial} Partial, ${analysis.counts.missing} Missing)`,
    `- **Timeline:** ${analysis.roadmapConfig.timelineWeeks} weeks @ ${analysis.roadmapConfig.weeklyHours} hrs/week`,
    `- **Goal:** ${analysis.roadmapConfig.goalStatement}`,
    "",
    "## Action Plan",
    "",
  ];

  for (const phase of analysis.roadmap) {
    lines.push(
      `### ${phase.label}: ${phase.title} (${phase.durationLabel} · ~${phase.estimatedHours}h)`,
      "",
      `- **Focus Skills:** ${phase.focusSkills.join(", ")}`,
      `- **Recommended Topics:** ${phase.recommendedTopics.join("; ")}`,
      `- **Hands-on Mini-Project:** **${phase.miniProject.title}** — ${phase.miniProject.description}`,
      `- **Deliverables:** ${phase.miniProject.deliverables.join("; ")}`,
      `- **Milestone:** ${phase.milestone}`,
      ""
    );
  }

  return lines.join("\n");
}

export function triggerFileDownload(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}
