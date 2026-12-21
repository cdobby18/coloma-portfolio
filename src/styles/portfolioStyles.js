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
          margin: 16px 0 24px;
          padding: clamp(14px, 2vw, 18px);
          border: 1px solid var(--border);
          border-radius: 12px;
          background: var(--surface);
          color: var(--text);
          container-type: inline-size;
        }
        .gh-head, .gh-head a, .gh-scale {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .gh-head {
          justify-content: space-between;
          flex-wrap: wrap;
          font-size: 13px;
          color: var(--text-2);
        }
        .gh-head a { color: var(--text); font-size: 15px; font-weight: 600; }
        .gh-stats {
          display: grid;
          grid-template-columns: 1.25fr 1fr 1fr;
          margin: 14px 0 8px;
        }
        .gh-stats div { display: flex; flex-direction: column-reverse; gap: 4px; }
        .gh-stats div + div { border-left: 1px solid var(--border); padding-left: 4cqi; }
        .gh-stats dt { color: var(--text-2); font-size: clamp(11px, 3.6cqi, 14px); }
        .gh-stats dd { margin: 0; font-size: clamp(17px, 5cqi, 21px); line-height: 1.1; font-weight: 600; font-variant-numeric: tabular-nums; }
        .gh-graph {
          display: flex;
          gap: 2px;
          overflow-x: auto;
          scrollbar-width: thin;
          padding-bottom: 3px;
        }
        .gh-week { display: grid; gap: 2px; flex: 0 0 8px; min-width: 0; grid-template-columns: 100%; }
        .gh-month, .gh-legend { font: 11px/18px var(--mono); color: var(--text-2); }
        .gh-month { height: 20px; white-space: nowrap; }
        .gh-cell { display: block; height: 8px; border-radius: 1.5px; }
        .gh-cell[title]:hover { outline: 1px solid var(--text); }
        .gh-legend { display: flex; justify-content: flex-start; margin-top: 2px; }
        .gh-scale { gap: 4px; }
        .gh-scale .gh-cell { width: 8px; }
        .gh-side {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 24px;
          border-top: 1px solid var(--border);
          margin-top: 14px;
          padding-top: 14px;
        }
        @container (max-width: 610px) {
          .gh-side { grid-template-columns: minmax(0, 1fr); gap: 18px; }
        }

        @container (min-width: 620px) {
          .gh-main {
            display: grid;
            grid-template-columns: minmax(160px, 1fr) minmax(0, 538px);
            column-gap: 24px;
            row-gap: 6px;
          }
          .gh-head, .gh-main > .muted-note { grid-column: 1 / -1; }
          .gh-stats {
            grid-area: 2 / 1 / 4 / 2;
            grid-template-columns: 1fr;
            align-content: center;
            gap: 8px;
            margin: 0;
            padding-right: 18px;
            border-right: 1px solid var(--border);
          }
          .gh-stats div { flex-direction: row; align-items: baseline; justify-content: space-between; }
          .gh-stats div + div { border: 0; padding: 0; }
          .gh-stats dt { font-size: 13px; }
          .gh-stats dd { font-size: 17px; }
          .gh-graph, .gh-legend { grid-column: 2; }
        }
        .gh-repos-label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 10px; }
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
        .gh-repo:hover .gh-repo-name { color: var(--accent); }
        .gh-foot { min-width: 0; overflow-wrap: anywhere; }
        .commit-card {
          border: 1px solid var(--border);
          border-radius: 9px;
          background: var(--bg);
          padding: 10px 12px;
          min-width: 0;
        }
        .commit-top { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 4px; }
        .commit-repo { font-family: var(--mono); font-size: 11px; font-weight: 600; color: var(--text); }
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
          margin-top: 12px;
          justify-content: space-between;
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

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition: none !important;
          }
          html { scroll-behavior: auto; }
        }
      `;
