import { SampleSyllabus, TargetTrack } from "./types";

export const SAMPLE_SYLLABI: SampleSyllabus[] = [
  {
    id: "bsc-ai-ml",
    title: "B.Sc. AI & Machine Learning",
    subtitle: "Full structured 6-course curriculum with units, credits & outcomes",
    program: "B.Sc. Artificial Intelligence and Machine Learning",
    text: `Program: B.Sc. Artificial Intelligence and Machine Learning

Course CS101: Programming & Data Structures (4 Credits, 60 Hours)
Prerequisites: High School Mathematics
Units:
- Unit 1: Python Fundamentals, Control Flow, OOP, Functional Patterns
- Unit 2: C++ Memory Management, Pointers, Templates
- Unit 3: Linear & Non-linear Data Structures, Trees, Graphs, Dynamic Programming
Learning Outcomes:
- CO1: Implement clean, modular Python and C++ programs for algorithmic problem solving.
- CO2: Analyze time and space complexity of graph and tree algorithms.

Course MA102: Mathematical Foundations for AI (4 Credits, 60 Hours)
Prerequisites: Calculus Basics
Units:
- Unit 1: Linear Algebra, Vector Spaces, Eigenvalues, SVD, Matrix Decomposition
- Unit 2: Multivariable Calculus, Gradients, Jacobians, Convex Optimization
- Unit 3: Probability Distributions, Bayes Theorem, Hypothesis Testing, Inferential Statistics
Learning Outcomes:
- CO1: Apply matrix factorization and gradient-based optimization to machine learning objectives.
- CO2: Evaluate statistical significance and probabilistic uncertainty in empirical datasets.

Course CS204: Database Systems & Data Engineering (3 Credits, 45 Hours)
Prerequisites: CS101 Programming & Data Structures
Units:
- Unit 1: Relational Algebra, SQL Query Optimization, Indexing, Normalization
- Unit 2: NoSQL Document Stores, ETL Pipelines, Data Warehousing Concepts
- Unit 3: Data Visualization with Matplotlib, Seaborn, and Exploratory Dashboards
Learning Outcomes:
- CO1: Design normalized relational schemas and write analytical SQL queries.
- CO2: Build exploratory data preprocessing and visualization workflows using Pandas and NumPy.

Course AI301: Machine Learning & Pattern Recognition (4 Credits, 60 Hours)
Prerequisites: CS101, MA102
Units:
- Unit 1: Supervised Learning, Regression, SVM, Decision Trees, Ensemble Methods with Scikit-Learn
- Unit 2: Unsupervised Learning, K-Means, PCA, Density Clustering, Anomaly Detection
- Unit 3: Cross-Validation, ROC-AUC, Precision-Recall, Bias-Variance Tradeoff
Learning Outcomes:
- CO1: Train, tune, and evaluate classical machine learning models using Scikit-Learn.
- CO2: Compare model generalization and diagnose overfitting across validation splits.

Course AI305: Deep Learning, Vision & NLP (4 Credits, 60 Hours)
Prerequisites: AI301 Machine Learning
Units:
- Unit 1: Multilayer Perceptrons, Backpropagation, Regularization in TensorFlow and Keras
- Unit 2: Convolutional Neural Networks, Object Detection, Image Classification
- Unit 3: Sequence Models, Word Embeddings, Introduction to Attention and NLP
Learning Outcomes:
- CO1: Construct and train neural networks for image classification and text tasks.
- CO2: Explain attention mechanisms and transfer learning for vision and NLP workloads.

Course CS310: Software Engineering & Research Methodology (3 Credits, 45 Hours)
Prerequisites: CS204
Units:
- Unit 1: Software Development Lifecycle, Git Version Control, Agile Modeling
- Unit 2: Unit Testing, REST API Basics, Operating Systems & Computer Networks Overview
- Unit 3: Academic Literature Review, Experimental Ethics, Mini Capstone Project
Learning Outcomes:
- CO1: Design a collaborative software engineering project with version control and documentation.
- CO2: Formulate research hypotheses and present reproducible experimental findings.`,
  },
  {
    id: "btech-cse",
    title: "B.Tech. Computer Science (CSE)",
    subtitle: "Systems-heavy CS degree with lighter modern AI & MLOps",
    program: "B.Tech. Computer Science and Engineering",
    text: `Program: B.Tech. Computer Science and Engineering

Course CS201: Data Structures & Algorithms (4 Credits, 60 Hours)
Prerequisites: Programming in C and Python
Units:
- Unit 1: Asymptotic Analysis, Recursion, Sorting, Searching
- Unit 2: AVL Trees, Heaps, Hash Tables, Shortest Path & MST Algorithms
Learning Outcomes:
- CO1: Design and analyze efficient algorithms for graph and combinatorial problems.

Course CS205: Operating Systems & Computer Networks (4 Credits, 60 Hours)
Prerequisites: Computer Organization
Units:
- Unit 1: Process Scheduling, Deadlocks, Virtual Memory, File Systems, Linux Shell
- Unit 2: TCP/IP Stack, HTTP/REST Protocols, Sockets, Network Security Basics
Learning Outcomes:
- CO1: Analyze concurrency, scheduling, and network communication bottlenecks.

Course CS301: Database Management Systems (3 Credits, 45 Hours)
Prerequisites: CS201
Units:
- Unit 1: ER Modeling, Relational Databases, SQL Joins, Transactions, ACID
- Unit 2: Query Processing, Concurrency Control, Distributed Databases
Learning Outcomes:
- CO1: Build transactional SQL databases and optimize query execution plans.

Course CS304: Web & Software Engineering (4 Credits, 55 Hours)
Prerequisites: CS201, CS301
Units:
- Unit 1: JavaScript, HTML/CSS, React Component Architecture, REST APIs
- Unit 2: Software Testing, UML Design, Git Workflows, Microservices Introduction
Learning Outcomes:
- CO1: Create full-stack web applications with modular frontends and REST backends.

Course CS401: Artificial Intelligence & Data Mining (3 Credits, 45 Hours)
Prerequisites: Discrete Mathematics, Probability
Units:
- Unit 1: Heuristic Search, Knowledge Representation, Bayesian Reasoning
- Unit 2: Decision Trees, Clustering, Association Rules, Intro to Machine Learning
Learning Outcomes:
- CO1: Apply search and foundational machine learning techniques to structured datasets.`,
  },
  {
    id: "grad-ai-cert",
    title: "Applied AI & Data Certificate",
    subtitle: "Compact industry-oriented syllabus for rapid evaluation",
    program: "Graduate Applied AI & Data Analytics Certificate",
    text: `Program: Graduate Applied AI & Data Analytics Certificate

Course AI501: Python, Data Manipulation & Statistics (3 Credits, 40 Hours)
Prerequisites: Basic Programming
Units:
- Unit 1: Python, NumPy, Pandas, Exploratory Data Analysis
- Unit 2: Probability, Confidence Intervals, A/B Testing, Regression Modeling
Learning Outcomes:
- CO1: Analyze empirical datasets and validate product hypotheses using statistical tests.

Course AI502: Applied Machine Learning & Deep Learning (4 Credits, 50 Hours)
Prerequisites: AI501
Units:
- Unit 1: Scikit-Learn Pipelines, Gradient Boosting, Feature Engineering
- Unit 2: PyTorch Neural Networks, CNNs, Transfer Learning, Experiment Tracking
Learning Outcomes:
- CO1: Build and evaluate end-to-end PyTorch and Scikit-Learn modeling pipelines.

Course AI503: Large Language Models & Production APIs (3 Credits, 40 Hours)
Prerequisites: AI502
Units:
- Unit 1: Transformers, Hugging Face, Sentence Embeddings, RAG Architecture
- Unit 2: FastAPI Inference Endpoints, Docker Containers, Prompt Evaluation
Learning Outcomes:
- CO1: Deploy retrieval-augmented generation services using FastAPI and Docker.`,
  },
];

export const TARGET_TRACKS: TargetTrack[] = [
  {
    id: "ml-engineer",
    name: "ML Engineer",
    category: "Industry Role",
    description:
      "Production machine learning systems, model training pipelines, API serving, and MLOps reliability.",
    requiredSkills: [
      {
        id: "ml-python",
        skill: "Python Software Engineering",
        domain: "Programming & CS",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["python", "oop", "data structures", "algorithms", "software engineering", "git"],
        bloomTarget: "Apply",
      },
      {
        id: "ml-math",
        skill: "Linear Algebra & Statistics",
        domain: "Research & Math",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["linear algebra", "statistics", "probability", "eigenvalues", "calculus", "bayes", "optimization"],
        bloomTarget: "Apply",
      },
      {
        id: "ml-classical",
        skill: "Scikit-Learn & Classical ML",
        domain: "Core AI/ML",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["machine learning", "scikit-learn", "supervised", "unsupervised", "regression", "svm", "ensemble", "clustering"],
        bloomTarget: "Apply",
      },
      {
        id: "ml-dl",
        skill: "Deep Learning (PyTorch / TensorFlow)",
        domain: "Core AI/ML",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["deep learning", "pytorch", "tensorflow", "keras", "neural networks", "backpropagation", "cnn"],
        bloomTarget: "Create",
      },
      {
        id: "ml-eval",
        skill: "Model Evaluation & Feature Engineering",
        domain: "Core AI/ML",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["cross-validation", "roc-auc", "precision-recall", "bias-variance", "feature engineering", "evaluation"],
        bloomTarget: "Evaluate",
      },
      {
        id: "ml-sql",
        skill: "SQL & Data Pipelines",
        domain: "Data & Engineering",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["sql", "database", "etl", "data warehousing", "pandas", "numpy", "data mining"],
        bloomTarget: "Apply",
      },
      {
        id: "ml-fastapi",
        skill: "FastAPI & Model Serving APIs",
        domain: "MLOps & Cloud",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["fastapi", "rest api", "inference", "api", "microservices", "serving"],
        bloomTarget: "Create",
      },
      {
        id: "ml-docker",
        skill: "Docker & Containerization",
        domain: "MLOps & Cloud",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["docker", "container", "kubernetes", "containerization"],
        bloomTarget: "Apply",
      },
      {
        id: "ml-cicd",
        skill: "CI/CD & Experiment Tracking",
        domain: "MLOps & Cloud",
        requiredDepth: 3,
        priority: "Recommended",
        keywords: ["ci/cd", "mlflow", "wandb", "experiment tracking", "monitoring", "unit testing", "mlops"],
        bloomTarget: "Evaluate",
      },
      {
        id: "ml-cloud",
        skill: "Cloud Deployment & Scaling",
        domain: "MLOps & Cloud",
        requiredDepth: 3,
        priority: "Recommended",
        keywords: ["cloud", "aws", "gcp", "azure", "deployment", "kubernetes", "serverless"],
        bloomTarget: "Apply",
      },
      {
        id: "ml-rag",
        skill: "Vector Databases & Applied NLP",
        domain: "Core AI/ML",
        requiredDepth: 3,
        priority: "Advanced",
        keywords: ["nlp", "embeddings", "vector database", "rag", "transformers", "hugging face"],
        bloomTarget: "Apply",
      },
    ],
  },
  {
    id: "ai-research-engineer",
    name: "AI Research Engineer",
    category: "Industry Role",
    description:
      "Frontier neural architectures, transformer internals, large-scale training, and rigorous empirical benchmarking.",
    requiredSkills: [
      {
        id: "res-math",
        skill: "Matrix Calculus & Optimization",
        domain: "Research & Math",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["linear algebra", "calculus", "jacobians", "convex optimization", "gradients", "svd", "matrix"],
        bloomTarget: "Analyze",
      },
      {
        id: "res-stats",
        skill: "Statistical Learning Theory",
        domain: "Research & Math",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["probability", "statistics", "bayes", "hypothesis testing", "bias-variance", "statistical"],
        bloomTarget: "Evaluate",
      },
      {
        id: "res-pytorch",
        skill: "PyTorch & Custom Neural Modules",
        domain: "Core AI/ML",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["pytorch", "deep learning", "neural networks", "backpropagation", "tensorflow", "autograd"],
        bloomTarget: "Create",
      },
      {
        id: "res-transformers",
        skill: "Transformers & Attention Internals",
        domain: "Core AI/ML",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["transformers", "attention", "nlp", "sequence models", "bert", "llm"],
        bloomTarget: "Create",
      },
      {
        id: "res-finetune",
        skill: "LLM Fine-Tuning & Alignment (LoRA/RLHF)",
        domain: "Core AI/ML",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["fine-tuning", "lora", "rlhf", "alignment", "llm", "hugging face", "transfer learning"],
        bloomTarget: "Create",
      },
      {
        id: "res-distributed",
        skill: "Distributed Training & GPU Systems",
        domain: "MLOps & Cloud",
        requiredDepth: 4,
        priority: "Recommended",
        keywords: ["distributed", "gpu", "cuda", "ddp", "fsdp", "operating systems", "c++"],
        bloomTarget: "Analyze",
      },
      {
        id: "res-repro",
        skill: "Experimental Design & Reproducibility",
        domain: "Research & Math",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["research methodology", "reproducible", "literature review", "experiment", "ablation", "ethics"],
        bloomTarget: "Evaluate",
      },
      {
        id: "res-algo",
        skill: "Algorithms & Systems Programming",
        domain: "Programming & CS",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["algorithms", "data structures", "python", "c++", "complexity", "dynamic programming"],
        bloomTarget: "Analyze",
      },
      {
        id: "res-eval",
        skill: "Benchmark Harnesses & Eval Metrics",
        domain: "Core AI/ML",
        requiredDepth: 4,
        priority: "Recommended",
        keywords: ["evaluation", "precision-recall", "roc-auc", "benchmark", "cross-validation", "prompt evaluation"],
        bloomTarget: "Evaluate",
      },
      {
        id: "res-vision",
        skill: "Multimodal & Computer Vision Models",
        domain: "Core AI/ML",
        requiredDepth: 3,
        priority: "Advanced",
        keywords: ["computer vision", "cnn", "object detection", "image classification", "diffusion", "multimodal"],
        bloomTarget: "Apply",
      },
    ],
  },
  {
    id: "fullstack-ai-dev",
    name: "Full-Stack AI Developer",
    category: "Industry Role",
    description:
      "End-to-end AI product engineering combining modern React/Next.js interfaces, streaming APIs, and RAG orchestration.",
    requiredSkills: [
      {
        id: "fs-ts",
        skill: "TypeScript, React & Next.js",
        domain: "Programming & CS",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["javascript", "typescript", "react", "next.js", "html", "css", "frontend"],
        bloomTarget: "Create",
      },
      {
        id: "fs-python",
        skill: "Python & FastAPI / Node Backends",
        domain: "Programming & CS",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["python", "fastapi", "node", "rest api", "backend", "microservices"],
        bloomTarget: "Create",
      },
      {
        id: "fs-rag",
        skill: "RAG Architecture & Embeddings",
        domain: "Core AI/ML",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["rag", "embeddings", "sentence embeddings", "retrieval", "nlp", "transformers"],
        bloomTarget: "Create",
      },
      {
        id: "fs-vectordb",
        skill: "Vector & Relational Databases",
        domain: "Data & Engineering",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["vector database", "sql", "nosql", "database", "indexing", "pgvector", "pinecone"],
        bloomTarget: "Apply",
      },
      {
        id: "fs-agents",
        skill: "LLM Tool Calling & Agent Workflows",
        domain: "Core AI/ML",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["llm", "agents", "tool calling", "orchestration", "hugging face", "ai"],
        bloomTarget: "Create",
      },
      {
        id: "fs-evals",
        skill: "Prompt Engineering & LLM Evals",
        domain: "Core AI/ML",
        requiredDepth: 4,
        priority: "Recommended",
        keywords: ["prompt evaluation", "evaluation", "testing", "precision-recall", "hallucination"],
        bloomTarget: "Evaluate",
      },
      {
        id: "fs-docker",
        skill: "Docker & Cloud Deployment",
        domain: "MLOps & Cloud",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["docker", "cloud", "vercel", "deployment", "container", "linux"],
        bloomTarget: "Apply",
      },
      {
        id: "fs-testing",
        skill: "Automated Testing, Git & CI/CD",
        domain: "MLOps & Cloud",
        requiredDepth: 4,
        priority: "Recommended",
        keywords: ["unit testing", "software testing", "git", "ci/cd", "agile", "software engineering"],
        bloomTarget: "Apply",
      },
      {
        id: "fs-security",
        skill: "API Auth, Streaming & Networking",
        domain: "Programming & CS",
        requiredDepth: 3,
        priority: "Recommended",
        keywords: ["http", "tcp/ip", "security", "computer networks", "sockets", "auth"],
        bloomTarget: "Apply",
      },
    ],
  },
  {
    id: "data-scientist",
    name: "Data Scientist",
    category: "Industry Role",
    description:
      "Statistical inference, experimentation, SQL analytics, predictive modeling, and stakeholder storytelling.",
    requiredSkills: [
      {
        id: "ds-python",
        skill: "Python (Pandas & NumPy)",
        domain: "Programming & CS",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["python", "pandas", "numpy", "data preprocessing", "eda"],
        bloomTarget: "Apply",
      },
      {
        id: "ds-stats",
        skill: "Probability & Inferential Statistics",
        domain: "Research & Math",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["probability", "statistics", "hypothesis testing", "bayes", "confidence intervals", "inferential"],
        bloomTarget: "Evaluate",
      },
      {
        id: "ds-sql",
        skill: "SQL & Analytical Warehousing",
        domain: "Data & Engineering",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["sql", "database", "relational", "data warehousing", "etl", "joins"],
        bloomTarget: "Apply",
      },
      {
        id: "ds-viz",
        skill: "Data Visualization & Dashboards",
        domain: "Data & Engineering",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["visualization", "matplotlib", "seaborn", "tableau", "dashboards", "exploratory"],
        bloomTarget: "Create",
      },
      {
        id: "ds-ml",
        skill: "Classical ML & Predictive Modeling",
        domain: "Core AI/ML",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["machine learning", "scikit-learn", "regression", "gradient boosting", "clustering", "data mining"],
        bloomTarget: "Apply",
      },
      {
        id: "ds-ab",
        skill: "A/B Testing & Causal Inference",
        domain: "Research & Math",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["a/b testing", "experiment", "hypothesis", "causal", "product hypotheses"],
        bloomTarget: "Evaluate",
      },
      {
        id: "ds-feat",
        skill: "Feature Engineering & Validation",
        domain: "Core AI/ML",
        requiredDepth: 4,
        priority: "Recommended",
        keywords: ["feature engineering", "cross-validation", "roc-auc", "precision-recall"],
        bloomTarget: "Analyze",
      },
      {
        id: "ds-bigdata",
        skill: "Distributed Data Processing (Spark)",
        domain: "Data & Engineering",
        requiredDepth: 3,
        priority: "Advanced",
        keywords: ["spark", "distributed", "big data", "nosql", "streaming"],
        bloomTarget: "Apply",
      },
    ],
  },
  {
    id: "grad-ai-ml-track",
    name: "Graduate AI/ML Study Track",
    category: "Graduate Track",
    description:
      "M.S. / Ph.D. readiness benchmark covering theoretical math, algorithms, core ML/DL, and scientific research.",
    requiredSkills: [
      {
        id: "gr-linalg",
        skill: "Linear Algebra & Matrix Decomposition",
        domain: "Research & Math",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["linear algebra", "vector spaces", "eigenvalues", "svd", "matrix"],
        bloomTarget: "Analyze",
      },
      {
        id: "gr-calc",
        skill: "Multivariable Calculus & Convex Optimization",
        domain: "Research & Math",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["calculus", "gradients", "jacobians", "convex optimization", "optimization"],
        bloomTarget: "Analyze",
      },
      {
        id: "gr-prob",
        skill: "Probability & Mathematical Statistics",
        domain: "Research & Math",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["probability", "statistics", "bayes", "distributions", "hypothesis testing"],
        bloomTarget: "Evaluate",
      },
      {
        id: "gr-algo",
        skill: "Algorithms & Computational Complexity",
        domain: "Programming & CS",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["algorithms", "data structures", "dynamic programming", "complexity", "graphs"],
        bloomTarget: "Analyze",
      },
      {
        id: "gr-ml",
        skill: "Statistical Machine Learning",
        domain: "Core AI/ML",
        requiredDepth: 5,
        priority: "Core",
        keywords: ["machine learning", "supervised", "unsupervised", "svm", "bias-variance", "pattern recognition"],
        bloomTarget: "Evaluate",
      },
      {
        id: "gr-dl",
        skill: "Deep Learning & Representation Learning",
        domain: "Core AI/ML",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["deep learning", "neural networks", "backpropagation", "cnn", "pytorch", "tensorflow"],
        bloomTarget: "Create",
      },
      {
        id: "gr-nlp",
        skill: "NLP, Attention & Foundation Models",
        domain: "Core AI/ML",
        requiredDepth: 4,
        priority: "Recommended",
        keywords: ["nlp", "attention", "transformers", "word embeddings", "llm"],
        bloomTarget: "Analyze",
      },
      {
        id: "gr-cv",
        skill: "Computer Vision & Perception",
        domain: "Core AI/ML",
        requiredDepth: 3,
        priority: "Recommended",
        keywords: ["computer vision", "object detection", "image classification", "cnn"],
        bloomTarget: "Apply",
      },
      {
        id: "gr-research",
        skill: "Scientific Research Methodology & Ethics",
        domain: "Research & Math",
        requiredDepth: 4,
        priority: "Core",
        keywords: ["research methodology", "literature review", "ethics", "reproducible", "capstone"],
        bloomTarget: "Evaluate",
      },
    ],
  },
];
