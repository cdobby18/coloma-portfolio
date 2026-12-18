import { useState, useEffect, useRef } from "react";
import { Icon, ArrowUpRight, FileDown, CopyIcon, CheckIcon, ClockIcon, PinIcon, SunIcon, MoonIcon, SparkIcon, GitHubIcon, LinkedInIcon, MailIcon, useInView, useManilaTime, Reveal, Section, SectionHead, timeAgo, escapeHtml, TOKEN_RE, highlightLine, runIdeInline, runIdeCode, IdeWindow, BackToTop } from "../components/primitives";
import { NAV_LINKS, SECTION_SPY, SKILL_GROUPS, EXPERIENCE, PROJECTS, CERTIFICATIONS, HOW_I_WORK, IDE_DEFAULT_CODE, IDE_DEFAULT_OUTPUT, EMAIL, EMAIL_RE, GH_START } from "../content";
import { useColors } from "../theme";

export function Hero() {
  const time = useManilaTime();
  const workflow = useRef(null);

  return (
    <section id="hero" className="hero">
      <div className="shell">
        <div className="hero-grid">
          <div className="hero-intro">
            <span className="status-pill">
              <span className="status-dot" />
              Available for AI engineering roles
            </span>

            <h1 className="hero-title">Carl Joshua{" "}<br /><span>Coloma</span></h1>

            <p className="hero-role">
              AI &amp; Automation Engineer
              <span className="hero-role-sep">/</span>
              <span className="muted">Manila, Philippines</span>
            </p>

            <p className="hero-edu">BS Computer Science · FEU Tech · 2026</p>

            <div className="hero-bio">
              <p>
                I'm an aspiring AI Engineer interested in building AI applications, from retrieval-augmented generation (RAG) to AI agents and automation.
              </p>
              <p>
                I enjoy turning ideas into working systems, experimenting with LLMs, and figuring out how to make AI applications more reliable beyond the demo. Currently focused on backend AI engineering, production workflows, and AI-native development.
              </p>
            </div>

            <button className="workflow-trigger" type="button" aria-haspopup="dialog" aria-controls="workflow-dialog" onClick={() => workflow.current.showModal()}>
              How I work <span aria-hidden="true">↗</span>
            </button>

            <div className="hero-focus">
              {["Python", "Agentic AI", "GenAI"].map((f) => (
                <span key={f}>{f}</span>
              ))}
            </div>

            <div className="hero-stats">
              {[
                ["03", "Internships"],
                ["03", "Projects shipped"],
                ["01", "Best thesis award"],
              ].map(([n, label]) => (
                <div className="hero-stat" key={label}>
                  <span className="stat-num">{n}</span>
                  <span className="stat-label">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-side">
            <div className="portrait">
              <picture>
                <source srcSet="/pic-portrait.webp" type="image/webp" />
                <img
                  src="/pic.jpeg"
                  alt="Carl Joshua Coloma"
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                />
              </picture>
            </div>
            <div className="portrait-cap">
              <span><PinIcon size={12} /> Manila, PH</span>
              <span>{time ? `${time} PHT` : "—"}</span>
            </div>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">View projects <ArrowUpRight /></a>
              <a
                className="btn btn-secondary"
                href="/cv-coloma.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Carl-Coloma-Resume.pdf"
              >
                <FileDown /> Download résumé
              </a>
            </div>

            <div className="social-row">
              <a className="social" href="https://github.com/cdobby18" target="_blank" rel="noopener noreferrer">
                <GitHubIcon /> GitHub
              </a>
              <a className="social" href="https://linkedin.com/in/carl-joshua-coloma" target="_blank" rel="noopener noreferrer">
                <LinkedInIcon /> LinkedIn
              </a>
              <a className="social" href="mailto:carljoshuamcoloma@gmail.com">
                <MailIcon /> Email
              </a>
            </div>
          </div>
        </div>


      </div>
      <dialog
        ref={workflow}
        id="workflow-dialog"
        className="workflow-dialog"
        aria-labelledby="workflow-title"
        onClick={event => {
          if (event.target === event.currentTarget) workflow.current.close();
        }}
      >
        <div className="gh-how">
          <div className="gh-how-head">
            <header className="workflow-head">
              <h2 id="workflow-title">My AI-Native Workflow</h2>
              <button type="button" aria-label="Close workflow" onClick={() => workflow.current.close()}>×</button>
            </header>
            <p className="gh-how-lede">I use AI throughout the development process — from planning and implementation to testing, reviewing, and verifying what gets shipped.</p>
          </div>
          <ol className="gh-how-list">
            {HOW_I_WORK.map(([n, title, body]) => (
              <li key={n}>
                <span className="gh-how-num">{n}</span>
                <span className="gh-how-text">
                  <span className="gh-how-title">{title}</span>
                  <span className="gh-how-body">{body}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="gh-how-foot">
            <span className="gh-how-loop">plan → build → test → inspect → review → revise → verify</span>
            <a className="text-link" href="/blog/aidlc.html">
              Read the full AIDLC workflow <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </dialog>
    </section>
  );
}
