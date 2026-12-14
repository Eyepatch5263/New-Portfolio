/* Field System direction: editorial field-notes portfolio; work leads, cobalt maps hierarchy, vermilion marks impact. */
import { useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  CircleDot,
  MoveUpRight,
  FileText,
  Quote,
} from "lucide-react";
import { VideoPlayButton } from "@/components/VideoPlayButton";

const projects = [
  {
    number: "01",
    title: "Explain Bytes",
    type: "Engineering education · interactive learning",
    image: "/project-thumbnails/explain-bytes.webp",
    video: "/videos/explain-bytes.mp4",
    summary:
      "A complete engineering study space: long-form MDX chapters connect to live simulations, flashcards, searchable terms, audio, and collaborative publishing—containerized with Docker and deployed on Google Cloud Run.",
    impact: "Moves learning from reading to practicing, recalling, and contributing—all in one product.",
    stack: ["React 19", "MDX", "Typesense", "Yjs", "Docker", "Google Cloud Run"],
    visualLabel: "THE LEARNING LOOP",
    visualNote: "READ / SIMULATE / RECALL / CONTRIBUTE",
    capabilities: [
      { metric: "25", label: "SYSTEM DESIGN CHAPTERS" },
      { metric: "03", label: "INTERACTIVE SIMULATIONS" },
      { metric: "04", label: "ACTIVE-RECALL DECKS" },
    ],
    url: "/projects/explain-bytes",
    tone: "blue",
  },
  {
    number: "02",
    title: "Collaborative Editor",
    type: "Real-time systems · interaction infrastructure",
    image: "/collaborative-editor-visual_1dfa4fe6.png",
    video: undefined,
    summary:
      "A conflict-free writing space designed around CRDTs and Yjs—where concurrent edits remain legible, fluid, and eventually consistent.",
    impact: "Makes shared documents feel present, even under network lag.",
    stack: ["React", "TypeScript", "Next.js", "Yjs"],
    visualLabel: "SHARED MDX",
    visualNote: "PRESENCE / REVIEW / PUBLISH",
    capabilities: [],
    url: "/projects/collaborative-editor",
    tone: "orange",
  },
  {
    number: "03",
    title: "Anima",
    type: "Anime & manga · narrative discovery",
    image: "/project-thumbnails/anima.webp",
    video: "/videos/anima.mp4",
    summary:
      "Two distinct AI experiences: explore every anime as a point in a filterable vector space, or search by story intent with browser-native semantic recommendations.",
    impact: "Connects tag-led visual exploration with semantic similarity powered by WebLLM, WebGPU, and a WASM fallback.",
    stack: ["React 19", "AniList", "MangaDex", "WebLLM", "Transformers.js", "Qdrant"],
    visualLabel: "NARRATIVE DISCOVERY",
    visualNote: "VECTOR-SPACE DISCOVERY / SEMANTIC AI",
    capabilities: [
      { metric: "14,321", label: "ANIME VECTOR POINTS" },
      { metric: "AI MAP", label: "FILTER BY SHARED TAGS" },
      { metric: "WEBGPU / WASM", label: "WEB LLM SEMANTIC SEARCH" },
    ],
    url: "/projects/anima",
    tone: "ink",
  },
];

const notes = [
  {
    title: "Designing Payment Systems That Never Fail",
    tag: "Systems thinking",
    date: "15 Jan 2024",
    url: "/blog/designing-payment-systems-that-never-fail",
  },
  {
    title: "Scaling WebSockets to 100K Concurrent Connections",
    tag: "Infrastructure",
    date: "20 Nov 2023",
    url: "/blog/scaling-websockets-to-100k-connections",
  },
  {
    title: "The Case for Boring Technology",
    tag: "Architecture",
    date: "05 Sep 2023",
    url: "/blog/the-case-for-boring-technology",
  },
];

function Meta({ children }: { children: React.ReactNode }) {
  return <span className="portfolio-meta">{children}</span>;
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <header className="portfolio-nav">
        <a className="portfolio-wordmark" href="#top" aria-label="Pratyush Pragyey home">
          <img src="/pratyush-mark.webp" alt="" />
        </a>
        <nav className={menuOpen ? "portfolio-links is-open" : "portfolio-links"} aria-label="Portfolio navigation">
          <a onClick={closeMenu} href="#work">Work</a>
          <a onClick={closeMenu} href="#approach">Approach</a>
          <a onClick={closeMenu} href="#notes">Notes</a>
          <a onClick={closeMenu} href="#contact">Contact</a>
          <a onClick={closeMenu} href="/pratyush_pragyey.pdf" target="_blank" rel="noopener noreferrer" className="mobile-resume-nav"><FileText size={15} /> Resume</a>
        </nav>
        <div className="portfolio-nav-cta">
          <a href="/pratyush_pragyey.pdf" target="_blank" rel="noopener noreferrer" className="resume-link"><FileText size={15} /> Resume</a>
          <a href="#contact" className="nav-contact">Say hello <ArrowUpRight size={15} /></a>
          <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="portfolio-hero">
          <div className="hero-grid-lines" aria-hidden="true" />
          <div className="hero-content">
            <Meta><CircleDot size={12} /> AVAILABLE FOR PRODUCT & PLATFORM WORK</Meta>
            <h1>Systems that feel<br /><em>clear to people.</em></h1>
            <p className="portfolio-lede">I’m Pratyush—a software engineer building scalable products with an eye for the human moments inside technical systems.</p>
            <div className="hero-actions">
              <a href="#work" className="primary-action">Explore selected work <ArrowDownRight size={18} /></a>
              <VideoPlayButton src="/videos/portfolio-intro.mp4" title="Portfolio introduction" variant="hero" />
              <a href="mailto:pratyushpragyey@gmail.com" className="text-action">Start a conversation <MoveUpRight size={16} /></a>
            </div>
            <div className="hero-numbers">
              <div><strong>15+</strong><span>projects<br />shipped</span></div>
              <div><strong>05+</strong><span>systems<br />designed</span></div>
              <div><strong>500+</strong><span>users<br />impacted</span></div>
            </div>
          </div>
          <aside className="hero-record" aria-label="Portfolio index">
            <div className="record-top"><span>FIELD RECORD</span><span>01—26</span></div>
            <div className="record-mark"><img src="/pratyush-mark.webp" alt="" /></div>
            <div className="record-copy"><span>FOCUS</span><b>Product engineering<br />& systems design</b></div>
            <div className="record-line" />
            <div className="record-copy"><span>OPERATING MODE</span><b>Think in constraints.<br />Ship in loops.</b></div>
          </aside>
        </section>

        <section className="portfolio-intro" aria-label="Portfolio statement">
          <div className="side-label"><span>FIELD NOTE / 01</span><i /></div>
          <div className="intro-statement">
            <p>I care about the point where an architecture stops being a diagram and starts changing someone’s day.</p>
            <div className="intro-detail"><span>From real-time collaboration to product discovery, I make the invisible decisions—state, scale, constraints, behavior—easier to use.</span><ArrowDownRight size={25} /></div>
          </div>
        </section>

        <section id="work" className="portfolio-work">
          <div className="section-heading"><div><Meta>SELECTED WORK / 03 PROJECTS</Meta><h2>Follow the<br /><em>decision trail.</em></h2></div><p>Projects that begin with a hard product question and end with a system people can actually use.</p></div>
          <div className="project-list">
            {projects.map((project) => (
              <article className={`project-entry project-${project.tone}`} key={project.number}>
                <div className="project-visual-frame">
                  <a href={project.url} className={`project-visual${project.video ? " project-visual--screenshot" : ""}`} aria-label={`Open ${project.title}`}>
                    <img src={project.image} alt={`${project.title} website preview`} loading="lazy" />
                    <span className="project-visual-note"><b>{project.visualLabel}</b><small>{project.visualNote}</small></span>
                    <span className="project-open"><ArrowUpRight size={19} /></span>
                  </a>
                  {project.video && <VideoPlayButton src={project.video} title={`${project.title} project`} />}
                </div>
                <div className="project-copy">
                  <div className="project-index"><span>{project.number}</span><span>{project.type}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="project-proof"><strong>Impact</strong><span>{project.impact}</span></div>
                  {project.capabilities.length > 0 && <div className="project-capability-strip" aria-label={`${project.title} product signals`}>{project.capabilities.map((item) => <div key={item.label}><strong>{item.metric}</strong><span>{item.label}</span></div>)}</div>}
                  <div className="project-bottom"><div className="project-stack">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div><a href={project.url}>Read case study <ArrowUpRight size={15} /></a></div>
                </div>
              </article>
            ))}
          </div>
          <a className="all-work-link" href="/projects">Open all projects <ArrowUpRight size={17} /></a>
        </section>

        <section id="approach" className="portfolio-approach">
          <div className="approach-signal"><span>HOW I WORK</span><div className="signal-line"><i /><i /><i /></div></div>
          <div className="approach-copy"><h2>Architect with care.<br /><em>Move with intent.</em></h2><p>I like early-stage ambiguity because it rewards thoughtful constraints. The best engineering work connects what users need, what a system can sustain, and what a team can learn from quickly.</p></div>
          <div className="principle-list">
            <article><span>01</span><h3>Design first</h3><p>Sketch the state transitions before the components. A clear system saves time later.</p></article>
            <article><span>02</span><h3>Ship a useful loop</h3><p>Move toward software that can be used, measured, and challenged by the people it serves.</p></article>
            <article><span>03</span><h3>Let evidence adjust the plan</h3><p>Feedback changes the system. Strong iterations make room for that change early.</p></article>
          </div>
        </section>

        <section className="experience-ribbon" aria-label="Experience overview">
          <div className="ribbon-track"><span>APP TEAM — COLLEGE CLUB</span><i /><span>PALISAODOES FOUNDATION</span><i /><span>CTRLB</span><i /><span>PRODUCT, SYSTEMS, INTERACTION</span></div>
          <div className="experience-grid"><div><Meta>SELECTED EXPERIENCE</Meta><p>Built across product, frontend, community, and design roles—always close to the work and the people using it.</p></div><div className="experience-role"><span>2024 — PRESENT</span><strong>Tech Lead</strong><span>App Team · College Club</span></div><div className="experience-role"><span>2025 — 2026</span><strong>Contributor</strong><span>Palisaodoes Foundation</span></div><div className="experience-role"><span>2020 — 2025</span><strong>Frontend & UI/UX</strong><span>Ctrlb · project roles</span></div></div>
        </section>

        <section id="notes" className="portfolio-notes">
          <div className="section-heading notes-heading"><div><Meta>ENGINEERING NOTES</Meta><h2>Useful thoughts,<br /><em>left in public.</em></h2></div><a href="/blog">View all writing <ArrowUpRight size={16} /></a></div>
          <div className="notes-list">{notes.map((note, index) => <a className="note-item" href={note.url} target="_blank" rel="noreferrer" key={note.title}><span className="note-index">0{index + 1}</span><div><span className="note-tag">{note.tag}</span><h3>{note.title}</h3></div><span className="note-date">{note.date}</span><ArrowUpRight className="note-arrow" size={19} /></a>)}</div>
        </section>

        <section className="portfolio-quote">
          <Quote size={30} /><blockquote>“A system is only elegant when people can use it.”</blockquote><span>— A working principle</span>
        </section>

        <section id="contact" className="portfolio-contact">
          <div className="contact-meta"><Meta>NEXT COORDINATE</Meta><span>Open to thoughtful product and engineering conversations.</span></div>
          <div className="contact-main"><h2>Build something<br /><em>worth using.</em></h2><a href="mailto:pratyushpragyey@gmail.com" className="contact-email">pratyushpragyey@gmail.com <ArrowUpRight size={23} /></a></div>
          <div className="contact-bottom"><div><a href="https://github.com/Eyepatch5263" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a><a href="https://www.linkedin.com/in/pratyush-pragyey-7a95a7258/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a><a href="mailto:pratyushpragyey@gmail.com"><Mail size={17} /> Email</a></div><span>© 2026 / PRATYUSH PRAGEY</span></div>
        </section>
      </main>
    </div>
  );
}
