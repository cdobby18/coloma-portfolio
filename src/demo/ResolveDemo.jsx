import { useState } from "react";
import { WorkflowField } from "./WorkflowField";

const tickets = [
  {
    subject: "Missing invoice",
    message: "Can I get a copy of my invoice for last month?",
    intent: "Invoice request",
    priority: "Normal",
    evidence: "Billing guide · Invoices are available under Billing → Invoice history.",
    draft: "You can download last month’s invoice from Billing → Invoice history. Choose the month and select Download.",
  },
  {
    subject: "Duplicate charge",
    message: "There are two charges for the same order on my statement. Can you reverse one?",
    intent: "Payment dispute",
    priority: "High",
    evidence: "Billing policy · Refunds require a specialist to verify the transaction records.",
  },
];

export function ResolveDemo({ step, onStep }) {
  const [index, setIndex] = useState(0);
  const [decision, setDecision] = useState("");
  const ticket = tickets[index];
  const intake = step === "intake" || step === "guardrails";
  const review = step === "draft" || step === "review";

  function reset(nextIndex) {
    setIndex(nextIndex);
    setDecision("");
    onStep("intake");
  }

  return (
    <div className="sample-demo resolve-demo">
      <label>
        Sample ticket
        <select value={index} onChange={event => reset(Number(event.target.value))}>
          {tickets.map((item, i) => <option key={item.subject} value={i}>{item.subject}</option>)}
        </select>
      </label>
      <div className="resolve-result" aria-live="polite">
        {intake && <>
          <WorkflowField label="Customer message" active={step === "intake"}>
            {ticket.message}
          </WorkflowField>
          <WorkflowField label="Policy check" active={step === "guardrails"}>
            {ticket.draft ? "Invoice instructions can be drafted for review." : "A payment reversal requires verification by billing."}
          </WorkflowField>
        </>}
        {!intake && !review && <>
          <WorkflowField label="Classification" active={step === "triage"}>
            {ticket.intent} · {ticket.priority} priority
          </WorkflowField>
          <WorkflowField label="Retrieved evidence" active={step === "search"}>
            {ticket.evidence}
          </WorkflowField>
        </>}
        {review && <>
          <WorkflowField label={ticket.draft ? "Suggested reply" : "Draft withheld"} active={step === "draft"}>
            {ticket.draft || "No verified payment records. Route the dispute to billing for investigation."}
          </WorkflowField>
          <WorkflowField label="Agent decision" active={step === "review"}>
            {decision || "Waiting for review"}
          </WorkflowField>
        </>}
      </div>
      <div className="resolve-actions">
        {intake && <button onClick={() => onStep("triage")}>Run triage →</button>}
        {!intake && !review && <button onClick={() => onStep("draft")}>Inspect draft →</button>}
        {review && !decision && <>
          {ticket.draft && <button onClick={() => { setDecision("Reply approved for this sample ticket."); onStep("review"); }}>Approve reply</button>}
          <button onClick={() => { setDecision("Sample ticket routed to billing."); onStep("review"); }}>Hand off to billing</button>
        </>}
        {review && decision && <button onClick={() => reset(index)}>Replay ticket</button>}
      </div>
    </div>
  );
}
