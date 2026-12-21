import { Icon } from "../components/primitives";

export function WorkflowField({ active, label, children }) {
  return (
    <div className="workflow-field" data-active={active}>
      {active && <Icon size={22}><path d="M2 12h19m-7-7 7 7-7 7" /></Icon>}
      <strong>{label}</strong>
      {children}
    </div>
  );
}
