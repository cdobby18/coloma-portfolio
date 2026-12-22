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
};

export function CrewFigure({ name, delay, seated = false }) {
  const { shirt, skin, pivot, scale, outline } = crew[name];
  const wide = name === "jinbei" || name === "franky";
  return (
    <g className={seated ? "sitter" : "walker"} style={{ "--beat": delay + "s" }} fill={shirt}>
      <ellipse rx="15" ry="3" fill="#805e40" opacity=".2" />
      {seated && <path fill="#896246" d="M-12-21h3v10H6V0H3v-8H-9v8h-3Z"/>}
      <g className="worker-body" stroke="#332832" strokeWidth=".9" strokeLinejoin="round">
        {[-1, 1].map(side => (
          <g key={side} className={side === 1 ? "leg near" : "leg"} fill={side === 1 ? "#454057" : "#343147"}>
            <path d={seated ? "M-5-15H9v12H4v-7h-9Z" : "M-4-15h7v13h-7Z"} />
            <rect x={seated ? 4 : -4} y="-5" width="10" height="5" rx="1" fill="#292738"/>
          </g>
        ))}
        <g transform={wide ? "scale(1.4 1)" : undefined}>
          <path d="M-7-28H7L9-11H-9Z"/>
          <path d="M-3-26l5 8 5-8" fill={name === "sanji" ? "#ffc043" : skin}/>
          <path d="M-8-15H8" stroke={name === "zoro" ? "#902234" : "#422a25"} strokeWidth="3"/>
          {name === "jinbei" && <path d="M-4-24l8 8 5-5M-2-14l-4 4" fill="none" stroke="#fff0cf" strokeWidth="2.5"/>}
        </g>
        {name === "zoro" && <g strokeWidth="2" strokeLinecap="round">
          <path d="M-20-5 10-19M-21-10 11-16"/><path d="M-20-8 11-17" stroke="#e6cd93"/>
        </g>}
        <g className="worker-head">
          <g transform={`translate(1 -24) scale(${scale} ${Math.abs(scale)}) translate(${-pivot[0]} ${-pivot[1]})`}>
            <clipPath id={`face-${name}`}><path d={outline}/></clipPath>
            <image href="/crew.webp" width="2172" height="724" clipPath={`url(#face-${name})`}/>
          </g>
        </g>
        <g className={name === "usopp" || name === "zoro" ? "carrying" : "arm"}>
          <rect x="-8" y="-24" width="7" height="12" rx="3"/>
          <circle cx="-4" cy="-12" r="3.5" fill={skin}/>
          {name === "franky" && <>
            <rect x="-12" y="-14" width="14" height="7" rx="3" fill="#bb2721"/>
            <rect x="-12" y="-23" width="14" height="12" rx="3" fill="#d3dbe3"/>
            <path d="m-5-22 1.4 3.4 3.6.1-3 2.4 1 3.6-3-2-3 2 1-3.6-3-2.4 3.6-.1Z" fill="#20558e" stroke="none"/>
          </>}
        </g>
        {name === "zoro" && <g fill="#b8ab70">
          <path d="M5-31h11l-1 10H6Z"/>
          <path stroke="#776541" d="M6-28h9M6-25h9"/>
          <circle cx="6" cy="-22" r="3.5" fill={skin}/>
        </g>}
        {name === "usopp" && <g fill="#a26538">
          <path d="M7-16v-5h7v5" fill="none" strokeWidth="2"/>
          <rect x="3" y="-17" width="16" height="10" rx="1"/>
          <path d="M3-13h16m-8-2v4"/>
        </g>}
      </g>
    </g>
  );
}
