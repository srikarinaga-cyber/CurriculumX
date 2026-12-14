export type BloomLevel =
  | "Remember"
  | "Understand"
  | "Apply"
  | "Analyze"
  | "Evaluate"
  | "Create";

export type SkillStatus = "Covered" | "Partial" | "Missing";

export type ReviewFlag = "Verified" | "Needs Review" | "Flagged";

export type SkillPriority = "Core" | "Recommended" | "Advanced";

export interface CourseModule {
  id: string;
  code: string;
  title: string;
  credits: number;
  hours: number;
  units: string[];
  topics: string[];
  learningOutcomes: string[];
  prerequisites: string[];
  bloomLevel: BloomLevel;
  skillTags: string[];
  confidence: number;
  reviewFlag: ReviewFlag;
  annotatorNote: string;
}

export interface TargetSkillRequirement {
  id: string;
  skill: string;
  domain: string;
  requiredDepth: number; // 1 to 5
  priority: SkillPriority;
  keywords: string[];
  bloomTarget: BloomLevel;
}

export interface TargetTrack {
  id: string;
  name: string;
  category: "Industry Role" | "Graduate Track" | "Custom";
  description: string;
  requiredSkills: TargetSkillRequirement[];
}

export interface SkillGapItem {
  id: string;
  targetSkill: string;
  domain: string;
  status: SkillStatus;
  matchScore: number; // 0.0 to 1.0
  depthRating: number; // 0 to 5
  requiredDepth: number; // 1 to 5
  priority: SkillPriority;
  matchedModules: string[];
  matchedTopics: string[];
  bloomDetected: BloomLevel | null;
  bloomTarget: BloomLevel;
  gapReason: string;
  reviewFlag: ReviewFlag;
  annotatorNote: string;
}

export interface DomainCoverage {
  domain: string;
  academic: number;
  demand: number;
  coveredCount: number;
  partialCount: number;
  missingCount: number;
}

export interface CareerMatchSummary {
  trackId: string;
  trackName: string;
  category: "Industry Role" | "Graduate Track" | "Custom";
  fitPercentage: number;
  coveredCount: number;
  partialCount: number;
  missingCount: number;
  topStrengths: string[];
  topGaps: string[];
}

export interface RoadmapConfig {
  timelineWeeks: number; // 4, 8, 12, 24
  weeklyHours: number; // 5, 10, 15, 20
  focusMode: "all-gaps" | "core-first";
  goalStatement: string;
}

export interface RoadmapPhase {
  id: string;
  index: number;
  label: string;
  title: string;
  durationLabel: string;
  estimatedHours: number;
  focusSkills: string[];
  recommendedTopics: string[];
  practiceTasks: string[];
  miniProject: {
    title: string;
    description: string;
    deliverables: string[];
  };
  milestone: string;
  completed: boolean;
}

export interface AnalysisMetrics {
  tfidf: {
    precision: number;
    recall: number;
    f1: number;
    matches: number;
  };
  semantic: {
    precision: number;
    recall: number;
    f1: number;
    matches: number;
  };
  engine: string;
  parsedModuleCount: number;
  extractedConceptCount: number;
}

export interface AnalysisResult {
  id: string;
  createdAt: string;
  sourceName: string;
  programTitle: string;
  targetRole: string;
  targetTrackId: string;
  readiness: number;
  counts: {
    covered: number;
    partial: number;
    missing: number;
  };
  modules: CourseModule[];
  matrix: SkillGapItem[];
  breakdown: DomainCoverage[];
  careerMatches: CareerMatchSummary[];
  roadmap: RoadmapPhase[];
  roadmapConfig: RoadmapConfig;
  metrics: AnalysisMetrics;
}

export interface SampleSyllabus {
  id: string;
  title: string;
  subtitle: string;
  program: string;
  text: string;
}
