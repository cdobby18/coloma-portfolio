import { useEffect, useRef, useState } from "react";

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

function drawPose(ctx, lift, progress, color, ghost) {
  const { hip, knee, shoulder, elbow, ankle, head, hand } = poses[lift](Math.sin(Math.PI * progress));
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  function line(points, width) {
    ctx.beginPath();
    ctx.lineWidth = width;
    points.forEach(([x,y], i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
    ctx.stroke();
  }
  function circle([x,y], radius) {
    ctx.beginPath();
    ctx.arc(x,y,radius,0,Math.PI*2);
    ctx.fill();
  }
  if (lift === "Bench press" && !ghost) {
    ctx.strokeStyle = "#887779";
    line([[187, 256], [362, 256]], 10);
    for (const x of [200, 350]) line([[x, 258], [x, 343]], 5);
    ctx.strokeStyle = color;
  }
  line([head, shoulder, hip, knee, ankle, [ankle[0]+25,ankle[1]+2]], ghost ? 2 : 8);
  line([shoulder, elbow, hand], ghost ? 1 : 5);
  circle(head, ghost ? 5 : 13);
  if (ghost) return;
  [hip,knee,ankle,shoulder].forEach(point => {
    ctx.fillStyle = "#ff393e";
    circle(point,8);
    ctx.fillStyle = "#151516";
    circle(point,3);
  });
  const [barX, barY] = lift === "Squat" ? [shoulder[0], shoulder[1]-4] : hand;
  line([[barX-55,barY],[barX+55,barY]],4);
  for (const offset of [-44,-36,36,44]) {
    line([[barX+offset,barY-12],[barX+offset,barY+12]],5);
  }
}

export function LiftStudy() {
  const [lift, setLift] = useState("Squat");
  const [frame, setFrame] = useState(47);
  const canvas = useRef(null);
  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(2,0,0,2,0,-128);
    ctx.clearRect(0,64,600,304);
    for (const pose of [0,0.17,0.32,0.5]) drawPose(ctx,lift,pose,"#663738",true);
    drawPose(ctx,lift,frame/100,"#f4e9e5",false);
  }, [frame, lift]);
  return (
    <figure className="lift-study">
      <div className="lift-picker" role="group" aria-label="Choose a lift">
        {Object.keys(poses).map(name => (
          <button type="button" key={name} aria-pressed={lift === name} onClick={() => setLift(name)}>{name}</button>
        ))}
      </div>
      <canvas ref={canvas} width={1200} height={608} role="img" aria-label={`Illustrated side view of the ${lift.toLowerCase()} at ${frame}% of a rep`} />
      <label className="lift-scrub">
        <span>Scrub the rep</span>
        <input type="range" min="0" max="100" value={frame} onChange={event => setFrame(Number(event.target.value))} aria-valuetext={`${lift}, ${frame} percent through rep`} />
        <output>{frame}%</output>
      </label>
    </figure>
  );
}
