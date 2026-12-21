/* Portfolio content: projects, experience, skills, and copy. */

export const NAV_LINKS = [
  { label: "Projects", id: "projects" },
  { label: "Experience", id: "experience" },
  { label: "Blog", id: "blog" },
  { label: "Skills", id: "stack" },
  { label: "Certifications", id: "certs" },
  { label: "Contact", id: "contact" },
];

// Newest first. The full articles live in public/blog.
export const POSTS = [
  {
    slug: "aidlc", title: "AIDLC: The Workflow at a Glance",
    summary: "How I plan, test, and review the code I write with AI.",
    date: "Nov 2026", minutes: 5, image: "/aiworkflow.png",
  },
  {
    slug: "the-gap-between-watching-and-building", title: "The Gap Between Watching and Building",
    summary: "What changed when I closed the tutorials and built my first AI workflow.",
    date: "Aug 2026", minutes: 1, image: "/build.jpeg",
  },
  {
    slug: "still-figuring-it-out", title: "Still Figuring It Out",
    summary: "How curiosity helped me find my way into AI engineering as a computer science student.",
    date: "Jun 2026", minutes: 1, image: "/pic2.webp",
  },
];

export const SKILL_GROUPS = [
  { label: "Generative AI & LLMs", skills: ["LangChain", "Ollama", "RAG", "Agentic AI", "Prompt Engineering", "LLM Integration"] },
  { label: "App development", skills: ["JavaScript", "React", "Streamlit", "Python", "FastAPI"] },
  { label: "Databases & vector search", skills: ["PostgreSQL", "MySQL", "Qdrant"] },
  { label: "Deployment", skills: ["Vercel", "Google Cloud (GCP)", "Docker"] },
  {
    label: "Developer tools",
    skills: ["Git", "GitHub", "Claude", "OpenCode", "Codex", "Jupyter", "Google Colab", "Obsidian", "VS Code", "Antigravity", "Jira"],
  },
  { label: "Currently exploring", skills: ["Databricks", "Airflow"] },
];

export const EXPERIENCE = [
  {
    role: "Backend AI Engineer Intern",
    company: "FlyRank AI",
    period: "Jul – Oct 2026",
    logo: "/logos/flyrank.svg",
    initials: "FR",
    technologies: ["LLMs", "Embeddings", "Vector search"],
    points: [
      "Developed LLM-powered content generation and semantic ranking pipelines to improve content relevance at scale.",
      "Integrated embedding models with vector search to build semantic retrieval features across the platform.",
      "Contributed to prompt engineering workflows and output quality evaluation for production AI features.",
    ],
  },
  {
    role: "AI QA Intern",
    company: "SoFi AI Tech Solutions Inc.",
    period: "Apr – Jul 2026",
    logo: "/logos/sofi.svg",
    initials: "SA",
    technologies: ["LLM evaluation", "Adversarial testing"],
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
    logo: "/logos/lamina.png",
    initials: "LS",
    technologies: ["YOLOv8", "OpenCV", "XGBoost"],
    points: [
      "Built real-time YOLOv8 object detection pipelines with OpenCV, achieving production-ready inference speeds on GPU hardware.",
      "Trained XGBoost classification models on time-series datasets using scikit-learn; deployed predictions to cut manual review overhead.",
      { text: "Automated model retraining and evaluation workflows, reducing iteration cycles ", outcome: "from days to hours" },
    ],
  },
];

export const PROJECTS = [
  {
    slug: "powerlift",
    description: "Powerlift helps lifters review squats, bench presses, and deadlifts using a phone camera. It tracks joint movement, classifies body positions, and shows a skeleton overlay and score for each rep. The video stays on the phone.",
    bookOrder: 1,
    title: "Powerlift: Precision Pose Estimation for Powerlifting Performance Metrics",
    type: "Computer Vision",
    year: "2025",
    status: "Best Thesis",
    featured: true,
    workflow: [
      { id: "detect", label: "YOLOv8", detail: "YOLOv8 locates the lifter in each video frame. The box shows the area used for pose estimation." },
      { id: "pose", label: "MoveNet", detail: "MoveNet identifies body landmarks such as the shoulders, elbows, hips and knees. The dots show the tracked joints." },
      { id: "filter", label: "Kalman filter", detail: "A Kalman filter smooths each joint’s path across frames. Compare the dashed measurements with the solid filtered path." },
      { id: "svm", label: "SVM", detail: "The support vector machine uses the stabilized pose to classify the lifter’s position as Good, Needs improvement, or Poor." },
      { id: "score", label: "Score", detail: "The app uses the position classifications to score the completed rep. The demo shows an illustrative score for each example." },
    ],
    metric: "Mobile application · Overall Best Thesis",
    caseStudy: "/work/powerlift.html",
    tags: ["Python", "YOLOv8", "MoveNet", "Kalman Filtering", "SVM"],
    img: "/POWER.png",
    logoWide: "/logos/powerlift-wide.webp",
    plate: "linear-gradient(135deg, #fcf9f5 0%, #f4eee5 100%)",
    link: "https://github.com/cdobby18/Powerlift",
  },
  {
    slug: "sunny",
    description: "Sunny AI helps students find answers in their course material, even when they use different words from the lesson. It ranks relevant passages, generates an answer, and includes citations so the student can check the explanation against the original text.",
    caseStudy: "/work/sunny.html",
    bookOrder: 3,
    title: "Sunny AI",
    type: "RAG-Built Mentor",
    private: true,
    year: "2026",
    status: "Prototype",
    workflow: [
      { id: "question", label: "Question", detail: "The learner asks a question in the React interface. FastAPI passes it to the retrieval pipeline." },
      { id: "embedding", label: "Embedding", detail: "A local bge-small model turns the question into a vector so it can be compared with previously embedded lesson passages." },
      { id: "search", label: "Qdrant search", detail: "Qdrant retrieves lesson passages close to the question’s vector, even when the learner uses different wording." },
      { id: "rank", label: "Reranking", detail: "The reranker compares the question with each candidate passage and selects the most relevant evidence for the model." },
      { id: "generate", label: "Generation", detail: "LangChain gives the language model the question and selected passages to compose an answer grounded in the lesson." },
      { id: "cite", label: "Cited answer", detail: "The learner can follow each citation back to the source passage. Sunny tracks progress for future questions." },
    ],
    metric: "React · Python · LLMs · RAG · LangChain",
    tags: ["React", "Python", "LLMs", "RAG", "FastAPI"],
    img: "/sunny.png",
    logo: "/logos/sunny.webp",
    link: "#contact",
  },
  {
    slug: "resolve",
    description: "ReSOLVE sorts incoming support tickets by intent, urgency, and sentiment. It drafts replies using the team’s knowledge base and flags sensitive cases or weak evidence for escalation. A support agent checks the sources and decides what to send.",
    bookOrder: 2,
    title: "ReSOLVE: Customer Support Automation Platform",
    type: "Agentic AI",
    year: "2026",
    status: "Built",
    workflow: [
      { id: "intake", label: "Ticket intake", detail: "FastAPI accepts a ticket from the app or a signed webhook. It checks for duplicate deliveries before saving the ticket in PostgreSQL." },
      { id: "guardrails", label: "Guardrails", detail: "Input checks validate the ticket and apply policy limits before the model sees it. The system also checks generated drafts before review." },
      { id: "triage", label: "Triage agent", detail: "The agent labels intent, urgency, and sentiment. If the model is unavailable, rules supply the same fields so routing can continue." },
      { id: "search", label: "FAISS search", detail: "FAISS retrieves matching passages from the support team’s Markdown knowledge base. These passages supply the evidence for a reply." },
      { id: "draft", label: "Reply draft", detail: "The language model drafts a response with citations and a confidence score. Weak evidence or a sensitive issue triggers escalation." },
      { id: "review", label: "Human review", detail: "A support agent checks the draft and its sources, then edits, sends, or escalates the ticket. PostgreSQL keeps the audit history." },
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
  { name: "Introduction to Model Context Protocol", issuer: "Anthropic Education", format: "certificate", date: "May 2026", url: "https://verify.skilljar.com/c/remzvordp5e7", image: "/MCP.png" },
  { name: "The AI Engineer Bootcamp", issuer: "Udemy", format: "certificate", url: "https://www.udemy.com/certificate/UC-ce6b30a4-237b-469c-9f60-0039ab82713f/", image: "/UDEMY.png" },
  { name: "IT Specialist — Python", issuer: "Certiport (Pearson VUE)", format: "badge", url: "https://www.credly.com/badges/2d0c3b41-ee3f-4616-af62-2b3a55be3890/public_url", image: "/badges/it-specialist-python.png" },
  { name: "Python Essentials 1", issuer: "Cisco (OpenEDG Python Institute)", format: "badge", url: "https://www.credly.com/badges/c495ce54-6909-4812-bfee-6303486b3c9a/public_url", image: "/badges/python-essentials.png" },
  { name: "Artificial Intelligence Fundamentals", issuer: "IBM SkillsBuild", format: "badge", url: "https://www.credly.com/badges/8ef3efc3-7e58-4ef2-b349-32f818814c5b/public_url", image: "/badges/ai-fundamentals.png" },
  { name: "Introduction to Modern AI", issuer: "Cisco", format: "badge", url: "https://www.credly.com/badges/fc10a9c7-172e-47b7-b817-f1116e8b9846/public_url", image: "/badges/modern-ai.png" },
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
