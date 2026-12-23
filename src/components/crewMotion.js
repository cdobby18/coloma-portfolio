// Each beat starts at the previous position. Walks bend through a vertical
// offset at the midpoint. Actions keep the feet planted unless it's a jump.
const walk = (seconds, x, y, arc) => ({ seconds, x, y, arc });
const act = (seconds, action) => ({ seconds, action });

export const routines = {
  zoro: [
    walk(2.3, 99, 66, 9), act(1.4, "lost"), walk(1.3, 75, 73, -6),
    act(.8, "look"), walk(1, 89, 68, 3), walk(3.1, 30, 65, 7), act(2, "sip"),
  ],
  luffy: [
    walk(1.6, 217, 71, -7), act(.55, "jump"), act(2, "bite"),
    walk(2.1, 146, 67, 9), act(1.3, "bite"),
  ],
  usopp: [
    walk(2.6, 329, 67, -6), act(2.4, "aim"), walk(1.9, 269, 67, 8), act(1.6, "look"),
  ],
  nami: [
    walk(2.4, 275, 137, 5), act(2.6, "toss"), walk(2.8, 326, 132, -5), act(1.4, "toss"),
  ],
  jinbei: [
    walk(4.8, 106, 210, -11), act(2, "bow"), walk(5.2, 29, 203, 8), act(1.5, "look"),
  ],
  brook: [act(3.6, "dance"), act(.6, "jump"), act(1.6, "bow")],
  franky: [
    walk(2.5, 262, 206, 7), act(3, "build"), walk(2.4, 318, 209, -6), act(1, "flex"),
  ],
};

function pose(action, t, steps) {
  const pulse = Math.sin(Math.PI * t);
  const swing = Math.sin(Math.PI * 2 * t);
  const bounce = Math.abs(swing);
  switch (action) {
    case "lost": return { head: 19 * swing, lean: -6 * pulse, question: pulse };
    case "look": return { head: -14 * pulse };
    case "sip": return { prop: -25 * pulse, head: -10 * pulse };
    case "bite": return { lift: -6 * pulse, head: 14 * bounce };
    case "jump": return { y: -13 * 4 * t * (1 - t), stride: 30 * pulse, lean: 8 * swing };
    case "aim": return { prop: -37 * pulse, lean: -9 * pulse, head: 12 * pulse };
    case "toss": return { fruit: -18 * 4 * t * (1 - t), head: -12 * pulse };
    case "bow": return { lean: 11 * pulse, head: 17 * pulse };
    case "dance": {
      const rhythm = Math.sin(6 * Math.PI * t);
      return { lean: 13 * rhythm, head: -19 * rhythm, stride: 28 * rhythm,
        arm: -75 * Math.abs(rhythm), y: -4 * rhythm * rhythm };
    }
    case "build": return { lean: 9 * pulse, head: 15 * pulse, arm: 22 * Math.sin(10 * Math.PI * t) * pulse };
    case "flex": return { arm: -78 * pulse, head: -12 * pulse };
    default: {
      const phase = Math.PI * steps * t;
      return { stride: 26 * Math.sin(phase), y: -1.4 * Math.sin(phase) ** 2 };
    }
  }
}

// Generate synchronized native animations once, without a React render per frame.
export function animateFigure(element, name, delay) {
  const beats = routines[name];
  let { x, y } = beats.findLast(beat => !beat.action) ?? { x: 181, y: 211 };
  let facing = name === "nami" || name === "franky" ? -1 : 1;
  const frames = [];
  let time = 0;
  for (const beat of beats) {
    const dx = (beat.x ?? x) - x;
    const dy = (beat.y ?? y) - y;
    const steps = Math.max(2, Math.round(Math.hypot(dx, dy) / 10));
    const count = Math.ceil(beat.seconds * 15);
    if (dx) facing = Math.sign(dx);
    for (let i = 0; i <= count; i++) {
      const t = i / count;
      const { y: hop = 0, stride = 0, lean = 0, head = 0, arm = stride,
        prop = 0, lift = 0, fruit = 0, question = 0 } = pose(beat.action, t, steps);
      const height = y + dy * t + (beat.arc ?? 0) * Math.sin(Math.PI * t);
      frames.push({
        time: time + beat.seconds * t,
        position: `translate(${x + dx * t}px, ${height}px) scaleX(${facing})`,
        body: `translateY(${hop}px) rotate(${lean}deg)`,
        head: `rotate(${head}deg)`, arm: `rotate(${arm}deg)`,
        leg: `rotate(${stride}deg)`, near: `rotate(${-stride}deg)`,
        prop: `translateY(${lift}px) rotate(${prop}deg)`,
        fruit: `translateY(${fruit}px)`, question,
      });
    }
    time += beat.seconds;
    x += dx;
    y += dy;
  }
  const animations = [];
  function track(target, key, property = "transform") {
    if (!target) return;
    const keys = frames.map(frame => ({ offset: frame.time / time, [property]: frame[key] }));
    animations.push(target.animate(keys, { duration: time * 1000, delay: delay * 1000, iterations: Infinity }));
  }
  track(element, "position");
  for (const [selector, key] of [
    [".worker-body", "body"], [".worker-head", "head"], [".arm, .toolbox-arm", "arm"],
    [".leg", "leg"], [".near", "near"], [".prop", "prop"], [".fruit", "fruit"],
  ]) track(element.querySelector(selector), key);
  track(element.querySelector(".question"), "question", "opacity");
  return animations;
}
