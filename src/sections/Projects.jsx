import { useState } from "react";
import { ResolveDemo } from "../demo/ResolveDemo";
import { SunnyDemo } from "../demo/SunnyDemo";
import { LiftStudy } from "./LiftStudy";
import { GitHubCard } from "../components/GitHubCard";
import { ArrowUpRight } from "../components/primitives";
import { PROJECTS } from "../content";

const studies = [...PROJECTS].sort((a, b) => a.bookOrder - b.bookOrder);
const previews = {
  powerlift: { Demo: LiftStudy, description: "On-device form analysis for powerlifters" },
  resolve: { Demo: ResolveDemo, description: "Ticket triage and reply drafting for support teams" },
  sunny: { Demo: SunnyDemo, description: "A study companion that cites your lessons" },
};

function Workflow({ project }) {
  const [selected, setSelected] = useState(0);
  const descriptionId = `${project.slug}-stage`;

  return (
    <div className="pipeline">
      <h3>System workflow</h3>
      <ol aria-label={`${project.title} workflow`}>
        {project.workflow.map(({ label }, index) => (
          <li key={label}>
            <button
              type="button"
              aria-pressed={selected === index}
              aria-controls={descriptionId}
              onClick={() => setSelected(index)}
            >
              {label}
            </button>
          </li>
        ))}
      </ol>
      <p id={descriptionId} aria-live="polite" aria-atomic="true">
        {project.workflow[selected].detail}
      </p>
    </div>
  );
}

function Study({ project }) {
  const { Demo, description } = previews[project.slug];
  const [showDemo, setShowDemo] = useState(false);
  const demoId = `${project.slug}-demo`;

  return (
    <details className="study" id={`project-${project.slug}`}>
      <summary className="entry">
        <span className="project-art">
          <img src={project.logoWide || project.logo || project.img} alt="" />
        </span>
        <span>
          <strong>{project.title.split(":")[0]}</strong>
          <span className="description">{description}</span>
        </span>
        <small>{project.status} · {project.year}</small>
        <span className="expand-mark" aria-hidden="true" />
      </summary>
      <p className="study-description">{project.description}</p>
      <Workflow project={project} />
      <div className="study-actions">
        <span>{project.tags.join(" · ")}</span>
        <div className="connections">
          <button type="button" aria-expanded={showDemo} aria-controls={demoId}
            onClick={() => setShowDemo(open => !open)}>
            {showDemo ? "Hide demo −" : "Try demo +"}
          </button>
          <a href={project.link}>{project.private ? "Request access" : "Source code"} <ArrowUpRight /></a>
        </div>
      </div>
      <div id={demoId} className="demo" hidden={!showDemo}><Demo /></div>
    </details>
  );
}

export function ProjectsSection() {
  const [showActivity, setShowActivity] = useState(false);

  return (
    <section id="projects" className="chapter">
      <div className="chapter-heading">
        <h2>Selected projects</h2>
        <button type="button" aria-expanded={showActivity} aria-controls="activity"
          onClick={() => setShowActivity(open => !open)}>
          GitHub activity <span aria-hidden="true">{showActivity ? "−" : "+"}</span>
        </button>
      </div>
      <div id="activity" hidden={!showActivity}>{showActivity && <GitHubCard />}</div>
      {studies.map(project => <Study key={project.slug} project={project} />)}
    </section>
  );
}
