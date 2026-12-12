import { Reveal, Section, SectionHead } from "../components/primitives";
import { SKILL_GROUPS } from "../content";

export function StackSection() {
  return (
    <Section id="stack">
      <Reveal>
        <div className="toolkit-layout">
          <div className="toolkit-intro">
            <SectionHead
              num="03"
              label="Stack"
              title="Technical toolkit"
              lede="I use these tools to build retrieval pipelines, evaluate models, and serve AI applications."
            />
          </div>
          <dl className="toolkit-groups">
            {SKILL_GROUPS.map(({ label, skills }) => (
              <div className="toolkit-row" key={label}>
                <dt>{label}</dt>
                <dd>
                  <ul className="toolkit-skills">
                    {skills.map(skill => <li key={skill}>{skill}</li>)}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </Section>
  );
}
