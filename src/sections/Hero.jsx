import { useRef } from "react";
import { PinIcon, GitHubIcon, LinkedInIcon, MailIcon, FileDown, useManilaTime } from "../components/primitives";
import { Harbor } from "../components/Harbor";
import { HOW_I_WORK, EMAIL } from "../content";

export function Hero() {
  const time = useManilaTime();
  const workflow = useRef(null);
  return (
    <section id="hero">
      <div className="identity">
        <img className="headshot" src="/pic-portrait.webp" alt="Carl Joshua Coloma" fetchPriority="high" />
        <div>
          <h1>Carl Joshua Coloma</h1>
          <p>AI &amp; Automation Engineer</p>
          <div className="location"><PinIcon size={14} />Manila, PH <span>{time}</span></div>
          <Harbor />
        </div>
      </div>
      <p className="intro">I’m an AI engineer who follows an AIDLC workflow. I like starting with a rough idea, building something people can try, and learning from what they do with it. I’m open to AI engineering roles.</p>
      <div className="connections">
        <a href="https://github.com/cdobby18"><GitHubIcon /><span>GitHub</span></a>
        <a href="https://linkedin.com/in/carl-joshua-coloma"><LinkedInIcon /><span>LinkedIn</span></a>
        <a href={`mailto:${EMAIL}`}><MailIcon /><span>Email</span></a>
        <a href="/cv-coloma.pdf" download="Carl-Coloma-Resume.pdf"><FileDown />Résumé</a>
        <button id="workflow" type="button" aria-haspopup="dialog" onClick={() => { workflow.current.showModal(); workflow.current.scrollTop = 0; }}>How I work</button>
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
        <header className="workflow-head">
          <h2 id="workflow-title">How I work</h2>
          <button type="button" aria-label="Close workflow" onClick={() => workflow.current.close()}>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M4 4l10 10M14 4 4 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </header>
        <p className="workflow-intro">
          I use an AI-assisted development lifecycle (AIDLC). AI helps me plan, build, and test. I review the code and decide what ships.
        </p>
        <ol className="workflow-steps">
          {HOW_I_WORK.map(([number, title, body]) => (
            <li key={number}>
              <span aria-hidden="true">{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </li>
          ))}
        </ol>
      </dialog>
    </section>
  );
}
