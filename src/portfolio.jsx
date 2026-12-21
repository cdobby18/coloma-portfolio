import RagDemo from "./demo/RagDemo";
import { useState, useEffect, useRef } from "react";
import { buildStyles } from "./styles/portfolioStyles";
import { ThemeCtx, DARK, LIGHT } from "./theme";
import { NAV_LINKS } from "./content";
import {
  Icon, SunIcon, MoonIcon, ArrowUpRight,
} from "./components/primitives";
import "./styles/cover.css";
import { Hero } from "./sections/Hero";
import { ExperienceSection } from "./sections/Experience";
import { ProjectsSection } from "./sections/Projects";
import { StackSection } from "./sections/Stack";
import { CertificationsSection } from "./sections/Certs";
import { ContactSection } from "./sections/Contact";

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeMode, setThemeMode] = useState(() => {
    try {
      const stored = localStorage.getItem("op-theme");
      if (stored === "dark" || stored === "light" || stored === "system") return stored;
    } catch { /* ignore */ }
    return "light";
  });
  const [systemDark, setSystemDark] = useState(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const isDark = themeMode === "dark" || (themeMode === "system" && systemDark);
  const theme = isDark ? DARK : LIGHT;

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return undefined;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event) => setSystemDark(event.matches);
    if (mq.addEventListener) mq.addEventListener("change", onChange);
    else mq.addListener(onChange);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener("change", onChange);
      else mq.removeListener(onChange);
    };
  }, []);

  useEffect(() => {
    const followAnchor = () => {
      const anchor = window.location.hash.slice(1);
      const target = document.getElementById(anchor === "writing" ? "blog" : anchor);
      if (!target) return;
      if (target instanceof HTMLDetailsElement) target.open = true;
      target.scrollIntoView({ behavior: "instant" });
    };
    followAnchor();
    window.addEventListener("hashchange", followAnchor);
    return () => window.removeEventListener("hashchange", followAnchor);
  }, []);

  useEffect(() => {
    document.documentElement.style.background = theme.bg;
    document.body.style.background = theme.bg;
    document.body.style.color = theme.textPrimary;
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute("content", theme.bg);
    });
    try { localStorage.setItem("op-theme", themeMode); } catch { /* ignore */ }
  }, [theme, isDark, themeMode]);

  const chatDialog = useRef(null);
  const chatTrigger = useRef(null);

  const focusAI = () => {
    const dialog = chatDialog.current;
    if (!dialog || dialog.open) return;
    chatTrigger.current = document.activeElement;
    setMenuOpen(false);
    dialog.showModal();
    dialog.querySelector("#portfolio-ai-input")?.focus();
  };

  useEffect(() => {
    const onKey = (e) => {
      if (document.querySelector("dialog[open]")) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        focusAI();
      }
    };
    const openLinkedChat = () => {
      if (window.location.hash === "#ask") focusAI();
    };
    openLinkedChat();
    window.addEventListener("hashchange", openLinkedChat);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("hashchange", openLinkedChat);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <ThemeCtx.Provider value={theme}>
      <style>{buildStyles(theme)}</style>

      <a className="skip-link" href="#main">Skip to content</a>

      <header className="masthead" onKeyDown={event => {
        if (event.key === "Escape" && menuOpen) {
          closeMenu();
          event.currentTarget.querySelector(".menu-toggle").focus();
        }
      }}>
        <div className="column mast-inner">
          <a className="signature" href="#hero" aria-label="Carl Coloma, home" onClick={closeMenu}>
            <img src="/cjlogo.png" alt="" />
          </a>
          <button type="button" className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-links"
            onClick={() => setMenuOpen(open => !open)}>
            {menuOpen ? "Close" : "Menu"}
          </button>
          <nav id="main-links" className={menuOpen ? "open" : ""} aria-label="Sections">
            {NAV_LINKS.map(link => <a key={link.id} href={link.href || `#${link.id}`} onClick={closeMenu}>{link.label}</a>)}
          </nav>
          <button className="ask" type="button" aria-haspopup="dialog" aria-controls="chat-dialog" onClick={focusAI}>
            <Icon><path d="M20 12a8 8 0 0 1-11 7.4L4 21l1.4-5A8 8 0 1 1 20 12Z"/><path d="M9 11h.01M12 11h.01M15 11h.01"/></Icon>
            Ask CJAI <kbd>⌘K</kbd>
          </button>
          <sound-toggle />
          <button
            className="appearance"
            type="button"
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => setThemeMode(isDark ? "light" : "dark")}
          >
            {isDark ? <SunIcon /> : <MoonIcon />}
          </button>
        </div>
      </header>
      <div className="column home">
        <main id="main">
          <Hero />
          <ProjectsSection />
          <ExperienceSection />
          <section id="blog" className="chapter">
            <div className="chapter-heading">
              <h2>Blog</h2>
            </div>
            {[
              ["aidlc", "AIDLC: The Workflow at a Glance", "Nov 2026"],
              ["the-gap-between-watching-and-building", "The Gap Between Watching and Building", "Aug 2026"],
              ["still-figuring-it-out", "Still Figuring It Out", "Jun 2026"],
            ].map(([slug, title, date]) => (
              <a className="entry" aria-haspopup="dialog" href={`/blog/${slug}.html`} key={slug}>
                <span>{title}</span><small>{date}</small><ArrowUpRight size={17} />
              </a>
            ))}
          </section>
          <StackSection />
          <CertificationsSection />
          <ContactSection />
        </main>
        <footer className="endnote">
          <span>© {new Date().getFullYear()} Carl Joshua Coloma</span>
          <a href="#hero">Back to top ↑</a>
        </footer>
      </div>

      <dialog
        id="chat-dialog"
        className="chat-dialog"
        ref={chatDialog}
        aria-label="CJAI portfolio assistant"
        onClose={() => chatTrigger.current?.focus?.({ preventScroll: true })}
        onClick={event => {
          if (event.target === event.currentTarget) chatDialog.current.close();
        }}
      >
        <RagDemo onClose={() => chatDialog.current.close()} />
      </dialog>
    </ThemeCtx.Provider>
  );
}
