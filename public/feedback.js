(() => {
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  const preference = "portfolio-sound";
  let enabled = true;
  let audio;
  let lastHover = -Infinity;

  try {
    enabled = localStorage.getItem(preference) !== "off";
  } catch { /* Use the current page's setting when storage is unavailable. */ }

  // Create audio only during a user gesture. Hover never requests playback permission.
  async function play(hover = false) {
    if (!enabled || !AudioEngine) return;
    if (hover && audio?.state !== "running") return;
    try {
      audio ??= new AudioEngine();
      if (audio.state !== "running") await audio.resume();
      if (!enabled) return;

      const start = audio.currentTime;
      const end = start + (hover ? 0.045 : 0.085);
      const tone = audio.createOscillator();
      const gain = audio.createGain();
      tone.frequency.setValueAtTime(hover ? 880 : 660, start);
      tone.frequency.exponentialRampToValueAtTime(hover ? 740 : 392, end);
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(hover ? 0.024 : 0.06, start + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, end);
      tone.connect(gain).connect(audio.destination);
      tone.start(start);
      tone.stop(end);
    } catch { /* Audio is optional on devices that restrict playback. */ }
  }

  customElements.define("sound-toggle", class extends HTMLElement {
    connectedCallback() {
      if (!AudioEngine) {
        this.hidden = true;
        return;
      }
      if (this.firstElementChild) return;
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", "Interface sounds");
      button.innerHTML = `
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" aria-hidden="true">
          <path d="M3 9h4l5-4v14l-5-4H3z"/>
          <path class="sound-waves" d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>
          <path class="muted-mark" d="m16 10 5 5m0-5-5 5"/>
        </svg>`;
      const update = () => {
        button.setAttribute("aria-pressed", String(enabled));
        button.title = enabled ? "Mute sounds" : "Enable sounds";
      };
      button.addEventListener("click", () => {
        enabled = !enabled;
        try { localStorage.setItem(preference, enabled ? "on" : "off"); } catch {}
        update();
        if (enabled) play();
      });
      update();
      this.append(button);
    }
  });

  // Each theme switch replaces the SVG. Only animate icons after user input.
  document.addEventListener("click", event => {
    event.target.closest(".appearance, .site-theme-opt, .theme-toggle")?.classList.add("theme-animated");
  }, true);

  const controls = "a[href], button:enabled, summary, select:enabled, input[type=range]:enabled";
  document.addEventListener("click", event => {
    if (event.target.closest(controls) && !event.target.closest("sound-toggle")) play();
  }, true);

  document.addEventListener("pointerover", event => {
    if (event.pointerType !== "mouse" || event.buttons || !enabled) return;
    const control = event.target.closest(controls);
    if (!control || control.contains(event.relatedTarget)) return;
    const now = performance.now();
    if (now - lastHover < 110) return;
    lastHover = now;
    play(true);
  });
})();
