import { useState } from "react";
import { ArrowUpRight, Icon } from "../components/primitives";
import { EXPERIENCE } from "../content";
import "../styles/experience.css";

function OrganizationMark({ logo, initials }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="organization-mark" aria-hidden="true">
      {failed ? initials : <img src={logo} alt="" loading="lazy" onError={() => setFailed(true)} />}
    </span>
  );
}

function Education() {
  // Reopening the same hash won't trigger the portfolio's hashchange handler.
  function reopenProject(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const { hash } = event.currentTarget;
    if (window.location.hash !== hash) return;
    const project = document.getElementById(hash.slice(1));
    if (project) project.open = true;
  }

  return (
    <section className="education" aria-labelledby="education-title">
      <h2 id="education-title">Education</h2>
      <div className="entry career-row">
        <OrganizationMark logo="/logos/feu-tech.png" initials="FEU" />
        <strong>FEU Tech</strong>
        <small>Aug 2022 – Sep 2026</small>
        <span className="career-role">BS Computer Science</span>
        <a className="thesis-link" href="#project-powerlift" onClick={reopenProject}>
          <Icon size={17}>
            <path d="M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2v2a5 5 0 0 0 5 5m11-7h4v2a5 5 0 0 1-5 5m-5 3v5m-4 1h8" />
          </Icon>
          <span>Overall Best Thesis — Powerlift</span>
          <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section id="experience" className="chapter">
      <h2>Experience</h2>
      <ol className="career-timeline">
        {EXPERIENCE.map(job => (
          <li key={job.company}>
            <details>
              <summary className="entry career-row">
                <OrganizationMark logo={job.logo} initials={job.initials} />
                <strong>{job.company}</strong>
                <small>{job.period}</small>
                <span className="career-role">{job.role}</span>
                <span className="career-tech">{job.technologies.join(" · ")}</span>
                <span className="expand-mark" aria-hidden="true" />
              </summary>
              <ul className="job-notes">
                {job.points.map(point => typeof point === "string"
                  ? <li key={point}>{point}</li>
                  : <li key={point.text}>{point.text}<strong>{point.outcome}</strong>.</li>
                )}
              </ul>
            </details>
          </li>
        ))}
      </ol>
      <Education />
    </section>
  );
}
