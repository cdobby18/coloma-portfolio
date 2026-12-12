import { useState } from "react";

const lessons = [
  {
    title: "Semantic search",
    question: "What is an embedding?",
    terms: ["embedding", "embeddings", "vector", "vectors", "similarity", "semantic"],
    passage: "An embedding represents text as a vector. Nearby vectors can represent passages with similar meanings.",
    answer: "Think of two questions phrased differently. Comparing their embeddings can help find the same useful lesson for both.",
  },
  {
    title: "Grounding an answer",
    question: "How does retrieval help?",
    terms: ["retrieval", "retrieve", "rag", "grounding", "grounded", "citations"],
    passage: "Retrieval supplies relevant passages to the model before it generates a reply. Citations point back to those passages.",
    answer: "Retrieval gives the model lesson material to use in its answer and gives you a passage to check.",
  },
  {
    title: "Reranking passages",
    question: "Why rerank search results?",
    terms: ["rerank", "reranking", "reranker", "reorder", "ranking"],
    passage: "A reranker compares each candidate passage directly with the question and reorders the candidates by relevance.",
    answer: "Initial search finds candidates quickly. Reranking helps choose which candidates actually belong in the answer’s context.",
  },
];

export function SunnyDemo() {
  const [query, setQuery] = useState(lessons[0].question);
  const [stage, setStage] = useState("ready");
  const [lesson, setLesson] = useState(null);

  function retrieve(event) {
    event.preventDefault();
    const words = new Set(query.toLowerCase().match(/[a-z]+/g));
    const ranked = lessons.map(item => ({
      item, score: item.terms.filter(term => words.has(term)).length,
    })).sort((a, b) => b.score - a.score);
    setLesson(ranked[0].score ? ranked[0].item : null);
    setStage("passage");
  }

  return (
    <form className="sample-demo sunny-demo" onSubmit={retrieve}>
      <label>
        Ask the sample lessons
        <input value={query} maxLength={180} onChange={event => {
          setQuery(event.target.value);
          setStage("ready");
        }} />
      </label>
      <div className="sunny-result" role="region" aria-label="Lesson preview" aria-live="polite" tabIndex={0}>
        {stage === "ready" ? <p>Try embeddings, retrieval, or reranking. This preview matches keywords across three sample lessons.</p>
          : !lesson ? <p>No matching lesson. Try asking about embeddings, retrieval, or reranking.</p>
          : <>
            <strong>{stage === "answer" ? "Answer" : "Retrieved passage"} · {lesson.title}</strong>
            <p>{stage === "answer" ? lesson.answer : lesson.passage}</p>
          </>}
      </div>
      <div className="resolve-actions">
        {stage === "ready" || !lesson
          ? <button type="submit" disabled={!query.trim()}>Find a lesson →</button>
          : <button type="button" onClick={() => setStage(stage === "answer" ? "passage" : "answer")}>
              {stage === "answer" ? "View source passage" : "Show grounded answer"}
            </button>}
      </div>
    </form>
  );
}
