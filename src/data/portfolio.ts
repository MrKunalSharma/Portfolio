export const projects = [
  {
    id: 1,
    title: "Enterprise RAG Knowledge Assistant",
    description: "AI-powered document search with <500ms latency",
    tech: ["FastAPI", "ChromaDB", "Ollama", "PostgreSQL"],
    impact: "276x performance improvement, 90% time reduction",
    github: "https://github.com/MrKunalSharma/enterprise-rag-system.git",
    metrics: { latency: "500ms", users: "100+", improvement: "276x" }
  },
  {
    id: 2,
    title: "LLM Fine-Tuning Framework",
    description: "Parameter-efficient fine-tuning with 75% memory reduction",
    tech: ["Transformers", "PEFT", "Kubernetes", "FastAPI"],
    impact: "98% harmful content filtering, 80% faster training",
    github: "https://github.com/MrKunalSharma/LLM-FineTuning-Framework",
    demo: "https://llm-finetuning-framework-scsk4nhvr2v8g6x8m3p8nj.streamlit.app/",
    metrics: { memory: "-75%", accuracy: "98%", training: "-80%" }
  },
  {
    id: 3,
    title: "Real-time Fraud Detection MLOps",
    description: "ML pipeline with 99.95% fraud detection accuracy",
    tech: ["Docker", "Prometheus", "Scikit-learn", "FastAPI"],
    impact: "Prevented $2.5M losses, 98ms latency",
    github: "https://github.com/MrKunalSharma/fraud-detection-mlops.git",
    demo: "https://fraud-detection-mlops-msnfh7adt5ykkr6yzbmhyv.streamlit.app/",
    metrics: { accuracy: "99.95%", latency: "98ms", saved: "$2.5M" }
  }
];

export const skills = {
  languages: ["Python", "C++", "JavaScript", "TypeScript", "SQL"],
  ml: ["TensorFlow", "PyTorch", "Scikit-learn", "Computer Vision", "NLP"],
  tools: ["Docker", "Kubernetes", "FastAPI", "LangChain", "Ollama"],
  dsa: ["LeetCode 1849", "300+ Problems", "Top 5%"]
};
