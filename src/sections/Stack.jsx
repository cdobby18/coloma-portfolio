import { useState } from "react";
import {
  siApacheairflow, siDatabricks, siFastapi, siGit, siGooglecolab,
  siJavascript, siJupyter, siLangchain, siOllama, siPostgresql,
  siClaude, siDocker, siGithub, siGooglecloud, siJira, siMysql,
  siObsidian, siOpencode, siVercel, siPython, siQdrant, siReact, siStreamlit, siSwift,
} from "simple-icons";
import { Icon } from "../components/primitives";
import { SKILL_GROUPS } from "../content";

const logos = {
  LangChain: siLangchain, Ollama: siOllama, Python: siPython, FastAPI: siFastapi,
  Streamlit: siStreamlit, JavaScript: siJavascript, React: siReact, SwiftUI: siSwift,
  Git: siGit, Jupyter: siJupyter, "Google Colab": siGooglecolab,
  GitHub: siGithub, Claude: siClaude, OpenCode: siOpencode, Obsidian: siObsidian, Jira: siJira,
  Vercel: siVercel, "Google Cloud (GCP)": siGooglecloud, Docker: siDocker,
  MySQL: siMysql, Qdrant: siQdrant, PostgreSQL: siPostgresql,
  Databricks: siDatabricks, Airflow: siApacheairflow,
};

const symbols = {
  n8n: <g transform="scale(0.046875)" fill="none" stroke="currentColor" strokeWidth="26" strokeLinecap="butt">
    <path d="M91 256h54m78 0h33c24 0 36-16 39-39s17-38 40-38h86M256 256c24 0 36 16 39 39s17 38 40 38h33"/>
    <circle cx="52" cy="254" r="39"/>
    <circle cx="184" cy="254" r="39"/>
    <circle cx="460" cy="179" r="39"/>
    <circle cx="407" cy="333" r="39"/>
  </g>,
  "VS Code": <path fill="currentColor" stroke="none" fillRule="evenodd" d="M17 1 22 3v18l-5 2L7 15l-4 3-2-1V7l2-1 4 3ZM17 7l-6 5 6 5ZM3 9v6l3-3Z"/>,
  Hermes: <use href="/logos/hermes.svg#hermes" stroke="none" />,
  Codex: <>
    <path d="M6 19a5 5 0 0 1-1-9.9A7 7 0 0 1 18.6 9 5 5 0 0 1 18 19Z"/>
    <path d="m8 10 3 3-3 3m5 0h3"/>
  </>,
  Antigravity: <path strokeWidth="3" d="M2 19C8 19 7 5 12 5s4 14 10 14"/>,
  RAG: <path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5" />,
  "Agentic AI": <>
    <path d="m10.5 7.5-5 8m8-8 5 8M8 18h8"/>
    <circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/>
  </>,
  "Prompt Engineering": <><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3m6 0h5"/></>,
  "LLM Integration": <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L12 5m2 6a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7L12 19" />,
};

function Skill({ name }) {
  const [hint, setHint] = useState(null);
  const logo = logos[name];
  const label = name === "RAG" ? "RAG · Retrieval-augmented generation" : name;

  function reveal(event) {
    const button = event.currentTarget;
    const { left, width } = button.getBoundingClientRect();
    const center = left + width / 2;
    const half = button.querySelector("span").offsetWidth / 2 + 8;
    setHint(Math.max(half - center, Math.min(0, document.documentElement.clientWidth - half - center)));
  }

  return (
    <button className="skill-icon" data-visible={hint !== null} type="button" aria-label={label}
      onMouseEnter={reveal} onFocus={reveal} onClick={reveal}
      onMouseLeave={() => setHint(null)} onBlur={() => setHint(null)}
      onKeyDown={event => { if (event.key === "Escape") setHint(null); }}>
      <Icon size={name === "Airflow" ? 34 : 28}>
        {logo ? <path d={logo.path} stroke="none" fill="currentColor" /> : symbols[name]}
      </Icon>
      <span aria-hidden="true" style={{ marginLeft: hint }}>{label}</span>
    </button>
  );
}

export function StackSection() {
  return (
    <section id="stack" className="chapter">
      <h2>Tools &amp; skills</h2>
      {SKILL_GROUPS.map(({ label, skills }) => (
        <div className="skill-group" key={label}>
          <h3>{label}</h3>
          <ul className="skill-list" aria-label={label}>
            {skills.map(name => <li key={name}><Skill name={name} /></li>)}
          </ul>
        </div>
      ))}
    </section>
  );
}
