import { useState } from "react";
import { CrewFigure } from "./CrewFigure";
import "../styles/workshop.css";

function Route({ x, y, distance, duration, delay, name }) {
  return (
    <g transform={`translate(${x} ${y})`} style={{
      "--distance": distance + "px",
      "--trip": duration + "s",
      "--offset": delay + "s",
      "--step": 5 * duration / distance + "s",
    }}>
      <g className="route">
        <g className="direction"><CrewFigure name={name} delay={delay}/></g>
      </g>
    </g>
  );
}

export function MiniWorkshop() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="workshop" data-paused={paused}>
      <svg viewBox="0 0 360 204" aria-hidden="true">
        <ellipse cx="174" cy="119" rx="112" ry="14" fill="#bb8759" opacity=".1"/>
        <path d="M22 68h316M14 192h332" stroke="var(--border)" strokeDasharray="7 8"/>
        <Route x={27} y={64} distance={81} duration={10} delay={-1.3} name="zoro"/>
        <Route x={253} y={64} distance={78} duration={9} delay={-7.6} name="usopp"/>
        <g transform="translate(0 16)">
          <g transform="translate(33 105)">
            <ellipse rx="16" ry="3" fill="#705542" opacity=".2"/>
            <path d="M0-12Q-21-16-16-31Q0-29 0-12Q-9-31 3-38Q14-29 2-13Q4-30 18-26Q16-13 0-12" fill="#609c76"/>
            <path d="M-11-16h22L7 0H-7Z" fill="#bd6442"/><path d="M-12-17h24v5h-24Z" fill="#e69663"/>
          </g>
          <g transform="translate(72 103)"><CrewFigure waving name="chopper" delay={0}/></g>
          <g transform="translate(311 104)" stroke="#8d5434" fill="#d49a5e" strokeWidth="2">
            <path d="M-14 0v-21h26V0Zm0 0 26-21m-26 0L12 0"/>
            <path fill="#a56741" d="M12 0v-21h8V0Z"/>
            <path d="M-7-21v-14H9v14Z" fill="#efbc7c"/><path stroke="#fff1bd" strokeWidth="4" d="M1-35v7"/>
          </g>
          <g transform="translate(136 103)"><CrewFigure seated name="robin" delay={0}/></g>
          <g transform="translate(224 103) scale(-1 1)"><CrewFigure seated name="sanji" delay={-2.3}/></g>
          <g stroke="#69422f" strokeWidth="1.4" fill="#b77648">
            <path d="M155 80h5v23h-5zm45 0h5v23h-5Z"/>
            <rect x="149" y="77" width="62" height="7" rx="2"/>
            <rect x="149" y="74" width="62" height="5" rx="2" fill="#ebb478"/>
            <path fill="#fffcde" d="M156 68h9v8h-9Zm39 0h9v8h-9Z"/>
            <path d="M156 70q-7 2 0 4m48-4q7 2 0 4" fill="none"/>
          </g>
          <g className="chatter">
            <path d="M167 29h26q5 0 5 5v10q0 5-5 5h-19l-8 6 1-6q-5 0-5-5V34q0-5 5-5Z" fill="var(--surface)" stroke="var(--border-strong)"/>
            <path stroke="var(--text-2)" strokeDasharray=".1 6" strokeWidth="3" strokeLinecap="round" d="M174 39h13"/>
          </g>
        </g>
        <Route x={26} y={189} distance={125} duration={13} delay={-8.4} name="jinbei"/>
        <Route x={207} y={189} distance={105} duration={8} delay={-1.45} name="franky"/>
      </svg>
      <button type="button" aria-label={paused ? "Play crew animation" : "Pause crew animation"} onClick={() => setPaused(!paused)}>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor">
          <path d={paused ? "M2 1v10l9-5Z" : "M2 1h3v10H2zm5 0h3v10H7z"}/>
        </svg>
      </button>
    </div>
  );
}
