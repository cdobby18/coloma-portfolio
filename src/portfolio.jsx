import { StretchToTop } from "./components/StretchToTop";
import RagDemo from "./demo/RagDemo";
import { useState, useEffect, useRef } from "react";
import { buildStyles } from "./styles/portfolioStyles";
import { ThemeCtx, DARK, LIGHT } from "./theme";
import { NAV_LINKS, POSTS } from "./content";
import {
  Icon, SunIcon, MoonIcon,
} from "./components/primitives";
import "./styles/cover.css";
import { Hero } from "./sections/Hero";
import { ExperienceSection } from "./sections/Experience";
import { ProjectsSection } from "./sections/Projects";
import { StackSection } from "./sections/Stack";
import { CertificationsSection } from "./sections/Certs";
import { ContactSection } from "./sections/Contact";

function PostList({ posts }) {
  return posts.map(({ slug, title, summary, date, minutes, image }) => (
    <a className="post-preview" aria-haspopup="dialog" href={`/blog/${slug}.html`} key={slug}>
      <img src={image} alt="" loading="lazy" width="112" height="76" />
      <span className="post-copy">
        <strong>{title}</strong>
        <span>{summary}</span>
        <small>{date} · {minutes} min read</small>
      </span>
    </a>
  ));
}

function BlogArchive() {
  return (
    <section id="blog" className="blog-archive">
      <header>
        <h1>Notes from the build  </h1>
        <p className="intro">Personal notes on learning AI engineering and building my first projects.</p>
      </header>
      <PostList posts={POSTS} />
      <a className="archive-contact" href="/#contact">Get in touch</a>
    </section>
  );
}

function HomeSections() {
  return (
    <>
      <Hero />
      <ProjectsSection />
      <ExperienceSection />
      <section id="blog" className="chapter">
        <div className="chapter-heading">
          <h2>Writing</h2>
          <a href="/blog.html">View all</a>
        </div>
        <PostList posts={POSTS.slice(0, 3)} />
      </section>
      <StackSection />
      <CertificationsSection />
      <ContactSection />
    </>
  );
}

function SectionLinks({ open, onNavigate, archive }) {
  const [current, setCurrent] = useState(archive ? "blog" : null);

  useEffect(() => {
    if (archive) return;
    const sections = NAV_LINKS.map(link => document.getElementById(link.id));
    const header = document.querySelector(".masthead");
    function update() {
      const threshold = header.offsetHeight + 48;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const visible = sections.findLast(section => section && section.getBoundingClientRect().top <= threshold);
      setCurrent(atEnd ? sections.at(-1)?.id : visible?.id);
    }

    // Expanding a project or loading fonts can move the next section without scrolling.
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [archive]);

  return (
    <nav id="main-links" className={open ? "open" : ""} aria-label="Sections">
      {NAV_LINKS.map(link => (
        <a key={link.id} href={link.href || `${archive && link.id !== "blog" ? "/" : ""}#${link.id}`} onClick={onNavigate}
          aria-current={link.id === current ? "location" : undefined}>
          {link.label}
        </a>
      ))}
    </nav>
  );
}

export default function Portfolio({ archive = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 917px)");
    const close = () => setMenuOpen(false);
    function dismissOutside(event) {
      if (!event.target.closest("#main-links, .menu-toggle")) close();
    }
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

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
      if (anchor === "workflow" && !document.querySelector("dialog[open]")) target.click();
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
          <a className="signature" href={archive ? "/" : "#hero"} aria-label="Carl Coloma, home" onClick={closeMenu}>
            <img src="/cjlogo.png" alt="" />
          </a>
          <button type="button" className="menu-toggle" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="main-links"
            onClick={() => setMenuOpen(open => !open)}>
            <Icon size={24}><path d={menuOpen ? "M5 5l14 14M19 5L5 19" : "M4 7h16M4 12h16M4 17h16"} /></Icon>
          </button>
          <SectionLinks archive={archive} open={menuOpen} onNavigate={closeMenu} />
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
          {archive ? <BlogArchive /> : <HomeSections />}
        </main>
        <footer className="endnote">
          <span>© {new Date().getFullYear()} Carl Joshua Coloma</span>
          {archive ? (
            <nav aria-label="Elsewhere">
              <a href="/">Portfolio</a>
              <a href="https://github.com/cdobby18" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://linkedin.com/in/carl-joshua-coloma" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </nav>
          ) : <StretchToTop />}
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
