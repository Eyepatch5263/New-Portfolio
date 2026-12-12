/* Field System route extension: project and writing pages use an evidence-first editorial catalog with route-aware exits. */
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Code2, ExternalLink, FileText, Github, Layers3, MoveUpRight } from "lucide-react";
import { Link } from "wouter";
import "../portfolio-pages.css";
import "../field-refinements.css";
import { MdxArticle } from "@/components/MdxArticle";
import { articleBodies } from "@/content/articleBodies";
import { ArticleReadingStatus } from "@/components/ArticleReadingStatus";
import { ProjectCard } from "@/components/ProjectCard";
import { VideoPlayButton } from "@/components/VideoPlayButton";

export type ProjectRecord = {
  slug: string; title: string; type: string; tagline: string; problem: string; impact: string; technologies: string[]; demo?: string; github?: string; visual?: string; video?: string; tone: string; detail: { decision: string; system: string; constraint: string; next: string; };
};

export const projectRecords: ProjectRecord[] = [
  { slug: "explain-bytes", title: "Explain Bytes", type: "Developer education · knowledge design", tagline: "Learn systems, fundamentals, and deep engineering concepts explained simply.", problem: "Developers frequently lose momentum to search fatigue when technical knowledge is scattered across docs, articles, and AI interfaces.", impact: "A single learning surface designed to make dense concepts easier to revisit and use.", technologies: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "MDX"], github: "https://github.com/Eyepatch5263/dev-docs", demo: "https://docs.pratyushworks.tech", visual: "/project-thumbnails/explain-bytes.webp", video: "/videos/explain-bytes.mp4", tone: "blue", detail: { decision: "Bring explanations, flashcards, and content delivery into one navigable learning surface rather than asking people to manage multiple tabs and sources.", system: "Content is organized as MDX and paired with server-side delivery, caching, search, and supporting product flows.", constraint: "Fast retrieval and a simple learning rhythm were favored over a complex CMS workflow.", next: "Extend the contribution workflow so the community can improve explanations together." } },
  { slug: "collaborative-editor", title: "Collaborative Editor", type: "Real-time systems · interaction infrastructure", tagline: "Collaborate on documents in real time with others.", problem: "Concurrent document editing is vulnerable to lag, race conditions, and merge conflicts when each change is treated as a conventional database write.", impact: "A fluid shared editing experience built around conflict-free state rather than document locking.", technologies: ["React", "TypeScript", "Next.js", "Yjs", "Tiptap", "Supabase", "WebSockets"], github: "https://github.com/Eyepatch5263/dev-docs", demo: "https://docs.pratyushworks.tech", visual: "/collaborative-editor-visual_1dfa4fe6.png", tone: "orange", detail: { decision: "Use Yjs and Tiptap to make shared state a first-class interaction primitive, then connect approved content to an MDX publishing path.", system: "Binary CRDT updates flow through WebSockets with presence awareness; persisted drafts can mature into reviewed content.", constraint: "The architecture accepts additional implementation complexity to avoid locking collaborators out of the same document.", next: "Explore offline persistence and collaborative visual diagramming." } },
  { slug: "anima", title: "Anima", type: "Discovery product · semantic search", tagline: "Find your next obsession through emotional arcs, themes, and character energy.", problem: "People often remember a story’s atmosphere, relationship dynamic, or emotional arc—not the exact title or genre needed by standard search.", impact: "Intent-led discovery that makes nuanced prompts a useful starting point for anime exploration.", technologies: ["Next.js", "Express", "GraphQL", "Qdrant", "RAG", "Docker", "PostgreSQL"], github: "https://github.com/Eyepatch5263/anima", demo: "https://anima.pratyushworks.tech", visual: "/project-thumbnails/anima.webp", video: "/videos/anima.mp4", tone: "ink", detail: { decision: "Treat emotional and narrative intent as the query language rather than relying on conventional genre and keyword filters.", system: "The product combines current metadata from AniList with vector-based retrieval, re-ranking, and story-oriented feature dimensions.", constraint: "High-quality semantic retrieval carries a real infrastructure cost and can introduce long compute paths on small instances.", next: "Build narrative search and a conversational recommender that can reason across story arcs." } },
  { slug: "chat", title: "Chat", type: "Realtime communication · privacy-minded product", tagline: "Chat, call, or video call with your friends in real time, with Firebase Cloud Messaging notifications.", problem: "Small groups need low-latency communication without depending on data-heavy platforms or awkward setup flows.", impact: "A focused communication space for instant messaging and calls, with notifications that help users stay informed when they are away.", technologies: ["React", "Node.js", "Redis", "Socket.io", "WebRTC", "Cloudinary", "Firebase Cloud Messaging (FCM)"], github: "https://github.com/Eyepatch5263/chat_app_redis", demo: "https://chat.pratyushworks.tech", visual: "/project-thumbnails/chat.png", video: "/videos/chat.mp4", tone: "violet", detail: { decision: "Use event-driven real-time infrastructure for messaging and peer-to-peer calling instead of approximating presence with polling, and add push notifications for timely updates.", system: "Socket.io coordinates live events while Redis supports fast message and presence flows; WebRTC provides the calling layer, and Firebase Cloud Messaging (FCM) delivers notifications.", constraint: "P2P calling reduces server load but needs thoughtful fallback paths in restricted network conditions; push notifications also depend on device and browser delivery settings.", next: "Build on the notification service with clear delivery preferences and continue improving the calling experience." } },
  { slug: "blog", title: "Blog", type: "Writing · engineering notes", tagline: "A home for technical writing, engineering notes, and ideas.", problem: "Useful technical lessons and ideas deserve a clear, dedicated place to be shared and revisited.", impact: "A personal blog that makes the author's writing easy to discover and read.", technologies: [], demo: "https://blog.pratyushworks.tech", visual: "/project-thumbnails/blog.webp", video: "/videos/blog.mp4", tone: "coral", detail: { decision: "Give long-form writing its own home alongside the portfolio's project work.", system: "The site brings the author's blog and published writing together in one place.", constraint: "Keep the reading experience focused so the writing remains at the center.", next: "Continue publishing technical notes and ideas." } },
  { slug: "collage-generator", title: "Collage Generator", type: "Creative utility · image composition", tagline: "Generate collages from images for social media posts.", problem: "Making a polished image collage often requires slow manual positioning or complex design software for a simple social task.", impact: "A direct creative tool that turns a small image set into share-ready visual compositions.", technologies: ["React", "Next.js", "TypeScript", "Zustand", "Tailwind CSS"], github: "https://github.com/Eyepatch5263/collage-generator", demo: "https://collage.pratyushworks.tech", tone: "green", detail: { decision: "Build a narrow creative utility around a frequent social workflow rather than reproduce a general-purpose design suite.", system: "A responsive client-side composition flow manages selection, layout state, and export-oriented visual decisions.", constraint: "The work stays focused on speed and approachable creation instead of an exhaustive layer-editing feature set.", next: "Add template systems and accessible controls for more intentional layout variation." } },
];

export type ArticleRecord = { slug: string; title: string; libraryTitle?: string; excerpt: string; date: string; type: "Engineering" | "Tech"; tags: string[]; intro: string; };
export const articleRecords: ArticleRecord[] = [
  { slug: "revora-ai-revenue-recovery-agent-for-failed-payments", title: "Revora: Building an AI Revenue Recovery Agent for Failed Payments", libraryTitle: "A failed payment is a decision, not an outcome", excerpt: "How we built an agent that diagnoses failed payments, decides the next best recovery action, and knows when to stop — with the LLM kept away from moving money.", date: "18 Feb 2026", type: "Engineering", tags: ["AI Agents", "Payments", "System Design", "Razorpay"], intro: "A failed payment becomes lost revenue only when nobody takes the right next action. This note follows Revora from webhook to verified recovery, and explains why the policy engine — not the model — has the final say." },
  { slug: "designing-payment-systems-that-never-fail", title: "Designing Payment Systems That Never Fail", excerpt: "How we built a real-time payments platform with 99.99% uptime. Lessons on idempotency, eventual consistency, and graceful degradation.", date: "15 Jan 2024", type: "Engineering", tags: ["System Design", "Payments", "Distributed Systems"], intro: "Payment systems are unforgiving: one error can create a duplicate charge, a lost transaction, or broken trust. This note frames reliability as a product promise as much as an implementation concern." },
  { slug: "scaling-websockets-to-100k-connections", title: "Scaling WebSockets to 100K Concurrent Connections", excerpt: "The architecture behind a real-time collaboration feature, from a single server to horizontally scaled infrastructure.", date: "20 Nov 2023", type: "Engineering", tags: ["Performance", "WebSockets", "Scaling"], intro: "Real-time features change expectations instantly. This note follows the shift from a single WebSocket server to an architecture prepared for far more concurrent connections." },
  { slug: "the-case-for-boring-technology", title: "The Case for Boring Technology", excerpt: "Why I choose PostgreSQL over the latest database, and how dependable choices save debugging hours.", date: "05 Sep 2023", type: "Engineering", tags: ["Architecture", "Best Practices"], intro: "Every project has a limited innovation budget. This note makes the argument for reserving novelty for the places where it delivers real leverage." },
  { slug: "designing-a-rate-limiter-concepts-algorithms-and-system-design", title: "Designing a Rate Limiter: Concepts, Algorithms, and System Design", libraryTitle: "Rate limits are a system boundary", excerpt: "A guide to rate limiting concepts, algorithms, and system design for scalable APIs.", date: "06 Sep 2025", type: "Tech", tags: ["Rate Limiting", "System Design", "Algorithms", "Backend"], intro: "A rate limiter is a practical boundary: it decides how much traffic a client can send in a defined window so the rest of a system can stay reliable." },
  { slug: "docker-your-gateway-to-effortless-application-deployment", title: "Docker: Your Gateway to Effortless Application Deployment", libraryTitle: "Containers make delivery repeatable", excerpt: "A guide to Docker, containerization, runtimes, OCI standards, and orchestration.", date: "14 Dec 2024", type: "Tech", tags: ["Docker", "Containers", "DevOps", "Deployment"], intro: "Containers package an application with the dependencies it needs to run, creating a portable unit that can move more predictably between environments." },
  { slug: "setting-up-your-kubernetes-cluster-with-ec2-instances-or-digitalocean-droplets", title: "Setting Up Your Kubernetes Cluster with EC2 Instances or DigitalOcean Droplets", libraryTitle: "A Kubernetes cluster starts with its hosts", excerpt: "A step-by-step guide to using EC2 instances or DigitalOcean droplets with Kind, Minikube, or Kubeadm.", date: "28 Dec 2024", type: "Tech", tags: ["Kubernetes", "AWS", "DigitalOcean", "DevOps", "Cloud"], intro: "Before an orchestration cluster can run, it needs a dependable computing surface. This guide starts with the cloud machines that make that surface possible." },
  { slug: "tech-behind-the-scenes-mastering-software-architecture-patterns", title: "Tech Behind the Scenes: Mastering Software Architecture Patterns", libraryTitle: "Architecture is a set of trade-offs", excerpt: "A guide to architecture patterns from monolithic systems to microservices and beyond.", date: "26 Jun 2025", type: "Tech", tags: ["Software Architecture", "Design Patterns", "System Design", "Backend"], intro: "Software architecture is the strategic blueprint that makes later implementation decisions cohere. This note maps patterns through the lens of fit, trade-off, and context." },
  { slug: "the-evolution-of-http-from-plain-text-to-lightning-fast-quic", title: "The Evolution of HTTP: From Plain Text to Lightning-Fast QUIC", libraryTitle: "HTTP evolved by removing waits", excerpt: "A journey through HTTP’s history and the rise of QUIC as the web’s next-generation protocol.", date: "01 Dec 2025", type: "Tech", tags: ["HTTP", "QUIC", "Protocol", "Networking"], intro: "The web moved from plain-text request-response loops to encrypted, multiplexed, UDP-powered transport. This note follows the choices that made that movement possible." },
  { slug: "tired-of-manually-setting-up-github-repositories-lets-automate-it-like-a-pro", title: "Tired of Manually Setting Up GitHub Repositories? Let's Automate It Like a Pro!", libraryTitle: "Repository setup should be a script", excerpt: "A practical approach to automating repository creation, initialization, and pushing with Python.", date: "29 Nov 2024", type: "Tech", tags: ["Automation", "Python", "GitHub", "Productivity"], intro: "Repeated repository setup work steals energy from the project itself. This note looks at automating the ritual so new ideas move from zero to versioned faster." },
  { slug: "understanding-kubernetes-basics-of-k8s-and-its-components", title: "Understanding Kubernetes: Basics of K8s and its Components", libraryTitle: "Kubernetes is a control system", excerpt: "A guide to Kubernetes architecture, control plane, worker nodes, and core components.", date: "20 Dec 2024", type: "Tech", tags: ["Kubernetes", "Container Orchestration", "DevOps", "Cloud"], intro: "Kubernetes automates deployment, scaling, and management for containerized applications. This note starts with the components that make an orchestrated system hold together." },
  { slug: "unlock-the-secret-to-downloading-youtube-videos-like-a-pro-no-third-party-apps-required", title: "Unlock the Secret to Downloading YouTube Videos Like a Pro! No Third-Party Apps Required!", libraryTitle: "A local yt-dlp workflow", excerpt: "Using Python and yt_dlp for direct local downloads rather than untrusted third-party sites.", date: "30 Nov 2024", type: "Tech", tags: ["Python", "YouTube", "Automation", "Productivity"], intro: "This note explores a Python-based local workflow for saving media where that use is permitted, focusing on technical setup rather than untrusted download services." },
];

function PageShell({ eyebrow, title, children }: { eyebrow: string; title: React.ReactNode; children: React.ReactNode }) {
  return <div className="field-route"><header className="field-route-nav"><Link href="/" className="field-route-brand"><img src="/pratyush-field-mark_c8809e80.png" alt="" /><span>pratyushworks.tech</span></Link><nav><Link href="/projects">Work</Link><Link href="/blog">Notes</Link><a href="/#approach">Approach</a><a href="mailto:pratyushpragyey@gmail.com">Contact</a></nav><a className="field-route-contact" href="mailto:pratyushpragyey@gmail.com">Say hello <ArrowUpRight size={14} /></a></header><main><section className="field-route-hero"><span className="field-eyebrow">{eyebrow}</span><h1>{title}</h1><div className="field-coordinate-field" aria-hidden="true"><span>COORD / 07.32</span><i /><b>PROOF<br />PATH</b><em>ROUTE<br />ACTIVE</em><small>FIELD<br />SYSTEM</small></div></section>{children}</main><footer className="field-route-footer"><Link href="/" className="field-route-brand"><img src="/pratyush-field-mark_c8809e80.png" alt="" /><span>pratyushworks.tech</span></Link><span>Systems, products, and field notes.</span><div><a href="https://github.com/Eyepatch5263" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/pratyush-pragyey-7a95a7258/" target="_blank" rel="noreferrer">LinkedIn</a></div></footer></div>;
}

export function ProjectsArchive() {
  return (
    <PageShell eyebrow="WORK INDEX / 06 PROJECT BRIEFINGS" title={<>Systems with a<br /><em>reason to exist.</em></>}>
      <section className="field-catalog-intro">
        <p>Each project begins with a constraint worth taking seriously—how people learn, collaborate, discover, communicate, publish, or create. Open a briefing to follow the product decision through.</p>
        <span>FIELD CATALOG / SELECT A RECORD <ArrowRight size={16} /></span>
      </section>
      <section className="field-project-grid">
        {projectRecords.map((project, index) => <ProjectCard project={project} index={index} key={project.slug} />)}
      </section>
    </PageShell>
  );
}

export function ProjectBriefing({ slug }: { slug: string }) {
  const project = projectRecords.find((item) => item.slug === slug);
  if (!project) return <RouteMissing kind="Project" />;
  const related = projectRecords.filter((item) => item.slug !== slug).slice(0, 2);

  return (
    <PageShell eyebrow={`PROJECT BRIEFING / ${project.type.toUpperCase()}`} title={<>{project.title}<br /><em>{project.tagline}</em></>}>
      <section className="briefing-meta">
        <div><span>THE PROBLEM</span><p>{project.problem}</p></div>
        <div><span>WHY IT MATTERS</span><p>{project.impact}</p></div>
        <div className="briefing-actions">
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Visit live product <ExternalLink size={15} /></a>}
          {project.github && <a href={project.github} target="_blank" rel="noreferrer">View source <Github size={15} /></a>}
        </div>
      </section>
      {(project.visual || project.video) && (
        <div className="briefing-visual-hero">
          <div className={`briefing-visual-frame${project.visual ? "" : " briefing-visual-frame--video"}`}>
            {project.visual ? (
              <img src={project.visual} alt={`${project.title} website preview`} />
            ) : (
              <div className="briefing-video-placeholder" aria-hidden="true">
                <span>CHAT / 01 · FIELD DEMO</span>
                <b>Chatie</b>
                <small>MESSAGES · CALLS · NOTIFICATIONS</small>
              </div>
            )}
            {project.video && (
              <VideoPlayButton
                src={project.video}
                title={`${project.title} project`}
                label="Watch walkthrough"
                variant="briefing"
              />
            )}
          </div>
        </div>
      )}
      <section className="briefing-body">
        <aside>
          <span>BRIEFING INDEX</span>
          <a href="#decision">01 / The decision</a>
          <a href="#system">02 / The system</a>
          <a href="#constraint">03 / The constraint</a>
          <a href="#next">04 / The next move</a>
        </aside>
        <div className="briefing-story">
          <article id="decision"><span>01 / THE DECISION</span><h2>Choose the<br /><em>useful constraint.</em></h2><p>{project.detail.decision}</p></article>
          <article id="system"><span>02 / THE SYSTEM</span><h2>Make the moving<br /><em>parts legible.</em></h2><p>{project.detail.system}</p><div className="tech-rail">{project.technologies.map((tech, index) => <div key={tech}><b>{String(index + 1).padStart(2, "0")}</b><span>{tech}</span></div>)}</div></article>
          <article id="constraint"><span>03 / THE CONSTRAINT</span><h2>Trade-offs are<br /><em>part of the work.</em></h2><p>{project.detail.constraint}</p></article>
          <article id="next"><span>04 / THE NEXT MOVE</span><h2>Leave room<br /><em>to learn.</em></h2><p>{project.detail.next}</p></article>
        </div>
      </section>
      <section className="related-briefings">
        <div><span className="field-eyebrow">CONTINUE THE FIELDWORK</span><h2>Related<br /><em>briefings.</em></h2></div>
        <div>{related.map((item) => <Link href={`/projects/${item.slug}`} key={item.slug}><small>{item.type}</small><b>{item.title}</b><ArrowUpRight size={17} /></Link>)}</div>
      </section>
    </PageShell>
  );
}

export function WritingLibrary() { return <PageShell eyebrow="WRITING INDEX / ENGINEERING + TECHNOLOGY" title={<>Notes from the<br /><em>build process.</em></>}><section className="field-catalog-intro"><p>Long-form thinking about systems, reliability, platform choices, developer infrastructure, and the quiet decisions underneath usable products.</p><span><BookOpen size={15} /> {articleRecords.length} PUBLISHED NOTES</span></section><section className="writing-library">{(["Engineering", "Tech"] as const).map(type => <div className="writing-group" key={type}><div className="writing-group-head"><span>{type === "Engineering" ? "A" : "B"}</span><h2>{type}</h2><i /></div>{articleRecords.filter(article => article.type === type).map((article, index) => <Link className="writing-row" href={`/blog/${article.slug}`} key={article.slug}><small>{String(index + 1).padStart(2, "0")}</small><div><span>{article.tags[0]}</span><h3>{article.libraryTitle || article.title}</h3><p>{article.excerpt}</p></div><time>{article.date}</time><ArrowUpRight size={18} /></Link>)}</div>)}</section></PageShell> }

export function ArticlePage({ slug }: { slug: string }) { const article = articleRecords.find(item => item.slug === slug); if (!article) return <RouteMissing kind="Article" />; const related = articleRecords.filter(item => item.type === article.type && item.slug !== slug).slice(0, 2); const body = articleBodies[slug]; const scopeId = `article-source-${slug}`; return <PageShell eyebrow={`${article.type.toUpperCase()} NOTE / ${article.date.toUpperCase()}`} title={<>{article.title}</>}><article className="field-article" id={scopeId}><Link className="article-back" href="/blog"><ArrowLeft size={15} /> Back to writing index</Link>{body && <ArticleReadingStatus source={body} scopeId={scopeId} />}<div className="article-header"><div><div className="article-tags">{article.tags.map(tag => <span key={tag}>{tag}</span>)}</div><p>{article.excerpt}</p></div></div><div className="article-evidence"><div><span>ORIGINAL NOTE</span><b>Full repository MDX body retained</b></div><div><span>INDEXED THEMES</span><b>{article.tags.join(" · ")}</b></div><div><span>READING MODE</span><b>Source text, code, diagrams, media</b></div></div>{body ? <MdxArticle source={body} /> : <div className="article-source-missing">Source body unavailable for this article record.</div>}</article><section className="related-briefings related-notes"><div><span className="field-eyebrow">MORE {article.type.toUpperCase()} NOTES</span><h2>Keep<br /><em>reading.</em></h2></div><div>{related.map(item => <Link href={`/blog/${item.slug}`} key={item.slug}><small>{item.tags[0]}</small><b>{item.libraryTitle || item.title}</b><ArrowUpRight size={17} /></Link>)}</div></section></PageShell> }

export function RouteMissing({ kind }: { kind: string }) { return <PageShell eyebrow="FIELD RECORD / NOT FOUND" title={<>No {kind.toLowerCase()}<br /><em>at this coordinate.</em></>}><section className="missing-route"><p>The requested page is not in this portfolio’s current index.</p><Link href="/projects">Open work index <ArrowRight size={16} /></Link></section></PageShell> }
