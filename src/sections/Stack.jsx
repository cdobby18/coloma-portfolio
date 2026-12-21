import { SKILL_GROUPS } from "../content";

export function StackSection() {
  return (
    <section id="stack" className="chapter">
      <h2>Tools &amp; skills</h2>
      <dl className="skills">
        {SKILL_GROUPS.map(({ label, skills }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{skills.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
