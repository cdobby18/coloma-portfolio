import { createPortal } from "react-dom";
import { useEffect, useState } from "react";
import "../styles/stretch.css";

export function StretchToTop() {
  const [reach, setReach] = useState(null);

  function launch(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    event.preventDefault();
    if (reach) return;
    const { right, top } = event.currentTarget.getBoundingClientRect();
    setReach({ x: Math.min(right - 8, window.innerWidth - 42), y: top });
  }

  useEffect(() => {
    if (!reach) return;
    const cancel = () => setReach(null);
    window.addEventListener("wheel", cancel);
    window.addEventListener("touchmove", cancel);
    return () => {
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchmove", cancel);
    };
  }, [reach]);

  function pull(event) {
    if (event.animationName === "release-grip") setReach(null);
    if (event.animationName !== "reach-up") return;

    // Keep the hand anchored and pull the cuff up with the page.
    const arm = event.currentTarget;
    const distance = window.scrollY;
    const start = performance.now();
    function move(now) {
      if (!arm.isConnected) return;
      const t = Math.min(1, (now - start) / 700);
      const progress = t * t * (3 - 2 * t);
      window.scrollTo({ top: distance * (1 - progress), behavior: "instant" });
      arm.style.bottom = `calc((100% - 84px) * ${progress})`;
      if (t < 1) requestAnimationFrame(move);
      else {
        arm.classList.add("released");
        window.location.hash = "top";
      }
    }
    requestAnimationFrame(move);
  }

  return (
    <>
      <a href="#top" onClick={launch}>Back to top ↑</a>
      {reach && createPortal(
        <span aria-hidden="true" className="stretch-arm"
          style={{ left: reach.x, "--start": reach.y + "px" }}
          onAnimationEnd={pull}>
          <svg viewBox="0 0 80 88" fill="#ffbd86" stroke="#38201e" strokeWidth="2.4"
            strokeLinecap="round" strokeLinejoin="round">
            <path d="M28 78v-8Q15 60 16 42V29h44v16q0 13-8 24v9" />
            <path fill="#e88a5d" stroke="none" d="M50 77v-9q9-13 8-26l-5 2q1 14-9 22v11Z" />
            <path className="grip-thumb" d="M53 60Q69 53 72 34q0-8-7-5l-12 15" />
            <g className="grip-fingers">
              {[19, 24, 26, 21].map((length, i) => (
                <rect key={i} x={16 + i * 11} y={30 - length} width="11" height={length + 5} rx="5.5" />
              ))}
            </g>
            <path fill="none" stroke="#d87348" d="M32 64q6 4 12 2" />
          </svg>
        </span>, document.body
      )}
    </>
  );
}
