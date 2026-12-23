import { useEffect, useRef, useState } from "react";
import { animateFigure } from "./crewMotion";
import { Chopper } from "./Chopper";
import { CrewFigure } from "./CrewFigure";
import "../styles/workshop.css";

function Performer({ name, x, y, delay, paused }) {
  const figure = useRef(null);
  const animations = useRef([]);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      animations.current.forEach(animation => animation.cancel());
      animations.current = motion.matches ? [] : animateFigure(figure.current, name, delay);
      if (figure.current.closest('[data-paused="true"]')) {
        animations.current.forEach(animation => animation.pause());
      }
    }
    sync();
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      animations.current.forEach(animation => animation.cancel());
    };
  }, [name, delay]);

  useEffect(() => {
    animations.current.forEach(animation => paused ? animation.pause() : animation.play());
  }, [paused]);

  return (
    <g ref={figure} transform={`translate(${x} ${y})`}>
      <CrewFigure name={name} delay={delay}/>
    </g>
  );
}

export function MiniWorkshop() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="workshop" data-paused={paused}>
      <svg viewBox="0 0 360 225" aria-hidden="true">
        <ellipse cx="174" cy="134" rx="112" ry="14" fill="#bb8759" opacity=".1"/>
        <Performer name="zoro" x={60} y={67} delay={-2.6} paused={paused}/>
        <Performer name="luffy" x={180} y={70} delay={-.5} paused={paused}/>
        <Performer name="usopp" x={300} y={68} delay={-6} paused={paused}/>
        <Performer name="nami" x={302} y={135} delay={-3} paused={paused}/>
        <g transform="translate(0 31)">
          <g transform="translate(33 105)">
            <ellipse rx="16" ry="3" fill="#705542" opacity=".2"/>
            <path d="M0-12Q-21-16-16-31Q0-29 0-12Q-9-31 3-38Q14-29 2-13Q4-30 18-26Q16-13 0-12" fill="#609c76"/>
            <path d="M-11-16h22L7 0H-7Z" fill="#bd6442"/><path d="M-12-17h24v5h-24Z" fill="#e69663"/>
          </g>
          <g transform="translate(78 106) scale(.72)"><Chopper /></g>
          <g transform="translate(136 103)"><CrewFigure seated name="robin" delay={0}/></g>
          <g transform="translate(224 103) scale(-1 1)"><CrewFigure seated name="sanji" delay={-2.3}/></g>
          <g stroke="#69422f" strokeWidth="1.4" fill="#b77648">
            <path d="M155 80h5v23h-5zm45 0h5v23h-5Z"/>
            <rect x="149" y="77" width="62" height="7" rx="2"/>
            <rect x="149" y="74" width="62" height="5" rx="2" fill="#ebb478"/>
            <path fill="#fffcde" d="M156 68h9v8h-9Zm39 0h9v8h-9Z"/>
            <path d="M156 70q-7 2 0 4m48-4q7 2 0 4" fill="none"/>
          </g>
          <g transform="translate(36 31) scale(.8)"><g className="chatter">
            <path d="M167 29h26q5 0 5 5v10q0 5-5 5h-19l-8 6 1-6q-5 0-5-5V34q0-5 5-5Z" fill="var(--surface)" stroke="var(--border-strong)"/>
            <path stroke="var(--text-2)" strokeDasharray=".1 6" strokeWidth="3" strokeLinecap="round" d="M174 39h13"/>
          </g></g>
        </g>
        <Performer name="jinbei" x={68} y={206} delay={-2} paused={paused}/>
        <Performer name="brook" x={180} y={211} delay={0} paused={paused}/>
        <Performer name="franky" x={288} y={206} delay={-4} paused={paused}/>
      </svg>
      <button type="button" aria-label={paused ? "Play crew animation" : "Pause crew animation"} onClick={() => setPaused(!paused)}>
        <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" fill="currentColor">
          <path d={paused ? "M2 1v10l9-5Z" : "M2 1h3v10H2zm5 0h3v10H7z"}/>
        </svg>
      </button>
    </div>
  );
}
