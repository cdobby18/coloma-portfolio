import "../styles/harbor.css";

export function Harbor() {
  return (
    <svg className="harbor" viewBox="0 0 192 68" aria-hidden="true"
      fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path stroke="var(--text-2)" strokeWidth="1.4" d="M35 28q4-1 6 3 1-5 6-6m93-7q4 0 6 4 2-5 7-5m0 13q3-1 5 2 1-3 4-4" />
      <path className="swell" stroke="#65bcca" strokeWidth="2"
        d="M0 51q6-4 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0" />
      <g className="ship" stroke="#41292a" strokeWidth="1.5">
        <path d="M62 45 91 12l30 30M91 5v40M69 17v24" />
        <path fill="#22212a" d="M91 5c-7-4-12 3-19-1l4 4-4 4c7 3 12-4 19 0Z" />
        <path fill="#ed4330" d="M62 19h14q-4 9 0 16H59q-2-8 3-16ZM106 19l14 15h-14Z" />
        <path stroke="#fff5dd" strokeWidth="3" d="M62 24h11m-12 6h12" />
        <path fill="#fff7dd" d="M79 14h24q9 12 3 24H76q-5-12 3-24Z" />
        <path d="M76 14h30M74 38h34" strokeWidth="2" />
        {/* Straw Hat Jolly Roger */}
        <path stroke="#211f29" strokeWidth="3" d="m83 21 16 13m0-13L83 34" />
        <circle cx="91" cy="27" r="6.5" fill="white" />
        <path fill="#ffc32c" d="M84 23a7 6 0 0 1 14 0Z" />
        <path stroke="#d73726" strokeWidth="2" d="M82 23h18" />
        <path strokeWidth="3.3" d="M88 27h.1m5.8 0h.1" />
        <path d="M89 31h4" />
        {/* Red hull and Soldier Dock */}
        <path fill="#d73525" d="M60 37h17l4 5h27l15-6q-1 14-13 20H72Z" />
        <path stroke="#ffcb52" strokeWidth="3" d="M63 40h12l5 5h31" />
        <path stroke="#fff6de" strokeWidth="3" strokeDasharray=".1 6" d="M73 49h13m15 0h9" />
        <circle cx="92" cy="49" r="7" fill="#ffcb52" />
        <circle cx="92" cy="49" r="3.5" fill="#284468" />
        {/* Lion figurehead */}
        <path fill="#f2761c" d="m121 25 4 6 7-3-1 8 7 3-7 5 2 7-8-2-4 6-4-6-8 2 2-7-7-5 7-3-1-8 7 3Z" />
        <circle cx="121" cy="40" r="10" fill="#ffda40" />
        <path strokeWidth="3.6" d="M117 38h.1m7.8 0h.1" />
        <ellipse cx="121" cy="43" rx="5" ry="3.5" fill="#fff8dd" strokeWidth="1" />
        <path d="M120 41h2m-1 0v2m-2 1 2-1 2 1" />
      </g>
      <path className="surf" strokeWidth="2" stroke="#258da8" fill="var(--bg)" d="M0 55q6-5 12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0t12 0" />
      <path strokeWidth="2" stroke="#65bcca" d="M32 63h14m10 0h5m31 1h22m16-1h7m17 0h12" />
    </svg>
  );
}
