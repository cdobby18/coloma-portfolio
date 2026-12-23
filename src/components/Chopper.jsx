// The doctor's round body and split hooves use a different silhouette from the walkers.
export function Chopper() {
  return (
    <g className="waver" style={{ "--beat": "0s" }} stroke="#40252a" strokeWidth="1.1"
      strokeLinejoin="round" strokeLinecap="round" fill="#edaf69">
      <ellipse rx="14" ry="2.6" fill="#90623f" opacity=".22" stroke="none"/>
      <path d="M-8-9h6v7h-7Zm10 0h6l1 7H2Z"/>
      <path fill="#614033" d="M-9-5h7v5h-9ZM2-5h7l2 5H2Z"/>
      <path fill="#e8574e" d="M-9-13H9l1 7-9 1-1-2-1 2-9-1Z"/>
      <path fill="#f6c34c" d="M-7-24H7l2 12H-9Z"/>
      <path d="M-8-17H8m-16 3H8" stroke="#fff4c9" strokeWidth="1.5"/>
      <path d="M6-19q5 1 8 5l-2 4-6-4Z"/>
      <g transform="translate(14 -14) rotate(8)">
        <rect x="-3" y="-8" width="6" height="3" rx=".8" fill="#f8fbfc"/>
        <rect x="-5" y="-5" width="10" height="12" rx="2" fill="#72c9de"/>
        <rect x="-4" y="-3" width="8" height="8" rx="1" fill="white" stroke="none"/>
        <path d="M-2 1h4M0-1v4" stroke="#db4044" strokeWidth="2"/>
      </g>
      <path fill="#664636" d="M9-15q-4 2 0 6l4-1-2-2 2-2Z"/>
      <g className="worker-head">
        <g transform="translate(0 -22) scale(.48) rotate(-6) translate(-40 -68)" strokeWidth="2.6">
          <path fill="#925335" d="M22 30Q3 24 5 6q1-5 5 0l3 7 6-6q5-3 4 3l-6 9 10 5Zm35-4 8-9-5-8q-1-6 4-3l6 6 3-8q4-4 5 2 1 14-15 25Z"/>
          <path d="M21 40Q-2 28 4 44q4 9 17 8m38-12q23-12 17 4-4 9-17 8"/>
          <path d="M12 35Q7 71 40 71T68 35Z"/>
          <ellipse cx="41" cy="59" rx="15" ry="10" fill="#ffe1ae" stroke="none"/>
          <path stroke="#ec8467" strokeWidth="5" d="M18 56h6m32 0h6"/>
          <g fill="#241b24" stroke="none">
            <circle cx="27" cy="49" r="6"/><circle cx="54" cy="49" r="6"/>
            <circle cx="25" cy="47" r="2.2" fill="white"/><circle cx="52" cy="47" r="2.2" fill="white"/>
          </g>
          <path fill="#db625b" d="M34 59q4 3 7-1 3 4 7 1-7 17-14 0Z"/>
          <ellipse cx="41" cy="54" rx="6" ry="4.5" fill="#2384e8" strokeWidth="2"/>
          <path fill="#34bce1" d="M9 36Q8 7 40 7t31 29Z"/>
          <path fill="#ec6194" d="M21 33V9Q39 1 59 9v24"/>
          <path stroke="white" strokeWidth="7" d="m33 13 14 14m0-14L33 27"/>
          <path fill="#ff84ac" d="M7 32q33-4 66 0 7 3 0 8H7q-7-4 0-8Z"/>
        </g>
      </g>
      <g className="wave-arm">
        <path d="M-6-20q-6 1-12-7l-3 4q4 10 14 9Z"/>
        <path fill="#694232" d="M-21-22q-5-4-3-8l4 2 1-4q5 2 3 7Z"/>
      </g>
    </g>
  );
}
