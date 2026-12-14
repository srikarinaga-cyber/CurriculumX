import { RoadmapConfig, RoadmapPhase, SkillGapItem } from "./types";

const SKILL_RESOURCES: Record<
  string,
  { topics: string[]; tasks: string[]; projectTitle: string; projectDesc: string; deliverables: string[] }
> = {
  "Docker & Containerization": {
    topics: ["Multi-stage Dockerfiles", "Docker Compose services", "Container networking & image slimming"],
    tasks: ["Containerize a Python ML API with healthchecks", "Pin dependencies and reduce image size below 500MB"],
    projectTitle: "Portable ML Inference Container",
    projectDesc: "Package a trained model + FastAPI endpoint into a reproducible multi-stage Docker container.",
    deliverables: ["Dockerfile & docker-compose.yml", "Local curl smoke-test script", "Image size benchmark note"],
  },
  "FastAPI & Model Serving APIs": {
    topics: ["Pydantic request/response schemas", "Async inference routes", "Batching & latency profiling"],
    tasks: ["Implement /predict and /health endpoints", "Add input validation and structured error responses"],
    projectTitle: "Typed Inference Microservice",
    projectDesc: "Build a production-grade FastAPI inference server with OpenAPI docs and automated pytest checks.",
    deliverables: ["FastAPI app with Pydantic v2", "Pytest integration suite", "Latency p95 measurement log"],
  },
  "CI/CD & Experiment Tracking": {
    topics: ["MLflow / W&B run logging", "GitHub Actions lint & test pipelines", "Model registry versioning"],
    tasks: ["Log hyperparameters, confusion matrices, and artifacts", "Configure automated CI checks on pull requests"],
    projectTitle: "Reproducible Training & CI Pipeline",
    projectDesc: "Connect an experiment tracker with automated validation gates before model promotion.",
    deliverables: ["Tracked experiment comparison table", "CI workflow YAML", "Model card summary"],
  },
  "Cloud Deployment & Scaling": {
    topics: ["Serverless & container hosting", "Environment secrets & autoscaling", "Endpoint observability"],
    tasks: ["Deploy a containerized API to a cloud runner", "Add structured JSON request logging and uptime alerts"],
    projectTitle: "Live Cloud ML Endpoint",
    projectDesc: "Deploy your inference service publicly with environment isolation and monitoring.",
    deliverables: ["Live HTTPS endpoint", "Deployment runbook", "Load-test report"],
  },
  "RAG & Architecture": {
    topics: ["Document chunking strategies", "Dense embeddings & hybrid search", "Citation-grounded prompting"],
    tasks: ["Build an ingestion pipeline with overlap chunking", "Measure retrieval recall@k across test queries"],
    projectTitle: "Grounded Academic Q&A Assistant",
    projectDesc: "Create a Retrieval-Augmented Generation pipeline over course PDFs with source citations.",
    deliverables: ["Embedding index builder", "Evaluation set of 20 Q&A pairs", "Grounded UI demo"],
  },
};

function getSkillBlueprint(skill: string, targetRole: string) {
  const exact = SKILL_RESOURCES[skill];
  if (exact) return exact;

  const lower = skill.toLowerCase();
  if (lower.includes("rag") || lower.includes("vector") || lower.includes("nlp") || lower.includes("transformer")) {
    return {
      topics: [`${skill} core mechanics`, "Embedding & attention representations", "Retrieval & generation evaluation"],
      tasks: [`Implement a baseline ${skill} pipeline in Python`, "Run an ablation comparing chunk sizes or prompt templates"],
      projectTitle: `${skill} Applied Prototype`,
      projectDesc: `Build and evaluate an end-to-end ${skill} workflow tailored for ${targetRole} tasks.`,
      deliverables: ["Clean modular Python notebook/repo", "Quantitative eval table", "Architecture README"],
    };
  }
  if (lower.includes("docker") || lower.includes("cloud") || lower.includes("ci/cd") || lower.includes("distributed")) {
    return {
      topics: [`${skill} fundamentals`, "Environment reproducibility", "Reliability & observability"],
      tasks: [`Configure ${skill} for an existing ML repository`, "Automate verification checks and failure recovery"],
      projectTitle: `Production ${skill} Setup`,
      projectDesc: `Harden an AI workload with ${skill} best practices for repeatable deployment.`,
      deliverables: ["Infrastructure config files", "Verification checklist", "Latency/cost summary"],
    };
  }
  if (lower.includes("pytorch") || lower.includes("deep learning") || lower.includes("fine-tuning")) {
    return {
      topics: [`${skill} tensor/training loops`, "Regularization, LR schedules & mixed precision", "Error analysis"],
      tasks: [`Train a custom model using ${skill} without high-level wrappers`, "Diagnose loss curves and overfitting"],
      projectTitle: `${skill} Training Benchmark`,
      projectDesc: `Train, tune, and benchmark a neural architecture demonstrating mastery of ${skill}.`,
      deliverables: ["Training script & reproducible seed", "Loss/metric curves", "Error analysis write-up"],
    };
  }
  return {
    topics: [`${skill} theoretical foundations`, `Applied patterns for ${targetRole}`, "Evaluation & edge cases"],
    tasks: [`Complete focused drills covering ${skill}`, `Integrate ${skill} into a measurable mini-project`],
    projectTitle: `${skill} Portfolio Module`,
    projectDesc: `Build a practical ${skill} deliverable directly closing your identified gap for ${targetRole}.`,
    deliverables: ["Documented source code", "Test/evaluation results", "Short technical case study"],
  };
}

export function generateRoadmap(
  matrix: SkillGapItem[],
  targetRole: string,
  config: RoadmapConfig
): RoadmapPhase[] {
  const missing = matrix.filter((m) => m.status === "Missing");
  const partial = matrix.filter((m) => m.status === "Partial");
  const covered = matrix.filter((m) => m.status === "Covered");

  const prioritized =
    config.focusMode === "core-first"
      ? [
          ...missing.filter((m) => m.priority === "Core"),
          ...partial.filter((m) => m.priority === "Core"),
          ...missing.filter((m) => m.priority !== "Core"),
          ...partial.filter((m) => m.priority !== "Core"),
        ]
      : [...missing, ...partial];

  const pool = prioritized.length > 0 ? prioritized : covered;
  const totalWeeks = Math.max(2, config.timelineWeeks);
  const phaseCount = totalWeeks <= 4 ? totalWeeks : totalWeeks <= 8 ? 4 : 6;
  const weeksPerPhase = Math.max(1, Math.round(totalWeeks / phaseCount));
  const hoursPerPhase = weeksPerPhase * config.weeklyHours;

  const phases: RoadmapPhase[] = [];

  for (let i = 0; i < phaseCount; i++) {
    const startWeek = i * weeksPerPhase + 1;
    const endWeek = i === phaseCount - 1 ? totalWeeks : Math.min(totalWeeks, (i + 1) * weeksPerPhase);
    const durationLabel =
      startWeek === endWeek ? `Week ${startWeek}` : `Weeks ${startWeek}–${endWeek}`;

    // Distribute gap skills across phases, reserving final phase for capstone integration if >= 4 phases
    const isCapstone = i === phaseCount - 1 && phaseCount >= 4;
    let slice: SkillGapItem[] = [];

    if (!isCapstone) {
      const activePhases = phaseCount >= 4 ? phaseCount - 1 : phaseCount;
      const chunkSize = Math.max(1, Math.ceil(pool.length / activePhases));
      slice = pool.slice(i * chunkSize, (i + 1) * chunkSize);
      if (slice.length === 0 && pool.length > 0) {
        slice = [pool[i % pool.length]];
      }
    } else {
      slice = pool.slice(0, 3);
    }

    const primarySkill = slice[0]?.targetSkill ?? `${targetRole} Core`;
    const focusSkills = slice.map((s) => s.targetSkill);
    const blueprint = getSkillBlueprint(primarySkill, targetRole);

    if (isCapstone) {
      phases.push({
        id: `phase-${i + 1}`,
        index: i + 1,
        label: totalWeeks <= 4 ? `W${startWeek}` : `P${i + 1}`,
        title: `Capstone Integration & ${targetRole} Portfolio`,
        durationLabel,
        estimatedHours: hoursPerPhase,
        focusSkills: focusSkills.length > 0 ? focusSkills : [targetRole],
        recommendedTopics: [
          "End-to-end system integration & benchmarking",
          "Technical documentation & trade-off analysis",
          "Mock technical interview & portfolio walkthrough",
        ],
        practiceTasks: [
          `Combine your ${focusSkills.slice(0, 2).join(" and ")} work into one unified repository`,
          "Write reproducible setup instructions, tests, and quantitative evaluation benchmarks",
        ],
        miniProject: {
          title: `${targetRole} Flagship Capstone`,
          description: `Ship a complete, evaluated ${targetRole} application demonstrating mastery of your former skill gaps.`,
          deliverables: [
            "Public GitHub repository with CI & tests",
            "Live demo or reproducible Docker run",
            "Benchmark & architecture case study",
          ],
        },
        milestone: `Publish flagship ${targetRole} project with reproducible benchmarks and architecture notes.`,
        completed: false,
      });
    } else {
      const statusHint =
        slice[0]?.status === "Missing" ? "Close Gap:" : slice[0]?.status === "Partial" ? "Deepen:" : "Sharpen:";
      phases.push({
        id: `phase-${i + 1}`,
        index: i + 1,
        label: totalWeeks <= 4 ? `W${startWeek}` : `P${i + 1}`,
        title: `${statusHint} ${primarySkill}`,
        durationLabel,
        estimatedHours: hoursPerPhase,
        focusSkills,
        recommendedTopics: blueprint.topics,
        practiceTasks: blueprint.tasks,
        miniProject: {
          title: blueprint.projectTitle,
          description: blueprint.projectDesc,
          deliverables: blueprint.deliverables,
        },
        milestone: `Reach depth ${slice[0]?.requiredDepth ?? 4}/5 in ${primarySkill} and pass mini-project deliverables.`,
        completed: false,
      });
    }
  }

  return phases;
}
