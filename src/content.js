/* Portfolio content: projects, experience, skills, and copy. */

export const NAV_LINKS = [
  { label: "Experience", id: "experience" },
  { label: "Projects", id: "projects" },
  { label: "Stack", id: "stack" },
  { label: "Certifications", id: "certs" },
  { label: "Contact", id: "contact" },
  { label: "Blog", id: "blog", href: "/blog.html", external: true },
];

export const SECTION_SPY = ["hero", "experience", "projects", "stack", "certs", "contact"];

export const SKILL_GROUPS = [
  {
    label: "Generative AI & LLMs",
    skills: ["RAG", "LangChain", "Agentic AI", "Prompt Engineering", "LLM Integration", "Ollama"],
  },
  {
    label: "Programming Languages",
    skills: ["Python", "JavaScript"],
  },
  {
    label: "Frameworks & Libraries",
    skills: ["FastAPI", "Streamlit", "OpenCV", "NumPy", "scikit-learn", "Pydantic"],
  },
  {
    label: "AI & Developer Tools",
    skills: ["Hermes", "Exa AI", "OpenCode", "Git", "VS Code", "Jupyter", "Obsidian", "Google Colab", "pytest", "Jira"],
  },
  {
    label: "Databases",
    skills: ["MySQL", "Qdrant", "PostgreSQL"],
  },
  {
    label: "Currently Exploring",
    skills: ["Databricks", "dbt", "Airflow", "Snowflake"],
  },
];

export const EXPERIENCE = [
  {
    role: "Backend AI Engineer Intern",
    company: "FlyRank AI",
    period: "July 2026 – Oct 2026",
    points: [
      "Developed LLM-powered content generation and semantic ranking pipelines to improve content relevance at scale.",
      "Integrated embedding models with vector search to build semantic retrieval features across the platform.",
      "Contributed to prompt engineering workflows and output quality evaluation for production AI features.",
    ],
  },
  {
    role: "AI QA Intern",
    company: "SoFi AI Tech Solutions Inc.",
    period: "Apr 2026 – July 2026",
    points: [
      "Designed adversarial prompt test suites targeting hallucination, refusal, and instruction-following failure modes across conversational AI chatbots.",
      "Evaluated chatbot responses against adversarial prompts to label and track hallucination rates and response quality at scale.",
      "Partnered with ML teams to translate evaluation findings into concrete model behavior improvements, reducing error rates across key failure categories.",
    ],
  },
  {
    role: "AI Engineer Intern",
    company: "Lamina Studios",
    period: "Dec 2025 – Apr 2026",
    points: [
      "Built real-time YOLOv8 object detection pipelines with OpenCV, achieving production-ready inference speeds on GPU hardware.",
      "Trained XGBoost classification models on time-series datasets using scikit-learn; deployed predictions to cut manual review overhead.",
      "Automated model retraining and evaluation workflows, reducing iteration cycles from days to hours.",
    ],
  },
];

export const PROJECTS = [
  {
    slug: "powerlift",
    bookOrder: 1,
    title: "Powerlift: Precision Pose Estimation for Powerlifting Performance Metrics",
    type: "Computer Vision",
    year: "2025",
    status: "Best Thesis",
    featured: true,
    overview: [
      { label: "Input", title: "Phone camera", detail: "A squat, bench press, or deadlift rep." },
      { label: "Process", title: "Joint tracking", detail: "Filtered landmarks show how the lifter moves." },
      { label: "Output", title: "Per-rep score", detail: "The app records the score on-device." },
    ],
    definition: [
      "Powerlift uses a phone camera to track squat, bench press, and deadlift form.",
      "It analyzes movement on-device and records a score for each rep.",
    ],
    how: ["Camera frame", "YOLOv8 pose", "Kalman smoothing", "Landmark features", "SVM phase classifier", "Lift score + UI"],
    details: [
      "YOLOv8 locates the lifter’s joints in each camera frame.",
      "Kalman filtering smooths landmark jitter across frames before features are computed.",
      "An SVM uses movement features to classify lift phases.",
    ],
    metric: "Mobile application · Overall Best Thesis",
    caseStudy: "/work/powerlift.html",
    tags: ["Python", "YOLOv8", "Kalman Filtering", "SVM", "MoveNet"],
    img: "/POWER.png",
    logoWide: "/logos/powerlift-wide.webp",
    plate: "linear-gradient(135deg, #fcf9f5 0%, #f4eee5 100%)",
    link: "https://github.com/cdobby18/Powerlift",
  },
  {
    slug: "sunny",
    caseStudy: "/work/sunny.html",
    bookOrder: 3,
    title: "Sunny AI",
    type: "RAG-Built Mentor",
    private: true,
    year: "2026",
    status: "Prototype",
    overview: [
      { label: "Input", title: "Learner prompt", detail: "A question about an AI engineering lesson." },
      { label: "Process", title: "Lesson passages", detail: "Semantic search finds relevant teaching material." },
      { label: "Output", title: "Cited guidance", detail: "The learner can follow the answer back to the lesson." },
    ],
    definition: [
      "Sunny AI answers learners’ AI engineering questions using passages from their lessons.",
      "Learners can follow each citation back to the material.",
    ],
    how: ["Learner question", "Embed query", "Vector search", "Rerank", "LLM generate", "Grounded answer"],
    details: [
      "Qdrant stores chunked learning content; bge-small embeddings keep retrieval local and cheap.",
      "Every answer carries citations back to the lesson it came from.",
      "Progress is tracked per learner so the next question can build on the last.",
    ],
    metric: "React · Python · LLMs · RAG · LangChain",
    tags: ["React", "Python", "LLMs", "RAG", "FastAPI"],
    img: "/sunny.png",
    logo: "/logos/sunny.webp",
    link: "#contact",
  },
  {
    slug: "resolve",
    bookOrder: 2,
    title: "ReSOLVE: Customer Support Automation Platform",
    type: "Agentic AI",
    year: "2026",
    status: "Built",
    overview: [
      { label: "Input", title: "Support ticket", detail: "A customer describes an issue." },
      { label: "Process", title: "Ticket triage", detail: "Intent, priority, and sentiment guide routing." },
      { label: "Output", title: "Draft or handoff", detail: "A grounded reply is drafted or a person reviews the ticket." },
    ],
    definition: [
      "ReSOLVE sorts incoming support tickets and drafts replies from the knowledge base.",
      "When the evidence is weak, it routes the ticket to a person.",
    ],
    how: ["Ticket intake", "Guardrails", "Triage agent", "RAG draft", "Human decision"],
    details: [
      "Guardrails run before the model: schema checks, policy limits, and a deterministic fallback.",
      "Drafts cite retrieved knowledge-base passages; low confidence escalates instead of guessing.",
      "Postgres holds tickets and audit history; FAISS indexes the Markdown knowledge base.",
    ],
    metric: "FastAPI · RAG · Agents · Guardrails",
    caseStudy: "/work/resolve.html",
    tags: ["FastAPI", "React", "RAG", "LangChain", "PostgreSQL", "FAISS"],
    img: "/resolve.png",
    logo: "/logos/resolve.webp",
    link: "https://github.com/cdobby18/ReSOLVE",
  },
];

export const CERTIFICATIONS = [
  { name: "Introduction to Model Context Protocol", issuer: "Anthropic Education", date: "May 2026", url: "https://verify.skilljar.com/c/remzvordp5e7", image: "/MCP.png" },
  { name: "The AI Engineer Bootcamp", issuer: "Udemy", date: "Completed", url: "https://www.udemy.com/certificate/UC-ce6b30a4-237b-469c-9f60-0039ab82713f/", image: "/UDEMY.png" },
  { name: "IT Specialist — Python", issuer: "Certiport (Pearson VUE)", date: "Verified", url: "https://www.credly.com/badges/2d0c3b41-ee3f-4616-af62-2b3a55be3890/public_url", image: "https://images.credly.com/images/3c4602d8-832e-4a24-b42d-00359ce746f7/linkedin_thumb_ITS-Badges_Python_1200px.png" },
  { name: "Python Essentials 1", issuer: "Cisco (OpenEDG Python Institute)", date: "Verified", url: "https://www.credly.com/badges/c495ce54-6909-4812-bfee-6303486b3c9a/public_url", image: "https://images.credly.com/images/68c0b94d-f6ac-40b1-a0e0-921439eb092e/linkedin_thumb_image.png" },
  { name: "Artificial Intelligence Fundamentals", issuer: "IBM SkillsBuild", date: "Verified", url: "https://www.credly.com/badges/8ef3efc3-7e58-4ef2-b349-32f818814c5b/public_url", image: "https://images.credly.com/images/82b908e1-fdcd-4785-9d32-97f11ccbcf08/linkedin_thumb_image.png" },
  { name: "Introduction to Modern AI", issuer: "Cisco", date: "Verified", url: "https://www.credly.com/badges/fc10a9c7-172e-47b7-b817-f1116e8b9846/public_url", image: "https://images.credly.com/images/e2d12302-10f9-40d4-8ff1-066a7008b61d/linkedin_thumb_blob" },
];

export const HOW_I_WORK = [
  ["01", "Plan", "Define the problem, constraints, acceptance criteria, and risks. Choose direct execution for a small change or plan mode for a larger one."],
  ["02", "Build", "Implement in small, reviewable increments with AI, while reading the code and owning the design decisions."],
  ["03", "Verify", "Require meaningful tests, run the full toolchain, and review the diff locally and in a pull request."],
  ["04", "Iterate", "Bring in a fresh-context AI reviewer, send valid comments back, re-test, re-review, and merge only when every check passes."],
];

export const IDE_FILE = "refund-guard.js";
export const IDE_CMD = "node refund-guard.js";

export const IDE_DEFAULT_CODE = `const requests = [
  { plan: "pro",  days: 12 },
  { plan: "free", days: 3  },
  { plan: "team", days: 41 },
];

const guard = ({ plan, days }) => {
  if (!["pro", "team"].includes(plan)) {
    return "refuse: no billing relationship";
  }
  if (days > 30) return "escalate: outside refund window";
  return "allow: draft refund with citation";
};

for (const r of requests) console.log(guard(r));`;

export const IDE_DEFAULT_OUTPUT = [
  "allow: draft refund with citation",
  "refuse: no billing relationship",
  "escalate: outside refund window",
];

export const EMAIL = "carljoshuamcoloma@gmail.com";

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const GH_START = "2026-03-01";

/* What CJ is optimising for right now — shown as a strip in About. */
export const LOOKING_FOR = [
  { label: "Role", value: "AI automation · applied AI" },
  { label: "Start", value: "Immediate" },
  { label: "Setup", value: "Remote or hybrid" },
  { label: "Base", value: "Manila · PHT (UTC+8)" },
];
