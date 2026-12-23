// Each outline uses its source illustration's coordinates, with the neck as pivot.
const original = { href: "/crew.webp", width: 2172, height: 724 };
const trio = { href: "/luffy-nami-brook.webp", width: 1774, height: 887 };

const crew = {
  luffy: {
    source: trio, pivot: [402, 494], scale: .078, shirt: "#dc3624", skin: "#ffbb82",
    outline: "M123 401 147 214 225 82 407 20 616 75 655 193 643 280 594 348Q627 447 477 498L436 456 383 442 323 477 250 483 156 480Z",
  },
  nami: {
    source: trio, pivot: [849, 490], scale: .086, shirt: "#239588", skin: "#ffc699",
    outline: "M608 497 632 416 659 400 640 318 668 191 777 97 955 99 1077 221 1060 372 1074 494 1046 574 1007 475 971 488 929 493 869 482Q887 406 826 452L810 466 769 492 730 484 694 535 666 568Z",
  },
  brook: {
    source: trio, pivot: [1353, 477], scale: -.077, shirt: "#30243a", skin: "#fff1db",
    outline: "M1067 289 1111 116 1271 50 1410 78 1429 0 1620 0 1602 143 1669 239 1676 468 1563 525 1534 444 1487 423 1428 454 1372 479 1300 464 1298 428 1190 411 1138 410 1116 430 1063 378Z",
  },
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
  const { shirt, skin, pivot, scale, outline, source = original } = crew[name];
  const wide = name === "jinbei" || name === "franky";
  return (
    <g className={seated ? "sitter" : "walker"} style={{ "--beat": delay + "s" }} fill={shirt}>
      <ellipse rx="15" ry="3" fill="#805e40" opacity=".2" />
      {seated && <path fill="#896246" d="M-12-21h3v10H6V0H3v-8H-9v8h-3Z"/>}
      <g className="worker-body" stroke="#332832" strokeWidth=".9" strokeLinejoin="round">
        {[-1, 1].map(side => (
          <g key={side} className={side === 1 ? "leg near" : "leg"}
            fill={side === 1 ? "#454057" : "#343147"}>
            <path d={seated ? "M-5-15H9v12H4v-7h-9Z" : "M-4-15h7v13h-7Z"} />
            <rect x={seated ? 4 : -4} y="-5" width="10" height="5" rx="1"
              fill="#292738" />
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
              <image {...source} clipPath={`url(#face-${name})`}/>
            </g>
        </g>
          <g className={["usopp", "zoro", "luffy", "nami"].includes(name) ? "carrying" : name === "franky" ? "toolbox-arm" : "arm"}>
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
        {name === "luffy" && <g className="prop"><g transform="rotate(25 6 -18)">
          <path d="M6-22v9m-2 0h4" stroke="#ffedce" strokeWidth="3" strokeLinecap="round"/>
          <rect x="0" y="-33" width="13" height="14" rx="6" fill="#a64621"/>
          <path d="M3-26q0-4 4-4" fill="none" stroke="#ffbd71" strokeWidth="2"/>
          <circle cx="6" cy="-17" r="3" fill={skin}/>
        </g></g>}
        {name === "nami" && <g>
          <g className="fruit">
          <circle cx="10" cy="-23" r="5" fill="#ff951b"/>
          <path d="M10-28q2-5 7-3-2 5-7 3" fill="#519346"/>
          </g>
          <path d="M-6-14H6" stroke="#ffebbe" strokeWidth="2"/>
        </g>}
        {name === "brook" && <g>
          <path d="M-7-24q-1-4 8 1 10-5 8 2l-1 4-7-3-7 3Z" fill="#5477c1"/>
          <circle cx="1" cy="-21" r="2" fill="#f5bc48"/>
          <g className="melody" stroke="#b88032" strokeWidth="2" fill="#efb344">
            <path d="M24-33v-9l6-2v9" fill="none"/>
            <ellipse cx="22" cy="-33" rx="2" ry="1.4"/>
            <ellipse cx="28" cy="-35" rx="2" ry="1.4"/>
          </g>
        </g>}
        {name === "zoro" && <g className="prop">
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
        {name === "zoro" && <path className="question" opacity="0" d="M21-45q0-8 8-6t0 9q-4 1-4 5m0 4v.2" fill="none" stroke="var(--text)" strokeWidth="2.5" strokeLinecap="round"/>}
        {name === "usopp" && <g className="prop">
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
        </g>}
      </g>
    </g>
  );
}
