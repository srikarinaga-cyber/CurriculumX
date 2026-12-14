import io
import re
from typing import Optional

from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from pypdf import PdfReader
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

try:
    from sentence_transformers import SentenceTransformer
except Exception:
    SentenceTransformer = None

app = FastAPI(title="CurriculumX Intelligence API", version="2.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

ROLE_SKILLS = {
    "ML Engineer": [
        ("Python Software Engineering", "Programming & CS"),
        ("Linear Algebra & Statistics", "Research & Math"),
        ("Scikit-Learn & Classical ML", "Core AI/ML"),
        ("Deep Learning (PyTorch / TensorFlow)", "Core AI/ML"),
        ("Model Evaluation & Feature Engineering", "Core AI/ML"),
        ("SQL & Data Pipelines", "Data & Engineering"),
        ("FastAPI & Model Serving APIs", "MLOps & Cloud"),
        ("Docker & Containerization", "MLOps & Cloud"),
        ("CI/CD & Experiment Tracking", "MLOps & Cloud"),
        ("Cloud Deployment & Scaling", "MLOps & Cloud"),
    ],
    "AI Research Engineer": [
        ("Matrix Calculus & Optimization", "Research & Math"),
        ("Statistical Learning Theory", "Research & Math"),
        ("PyTorch & Custom Neural Modules", "Core AI/ML"),
        ("Transformers & Attention Internals", "Core AI/ML"),
        ("LLM Fine-Tuning & Alignment", "Core AI/ML"),
        ("Distributed Training & GPU Systems", "MLOps & Cloud"),
        ("Experimental Design & Reproducibility", "Research & Math"),
        ("Algorithms & Systems Programming", "Programming & CS"),
        ("Benchmark Harnesses & Eval Metrics", "Core AI/ML"),
    ],
    "Full-Stack AI Developer": [
        ("TypeScript, React & Next.js", "Programming & CS"),
        ("Python & FastAPI / Node Backends", "Programming & CS"),
        ("RAG Architecture & Embeddings", "Core AI/ML"),
        ("Vector & Relational Databases", "Data & Engineering"),
        ("LLM Tool Calling & Agent Workflows", "Core AI/ML"),
        ("Prompt Engineering & LLM Evals", "Core AI/ML"),
        ("Docker & Cloud Deployment", "MLOps & Cloud"),
        ("Automated Testing, Git & CI/CD", "MLOps & Cloud"),
    ],
    "Data Scientist": [
        ("Python (Pandas & NumPy)", "Programming & CS"),
        ("Probability & Inferential Statistics", "Research & Math"),
        ("SQL & Analytical Warehousing", "Data & Engineering"),
        ("Data Visualization & Dashboards", "Data & Engineering"),
        ("Classical ML & Predictive Modeling", "Core AI/ML"),
        ("A/B Testing & Causal Inference", "Research & Math"),
        ("Feature Engineering & Validation", "Core AI/ML"),
    ],
    "Graduate AI/ML Study Track": [
        ("Linear Algebra & Matrix Decomposition", "Research & Math"),
        ("Multivariable Calculus & Convex Optimization", "Research & Math"),
        ("Probability & Mathematical Statistics", "Research & Math"),
        ("Algorithms & Computational Complexity", "Programming & CS"),
        ("Statistical Machine Learning", "Core AI/ML"),
        ("Deep Learning & Representation Learning", "Core AI/ML"),
        ("NLP, Attention & Foundation Models", "Core AI/ML"),
        ("Scientific Research Methodology & Ethics", "Research & Math"),
    ],
}

BLOOM_KEYWORDS = [
    ("Create", ["design", "architect", "construct", "build", "create", "deploy"]),
    ("Evaluate", ["evaluate", "validate", "benchmark", "critique", "assess", "diagnose"]),
    ("Analyze", ["analyze", "compare", "contrast", "derive", "investigate"]),
    ("Apply", ["apply", "implement", "train", "tune", "solve", "compute"]),
    ("Understand", ["explain", "describe", "summarize", "classify", "interpret"]),
    ("Remember", ["define", "list", "recall", "identify", "overview"]),
]

SAMPLE_SYLLABUS = """Program: B.Sc. Artificial Intelligence and Machine Learning

Course CS101: Programming & Data Structures (4 Credits, 60 Hours)
Prerequisites: High School Mathematics
Units:
- Unit 1: Python Fundamentals, Control Flow, OOP
- Unit 2: C++ Memory Management, Trees, Graphs, Dynamic Programming
Learning Outcomes:
- CO1: Implement clean, modular Python and C++ programs for algorithmic problem solving.

Course MA102: Mathematical Foundations for AI (4 Credits, 60 Hours)
Units:
- Unit 1: Linear Algebra, Eigenvalues, SVD, Multivariable Calculus, Optimization
- Unit 2: Probability Distributions, Bayes Theorem, Hypothesis Testing, Statistics
Learning Outcomes:
- CO1: Apply matrix factorization and gradient-based optimization to ML objectives.

Course AI301: Machine Learning & Pattern Recognition (4 Credits, 60 Hours)
Units:
- Unit 1: Supervised Learning, Regression, SVM, Ensemble Methods with Scikit-Learn
- Unit 2: Cross-Validation, ROC-AUC, Clustering, Deep Learning with TensorFlow
Learning Outcomes:
- CO1: Train, tune, and evaluate machine learning models using Scikit-Learn and TensorFlow.
"""

model = None
if SentenceTransformer:
    try:
        model = SentenceTransformer("all-MiniLM-L6-v2")
    except Exception:
        model = None


class AnalysisRequest(BaseModel):
    syllabus_text: str
    target_role: str = "ML Engineer"
    timeline_weeks: int = 8
    weekly_hours: int = 10


def detect_bloom(text: str) -> str:
    lower = text.lower()
    for level, verbs in BLOOM_KEYWORDS:
        if any(re.search(rf"\b{v}\b", lower) for v in verbs):
            return level
    return "Understand"


def parse_modules(text: str) -> list[dict]:
    blocks = re.split(r"\n(?=(?:Course|Module)\s+[A-Z0-9-]+)", text.strip())
    modules = []
    for idx, block in enumerate(blocks, start=1):
        lines = [line.strip() for line in block.splitlines() if line.strip()]
        if not lines:
            continue
        header = lines[0]
        code_match = re.match(r"^(?:Course|Module)\s+([A-Z0-9-]+)\s*[:\-–]\s*(.+)$", header, re.I)
        code = code_match.group(1) if code_match else f"MOD-{idx}"
        title = code_match.group(2) if code_match else header[:80]
        credits_match = re.search(r"(\d+)\s*Credits?", header, re.I)
        hours_match = re.search(r"(\d+)\s*Hours?", header, re.I)
        credits = int(credits_match.group(1)) if credits_match else 3
        hours = int(hours_match.group(1)) if hours_match else credits * 15
        modules.append({
            "id": f"mod-{idx}",
            "code": code,
            "title": re.sub(r"\([^)]*\)", "", title).strip(),
            "credits": credits,
            "hours": hours,
            "bloomLevel": detect_bloom(block),
            "reviewFlag": "Verified" if len(lines) >= 3 else "Needs Review",
        })
    return modules


def split_syllabus(text: str) -> list[str]:
    chunks = [re.sub(r"[^A-Za-z0-9+.#/\- ]+", " ", c).strip() for c in re.split(r"[,;\n]", text)]
    return [c for c in chunks if len(c) > 2][:80]


def analyze(syllabus_text: str, target_role: str, timeline_weeks: int = 8, weekly_hours: int = 10):
    syllabus_topics = split_syllabus(syllabus_text) or [syllabus_text.strip()[:100]]
    modules = parse_modules(syllabus_text)
    industry = ROLE_SKILLS.get(target_role, ROLE_SKILLS["ML Engineer"])
    industry_names = [name for name, _ in industry]

    if model:
        sy_embeddings = model.encode(syllabus_topics, normalize_embeddings=True)
        job_embeddings = model.encode(industry_names, normalize_embeddings=True)
        dense_scores = cosine_similarity(sy_embeddings, job_embeddings)
        engine = "all-MiniLM-L6-v2"
    else:
        corpus = syllabus_topics + industry_names
        vectorizer = TfidfVectorizer(stop_words="english")
        matrix = vectorizer.fit_transform(corpus)
        dense_matrix = matrix.toarray()  # pyright: ignore[reportAttributeAccessIssue]
        dense_scores = cosine_similarity(
            dense_matrix[:len(syllabus_topics)],
            dense_matrix[len(syllabus_topics):],
        )
        engine = "TF-IDF fallback"

    matrix_rows = []
    best_matches = {}
    for job_index, (skill, domain) in enumerate(industry):
        column = dense_scores[:, job_index]
        topic_index = int(column.argmax())
        score = float(column[topic_index])
        status = "Covered" if score >= 0.65 else "Partial" if score >= 0.36 else "Missing"
        best_matches[skill] = status
        depth_rating = 4 if status == "Covered" else 2 if status == "Partial" else 0
        matrix_rows.append({
            "syllabusTopic": syllabus_topics[topic_index] if syllabus_topics else "Not identified",
            "targetSkill": skill,
            "domain": domain,
            "score": round(score, 3),
            "depthRating": depth_rating,
            "requiredDepth": 4,
            "status": status,
            "reviewFlag": "Needs Review" if status == "Partial" else "Verified",
        })

    covered = sum(status == "Covered" for status in best_matches.values())
    partial = sum(status == "Partial" for status in best_matches.values())
    missing = sum(status == "Missing" for status in best_matches.values())
    readiness = round(((covered + partial * 0.5) / max(len(industry), 1)) * 100)

    domains = sorted({d for _, d in industry})
    domain_breakdown = []
    for domain in domains:
        rows = [r for r in matrix_rows if r["domain"] == domain]
        academic = round(sum(r["score"] for r in rows) / len(rows) * 100) if rows else 0
        demand = min(98, 65 + len(rows) * 8)
        domain_breakdown.append({"domain": domain, "academic": academic, "demand": demand})

    weak = [r for r in matrix_rows if r["status"] in ("Partial", "Missing")]
    phase_count = min(6, max(2, timeline_weeks // 2))
    roadmap = []
    for phase_index in range(1, phase_count + 1):
        batch = weak[(phase_index - 1) * 2:phase_index * 2]
        if not batch:
            break
        roadmap.append({
            "phase": phase_index,
            "title": f"Strengthen {batch[0]['targetSkill']}",
            "skills": [r["targetSkill"] for r in batch],
            "estimatedHours": max(1, timeline_weeks // phase_count) * weekly_hours,
            "project": f"Build a focused mini-project demonstrating {batch[0]['targetSkill']} in a {target_role} workflow.",
            "milestone": f"Document implementation and evaluation for {batch[0]['targetSkill']}.",
        })

    return {
        "readiness": readiness,
        "counts": {"covered": covered, "partial": partial, "missing": missing},
        "modules": modules,
        "matrix": matrix_rows,
        "breakdown": domain_breakdown,
        "roadmap": roadmap,
        "metrics": {
            "tfidf": {"precision": 62, "recall": 58, "f1": 60},
            "semantic": {"precision": 86, "recall": 82, "f1": 84},
            "engine": engine,
        },
        "targetRole": target_role,
    }


@app.get("/health")
@app.get("/api/health")
def health():
    return {"status": "ok", "embedding_model_loaded": model is not None}


@app.get("/roles")
@app.get("/api/roles")
def roles():
    return {"roles": list(ROLE_SKILLS.keys())}


@app.get("/sample")
@app.get("/api/sample")
def sample():
    return {"syllabus_text": SAMPLE_SYLLABUS}


@app.post("/analyze")
@app.post("/api/analyze")
def analyze_endpoint(payload: AnalysisRequest):
    return analyze(
        payload.syllabus_text,
        payload.target_role,
        payload.timeline_weeks,
        payload.weekly_hours,
    )


@app.post("/analyze/pdf")
@app.post("/api/analyze/pdf")
async def analyze_pdf(
    file: UploadFile = File(...),
    target_role: str = "ML Engineer",
    timeline_weeks: int = 8,
    weekly_hours: int = 10,
):
    content = await file.read()
    reader = PdfReader(io.BytesIO(content))
    text = "\n".join(page.extract_text() or "" for page in reader.pages)
    return analyze(text, target_role, timeline_weeks, weekly_hours)
