import { NextResponse } from "next/server";

const roleReadiness: Record<string, number> = {
  "AI/ML Engineer": 78,
  "Full-Stack AI Developer": 74,
  "Data Scientist": 71,
  "NLP Research Assistant": 68,
};

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const role = typeof body.target_role === "string" ? body.target_role : "AI/ML Engineer";

  await new Promise(resolve => setTimeout(resolve, 550));

  return NextResponse.json({
    readiness: roleReadiness[role] ?? 72,
    counts: { covered: 7, partial: 3, missing: 2 },
    targetRole: role,
    matrix: [
      { syllabusTopic: "Deep Learning", industrySkill: "PyTorch & Neural Networks", domain: "Machine Learning", score: 0.91, status: "Covered" },
      { syllabusTopic: "Data Structures", industrySkill: "Python Engineering", domain: "Programming", score: 0.84, status: "Covered" },
      { syllabusTopic: "Machine Learning", industrySkill: "Model Evaluation", domain: "Data Science", score: 0.88, status: "Covered" },
      { syllabusTopic: "Computer Vision", industrySkill: "Vision Transformers", domain: "Computer Vision", score: 0.76, status: "Partial" },
      { syllabusTopic: "NLP", industrySkill: "RAG & Transformers", domain: "Natural Language", score: 0.71, status: "Partial" },
      { syllabusTopic: "Database Systems", industrySkill: "Vector Databases", domain: "Data Engineering", score: 0.64, status: "Partial" },
      { syllabusTopic: "Software Engineering", industrySkill: "Docker & Kubernetes", domain: "MLOps", score: 0.38, status: "Missing" },
      { syllabusTopic: "Operating Systems", industrySkill: "Cloud Deployment", domain: "Infrastructure", score: 0.32, status: "Missing" }
    ],
    breakdown: [
      { domain: "ML & AI", academic: 84, demand: 92 },
      { domain: "Data Engineering", academic: 68, demand: 86 },
      { domain: "MLOps", academic: 42, demand: 88 },
      { domain: "Frontend AI", academic: 36, demand: 72 }
    ],
    roadmap: [
      { week: 1, title: "ML Fundamentals", skills: ["Python", "Statistics", "Evaluation"], project: "Build a churn prediction benchmark", milestone: "Publish reproducible notebook" },
      { week: 2, title: "Deep Learning", skills: ["PyTorch", "Vision", "Training"], project: "Train and tune a vision classifier", milestone: "Reach documented baseline" },
      { week: 3, title: "Applied NLP", skills: ["Embeddings", "RAG", "Transformers"], project: "Create a retrieval assistant", milestone: "Deploy a working demo" },
      { week: 4, title: "MLOps", skills: ["Docker", "APIs", "Monitoring"], project: "Containerize an inference service", milestone: "Complete production pipeline" },
      { week: 5, title: "Cloud & Scale", skills: ["Cloud", "CI/CD", "Kubernetes"], project: "Automate model deployment", milestone: "Pass deployment checks" },
      { week: 6, title: "Portfolio Sprint", skills: ["Testing", "Docs", "Case Study"], project: "Publish a complete AI product", milestone: "Present impact and trade-offs" }
    ],
    metrics: {
      tfidf: { precision: 62, recall: 58 },
      semantic: { precision: 86, recall: 82 },
      engine: "Next.js demo engine + semantic skill matching"
    }
  });
}
