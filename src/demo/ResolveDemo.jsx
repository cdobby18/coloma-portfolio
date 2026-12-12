import { useState } from "react";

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

export function ResolveDemo() {
  const [index, setIndex] = useState(0);
  const [stage, setStage] = useState("inbox");
  const ticket = tickets[index];
  const finished = stage === "approved" || stage === "escalated";
  return (
    <div className="sample-demo resolve-demo">
      <label>
        Sample ticket
        <select value={index} onChange={event => {
          setIndex(Number(event.target.value));
          setStage("inbox");
        }}>
          {tickets.map((item, i) => <option key={item.subject} value={i}>{item.subject}</option>)}
        </select>
      </label>
      <div className="resolve-result" role="region" aria-label="Triage result" aria-live="polite" tabIndex={0}>
        {stage === "inbox" && <blockquote>{ticket.message}</blockquote>}
        {stage === "review" && <>
          <strong>{ticket.intent} · {ticket.priority} priority</strong>
          <p className="resolve-evidence">{ticket.evidence}</p>
          <strong>{ticket.draft ? "Suggested reply" : "Human review required"}</strong>
          <p>{ticket.draft || "The ticket has no verified payment records. Route it to billing for investigation."}</p>
        </>}
        {finished && <strong>{stage === "approved" ? "Reply approved for this sample ticket." : "Sample ticket routed to a billing specialist."}</strong>}
      </div>
      <div className="resolve-actions">
        {stage === "inbox" && <button onClick={() => setStage("review")}>Run triage →</button>}
        {stage === "review" && <>
          {ticket.draft && <button onClick={() => setStage("approved")}>Approve reply</button>}
          <button onClick={() => setStage("escalated")}>Hand off to billing</button>
        </>}
        {finished && <button onClick={() => setStage("inbox")}>Replay ticket</button>}
      </div>
    </div>
  );
}
