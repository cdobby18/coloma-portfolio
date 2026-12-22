// Silhouettes in the supplied 2172 × 724 illustration. The pivot is the neck.
const crew = {
  zoro: {
    pivot: [201, 386], scale: .098, shirt: "#4e763a", skin: "#ffc18a",
    outline: "M8 197 16 70 170 31 335 47 380 173 351 234 360 278 342 311 321 325Q292 308 258 328L230 376 191 394 159 373 156 405 104 405 104 357 67 308 72 270 38 264Z",
  },
  usopp: {
    pivot: [515, 389], scale: .096, shirt: "#dc9134", skin: "#b96c40",
    outline: "M350 244 383 241Q382 65 570 56L689 92 689 185Q735 204 659 244 708 345 602 387L532 390 498 373 477 379 421 443 366 439 354 372 378 312Z",
  },
  robin: {
    pivot: [858, 395], scale: .098, shirt: "#813e78", skin: "#ffccad",
    outline: "M700 185Q730 19 934 57L1003 107 1010 220 1024 288 1004 382 969 400 939 359 886 390 844 392 786 354 772 436 713 428 686 351 700 262 690 232 705 209Z",
  },
  sanji: {
    pivot: [1170, 340], scale: -.103, shirt: "#262636", skin: "#ffbe85",
    outline: "M1004 219 1029 181 1017 179 1032 137 1009 83 1089 10 1280 14 1356 101 1352 212 1313 294 1287 264 1263 311 1219 327 1181 357 1100 318 1077 293 1060 315 1055 286 1042 299 1043 272 1028 284 1030 220Z",
  },
  franky: {
    pivot: [1512, 350], scale: -.098, shirt: "#d43927", skin: "#ffb380",
    outline: "M1390 174 1435 0 1576 0 1680 78 1681 213 1716 214 1668 267 1640 268 1620 303 1570 305 1541 341 1433 356 1375 310 1380 256 1352 209 1407 185Z",
  },
  jinbei: {
    pivot: [1940, 415], scale: -.09, shirt: "#ef9038", skin: "#a6c7e4",
    outline: "M1724 280 1794 103 1913 82 1942 0 2115 0 2118 99 2078 140 2169 292 2136 329 2090 315 2036 352 1953 423 1908 422 1891 462 1825 448 1822 397 1781 364 1765 317Z",
  },
  chopper: {
    shirt: "#df584b", skin: "#efb46e", pants: ["#7b4a31", "#91603f"], size: .68,
    shoes: ["#4a3128", "#5d3e31"],
  },
};

function CustomHead({ name }) {
  if (name === "chopper") return (
    <g stroke="#38212a" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"
      transform="translate(0 -42) scale(.55) translate(-40 -41)">
      <g transform="rotate(-10 40 41)">
        <path fill="#925335" d="M22 30Q3 24 7 6q1-5 5 0l2 7 5-5q5-3 4 3l-6 8 10 5Zm35-4 8-9-5-8q-1-6 4-3l6 6 3-8q4-4 5 2 1 14-15 25Z"/>
        <path fill="none" d="M24 41Q2 31 8 45q3 7 15 6m35-10q22-10 16 4-3 7-15 6"/>
        <path fill="#efb46e" d="M15 36q-5 32 25 32t25-32Z"/>
        <ellipse cx="40" cy="56" rx="13" ry="9" fill="#ffdfa4" stroke="none"/>
        <path stroke="#ed8170" strokeWidth="5" d="M20 55h5m31 0h5"/>
        <g fill="#241b24" stroke="none">
          <circle cx="29" cy="48" r="5"/><circle cx="53" cy="48" r="5"/>
          <path fill="white" d="M27 45h3v3h-3zm24 0h3v3h-3z"/>
        </g>
        <path strokeWidth="2" fill="#2384dc" d="M36 52q5-4 10 0-5 8-10 0Z"/>
        <path fill="none" strokeWidth="2" d="M35 58q3 4 6 0 3 4 6 0"/>
        <path fill="#29b4dc" d="M12 35Q12 8 40 8t28 27Z"/>
        <path fill="#f4779d" d="M22 34V13Q39 1 58 13v21"/>
        <path stroke="white" strokeWidth="6" d="m34 15 12 12m0-12L34 27"/>
        <path fill="#f4779d" d="M9 32q30-4 62 0 6 3 0 8H9q-6-4 0-8Z"/>
      </g>
    </g>
  );

  return null;
}

export function CrewFigure({ name, delay, seated = false, waving = false }) {
  const { shirt, skin, pivot, scale, outline, pants, shoes, size } = crew[name];
  const wide = name === "jinbei" || name === "franky";
  const sitting = seated && !waving;
  return (
    <g className={waving ? "waver" : seated ? "sitter" : "walker"} style={{ "--beat": delay + "s" }} fill={shirt}>
      <g transform={size ? `scale(${size})` : undefined}>
      <ellipse rx="15" ry="3" fill="#805e40" opacity=".2" />
      {sitting && <path fill="#896246" d="M-12-21h3v10H6V0H3v-8H-9v8h-3Z"/>}
      <g className="worker-body" stroke="#332832" strokeWidth=".9" strokeLinejoin="round">
        {[-1, 1].map(side => (
          <g key={side} className={side === 1 ? "leg near" : "leg"}
            transform={waving ? `translate(${side * 2} 0)` : undefined}
            fill={side === 1 ? (pants ? pants[1] : "#454057") : (pants ? pants[0] : "#343147")}>
            <path d={sitting ? "M-5-15H9v12H4v-7h-9Z" : "M-4-15h7v13h-7Z"} />
            <rect x={sitting ? 4 : -4} y="-5" width="10" height="5" rx="1"
              fill={shoes ? shoes[side === 1 ? 1 : 0] : "#292738"} />
          </g>
        ))}
        <g transform={wide ? "scale(1.4 1)" : undefined}>
          <path d="M-7-28H7L9-11H-9Z"/>
          <path d="M-3-26l5 8 5-8" fill={name === "sanji" ? "#ffc043" : skin}/>
          <path d="M-8-15H8" stroke={name === "zoro" ? "#902234" : "#422a25"} strokeWidth="3"/>
          {name === "jinbei" && <path d="M-4-24l8 8 5-5M-2-14l-4 4" fill="none" stroke="#fff0cf" strokeWidth="2.5"/>}
          {name === "chopper" && <path d="M-4-24l4 5 4-5" fill="none" stroke="#f7c96b" strokeWidth="1.6"/>}
        </g>
        {name === "zoro" && <g strokeWidth="2" strokeLinecap="round">
          <path d="M-20-5 10-19M-21-10 11-16"/><path d="M-20-8 11-17" stroke="#e6cd93"/>
        </g>}
        <g className="worker-head">
          {outline ? (
            <g transform={`translate(1 -24) scale(${scale} ${Math.abs(scale)}) translate(${-pivot[0]} ${-pivot[1]})`}>
              <clipPath id={`face-${name}`}><path d={outline}/></clipPath>
              <image href="/crew.webp" width="2172" height="724" clipPath={`url(#face-${name})`}/>
            </g>
          ) : <CustomHead name={name}/>}
        </g>
        {waving && name === "chopper" ? (
          <>
            <g>
              <path d="M5-26Q11-25 13-19L8.5-17Q8-22 3-22.5Z"/>
              <circle cx="13.2" cy="-17.2" r="3.1" fill={skin}/>
              <g stroke="#332832" strokeWidth=".85" strokeLinejoin="round">
                <rect x="15.4" y="-26.5" width="4.6" height="2.7" rx=".8" fill="#f3f7f9"/>
                <path d="M14.2-23.8h7v12.1q0 1.5-1.5 1.5h-4q-1.5 0-1.5-1.5Z" fill="#7ecbd8"/>
                <path d="M15.5-22v9.4" fill="none" stroke="#fff" strokeWidth=".9" opacity=".7"/>
                <rect x="15" y="-20.2" width="5.4" height="5.8" rx=".9" fill="#fff8ec"/>
                <path d="M17.7-19v4.4M15.5-16.8h4.4" fill="none" stroke="#d64a40" strokeWidth="1.35" strokeLinecap="round"/>
              </g>
              <path d="M12.6-18.8q1.5.8 3 0M12.6-16.8q1.5.8 3 0" fill="none" stroke="#b9784c" strokeWidth=".5" strokeLinecap="round"/>
            </g>
            <g className="wave-arm">
              <path d="M-5-26Q-11-25-16-33L-12-36Q-8-29-4-29Z"/>
              <circle cx="-17" cy="-36" r="3.2" fill={skin}/>
              <path d="M-19-38l-1.5-1.5M-17-39.4V-41.5M-14.8-38l1.4-1.6" fill="none" strokeWidth=".7"/>
            </g>
          </>
        ) : (
          <g className={name === "usopp" || name === "zoro" ? "carrying" : name === "franky" ? "toolbox-arm" : "arm"}>
            <rect x="-8" y="-24" width="7" height="12" rx="3"/>
            {name === "franky" ? (
              <>
                {/* tools poking out of the toolbox */}
                <g transform="translate(-13 -15) rotate(-20) scale(1.15)" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="-1.1" y="-2.2" width="2.2" height="9" rx="1" fill="#c9d2db" stroke="#33313c" strokeWidth=".6"/>
                  <path d="M-3.2-1.2Q-4-4.8-1.6-6.4L-1.2-3.8Q0-3 1.2-3.8L1.6-6.4Q4-4.8 3.2-1.2Q0 0-3.2-1.2Z" fill="#c9d2db" stroke="#33313c" strokeWidth=".6"/>
                </g>
                <g transform="translate(-7.5 -16) rotate(-8) scale(1.15)" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="-.7" y="-1.5" width="1.4" height="8.4" fill="#cfd7df" stroke="#33313c" strokeWidth=".5"/>
                  <rect x="-2" y="-7" width="4" height="5.8" rx="1.7" fill="#f6c343" stroke="#33313c" strokeWidth=".6"/>
                  <path d="M-1-5.5v2.8M.2-5.5v2.8" fill="none" stroke="#c68c1e" strokeWidth=".5"/>
                </g>
                {/* brown toolbox suitcase */}
                <rect x="-14" y="-11.5" width="18" height="9.5" rx="1.5" fill="#a56741"/>
                <rect x="-13" y="-10.8" width="16" height="2.4" rx=".8" fill="#c48a58" stroke="none"/>
                <path d="M-14-6.6h18M-10-11v9.2M0-11v9.2" fill="none" stroke="#6f4427" strokeWidth=".9"/>
                <rect x="-10.8" y="-8" width="2.2" height="2.8" rx=".5" fill="#e9bc58" stroke="#6f4427" strokeWidth=".5"/>
                <rect x="-1.4" y="-8" width="2.2" height="2.8" rx=".5" fill="#e9bc58" stroke="#6f4427" strokeWidth=".5"/>
                <path d="M-9.5-11.5Q-9.5-17.5-4-17.5Q1.5-17.5 1.5-11.5" fill="none" stroke="#6f4427" strokeWidth="2.2"/>
                <path d="M-5.4-7.8l.7 1.5 1.6.2-1.2 1.1.3 1.6-1.4-.8-1.4.8.3-1.6-1.2-1.1 1.6-.2Z" fill="#20558e" stroke="none"/>
                {/* hand gripping the handle */}
                <circle cx="-4" cy="-12" r="3.5" fill={skin}/>
                <path d="M-5.8-13.2q1.8.8 3.6 0M-5.8-11.2q1.8.8 3.6 0" fill="none" stroke="#b6774a" strokeWidth=".5" strokeLinecap="round"/>
              </>
            ) : (
              <circle cx="-4" cy="-12" r="3.5" fill={skin}/>
            )}
          </g>
        )}
        {name === "zoro" && <g>
          <g stroke="#33282e" strokeWidth=".8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16.5-27Q21.5-27.5 21-23.5Q20.5-20 15.5-21" fill="none" stroke="#8d5b2b" strokeWidth="1.7"/>
            <path d="M5-29.5h11l-1 9.5H5.8Z" fill="#efaa32"/>
            <path d="M6.2-25.2h9.3l-.4 4.4H6.6Z" fill="#d98a1e" opacity=".55" stroke="none"/>
            <path d="M7-28.2v7.4" fill="none" stroke="#ffe49a" strokeWidth=".8" opacity=".8"/>
            <path d="M4.2-29Q3.6-32.3 6.3-32.2Q6.5-35 9.6-33.7Q11-36 13.4-33.5Q16.5-34.2 15.9-30.5Q17.4-28.6 15.4-27.2Q13-26 11.5-28Q9.4-25.9 7.4-27.8Q5.5-26.5 4.2-29Z" fill="#fff8e8" stroke="#8a6a45" strokeWidth=".7"/>
            <circle cx="8" cy="-31.2" r=".6" fill="#fff" stroke="none"/>
            <circle cx="11.6" cy="-31.8" r=".5" fill="#fff" stroke="none"/>
            <circle cx="13.6" cy="-30.4" r=".45" fill="#fff" stroke="none"/>
          </g>
          <circle cx="6" cy="-22" r="3.5" fill={skin} stroke="#332832" strokeWidth=".9"/>
        </g>}
        {name === "usopp" && <>
          <g transform="translate(5.3 -18.3) rotate(72) scale(.85)" stroke="#2e3a2a" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
            {/* green slingshot frame */}
            <path d="M0 6V-8" fill="none" stroke="#4f9a45" strokeWidth="3.8"/>
            <path d="M0-7Q-6-11-9-21M0-7Q6-11 9-21" fill="none" stroke="#4f9a45" strokeWidth="3.1"/>
            <path d="M0-7V-14M0-7Q-5-11-7-19M0-7Q5-11 7-19" fill="none" stroke="#8cc46f" strokeWidth="1" opacity=".9"/>
            <path d="M-2 2h4M-2 4h4" fill="none" stroke="#2f6b37" strokeWidth="1"/>
            {/* elastic bands and pouch */}
            <path d="M-8.6-20 0-10.5 8.6-20" fill="none" stroke="#38432e" strokeWidth="1.3"/>
            <path d="M-2.2-12.2h4.4l1.4 3.6h-7.2Z" fill="#6f7f3c"/>
          </g>
          {/* hand gripping the slingshot */}
          <circle cx="5.3" cy="-18.3" r="3.5" fill={skin} stroke="#332832" strokeWidth=".9"/>
          <path d="M3.4-19.3q1.9.7 3.7 0M3.4-17.3q1.9.7 3.7 0" fill="none" stroke="#8a5433" strokeWidth=".5" strokeLinecap="round"/>
        </>}
      </g>
      </g>
    </g>
  );
}
