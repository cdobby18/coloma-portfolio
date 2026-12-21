import { useState } from "react";
import { WorkflowField } from "./WorkflowField";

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

export function SunnyDemo({ step, onStep }) {
  const [query, setQuery] = useState(lessons[0].question);
  const words = new Set(query.toLowerCase().match(/[a-z]+/g));
  const ranked = lessons.map(item => ({
    item, score: item.terms.filter(term => words.has(term)).length,
  })).sort((a, b) => b.score - a.score);
  const lesson = ranked[0].score ? ranked[0].item : null;
  const start = step === "question" || step === "embedding";
  const answer = step === "generate" || step === "cite";

  return (
    <form className="sample-demo sunny-demo" onSubmit={event => {
      event.preventDefault();
      if (query.trim()) onStep("search");
    }}>
      <WorkflowField label="Sample question" active={step === "question"}>
        <input aria-label="Ask the sample lessons" value={query} maxLength={180} onChange={event => {
          setQuery(event.target.value);
          onStep("question");
        }} />
      </WorkflowField>
      <div className="sunny-result" aria-live="polite">
        {start ? <WorkflowField label={step === "embedding" ? "Illustrative vector" : "Try a topic"} active={step === "embedding"}>
          {step === "embedding"
            ? <><code>[0.18, −0.42, 0.71, …]</code><p>Example only. This demo matches keywords.</p></>
            : "Ask about embeddings, retrieval or reranking."}
        </WorkflowField> : !lesson ? (
          <WorkflowField label="No matching lesson" active>Try embeddings, retrieval or reranking.</WorkflowField>
        ) : answer ? <>
          <WorkflowField label="Answer" active={step === "generate"}>{lesson.answer}</WorkflowField>
          <WorkflowField label="Citation" active={step === "cite"}>
            <span>[1] {lesson.title}</span>
          </WorkflowField>
        </> : <>
          <WorkflowField label="Retrieved passage" active={step === "search"}>{lesson.passage}</WorkflowField>
          <WorkflowField label="Top keyword match" active={step === "rank"}>1 · {lesson.title}</WorkflowField>
        </>}
      </div>
      <div className="resolve-actions">
        {start || !lesson
          ? <button type="submit" disabled={!query.trim()}>Find a lesson →</button>
          : <button type="button" onClick={() => onStep(answer ? "search" : "generate")}>
              {answer ? "View source passage" : "Show grounded answer"}
            </button>}
      </div>
    </form>
  );
}
