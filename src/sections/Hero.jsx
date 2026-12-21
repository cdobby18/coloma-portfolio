import { useRef } from "react";
import { ArrowUpRight, PinIcon, GitHubIcon, LinkedInIcon, MailIcon, FileDown, useManilaTime } from "../components/primitives";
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
        </div>
      </div>
      <p className="intro">I’m an AI engineer who follows an AIDLC workflow. I like starting with a rough idea, building something people can try, and learning from what they do with it. I’m open to AI engineering roles.</p>
      <div className="connections">
        <a href="https://github.com/cdobby18"><GitHubIcon /><span>GitHub</span></a>
        <a href="https://linkedin.com/in/carl-joshua-coloma"><LinkedInIcon /><span>LinkedIn</span></a>
        <a href={`mailto:${EMAIL}`}><MailIcon /><span>Email</span></a>
        <a href="/cv-coloma.pdf" download="Carl-Coloma-Resume.pdf"><FileDown />Résumé</a>
        <button id="workflow" type="button" aria-haspopup="dialog" onClick={() => workflow.current.showModal()}>How I work <ArrowUpRight /></button>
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
              <h2 id="workflow-title">My AIDLC workflow</h2>
              <button type="button" aria-label="Close workflow" onClick={() => workflow.current.close()}>×</button>
            </header>
            <p className="gh-how-lede">AIDLC stands for AI-assisted development lifecycle. I use AI to help plan, implement, and test changes. I review the code and verify the result before shipping.</p>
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
          </div>
        </div>
      </dialog>
    </section>
  );
}
