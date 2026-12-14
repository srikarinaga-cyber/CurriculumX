import { BloomLevel, CourseModule } from "./types";

const BLOOM_VERBS: Array<{ level: BloomLevel; verbs: string[] }> = [
  {
    level: "Create",
    verbs: [
      "design",
      "architect",
      "construct",
      "build",
      "create",
      "formulate",
      "develop",
      "synthesize",
      "deploy",
      "author",
    ],
  },
  {
    level: "Evaluate",
    verbs: [
      "evaluate",
      "validate",
      "benchmark",
      "critique",
      "assess",
      "diagnose",
      "justify",
      "verify",
      "audit",
    ],
  },
  {
    level: "Analyze",
    verbs: [
      "analyze",
      "analyse",
      "compare",
      "contrast",
      "differentiate",
      "investigate",
      "derive",
      "decompose",
      "inspect",
    ],
  },
  {
    level: "Apply",
    verbs: [
      "apply",
      "implement",
      "train",
      "tune",
      "execute",
      "solve",
      "use",
      "compute",
      "optimize",
      "write",
    ],
  },
  {
    level: "Understand",
    verbs: [
      "explain",
      "describe",
      "summarize",
      "classify",
      "interpret",
      "discuss",
      "understand",
    ],
  },
  {
    level: "Remember",
    verbs: [
      "define",
      "list",
      "recall",
      "identify",
      "state",
      "recognize",
      "overview",
      "introduction",
    ],
  },
];

const SKILL_DICTIONARY: Array<{ tag: string; patterns: string[] }> = [
  { tag: "Python", patterns: ["python", "pandas", "numpy", "scikit-learn"] },
  { tag: "C++", patterns: ["c++", "cpp", "pointers", "templates"] },
  { tag: "TypeScript / React", patterns: ["typescript", "javascript", "react", "next.js", "frontend"] },
  { tag: "Data Structures & Algorithms", patterns: ["data structures", "algorithms", "trees", "graphs", "dynamic programming", "avl", "heaps"] },
  { tag: "Linear Algebra", patterns: ["linear algebra", "vector spaces", "eigenvalues", "svd", "matrix"] },
  { tag: "Calculus & Optimization", patterns: ["calculus", "gradients", "jacobians", "convex optimization", "optimization"] },
  { tag: "Probability & Statistics", patterns: ["probability", "statistics", "bayes", "hypothesis testing", "inferential", "confidence intervals", "a/b testing"] },
  { tag: "SQL & Databases", patterns: ["sql", "relational", "database", "normalization", "indexing", "acid", "transactions"] },
  { tag: "NoSQL & Data Engineering", patterns: ["nosql", "etl", "data warehousing", "data mining", "spark", "big data"] },
  { tag: "Data Visualization", patterns: ["visualization", "matplotlib", "seaborn", "tableau", "dashboards", "exploratory"] },
  { tag: "Machine Learning", patterns: ["machine learning", "supervised", "unsupervised", "regression", "svm", "decision trees", "ensemble", "clustering", "k-means", "pca", "gradient boosting"] },
  { tag: "Scikit-Learn", patterns: ["scikit-learn", "sklearn"] },
  { tag: "Model Evaluation", patterns: ["cross-validation", "roc-auc", "precision-recall", "bias-variance", "evaluation", "feature engineering"] },
  { tag: "Deep Learning", patterns: ["deep learning", "neural networks", "multilayer perceptrons", "backpropagation", "regularization", "transfer learning"] },
  { tag: "PyTorch", patterns: ["pytorch", "autograd", "ddp", "fsdp"] },
  { tag: "TensorFlow / Keras", patterns: ["tensorflow", "keras"] },
  { tag: "Computer Vision", patterns: ["computer vision", "cnn", "convolutional", "object detection", "image classification"] },
  { tag: "NLP", patterns: ["nlp", "natural language", "sequence models", "word embeddings", "text"] },
  { tag: "Transformers & LLMs", patterns: ["transformers", "attention", "llm", "large language", "hugging face", "bert", "fine-tuning", "lora", "rlhf"] },
  { tag: "RAG & Vector Databases", patterns: ["rag", "retrieval", "embeddings", "sentence embeddings", "vector database", "pgvector", "pinecone"] },
  { tag: "FastAPI & REST APIs", patterns: ["fastapi", "rest api", "inference", "microservices", "http", "sockets"] },
  { tag: "Docker & Kubernetes", patterns: ["docker", "container", "kubernetes", "containerization"] },
  { tag: "Cloud & CI/CD", patterns: ["cloud", "aws", "gcp", "azure", "ci/cd", "mlflow", "wandb", "experiment tracking", "monitoring", "deployment"] },
  { tag: "Software Engineering & Git", patterns: ["software engineering", "git", "agile", "unit testing", "software testing", "sdlc"] },
  { tag: "OS & Networking", patterns: ["operating systems", "computer networks", "linux", "tcp/ip", "concurrency", "virtual memory"] },
  { tag: "Research Methodology", patterns: ["research methodology", "literature review", "reproducible", "ethics", "capstone"] },
];

export function detectBloomLevel(text: string): BloomLevel {
  const lower = text.toLowerCase();
  for (const group of BLOOM_VERBS) {
    for (const verb of group.verbs) {
      const regex = new RegExp(`\\b${verb}\\b`, "i");
      if (regex.test(lower)) {
        return group.level;
      }
    }
  }
  return "Understand";
}

export function extractSkillTags(text: string): string[] {
  const lower = text.toLowerCase();
  const matched: string[] = [];
  for (const entry of SKILL_DICTIONARY) {
    if (entry.patterns.some((p) => lower.includes(p))) {
      matched.push(entry.tag);
    }
  }
  return matched;
}

export function extractProgramTitle(text: string): string {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  for (const line of lines.slice(0, 6)) {
    const programMatch = line.match(/^(?:Program|Degree|Curriculum|Syllabus)\s*:\s*(.+)$/i);
    if (programMatch) return programMatch[1].trim();
    if (!/^course\b|^module\b|^unit\b|^semester\b/i.test(line) && line.length >= 6 && line.length <= 100) {
      return line.replace(/^#+\s*/, "");
    }
  }
  return "Academic Program Syllabus";
}

function parseCourseHeader(line: string): {
  code: string;
  title: string;
  credits: number;
  hours: number;
} | null {
  const cleaned = line.replace(/^#+\s*/, "").trim();
  const coursePattern =
    /^(?:Course|Module|Subject)\s+([A-Z]{2,6}[\s-]?\d{2,4})\s*[:\-–]\s*(.+)$/i;
  const codeFirstPattern = /^([A-Z]{2,5}[\s-]?\d{3,4})\s*[:\-–]\s*(.+)$/;
  const moduleOnlyPattern = /^(?:Course|Module|Unit)\s+(\d+|[IVX]+)\s*[:\-–]\s*(.+)$/i;

  let code = "";
  let rest = "";

  const m1 = cleaned.match(coursePattern);
  const m2 = cleaned.match(codeFirstPattern);
  const m3 = cleaned.match(moduleOnlyPattern);

  if (m1) {
    code = m1[1].replace(/\s+/g, "");
    rest = m1[2];
  } else if (m2) {
    code = m2[1].replace(/\s+/g, "");
    rest = m2[2];
  } else if (m3) {
    code = `MOD-${m3[1].toUpperCase()}`;
    rest = m3[2];
  } else {
    return null;
  }

  let credits = 3;
  let hours = 45;
  const creditMatch = rest.match(/(\d+(?:\.\d+)?)\s*Credits?/i);
  if (creditMatch) credits = Number(creditMatch[1]);
  const hoursMatch = rest.match(/(\d+)\s*(?:Hours?|Hrs?)/i);
  if (hoursMatch) hours = Number(hoursMatch[1]);
  else hours = Math.round(credits * 15);

  const title = rest
    .replace(/\([^)]*(?:credit|hour|hr)[^)]*\)/gi, "")
    .replace(/[-–]\s*\d+\s*credits?.*$/i, "")
    .trim();

  return {
    code,
    title: title || cleaned,
    credits,
    hours,
  };
}

function splitTopicsFromLine(line: string): string[] {
  const withoutBullet = line
    .replace(/^[-*•]\s*/, "")
    .replace(/^(?:Unit|Topic|Week|CO|LO)\s*[\dIVX.:-]+\s*[:\-–]?\s*/i, "")
    .trim();
  return withoutBullet
    .split(/[,;]+/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 2);
}

export function parseSyllabusText(rawText: string): {
  programTitle: string;
  modules: CourseModule[];
} {
  const normalized = rawText.replace(/\r\n/g, "\n").trim();
  if (!normalized) {
    return { programTitle: "Empty Syllabus", modules: [] };
  }

  const programTitle = extractProgramTitle(normalized);
  const lines = normalized.split("\n").map((l) => l.trim());

  const modules: CourseModule[] = [];
  let current: {
    code: string;
    title: string;
    credits: number;
    hours: number;
    units: string[];
    topics: string[];
    learningOutcomes: string[];
    prerequisites: string[];
    rawLines: string[];
  } | null = null;
  let sectionMode: "units" | "outcomes" | "prereq" | "general" = "general";

  const flushCurrent = () => {
    if (!current) return;
    const combinedText = [
      current.title,
      ...current.units,
      ...current.topics,
      ...current.learningOutcomes,
      ...current.rawLines,
    ].join(" ");
    const bloomLevel = detectBloomLevel(
      current.learningOutcomes.length > 0
        ? current.learningOutcomes.join(" ")
        : combinedText
    );
    const skillTags = extractSkillTags(combinedText);
    const dedupTopics = Array.from(new Set(current.topics)).slice(0, 24);
    const hasRichStructure =
      current.units.length > 0 && current.learningOutcomes.length > 0;
    const confidence = hasRichStructure
      ? 0.94
      : dedupTopics.length >= 3
      ? 0.84
      : 0.71;

    modules.push({
      id: `mod-${modules.length + 1}-${current.code.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      code: current.code,
      title: current.title,
      credits: current.credits,
      hours: current.hours,
      units: current.units,
      topics: dedupTopics,
      learningOutcomes: current.learningOutcomes,
      prerequisites: current.prerequisites,
      bloomLevel,
      skillTags: skillTags.length > 0 ? skillTags : dedupTopics.slice(0, 4),
      confidence,
      reviewFlag: confidence >= 0.82 ? "Verified" : "Needs Review",
      annotatorNote: "",
    });
    current = null;
  };

  for (const line of lines) {
    if (!line) continue;

    const header = parseCourseHeader(line);
    if (header) {
      flushCurrent();
      current = {
        ...header,
        units: [],
        topics: [],
        learningOutcomes: [],
        prerequisites: [],
        rawLines: [],
      };
      sectionMode = "general";
      continue;
    }

    if (!current) {
      // Check if we're encountering a standalone syllabus block without course headers
      if (/^(?:Program|Degree|Curriculum|Syllabus)\s*:/i.test(line)) {
        continue;
      }
      if (line === programTitle) continue;
    }

    if (/^(?:Prerequisites?|Prereq)\s*:/i.test(line)) {
      const val = line.replace(/^(?:Prerequisites?|Prereq)\s*:\s*/i, "").trim();
      if (!current) {
        current = {
          code: `MOD-${modules.length + 1}`,
          title: programTitle,
          credits: 3,
          hours: 45,
          units: [],
          topics: [],
          learningOutcomes: [],
          prerequisites: [],
          rawLines: [],
        };
      }
      if (val) {
        current.prerequisites.push(
          ...val
            .split(/[,;]+/)
            .map((p) => p.trim())
            .filter(Boolean)
        );
      }
      sectionMode = "prereq";
      continue;
    }

    if (/^(?:Learning\s*Outcomes?|Course\s*Outcomes?|Outcomes?)\s*:/i.test(line)) {
      const val = line
        .replace(/^(?:Learning\s*Outcomes?|Course\s*Outcomes?|Outcomes?)\s*:\s*/i, "")
        .trim();
      sectionMode = "outcomes";
      if (val && current) current.learningOutcomes.push(val);
      continue;
    }

    if (/^(?:Units?|Topics?|Modules?|Syllabus\s*Topics?|Semester\s*Courses?)\s*:/i.test(line)) {
      const val = line
        .replace(/^(?:Units?|Topics?|Modules?|Syllabus\s*Topics?|Semester\s*Courses?)\s*:\s*/i, "")
        .trim();
      sectionMode = "units";
      if (val) {
        if (!current) {
          current = {
            code: `CORE-${modules.length + 1}`,
            title: "Core Curriculum Topics",
            credits: 4,
            hours: 60,
            units: [],
            topics: [],
            learningOutcomes: [],
            prerequisites: [],
            rawLines: [],
          };
        }
        current.topics.push(...splitTopicsFromLine(val));
      }
      continue;
    }

    if (!current) {
      current = {
        code: `CORE-${modules.length + 1}`,
        title: "Extracted Syllabus Topics",
        credits: 4,
        hours: 60,
        units: [],
        topics: [],
        learningOutcomes: [],
        prerequisites: [],
        rawLines: [],
      };
    }

    current.rawLines.push(line);

    if (sectionMode === "outcomes" || /^(?:[-*•]\s*)?(?:CO|LO)\d+\s*[:\-]/i.test(line)) {
      current.learningOutcomes.push(line.replace(/^[-*•]\s*/, "").trim());
    } else if (/^(?:[-*•]\s*)?Unit\s+[\dIVX]+/i.test(line)) {
      const cleanedUnit = line.replace(/^[-*•]\s*/, "").trim();
      current.units.push(cleanedUnit);
      current.topics.push(...splitTopicsFromLine(cleanedUnit));
    } else {
      const items = splitTopicsFromLine(line);
      if (items.length > 0) {
        current.topics.push(...items);
        if (current.units.length < 6 && line.length > 15) {
          current.units.push(line.replace(/^[-*•]\s*/, "").trim());
        }
      }
    }
  }

  flushCurrent();

  // If the user pasted a flat list of topics that landed in 1 large module (> 10 topics, 0 units),
  // split into logical themed clusters or keep structured cleanly.
  if (modules.length === 1 && modules[0].code.startsWith("CORE-") && modules[0].topics.length > 10) {
    const allTopics = modules[0].topics;
    const chunkSize = Math.ceil(allTopics.length / 3);
    const clustered: CourseModule[] = [];
    const clusterNames = [
      "Foundations & Mathematics",
      "Core Computing & Systems",
      "Applied AI & Specialization",
    ];
    for (let i = 0; i < 3; i++) {
      const slice = allTopics.slice(i * chunkSize, (i + 1) * chunkSize);
      if (slice.length === 0) continue;
      const joined = slice.join(" ");
      clustered.push({
        id: `mod-cluster-${i + 1}`,
        code: `CORE-${101 + i * 100}`,
        title: clusterNames[i] ?? `Module ${i + 1}`,
        credits: 4,
        hours: 60,
        units: [`Topics: ${slice.join(", ")}`],
        topics: slice,
        learningOutcomes: [
          `Apply concepts across ${slice.slice(0, 3).join(", ")} in structured coursework.`,
        ],
        prerequisites: i === 0 ? [] : [clusterNames[i - 1]],
        bloomLevel: detectBloomLevel(joined),
        skillTags: extractSkillTags(joined),
        confidence: 0.78,
        reviewFlag: "Needs Review",
        annotatorNote: "Auto-grouped from unstructured topic list; review module boundaries.",
      });
    }
    return { programTitle, modules: clustered };
  }

  return { programTitle, modules };
}
