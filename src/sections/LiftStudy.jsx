import { useState } from "react";

const poses = {
  Squat(depth) {
    const shoulder = [302 + 9 * depth, 116 + 81 * depth];
    return {
      shoulder, hip: [305 - 53 * depth, 209 + 63 * depth],
      knee: [310 + 35 * depth, 282 - 20 * depth], ankle: [299, 352],
      head: [shoulder[0] + 3, shoulder[1] - 28],
      elbow: [shoulder[0] - 26, shoulder[1] + 34],
      hand: [shoulder[0] + 12, shoulder[1] - 3],
    };
  },
  Deadlift(progress) {
    const hinge = 1 - progress;
    const shoulder = [304 + 36 * hinge, 116 + 104 * hinge];
    return {
      shoulder, hip: [305 - 55 * hinge, 209 + 38 * hinge],
      knee: [308 + 20 * hinge, 280 + 2 * hinge], ankle: [300, 352],
      head: [shoulder[0] + 10 + 8 * hinge, shoulder[1] - 26],
      elbow: [shoulder[0] - 4 * hinge, shoulder[1] + 53],
      hand: [shoulder[0] - 10 * hinge, shoulder[1] + 108],
    };
  },
  "Bench press"(depth) {
    return {
      shoulder: [245, 238], hip: [343, 242], knee: [400, 263], ankle: [396, 339],
      head: [212, 232], elbow: [245 + 52 * depth, 185 + 67 * depth],
      hand: [245 + 20 * depth, 134 + 98 * depth],
    };
  },
};

// Illustrations only. These values do not define the model's scoring thresholds.
const examples = [
  { rating: "Good", score: 92 },
  { rating: "Needs improvement", score: 72 },
  { rating: "Poor", score: 48 },
];

// Deterministic synthetic measurements keep the overlay stable when scrubbing backwards.
function jointTrace(lift, joint) {
  const samples = Array.from({ length: 41 }, (_, i) => {
    const [x, y] = poses[lift](i / 40)[joint];
    return [x + 13 * Math.sin(i * 1.15), y + 8 * Math.cos(i * 1.35)];
  });
  // Independent scalar Kalman updates on the two image coordinates.
  let estimate = poses[lift](0)[joint];
  let variance = 1;
  const filtered = samples.map(sample => {
    const predicted = variance + 9;
    const gain = predicted / (predicted + 64);
    variance = (1 - gain) * predicted;
    estimate = estimate.map((v, axis) => v + gain * (sample[axis] - v));
    return estimate;
  });
  return { samples, filtered };
}

function LiftDiagram({ lift, frame, step, example }) {
  const bench = lift === "Bench press";
  const depth = Math.sin(Math.PI * frame / 100);
  const { hip, knee, shoulder, elbow, ankle, head, hand } = poses[lift](depth);
  const [barX, barY] = lift === "Squat" ? [shoulder[0], shoulder[1] - 4] : hand;
  const joint = bench ? "hand" : "hip";
  const trace = step === "filter" ? jointTrace(lift, joint) : null;
  const tracked = trace?.filtered[Math.round(depth * 40)];
  const top = Math.min(head[1] - 20, hand[1] - 20);
  const left = Math.min(head[0], hip[0], elbow[0], hand[0]) - 30;
  const right = Math.max(knee[0], ankle[0] + 25, hand[0], head[0]) + 26;
  const [label, target] = {
    detect: ["Lifter", [left, top + 28]],
    pose: [bench ? "Elbow" : "Hip joint", bench ? elbow : hip],
    filter: ["Filtered " + joint, tracked],
    svm: ["Position", [189, 59]],
    score: ["Sample score", [189, 59]],
  }[step];
  const value = step === "svm" ? example.rating : step === "score" ? `${example.score} / 100` : "";
  const [x, y] = target;
  const labelY = Math.max(95, Math.min(y - 34, 311));
  return (
    <svg className="lift-figure" viewBox="0 38 490 340" role="img"
      aria-label={`Illustrated ${lift}, ${frame}% through the rep. ${label} ${value}. ${step === "filter" ? "Dashed raw observations and solid smoothed path." : ""}`}>
      <g fill="none" stroke="var(--border-strong)" strokeWidth="2">
        <path d="M170 361H470" />
        {step === "detect" && <rect x={left} y={top} width={right-left} height={362-top}
          stroke="var(--accent)" strokeWidth="3" fill="var(--accent-soft)" rx="4" />}
      </g>
      <g stroke="var(--text)" opacity={trace ? 0.28 : 1} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {bench && <path d="M187 256H362M200 258V343M350 258V343" stroke="var(--muted)" />}
        <polyline points={[head, shoulder, hip, knee, ankle, [ankle[0]+25,ankle[1]+2]].join(" ")} />
        <polyline points={[shoulder, elbow, hand].join(" ")} strokeWidth="6" />
        <circle cx={head[0]} cy={head[1]} r="13" fill="var(--text)" stroke="none" />
        <path d={`M${barX-55} ${barY}h110`} strokeWidth="4" />
        {[-44,-36,36,44].map(offset => <path key={offset} d={`M${barX+offset} ${barY-12}v24`} strokeWidth="5" />)}
      </g>
      {trace && <g fill="none">
        <polyline points={trace.samples.join(" ")} stroke="var(--text-2)" strokeDasharray="4 4" strokeWidth="2" />
        <polyline points={trace.filtered.join(" ")} stroke="var(--accent)" strokeWidth="6" />
      </g>}
      {step !== "detect" && !trace && [hip, knee, ankle, shoulder, elbow, hand].map(([cx,cy], i) =>
        <circle key={i} cx={cx} cy={cy} r={step === "pose" ? 8 : 5} stroke="var(--bg)" strokeWidth="2" fill="var(--accent)" />
      )}
      {value && <text x="210" y="66" className="lift-value">{value}</text>}
      {trace && <circle cx={tracked[0]} cy={tracked[1]} r="6" fill="var(--accent)" />}
      <g fill="none" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d={`M10 ${labelY+12} H145 L${x-36} ${y} H${x-13} m-10 -8 l10 8 -10 8`} />
        <circle cx={x} cy={y} r="11" strokeWidth="2" opacity=".55" />
      </g>
      <text x="10" y={labelY} className="lift-label">{label}</text>
    </svg>
  );
}

export function LiftStudy({ step }) {
  const [lift, setLift] = useState("Squat");
  const [example, setExample] = useState(examples[0]);
  const [frame, setFrame] = useState(47);
  return (
    <figure className="lift-study">
      <div className="lift-picker" role="group" aria-label="Choose a lift">
        {Object.keys(poses).map(name => (
          <button type="button" key={name} aria-pressed={lift === name} onClick={() => setLift(name)}>{name}</button>
        ))}
      </div>
      <LiftDiagram lift={lift} frame={frame} step={step} example={example} />
      <figcaption>{step === "filter" ? "Dashed = raw · Solid = filtered" : "Illustrated rep"}</figcaption>
      {(step === "svm" || step === "score") && (
        <label className="position-example">
          Sample classification
          <select value={example.rating} onChange={event => setExample(examples.find(item => item.rating === event.target.value))}>
            {examples.map(item => <option key={item.rating}>{item.rating}</option>)}
          </select>
        </label>
      )}
      <label className="lift-scrub">
        <span>Scrub the rep</span>
        <input type="range" min="0" max="100" value={frame} onChange={event => setFrame(Number(event.target.value))} aria-valuetext={`${lift}, ${frame} percent through rep`} />
        <output>{frame}%</output>
      </label>
    </figure>
  );
}
