import { EXPERIENCE } from "../content";

export function ExperienceSection() {
  return (
    <section id="experience" className="chapter">
      <h2>Experience</h2>
      {EXPERIENCE.map(job => (
        <details key={job.company}>
          <summary className="entry">
            <span><strong>{job.company}</strong><span className="description">{job.role}</span></span>
            <small>{job.period}</small>
            <span className="expand-mark" aria-hidden="true" />
          </summary>
          <ul className="job-notes">
            {job.points.map(point => <li key={point}>{point}</li>)}
          </ul>
        </details>
      ))}
      <div className="entry">
        <span><strong>FEU Tech</strong><span className="description">BS Computer Science · Overall Best Thesis for Powerlift</span></span>
        <small>Aug 2022 – Sep 2026</small>
      </div>
    </section>
  );
}
