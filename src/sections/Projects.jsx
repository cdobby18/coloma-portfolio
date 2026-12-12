import { SunnyDemo } from "../demo/SunnyDemo";
import { ResolveDemo } from "../demo/ResolveDemo";
import { LiftStudy } from "./LiftStudy";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Reveal, Section, SectionHead } from "../components/primitives";
import { PROJECTS } from "../content";
import { ARCHITECTURES } from "../Architecture";
import { GitHubCard } from "../components/GitHubCard";

export function BrandImg({ project, ...rest }) {
  const src = project.logoWide || project.logo || project.img;
  return (
    <img
      src={src}
      alt=""
      draggable={false}
      {...rest}
      onError={(e) => {
        const el = e.currentTarget;
        if (project.img && el.getAttribute("src") !== project.img) {
          el.src = project.img; // fall back to the original image if the optimized logo is missing
        } else {
          el.style.display = "none";
        }
      }}
    />
  );
}

const PROJECT_TABS = [
  ["overview", "Overview"],
  ["how", "How it works"],
];

function Pipeline({ project, nodes }) {
  const track = useRef(null);
  const [edges, setEdges] = useState({ back: false, next: false });

  useEffect(() => {
    const el = track.current;
    const measure = () => setEdges({
      back: el.scrollLeft > 1,
      next: el.scrollLeft + el.clientWidth < el.scrollWidth - 1,
    });
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
    };
  }, []);

  function move(direction) {
    const el = track.current;
    el.scrollBy({ left: direction * el.clientWidth * 0.8 });
  }

  return (
    <>
      <div className="pipeline-heading">
        <h4>Pipeline</h4>
        {(edges.back || edges.next) && (
          <div className="pipeline-controls">
            <button type="button" aria-label="Show earlier pipeline stages" disabled={!edges.back} onClick={() => move(-1)}>←</button>
            <button type="button" aria-label="Show later pipeline stages" disabled={!edges.next} onClick={() => move(1)}>→</button>
          </div>
        )}
      </div>
      <ol ref={track} className="architecture-path" tabIndex={0} aria-label={`${project.title} pipeline`}>
        {nodes.map((node, index) => (
          <li key={node.label}>
            {index > 0 && <span aria-hidden="true">→</span>}
            <span className="architecture-node">{node.label}</span>
          </li>
        ))}
      </ol>
    </>
  );
}

export function ProjectCard({ project, featured = false }) {
  const [tab, setTab] = useState("overview");
  const isPowerlift = project.caseStudy === "/work/powerlift.html";
  const isResolve = project.caseStudy === "/work/resolve.html";
  const isPrivate = !!project.private;
  const primary = isPrivate ? "#contact" : project.link;
  const hasBrand = !project.noLogo && !!(project.logoWide || project.logo || project.img);
  const architecture = ARCHITECTURES[project.title];

  return (
    <article
      id={`project-${project.slug}`}
      className={`proj-card${featured ? " proj-card--featured" : ""}`}
      style={{
        "--proj-plate": project.plate,
      }}
    >
      {featured && hasBrand && (
        <div className="proj-brand-plate">
          <span className="proj-featured-tag">
            <span className="proj-featured-dot" aria-hidden="true" />
            Featured project
          </span>
          <span className="proj-plate-actions">
            <span className="tag proj-status proj-status--plate">{project.status}</span>
            <a
              className="icon-link proj-link proj-link--plate"
              href={primary}
              target={isPrivate ? undefined : "_blank"}
              rel={isPrivate ? undefined : "noopener noreferrer"}
              aria-label={isPrivate ? "Request details" : `View ${project.title} on GitHub`}
              title={isPrivate ? "Request details" : "View on GitHub"}
            >
              <ArrowUpRight size={15} />
            </a>
          </span>
          <BrandImg project={project} alt={`${project.title} logo`} loading="lazy" decoding="async" />
        </div>
      )}

      <div className="proj-card-inner">
        {(!featured || !hasBrand) && (
          <div className="proj-card-top">
            {!featured && hasBrand && (
              <span className="proj-brand">
                <BrandImg project={project} loading="lazy" decoding="async" />
              </span>
            )}

            <span className="tag proj-status">{project.status}</span>

            <a
              className="icon-link proj-link"
              href={primary}
              target={isPrivate ? undefined : "_blank"}
              rel={isPrivate ? undefined : "noopener noreferrer"}
              aria-label={isPrivate ? "Request details" : `View ${project.title} on GitHub`}
              title={isPrivate ? "Request details" : "View on GitHub"}
            >
              <ArrowUpRight size={15} />
            </a>
          </div>
        )}

        <div className="proj-card-title">
          <h3 className="proj-title">
            <a
              className="proj-title-link"
              href={primary}
              target={isPrivate ? undefined : "_blank"}
              rel={isPrivate ? undefined : "noopener noreferrer"}
              title={isPrivate ? "Request details" : `Open ${project.title}`}
            >
              {project.title}
            </a>
          </h3>
          <div className="proj-meta">
            <span>{project.type}</span>
            <span className="sep">·</span>
            <span>{project.year}</span>
          </div>
        </div>

        <div className="proj-tabs" role="group" aria-label={`${project.title}: project details`}>
          {PROJECT_TABS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`proj-tab${tab === key ? " is-active" : ""}`}
              aria-pressed={tab === key}
              onClick={() => setTab(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="proj-pane stable-project-pane">
            <div aria-hidden={tab !== "overview"} inert={tab !== "overview" ? "" : undefined}>
              <ul className="project-intro">
                {project.definition.map(point => <li key={point}>{point}</li>)}
              </ul>
              <dl className="overview-sequence">
                {project.overview.map(({ label, title, detail }) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd><strong>{title}</strong><p>{detail}</p></dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="how-layout" aria-hidden={tab !== "how"} inert={tab !== "how" ? "" : undefined}>
              <div className="project-demo">
                {isPowerlift ? <LiftStudy /> : isResolve ? <ResolveDemo /> : <SunnyDemo />}
              </div>
              <div className="pipeline-panel">
                <Pipeline project={project} nodes={architecture.nodes} />
                <h4 className="pipeline-stack-title">Stack</h4>
                <ul className="proj-stack" aria-label="Technology stack">
                  {project.tags.map(tag => <li key={tag}>{tag}</li>)}
                </ul>
              </div>
            </div>
        </div>
      </div>
    </article>
  );
}

// The thesis opens the collection, followed by support automation and mentorship.
const book = [...PROJECTS].sort((a, b) => a.bookOrder - b.bookOrder);

function pageIndex(hash) {
  return book.findIndex(project => hash === `#project-${project.slug}`);
}

function pageFromHash() {
  return Math.max(0, pageIndex(window.location.hash));
}

export function ProjectsSection() {
  const [page, setPage] = useState(pageFromHash);

  useEffect(() => {
    const followHash = () => {
      const index = pageIndex(window.location.hash);
      if (index !== -1) setPage(index);
    };
    window.addEventListener("hashchange", followHash);
    return () => window.removeEventListener("hashchange", followHash);
  }, []);

  function turnPage(index) {
    setPage(index);
    window.history.replaceState(window.history.state, "", `#project-${book[index].slug}`);
  }

  return (
    <Section id="projects">
      <Reveal>
        <SectionHead
          num="02"
          label="Projects"
          title="Selected work"
          lede="Applied AI systems across computer vision, retrieval, and agentic workflows — each with its architecture and stack laid out."
        />

        <div className="project-book">
          <nav className="book-controls" aria-label="Project pages">
            <button type="button" disabled={page === 0} onClick={() => turnPage(page - 1)}>
              ← Previous
            </button>
            <span aria-live="polite" aria-atomic="true">
              Page {page + 1} of {book.length} · {book[page].title.split(":")[0]}
            </span>
            <button type="button" disabled={page === book.length - 1} onClick={() => turnPage(page + 1)}>
              Next →
            </button>
          </nav>
          <div className="book-pages">
            {book.map((project, index) => (
              <div key={project.slug} className="book-page" aria-hidden={index !== page} inert={index !== page ? "" : undefined}>
                <ProjectCard project={project} featured={project.featured} />
              </div>
            ))}
          </div>
        </div>

        <GitHubCard />

      </Reveal>
    </Section>
  );
}
