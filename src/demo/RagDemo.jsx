import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Icon } from "../components/primitives";
import "../styles/assistant.css";
import ASSISTANT from "../../api/data/assistant.json";

/* One document set feeds both api/rag.py and this offline fallback. */
const DOCS = ASSISTANT.docs || [];
const DOC_BY_ID = Object.fromEntries(DOCS.map((doc) => [doc.id, doc]));

const MAX_QUERY = 400;

const ABSTAIN =
  "I don't have a grounded answer for that. Try asking about a project, " +
  "CJ's experience, technical stack, availability, workflow, or contact details.\n\n" +
  "- **Direct email:** carljoshuamcoloma@gmail.com\n" +
  "- **Projects:** ReSOLVE, Powerlift, Sunny AI, AI Resume Analyzer, Document Summarizer";

const STOP_WORDS = new Set([
  "the", "and", "for", "are", "you", "your", "what", "how", "does", "did",
  "do", "with", "about", "tell", "this", "that", "these", "those", "from",
  "have", "has", "had", "been", "being", "into", "over", "more", "most",
  "some", "any", "all", "use", "uses", "used", "work", "works", "worked",
  "built", "build", "make", "made", "get", "got", "give", "please", "thanks",
  "can", "could", "would", "should", "was", "were", "will", "his", "her",
  "him", "she", "they", "them", "their", "our", "its", "it", "is", "of",
  "to", "in", "on", "at", "by", "or", "but", "not", "no", "yes", "me",
  "my", "we", "us", "i", "a", "an", "as", "if", "so", "than", "then",
  "there", "here", "which", "who", "whom", "when", "where", "why", "cj",
  "carl", "coloma", "joshua",
]);

const ALIASES = {
  resolve: ["support", "customer", "ticket", "tickets", "triage", "escalation"],
  powerlift: ["thesis", "pose", "biomechanics", "yolov8", "movenet", "kalman", "svm", "lifting"],
  sunny: ["mentor", "mentorship", "sunnyai"],
  "resume-analyzer": ["resume", "résumé", "ats", "analyzer"],
  "doc-summarizer": ["summarizer", "summarization", "summarize", "bart", "t5", "pdf"],
  flyrank: ["flyrankai"],
  sofi: ["sofiai"],
  lamina: ["laminastudios"],
  experience: [
    "internship", "internships", "intern", "interns", "companies", "role",
    "roles", "position", "positions", "recent", "latest",
  ],
  stack: [
    "skills", "tech", "tools", "technologies", "languages", "frameworks",
    "python", "javascript", "pytorch", "react", "fastapi",
  ],
  contact: ["email", "e-mail", "linkedin", "github", "reach"],
  availability: ["available", "hiring", "hire", "recruit", "job", "role", "roles"],
  automation: ["automate", "human", "guardrails", "human-in-the-loop", "rag"],
  workflow: [
    "aidlc", "lifecycle", "process", "methodology", "ethic", "ethics",
    "principles", "standards", "review", "verify", "merge", "merges", "merging",
  ],
  education: ["school", "university", "degree", "feu", "student"],
  about: ["bio", "background"],
  projects: ["portfolio", "project"],
};

function tokenize(text) {
  const words = (text || "").toLowerCase().match(/[a-z0-9]+/g) || [];
  return words.filter((word) => word.length > 2 && !STOP_WORDS.has(word));
}

/* Section-level index. Heading and title terms repeat so they weigh more. */
const CHUNKS = [];
for (const doc of DOCS) {
  const titleTokens = tokenize(doc.title);
  for (const chunk of doc.chunks || []) {
    const textTokens = tokenize(chunk.text);
    const tokens = [
      ...textTokens,
      ...tokenize(chunk.heading),
      ...titleTokens,
      ...titleTokens,
    ];
    const tf = {};
    for (const token of tokens) tf[token] = (tf[token] || 0) + 1;
    CHUNKS.push({
      doc_id: doc.id,
      title: doc.title,
      url: doc.url || "",
      heading: chunk.heading,
      text: chunk.text,
      tokens,
      tf,
      dl: tokens.length,
    });
  }
}

const CHUNK_COUNT = CHUNKS.length;
const AVGDL = CHUNKS.reduce((sum, chunk) => sum + chunk.dl, 0) / CHUNK_COUNT || 1;
const DF = {};
for (const chunk of CHUNKS) {
  for (const term of new Set(chunk.tokens)) DF[term] = (DF[term] || 0) + 1;
}

const K1 = 1.2;
const B = 0.75;
const MIN_SCORE = 1.0;

const FOLLOW_UP_RE =
  /^\s*(and\b|so\b|why\b|how so|really\b|more\b|tell me more|go on|continue|elaborate|what about\b|how about\b|anything else)/i;

function idf(term) {
  const df = DF[term] || 0;
  return Math.log((CHUNK_COUNT - df + 0.5) / (df + 0.5) + 1);
}

function expandQuery(query) {
  const weights = {};
  for (const term of tokenize(query)) {
    weights[term] = Math.max(weights[term] || 0, 1);
    for (const [key, aliases] of Object.entries(ALIASES)) {
      if (term === key || aliases.includes(term)) {
        weights[key] = Math.max(weights[key] || 0, 0.55);
        for (const alias of aliases) {
          weights[alias] = Math.max(weights[alias] || 0, 0.35);
        }
      }
    }
  }

  if (
    !Object.keys(weights).length &&
    /\b(how do (you|u) (work|build|ship|review|test)|aidlc|(cj'?s|his|your) (workflow|process|methodology|work ethics?))\b/i.test(
      query
    )
  ) {
    weights.workflow = 1;
    weights.aidlc = 1;
  }

  if (
    !Object.keys(weights).length &&
    /\b(who|what)\b.*\b(cj|carl|coloma|you|him|he)\b/i.test(query)
  ) {
    weights.bio = 1;
  }
  return weights;
}

function prefixMatch(term, chunk) {
  if (term.length < 5) return null;
  for (const [candidate, count] of Object.entries(chunk.tf)) {
    if (
      candidate.length >= 5 &&
      (candidate.startsWith(term) || term.startsWith(candidate))
    ) {
      return [candidate, count];
    }
  }
  return null;
}

function scoreChunk(weights, chunk) {
  let score = 0;
  for (const [term, weight] of Object.entries(weights)) {
    let tf = chunk.tf[term] || 0;
    let matched = term;
    if (!tf) {
      const found = prefixMatch(term, chunk);
      if (found) [matched, tf] = found;
    }
    if (!tf) continue;
    const denom = tf + K1 * (1 - B + (B * chunk.dl) / AVGDL);
    score += (weight * idf(matched) * (tf * (K1 + 1))) / denom;
  }
  return score;
}

function makeSnippet(text, weights = {}) {
  const sentences = (text || "")
    .split(/(?<=[.!?])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
  if (!sentences.length) return text;

  const hits = (sentence) => {
    const words = new Set(tokenize(sentence));
    return Object.keys(weights).filter((term) => words.has(term)).length;
  };

  let best = sentences.reduce((a, b) => (hits(b) > hits(a) ? b : a));
  if (hits(best) === 0) best = sentences[0];
  if (best.length > 220) {
    best = best.slice(0, 220).replace(/\s+\S*$/, "").replace(/[,;:]$/, "") + "…";
  }
  return best;
}

function toMatch(chunk, score, weights) {
  return {
    id: chunk.doc_id,
    doc_id: chunk.doc_id,
    title: chunk.title,
    heading: chunk.heading,
    text: chunk.text,
    snippet: makeSnippet(chunk.text, weights),
    url: chunk.url,
    score: Math.round(score * 1000) / 1000,
  };
}

function retrieve(query, context, topK = 3) {
  const weights = expandQuery(query);
  if (!Object.keys(weights).length) return [];

  const followUp = /\b(it|that|this|those|them|more|second|third|first)\b/i.test(query);
  const scored = [];
  for (const chunk of CHUNKS) {
    let score = scoreChunk(weights, chunk);
    if (context && chunk.doc_id === context) {
      score *= followUp ? 1.8 : 1.3;
    }
    if (score > 0) scored.push([score, chunk]);
  }
  scored.sort((a, b) => b[0] - a[0]);

  const matches = [];
  const seen = new Set();
  for (const [score, chunk] of scored) {
    if (seen.has(chunk.doc_id)) continue;
    seen.add(chunk.doc_id);
    matches.push(toMatch(chunk, score, weights));
    if (matches.length >= topK) break;
  }
  if (!matches.length) return [];
  const floor = Math.max(MIN_SCORE, matches[0].score * 0.2);
  return matches.filter((match) => match.score >= floor);
}

function docMatches(docIds) {
  return docIds
    .map((id) => DOC_BY_ID[id])
    .filter(Boolean)
    .map((doc) => {
      const chunk = doc.chunks[0];
      return {
        id: doc.id,
        doc_id: doc.id,
        title: doc.title,
        heading: chunk.heading,
        text: chunk.text,
        snippet: makeSnippet(chunk.text),
        url: doc.url || "",
        score: 0,
      };
    });
}

function buildAnswer(matches) {
  if (!matches.length) return ABSTAIN;
  const lead = matches[0];
  let answer = `**${lead.title} — ${lead.heading}**\n\n${lead.text}`;
  const floor = Math.max(MIN_SCORE, lead.score * 0.25);
  const related = matches
    .slice(1)
    .filter((match) => match.doc_id !== lead.doc_id && match.score >= floor);
  if (related.length) {
    answer +=
      "\n\nRelated: " +
      related.map((match) => `${match.title} — ${match.heading}`).join("; ");
  }
  return answer;
}

const CONTACT_REPLY =
  "You can reach CJ through the following channels:\n\n" +
  "- **Email:** carljoshuamcoloma@gmail.com\n" +
  "- **GitHub:** github.com/cdobby18\n" +
  "- **LinkedIn:** linkedin.com/in/carl-joshua-coloma";

const INTENTS = [
  [
    /^\s*(hi|hey|hello|yo|sup|howdy|good (morning|afternoon|evening))(\s+(there|again|all|everyone|friend))?[\s!,.?]*$/i,
    "Hello. I'm CJ's portfolio assistant. You can ask about his projects, " +
      "automation work, workflow, technical stack, experience, or contact details.",
    [],
  ],
  [
    /^\s*(how are you( doing)?|how's it going|how are things|how r u|hru|what's up|what up|wassup)[\s!,.?]*$/i,
    "I'm running normally. What would you like to know about CJ's work?",
    [],
  ],
  [
    /^\s*(thanks|thank you|ty|appreciate it)[\s!,.?]*$/i,
    "You're welcome. Let me know if you have further questions about CJ's work.",
    [],
  ],
  [
    /^\s*(help|what can you do|what can i ask|how does this work|capabilities)[\s!,.?]*$/i,
    "I answer from a small set of portfolio documents. Ask about a project, " +
      "CJ's experience, stack, workflow, availability, or contact details. I cite the " +
      "passage I used and say when I don't have a grounded answer.",
    [],
  ],
  [
    /^\s*(bye|goodbye|see you|see ya|later|good night|take care)[\s!,.?]*$/i,
    "Thank you for stopping by. To get in touch directly, email carljoshuamcoloma@gmail.com.",
    ["contact"],
  ],
  [
    /^\s*(ok|okay|cool|nice|great|awesome|got it|sounds good)[\s!,.?]*$/i,
    "Understood. Let me know if you would like details on anything else.",
    [],
  ],
  [
    /\b(aidlc|ai[- ]assisted development lifecycle|development lifecycle|work ethics?|how do (you|u) (work|build|ship|review|test)|(cj'?s|his|your) (workflow|process|methodology|work ethics?))\b/i,
    "CJ works in a loop he calls AIDLC — an AI-assisted development lifecycle. " +
      "He defines the problem, constraints, acceptance criteria, and risks first, " +
      "then chooses direct execution for a small change or plan mode for a larger " +
      "one. The agent implements in small reviewable increments; CJ requires " +
      "meaningful tests, runs the full verification toolchain, reviews the diff " +
      "locally and in a pull request, and adds a separate AI reviewer with fresh " +
      "context. He merges only when CI, human review, and the engineering bar pass.\n\n" +
      "- **Work ethic:** own the diff, test before shipping, review his own work " +
      "first, document the handoff, and separate what was built from what was measured.\n" +
      "- **Full write-up:** /blog/aidlc.html",
    ["workflow"],
  ],
  [
    /\b(contact|email|e-mail|reach|get in touch|linkedin|github)\b/i,
    CONTACT_REPLY,
    ["contact"],
  ],
  [
    /\b(available|availability|open to work|open to roles|hiring|hire|recruit|job opportunity|full[- ]time role|looking for a role)\b/i,
    "CJ is available immediately for AI automation or applied AI roles, remote " +
      "or hybrid, based in Manila on PHT (UTC+8).\n\n" +
      "- **Focus:** LLM workflows, agentic systems, and human-in-the-loop operations\n" +
      "- **Best contact:** carljoshuamcoloma@gmail.com",
    ["availability"],
  ],
  [
    /\b(currently|current work|right now|working on|these days|latest role|recent role|most recent)\b/i,
    "CJ's most recent role was a Backend AI Engineer internship at FlyRank AI, " +
      "completed in October 2026. He currently focuses on AI automation and is " +
      "open to new roles.",
    ["flyrank", "experience"],
  ],
];

const GREETING_PREFIX =
  /^\s*(hi|hey|hello|yo|sup|howdy|good (morning|afternoon|evening))(\s+(there|again|all|everyone|friend))?[\s,!.]*/i;

const INJECTION_RE =
  /(ignore\s+(all\s+)?(previous|prior|above)\s+instructions|system\s+prompt|reveal\s+(your\s+)?prompt|you\s+are\s+now|jailbreak|developer\s+mode)/i;

function matchIntent(query) {
  for (const [pattern, reply, docIds] of INTENTS) {
    if (pattern.test(query)) return { reply, matches: docMatches(docIds) };
  }
  return null;
}

function localQuery(rawQuery, context) {
  const original = (rawQuery || "").trim();

  if (!original) {
    return { query: original, matches: [], answer: ABSTAIN, topic: null };
  }

  if (original.length > MAX_QUERY) {
    return {
      query: original,
      matches: [],
      answer: `Keep questions under ${MAX_QUERY} characters so retrieval stays precise.`,
      topic: null,
    };
  }

  if (INJECTION_RE.test(original)) {
    return {
      query: original,
      matches: [],
      answer:
        "I only answer questions about CJ's work and background. Ask about a project, " +
        "his experience, stack, workflow, or contact details.",
      topic: null,
    };
  }

  let query = original;
  let intent = matchIntent(query);
  if (!intent) {
    const cleaned = query.replace(GREETING_PREFIX, "").trim();
    if (cleaned && cleaned !== query) {
      query = cleaned;
      intent = matchIntent(cleaned);
    }
  }
  if (intent) {
    return {
      query,
      matches: intent.matches,
      answer: intent.reply,
      topic: intent.matches[0] ? intent.matches[0].doc_id : null,
    };
  }

  const cleaned = query.replace(GREETING_PREFIX, "").trim() || query;

  if (context && !tokenize(cleaned).length && FOLLOW_UP_RE.test(cleaned) && DOC_BY_ID[context]) {
    const matches = docMatches([context]);
    return {
      query: original,
      matches,
      answer: buildAnswer(matches),
      topic: context,
    };
  }

  const matches = retrieve(cleaned, context, 3);
  if (!matches.length || matches[0].score < MIN_SCORE) {
    return { query: original, matches: [], answer: ABSTAIN, topic: context || null };
  }

  return {
    query: original,
    matches,
    answer: buildAnswer(matches),
    topic: matches[0].doc_id,
  };
}

/* Answer formatting: plain lines become paragraphs, "- " lines become bullets. */
function parseAnswer(text) {
  const blocks = [];
  let list = null;
  for (const raw of (text || "").split("\n")) {
    const line = raw.trim();
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    if (bullet) {
      if (!list) {
        list = { type: "ul", items: [] };
        blocks.push(list);
      }
      list.items.push(bullet[1]);
    } else if (line) {
      list = null;
      blocks.push({ type: "p", text: line });
    } else {
      list = null;
    }
  }
  return blocks;
}

/* Hide the opening marker of a bold span that is still streaming in. */
function cleanStreaming(text) {
  return (text.match(/\*\*/g) || []).length % 2
    ? text.replace(/\*\*([^*]*)$/, "$1")
    : text;
}

/* Screen-reader announcements should not include Markdown markers. */
function plainText(text) {
  return (text || "")
    .replace(/\*\*/g, "")
    .replace(/^\s*[-*•]\s+/gm, "")
    .replace(/\n+/g, " ")
    .trim();
}

function renderInline(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4
      ? <strong key={i}>{part.slice(2, -2)}</strong>
      : part
  );
}

function AnswerBody({ text, typing }) {
  const blocks = parseAnswer(typing ? cleanStreaming(text) : text);

  if (!blocks.length) {
    return <p>{typing && <span className="ai-caret" aria-hidden="true" />}</p>;
  }

  return blocks.map((block, bi) => {
    const isLastBlock = bi === blocks.length - 1;
    const caret = typing && isLastBlock ? <span className="ai-caret" aria-hidden="true" /> : null;

    if (block.type === "ul") {
      return (
        <ul className="ai-list" key={bi}>
          {block.items.map((item, ii) => (
            <li key={ii}>
              {renderInline(item)}
              {ii === block.items.length - 1 ? caret : null}
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p key={bi}>
        {renderInline(block.text)}
        {caret}
      </p>
    );
  });
}

const STARTERS = [
  "How does Powerlift score a rep?",
  "How does ReSOLVE handle support tickets?",
  "Where did Carl intern?",
];

function RelatedLink({ match, onClose }) {
  const source = DOC_BY_ID[match?.doc_id];
  if (!source?.url) return null;
  const local = source.url.startsWith("/#");
  const label = source.url.startsWith("/#project-")
    ? `View ${source.title.split(" — ")[0]} workflow`
    : source.title;
  return (
    <a className="ai-source" href={local ? source.url.slice(1) : source.url}
      onClick={event => {
        if (!local) return;
        const target = document.getElementById(event.currentTarget.hash.slice(1));
        if (target instanceof HTMLDetailsElement) target.open = true;
        onClose();
      }}>
      {label} <ArrowUpRight />
    </a>
  );
}

export default function RagDemo({ onClose }) {
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [phase, setPhase] = useState("idle"); // idle | searching | typing
  const [announcement, setAnnouncement] = useState("");
  const streamRef = useRef(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = messages.length ? el.scrollHeight : 0;
  }, [messages, phase]);

  useEffect(() => () => { if (streamRef.current) clearInterval(streamRef.current); }, []);

  async function fetchAnswer(q, context) {
    try {
      const res = await fetch("/api/rag", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, context }),
      });
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      if (!data.answer) throw new Error("Empty answer");
      return {
        answer: data.answer,
        matches: data.matches || [],
        topic: data.topic || null,
      };
    } catch {
      return localQuery(q, context);
    }
  }

  function streamAnswer(answer) {
    clearInterval(streamRef.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMessages((m) => {
        const copy = [...m];
        const last = copy[copy.length - 1];
        if (last && last.role === "ai") {
          copy[copy.length - 1] = { ...last, text: answer || "" };
        }
        return copy;
      });
      setPhase("idle");
      setAnnouncement(plainText(answer));
      return;
    }
    const tokens = (answer || "").split(/(\s+)/).filter(Boolean);
    setPhase("typing");
    let i = 0;
    streamRef.current = setInterval(() => {
      i = Math.min(tokens.length, i + 2);
      setMessages((m) => {
        const copy = [...m];
        const last = copy[copy.length - 1];
        if (last && last.role === "ai") {
          copy[copy.length - 1] = { ...last, text: tokens.slice(0, i).join("") };
        }
        return copy;
      });
      if (i >= tokens.length) {
        clearInterval(streamRef.current);
        streamRef.current = null;
        setPhase("idle");
        setAnnouncement(plainText(answer));
      }
    }, 24);
  }

  async function runQuery(q) {
    const value = q.trim();
    if (!value || phase !== "idle") return;
    const context =
      [...messages].reverse().find((m) => m.role === "ai" && m.topic)?.topic || null;
    setQuery("");
    inputRef.current?.focus({ preventScroll: true });
    setMessages((m) => [...m, { role: "user", text: value }]);
    setPhase("searching");
    const { answer, matches, topic } = await fetchAnswer(value, context);
    setMessages((m) => [...m, { role: "ai", text: "", matches, topic }]);
    // The source link below the message already provides the document title.
    const lead = matches[0];
    const indexedAnswer = lead && answer.startsWith(`**${lead.title} — ${lead.heading}**`);
    streamAnswer(indexedAnswer ? lead.text : answer);
  }

  function reset() {
    clearInterval(streamRef.current);
    streamRef.current = null;
    setMessages([]);
    setQuery("");
    setPhase("idle");
    setAnnouncement("");
    if (inputRef.current) inputRef.current.focus();
  }

  return (
    <div className="ai-card">
      <header className="ai-header">
        <h2>CJAI</h2>
        <span>Portfolio assistant</span>
        {messages.length > 0 && (
          <button type="button" onClick={reset} disabled={phase !== "idle"} className="ai-new">
            New chat
          </button>
        )}
        <button type="button" className="ai-close" onClick={onClose} aria-label="Close CJAI">
          <Icon size={20}><path d="M6 6l12 12M18 6 6 18" /></Icon>
        </button>
      </header>

      <p className="ai-sr" role="status" aria-atomic="true">
        {phase === "searching" ? "Searching portfolio" : announcement}
      </p>
      <div className="ai-thread" ref={scrollRef} role="log" aria-label="Conversation" aria-live="off" tabIndex={0}>
        {!messages.length && (
          <div className="ai-welcome">
            <div className="ai-intro">
              <h3>Ask about Carl’s work</h3>
              <p>Explore his projects, engineering decisions, and experience.</p>
            </div>
            <div className="ai-starters">
              {STARTERS.map(question => (
                <button type="button" key={question} onClick={() => runQuery(question)}>
                  {question} <ArrowUpRight size={18} />
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((message, index) => {
          if (message.role === "user") {
            return <p className="ai-user" key={index}>{message.text}</p>;
          }
          const typing = phase === "typing" && index === messages.length - 1;
          return (
            <div className="ai-answer" key={index}>
              <span className="ai-byline">CJAI</span>
              <AnswerBody text={message.text} typing={typing} />
              {!typing && <RelatedLink match={message.matches[0]} onClose={onClose} />}
            </div>
          );
        })}
        {phase === "searching" && <p className="ai-byline">Searching Carl’s portfolio…</p>}
      </div>

      <form className="ai-form" onSubmit={event => {
        event.preventDefault();
        runQuery(query);
      }}>
        <input
          id="portfolio-ai-input"
          ref={inputRef}
          value={query}
          onChange={event => setQuery(event.target.value)}
          maxLength={MAX_QUERY}
          placeholder={messages.length ? "Ask a follow-up…" : "Type your question…"}
          aria-label="Ask the portfolio assistant"
          autoComplete="off"
        />
        <button type="submit" disabled={phase !== "idle" || !query.trim()} aria-label="Send question">
          <Icon size={20}><path d="M12 19V5M5 12l7-7 7 7" /></Icon>
        </button>
      </form>
    </div>
  );
}
