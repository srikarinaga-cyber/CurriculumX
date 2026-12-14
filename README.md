# CurriculumX

CurriculumX is an AI-powered academic syllabus analysis, skill-gap mapping, personalized career roadmap, and research benchmark curation platform built with Next.js, TypeScript, Tailwind CSS, Recharts, `unpdf`, and an optional FastAPI semantic backend.

## Core Capabilities

1. **Syllabus PDF Ingestion & Structured Parsing** (`/api/parse-pdf`, `lib/syllabusParser.ts`): Upload academic syllabus PDFs or paste course text (with 1-click sample syllabi) to extract course modules, credits/hours, units, learning outcomes, prerequisites, Bloom's taxonomy levels, and skill tags.
2. **Interactive Skill-Gap Mapping** (`/api/analyze`, `lib/skillGapEngine.ts`): Compare parsed syllabi against industry roles (`ML Engineer`, `AI Research Engineer`, `Full-Stack AI Developer`, `Data Scientist`), graduate study tracks (`Graduate AI/ML Study Track`), or a **Custom Target Role** with Covered, Partial, and Skill Gap depth ratings.
3. **Personalized Career & Learning Roadmap** (`/roadmap`, `lib/roadmapGenerator.ts`): Configure target goal, timeline (`4`, `8`, `12`, `24` weeks), and weekly hours (`5`–`20` hrs/wk) to generate concrete study topics, hands-on mini-projects, deliverables, and milestone checkpoints.
4. **Annotation & Research Benchmark Export** (`/benchmarks`, `lib/benchmarkExporter.ts`): Refine extracted Bloom levels, skill statuses, depth ratings, and review flags (`Verified`, `Needs Review`, `Flagged`), preview the output, and export structured **JSON** or **CSV** datasets.

## Run Locally

Frontend (includes built-in PDF extraction & analysis API routes):

```bash
cd frontend
npm install
npm run dev
```

Optional FastAPI Backend:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Open `http://localhost:3000`.

## Live Demo

https://curriculumx.vercel.app
