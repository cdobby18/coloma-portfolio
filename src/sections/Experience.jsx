import { useState } from "react";
import { Reveal, Section, SectionHead } from "../components/primitives";
import { EXPERIENCE } from "../content";

export function ExperienceSection() {
  const [selected, setSelected] = useState(EXPERIENCE[0]);

  return (
    <Section id="experience">
      <Reveal>
        <SectionHead num="01" label="Experience" title="Where I've worked" />
        <div className="experience-layout">
          <div className="experience-picker" role="group" aria-label="Choose an internship">
            {EXPERIENCE.map(job => (
              <button
                key={job.company}
                type="button"
                aria-pressed={selected === job}
                aria-controls="experience-details"
                onClick={() => setSelected(job)}
              >
                <strong>{job.company}</strong>
                <span>{job.period}</span>
              </button>
            ))}
          </div>
          <article id="experience-details" aria-live="polite" aria-atomic="true">
            <p className="experience-employer">{selected.company}</p>
            <h3>{selected.role}</h3>
            <ul className="bullets">
              {selected.points.map(point => <li key={point}>{point}</li>)}
            </ul>
          </article>
        </div>
      </Reveal>
    </Section>
  );
}
