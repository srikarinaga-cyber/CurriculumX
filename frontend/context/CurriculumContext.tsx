"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { generateRoadmap } from "@/lib/roadmapGenerator";
import {
  buildDomainBreakdown,
  computeBenchmarkMetrics,
  computeReadinessAndCounts,
  runFullAnalysis,
} from "@/lib/skillGapEngine";
import { SAMPLE_SYLLABI, TARGET_TRACKS } from "@/lib/taxonomies";
import {
  AnalysisResult,
  CourseModule,
  RoadmapConfig,
  SkillGapItem,
  TargetTrack,
} from "@/lib/types";

const STORAGE_KEY = "curriculumx-workspace-v2";

const DEFAULT_CUSTOM_TRACK: TargetTrack = {
  id: "custom-role",
  name: "Custom Target Role",
  category: "Custom",
  description: "User-defined role or graduate track skill taxonomy.",
  requiredSkills: [
    {
      id: "custom-1",
      skill: "Python & Algorithms",
      domain: "Programming & CS",
      requiredDepth: 4,
      priority: "Core",
      keywords: ["python", "algorithms", "data structures"],
      bloomTarget: "Apply",
    },
    {
      id: "custom-2",
      skill: "Applied Machine Learning",
      domain: "Core AI/ML",
      requiredDepth: 4,
      priority: "Core",
      keywords: ["machine learning", "scikit-learn", "evaluation"],
      bloomTarget: "Apply",
    },
    {
      id: "custom-3",
      skill: "Transformers & RAG Systems",
      domain: "Core AI/ML",
      requiredDepth: 4,
      priority: "Recommended",
      keywords: ["transformers", "nlp", "rag", "embeddings"],
      bloomTarget: "Create",
    },
    {
      id: "custom-4",
      skill: "Docker & Cloud Deployment",
      domain: "MLOps & Cloud",
      requiredDepth: 4,
      priority: "Core",
      keywords: ["docker", "cloud", "fastapi", "deployment"],
      bloomTarget: "Apply",
    },
  ],
};

interface CurriculumContextValue {
  syllabusText: string;
  setSyllabusText: (text: string) => void;
  sourceName: string;
  selectedTrackId: string;
  customTrack: TargetTrack;
  availableTracks: TargetTrack[];
  roadmapConfig: RoadmapConfig;
  analysis: AnalysisResult;
  loading: boolean;
  pdfStatus: string;
  error: string;
  setError: (err: string) => void;
  theme: "dark" | "light";
  toggleTheme: () => void;
  loadSample: (sampleId: string) => Promise<void>;
  uploadPdfFile: (file: File) => Promise<void>;
  analyzeSyllabus: (overrides?: {
    text?: string;
    sourceName?: string;
    trackId?: string;
    customTrack?: TargetTrack;
    roadmapConfig?: Partial<RoadmapConfig>;
  }) => Promise<void>;
  selectTrack: (trackId: string) => Promise<void>;
  saveCustomTrack: (track: TargetTrack) => Promise<void>;
  updateRoadmapConfig: (partial: Partial<RoadmapConfig>) => void;
  toggleRoadmapPhase: (phaseId: string) => void;
  updateModuleAnnotation: (
    moduleId: string,
    patch: Partial<
      Pick<
        CourseModule,
        "bloomLevel" | "skillTags" | "credits" | "hours" | "reviewFlag" | "annotatorNote"
      >
    >
  ) => void;
  updateSkillMappingAnnotation: (
    skillId: string,
    patch: Partial<
      Pick<
        SkillGapItem,
        "status" | "depthRating" | "reviewFlag" | "annotatorNote" | "bloomDetected"
      >
    >
  ) => void;
  resetToCleanAnalysis: () => Promise<void>;
}

const CurriculumContext = createContext<CurriculumContextValue | null>(null);

function createInitialAnalysis(): AnalysisResult {
  return runFullAnalysis({
    syllabusText: SAMPLE_SYLLABI[0].text,
    sourceName: SAMPLE_SYLLABI[0].title,
    targetTrackId: "ml-engineer",
    roadmapConfig: {
      timelineWeeks: 8,
      weeklyHours: 10,
      focusMode: "all-gaps",
      goalStatement: "Become job-ready for ML Engineer",
    },
  });
}

export function CurriculumProvider({ children }: { children: React.ReactNode }) {
  const [syllabusText, setSyllabusText] = useState<string>(SAMPLE_SYLLABI[0].text);
  const [sourceName, setSourceName] = useState<string>(SAMPLE_SYLLABI[0].title);
  const [selectedTrackId, setSelectedTrackId] = useState<string>("ml-engineer");
  const [customTrack, setCustomTrack] = useState<TargetTrack>(DEFAULT_CUSTOM_TRACK);
  const [roadmapConfig, setRoadmapConfig] = useState<RoadmapConfig>({
    timelineWeeks: 8,
    weeklyHours: 10,
    focusMode: "all-gaps",
    goalStatement: "Become job-ready for ML Engineer",
  });
  const [analysis, setAnalysis] = useState<AnalysisResult>(() => createInitialAnalysis());
  const [loading, setLoading] = useState<boolean>(false);
  const [pdfStatus, setPdfStatus] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [hydrated, setHydrated] = useState<boolean>(false);

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const savedTheme = localStorage.getItem("curriculumx-theme");
        if (savedTheme === "light" || savedTheme === "dark") {
          setTheme(savedTheme);
        }

        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (typeof parsed.syllabusText === "string" && parsed.syllabusText.trim()) {
            setSyllabusText(parsed.syllabusText);
          }
          if (typeof parsed.sourceName === "string") setSourceName(parsed.sourceName);
          if (typeof parsed.selectedTrackId === "string")
            setSelectedTrackId(parsed.selectedTrackId);
          if (parsed.customTrack?.requiredSkills) setCustomTrack(parsed.customTrack);
          if (parsed.roadmapConfig) setRoadmapConfig(parsed.roadmapConfig);
          if (parsed.analysis?.matrix && parsed.analysis?.modules) {
            setAnalysis(parsed.analysis);
          }
        }
      } catch {
        // Ignore corrupted localStorage state
      } finally {
        if (active) setHydrated(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("curriculumx-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          syllabusText,
          sourceName,
          selectedTrackId,
          customTrack,
          roadmapConfig,
          analysis,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [
    hydrated,
    syllabusText,
    sourceName,
    selectedTrackId,
    customTrack,
    roadmapConfig,
    analysis,
  ]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const availableTracks = useMemo(
    () => [...TARGET_TRACKS, customTrack],
    [customTrack]
  );

  const analyzeSyllabus = useCallback(
    async (overrides?: {
      text?: string;
      sourceName?: string;
      trackId?: string;
      customTrack?: TargetTrack;
      roadmapConfig?: Partial<RoadmapConfig>;
    }) => {
      const textToUse = (overrides?.text ?? syllabusText).trim();
      const sourceToUse = overrides?.sourceName ?? sourceName;
      const trackToUse = overrides?.trackId ?? selectedTrackId;
      const customToUse = overrides?.customTrack ?? customTrack;
      const configToUse: RoadmapConfig = {
        ...roadmapConfig,
        ...(overrides?.roadmapConfig ?? {}),
      };

      if (!textToUse || textToUse.length < 10) {
        setError("Please paste syllabus text or upload a valid PDF before analyzing.");
        return;
      }

      setLoading(true);
      setError("");

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            syllabus_text: textToUse,
            source_name: sourceToUse,
            target_track_id: trackToUse,
            custom_track: customToUse,
            roadmap_config: configToUse,
          }),
        });

        if (!res.ok) {
          const payload = await res.json().catch(() => ({}));
          throw new Error(payload.error || "Analysis request failed");
        }

        const data = (await res.json()) as AnalysisResult;
        setAnalysis(data);
        setRoadmapConfig(data.roadmapConfig);
      } catch (err) {
        // Client-side deterministic fallback keeps every screen working offline
        const fallback = runFullAnalysis({
          syllabusText: textToUse,
          sourceName: sourceToUse,
          targetTrackId: trackToUse,
          customTrack: customToUse,
          roadmapConfig: configToUse,
        });
        setAnalysis(fallback);
        setRoadmapConfig(fallback.roadmapConfig);
        if (err instanceof Error && err.message) {
          setError(`${err.message} — computed locally.`);
        }
      } finally {
        setLoading(false);
      }
    },
    [syllabusText, sourceName, selectedTrackId, customTrack, roadmapConfig]
  );

  const loadSample = useCallback(
    async (sampleId: string) => {
      const sample =
        SAMPLE_SYLLABI.find((s) => s.id === sampleId) ?? SAMPLE_SYLLABI[0];
      setSyllabusText(sample.text);
      setSourceName(sample.title);
      setPdfStatus("");
      await analyzeSyllabus({ text: sample.text, sourceName: sample.title });
    },
    [analyzeSyllabus]
  );

  const uploadPdfFile = useCallback(
    async (file: File) => {
      setLoading(true);
      setError("");
      setPdfStatus(`Extracting text from ${file.name}...`);

      try {
        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/parse-pdf", {
          method: "POST",
          body: formData,
        });
        const data = await res.json().catch(() => ({}));

        if (!res.ok || !data.text) {
          throw new Error(
            data.error ||
              "Could not extract text from PDF. Please paste your syllabus text below."
          );
        }

        setSyllabusText(data.text);
        setSourceName(data.fileName || file.name);
        setPdfStatus(
          `Extracted ${data.pageCount ?? 1} page(s) from ${data.fileName || file.name}`
        );

        await analyzeSyllabus({
          text: data.text,
          sourceName: data.fileName || file.name,
        });
      } catch (err) {
        setPdfStatus("");
        setError(
          err instanceof Error
            ? err.message
            : "PDF parsing failed. Please paste the syllabus text in the editor."
        );
        setLoading(false);
      }
    },
    [analyzeSyllabus]
  );

  const selectTrack = useCallback(
    async (trackId: string) => {
      setSelectedTrackId(trackId);
      const track =
        [...TARGET_TRACKS, customTrack].find((t) => t.id === trackId) ??
        TARGET_TRACKS[0];
      const nextGoal = `Become job-ready for ${track.name}`;
      setRoadmapConfig((prev) => ({ ...prev, goalStatement: nextGoal }));
      await analyzeSyllabus({
        trackId,
        roadmapConfig: { ...roadmapConfig, goalStatement: nextGoal },
      });
    },
    [analyzeSyllabus, customTrack, roadmapConfig]
  );

  const saveCustomTrack = useCallback(
    async (track: TargetTrack) => {
      setCustomTrack(track);
      setSelectedTrackId(track.id);
      const nextGoal = `Achieve target readiness for ${track.name}`;
      setRoadmapConfig((prev) => ({ ...prev, goalStatement: nextGoal }));
      await analyzeSyllabus({
        trackId: track.id,
        customTrack: track,
        roadmapConfig: { ...roadmapConfig, goalStatement: nextGoal },
      });
    },
    [analyzeSyllabus, roadmapConfig]
  );

  const updateRoadmapConfig = useCallback((partial: Partial<RoadmapConfig>) => {
    setRoadmapConfig((prev) => {
      const next = { ...prev, ...partial };
      setAnalysis((curr) => ({
        ...curr,
        roadmapConfig: next,
        roadmap: generateRoadmap(curr.matrix, curr.targetRole, next),
      }));
      return next;
    });
  }, []);

  const toggleRoadmapPhase = useCallback((phaseId: string) => {
    setAnalysis((curr) => ({
      ...curr,
      roadmap: curr.roadmap.map((p) =>
        p.id === phaseId ? { ...p, completed: !p.completed } : p
      ),
    }));
  }, []);

  const updateModuleAnnotation = useCallback(
    (
      moduleId: string,
      patch: Partial<
        Pick<
          CourseModule,
          "bloomLevel" | "skillTags" | "credits" | "hours" | "reviewFlag" | "annotatorNote"
        >
      >
    ) => {
      setAnalysis((curr) => {
        const modules = curr.modules.map((m) =>
          m.id === moduleId ? { ...m, ...patch } : m
        );
        return {
          ...curr,
          modules,
          metrics: computeBenchmarkMetrics(modules, curr.matrix),
        };
      });
    },
    []
  );

  const updateSkillMappingAnnotation = useCallback(
    (
      skillId: string,
      patch: Partial<
        Pick<
          SkillGapItem,
          "status" | "depthRating" | "reviewFlag" | "annotatorNote" | "bloomDetected"
        >
      >
    ) => {
      setAnalysis((curr) => {
        const matrix = curr.matrix.map((item) =>
          item.id === skillId ? { ...item, ...patch } : item
        );
        const { readiness, counts } = computeReadinessAndCounts(matrix);
        const breakdown = buildDomainBreakdown(matrix);
        const roadmap = generateRoadmap(
          matrix,
          curr.targetRole,
          curr.roadmapConfig
        );
        const metrics = computeBenchmarkMetrics(curr.modules, matrix);
        return {
          ...curr,
          matrix,
          readiness,
          counts,
          breakdown,
          roadmap,
          metrics,
        };
      });
    },
    []
  );

  const resetToCleanAnalysis = useCallback(async () => {
    await analyzeSyllabus();
  }, [analyzeSyllabus]);

  const value: CurriculumContextValue = {
    syllabusText,
    setSyllabusText,
    sourceName,
    selectedTrackId,
    customTrack,
    availableTracks,
    roadmapConfig,
    analysis,
    loading,
    pdfStatus,
    error,
    setError,
    theme,
    toggleTheme,
    loadSample,
    uploadPdfFile,
    analyzeSyllabus,
    selectTrack,
    saveCustomTrack,
    updateRoadmapConfig,
    toggleRoadmapPhase,
    updateModuleAnnotation,
    updateSkillMappingAnnotation,
    resetToCleanAnalysis,
  };

  return (
    <CurriculumContext.Provider value={value}>
      {children}
    </CurriculumContext.Provider>
  );
}

export function useCurriculum() {
  const ctx = useContext(CurriculumContext);
  if (!ctx) {
    throw new Error("useCurriculum must be used inside CurriculumProvider");
  }
  return ctx;
}
