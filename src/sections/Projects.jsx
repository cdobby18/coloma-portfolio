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

function Workflow({ project, Demo }) {
  const steps = project.workflow;
  const [selected, setSelected] = useState(0);
  const step = steps[selected];
  const demoId = `${project.slug}-demo`;
  const descriptionId = `${project.slug}-stage`;

  return (
    <div className="pipeline">
      <h3>System workflow</h3>
      <ol aria-label={`${project.title} workflow`}>
        {steps.map(({ id, label }, index) => (
          <li key={id}>
            <button type="button" aria-pressed={selected === index}
              aria-controls={`${demoId} ${descriptionId}`} onClick={() => setSelected(index)}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              {label}
            </button>
          </li>
        ))}
      </ol>
      <div className="workflow-body">
        <div id={demoId} className="demo">
          <Demo step={step.id} onStep={id => setSelected(steps.findIndex(item => item.id === id))} />
        </div>
        <div className="workflow-notes">
          <div id={descriptionId} aria-live="polite" aria-atomic="true">
            <small>Step {selected + 1} of {steps.length}</small>
            <h4>{step.label}</h4>
            <p>{step.detail}</p>
          </div>
          <div className="workflow-pager">
            <button type="button" disabled={!selected} onClick={() => setSelected(selected - 1)}>← Previous</button>
            <button type="button" disabled={selected === steps.length - 1} onClick={() => setSelected(selected + 1)}>Next →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Study({ project }) {
  const { Demo, description } = previews[project.slug];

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
      <Workflow project={project} Demo={Demo} />
      <div className="study-actions">
        <span>{project.tags.join(" · ")}</span>
        <div className="connections">
          <a href={project.link}>{project.private ? "Request access" : "Source code"} <ArrowUpRight /></a>
        </div>
      </div>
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
