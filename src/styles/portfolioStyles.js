/* Global styles for the portfolio shell and sections.
   Kept as a template function because every token comes from the
   active theme object. */

import { SANS, DISPLAY, MONO } from "../theme";

export const buildStyles = (theme) => `
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }

        :root {
          --bg: ${theme.bg};
          --surface: ${theme.surface};
          --surface-2: ${theme.surfaceHigh};
          --border: ${theme.border};
          --border-strong: ${theme.borderStrong};
          --text: ${theme.textPrimary};
          --text-2: ${theme.textSecondary};
          --muted: ${theme.textMuted};
          --accent: ${theme.accent};
          --accent-soft: ${theme.accentSoft};
          --accent-border: ${theme.accentBorder};
          --nav-bg: ${theme.navBg};
          --chip-bg: ${theme.chipBg};
          --chip-border: ${theme.chipBorder};
          --sans: ${SANS};
          --display: ${DISPLAY};
          --mono: ${MONO};
        }

        html { scroll-behavior: smooth; scroll-padding-top: 80px; }
        @media (max-width: 916px) { html { scroll-padding-top: 60px; } }
        body {
          background: var(--bg);
          color: var(--text);
          font-family: var(--sans);
          line-height: 1.5;
          transition: background-color 250ms ease, color 250ms ease;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          text-rendering: optimizeLegibility;
          font-kerning: normal;
        }
        #root { width: 100%; max-width: 100%; min-height: 100svh; text-align: left; }
        .skip-link {
          position: fixed;
          top: 10px;
          left: 10px;
          z-index: 200;
          padding: 10px 15px;
          border-radius: 8px;
          background: var(--text);
          color: var(--bg);
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
          transform: translateY(-160%);
          transition: transform 180ms ease;
        }
        .skip-link:focus,
        .skip-link:focus-visible { transform: translateY(0); }
        a { color: inherit; }
        button { font-family: inherit; }
        ::selection { background: var(--accent); color: #fff; }
        ::-webkit-scrollbar { width: 8px; height: 8px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: var(--border-strong); border-radius: 8px; }
        a:focus-visible, button:focus-visible, input:focus-visible, textarea:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 3px;
        }

        .mono-label {
          font-family: var(--mono);
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--muted);
        }
        /* buttons & links */
        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 18px;
          border: 1px solid transparent;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          line-height: 1.2;
          text-decoration: none;
          white-space: nowrap;
          cursor: pointer;
          transition: all 180ms ease;
        }
        .btn-primary { background: var(--text); color: var(--bg); border-color: var(--text); }
        .btn-primary:hover { opacity: 0.85; }
        .btn-secondary { background: var(--surface); color: var(--text); border-color: var(--border-strong); }
        .btn-secondary:hover { background: var(--surface-2); border-color: var(--text-2); }
        .text-link {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 13px;
          font-weight: 500;
          color: var(--accent);
          text-decoration: none;
          background: none;
          border: 0;
          padding: 0;
          cursor: pointer;
        }
        .text-link:hover { text-decoration: underline; text-underline-offset: 3px; }
        /* how i work — horizontal band */
        .gh-how {
          margin-top: 20px;
          padding: 22px 24px 24px;
          border: 1px solid var(--border);
          border-radius: 16px;
          background: var(--surface);
        }
        .gh-how-head { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
        .gh-how-lede { max-width: 64ch; font-size: 15px; line-height: 1.6; color: var(--muted); }
        .gh-how-list {
          list-style: none;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 18px;
          margin-top: 26px;
        }
        .gh-how-list li {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 7px;
          padding-top: 18px;
          border-top: 1px solid var(--border);
        }
        .gh-how-num {
          position: absolute;
          top: -11px;
          left: 0;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 22px;
          height: 22px;
          border: 1px solid var(--border);
          border-radius: 6px;
          background: var(--surface);
          font-family: var(--mono);
          font-size: 11px;
          color: var(--muted);
        }
        .gh-how-text { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
        .gh-how-title { font-size: 15px; font-weight: 600; line-height: 1.35; color: var(--text); }
        .gh-how-body { font-size: 14px; line-height: 1.6; color: var(--muted); }
        .gh-how-foot {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          margin-top: 24px;
          padding-top: 14px;
          border-top: 1px solid var(--border);
        }
        .gh-how-loop {
          font-family: var(--mono);
          font-size: 10.5px;
          line-height: 1.6;
          letter-spacing: 0.02em;
          color: var(--muted);
        }

        /* github */
        .gh-card {
          display: grid;
          grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
          gap: 24px;
          margin-top: 24px;
          margin-bottom: 20px;
          padding: 20px;
          border: 1px solid var(--border);
          border-radius: 14px;
          background: var(--surface);
        }
        .gh-main { min-width: 0; container-type: inline-size; }
        .gh-side {
          display: flex;
          flex-direction: column;
          gap: 14px;
          min-width: 0;
          padding-left: 24px;
          border-left: 1px solid var(--border);
        }
        .gh-head {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 16px;
        }
        .gh-total {
          display: flex;
          align-items: baseline;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 4px;
          font-size: 12.5px;
          color: var(--muted);
        }
        .gh-total strong {
          font-family: var(--display);
          font-size: 26px;
          font-weight: 600;
          line-height: 1;
          letter-spacing: -0.02em;
          color: var(--text);
        }
        .gh-graph { display: flex; gap: 2px; overflow-x: auto; padding-bottom: 6px; }
        .gh-week { display: flex; flex-direction: column; gap: 2px; }
        .gh-cell { width: 6px; height: 6px; border-radius: 2px; flex-shrink: 0; display: inline-block; }
        @container (min-width: 350px) { .gh-cell { width: 7px; height: 7px; } }
        @container (min-width: 400px) { .gh-cell { width: 8px; height: 8px; } }
        @container (min-width: 480px) {
          .gh-cell { width: 9px; height: 9px; }
          .gh-graph,
          .gh-week { gap: 3px; }
        }
        @container (min-width: 545px) { .gh-cell { width: 11px; height: 11px; } }
        .gh-legend {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 10px;
          font-family: var(--mono);
          font-size: 10.5px;
          color: var(--muted);
        }
        .gh-scale { display: inline-flex; align-items: center; gap: 4px; }
        .gh-scale span:first-child { margin-right: 3px; }
        .gh-scale span:last-child { margin-left: 3px; }
        .gh-stats {
          display: flex;
          gap: 24px;
          margin-top: 14px;
          padding-top: 12px;
          border-top: 1px solid var(--border);
        }
        .gh-stat { display: flex; flex-direction: column; gap: 2px; }
        .gh-stat-num { font-family: var(--display); font-size: 16px; font-weight: 600; line-height: 1; color: var(--text); }
        .gh-stat-label { font-family: var(--mono); font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; color: var(--muted); }
        .gh-repos {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .gh-side .gh-repos { margin-top: 0; padding-top: 0; border-top: 0; }
        .gh-repos-label {
          margin-bottom: 4px;
          font-family: var(--mono);
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .gh-repo {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 7px 0;
          border-bottom: 1px solid var(--border);
          text-decoration: none;
          color: var(--text);
        }
        .gh-repo:last-child { border-bottom: 0; padding-bottom: 0; }
        .gh-repo-name {
          flex: 1;
          min-width: 0;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          font-family: var(--mono);
          font-size: 12px;
          transition: color 180ms ease;
        }
        .gh-repo-meta { display: inline-flex; gap: 8px; font-family: var(--mono); font-size: 10.5px; color: var(--muted); }
        .gh-repo svg { flex-shrink: 0; color: var(--muted); transition: color 180ms ease, transform 180ms ease; }
        .gh-repo:hover .gh-repo-name,
        .gh-repo:hover svg { color: var(--accent); }
        .gh-repo:hover svg { transform: translate(1px, -1px); }
        .gh-foot {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 14px;
          align-items: center;
          margin-top: auto;
          padding-top: 14px;
          border-top: 1px solid var(--border);
        }
        .commit-card {
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--bg);
          padding: 10px 12px;
          min-width: 0;
        }
        .commit-top { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 4px; }
        .commit-repo { font-family: var(--mono); font-size: 11px; font-weight: 600; color: var(--accent); }
        .commit-sha { font-family: var(--mono); font-size: 11px; color: var(--muted); }
        .commit-time { margin-left: auto; font-family: var(--mono); font-size: 11px; color: var(--muted); }
        .commit-msg {
          font-size: 12.5px;
          line-height: 1.5;
          color: var(--text);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .gh-meta {
          display: flex;
          flex-direction: row;
          flex-wrap: wrap;
          gap: 6px 16px;
          font-family: var(--mono);
          font-size: 11px;
          letter-spacing: 0.04em;
          color: var(--muted);
          white-space: nowrap;
        }
        .gh-meta span,
        .gh-meta a { display: inline-flex; align-items: center; gap: 6px; }
        .gh-meta a { color: inherit; text-decoration: none; transition: color 180ms ease; }
        .gh-meta a:hover { color: var(--accent); }

        /* footer */
        .to-top {
          position: fixed;
          right: 20px;
          bottom: 20px;
          z-index: 90;
          width: 38px;
          height: 38px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--nav-bg);
          color: var(--text-2);
          cursor: pointer;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: var(--shadow);
          transition: all 180ms ease;
        }
        .to-top:hover { color: var(--text); border-color: var(--border-strong); transform: translateY(-2px); }

        @media (max-width: 760px) {
          .gh-card { grid-template-columns: minmax(0, 1fr); }
          .gh-side { padding: 0; border: 0; }
          .gh-foot { grid-template-columns: minmax(0, 1fr); }
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition: none !important;
          }
          html { scroll-behavior: auto; }
        }
      `;
