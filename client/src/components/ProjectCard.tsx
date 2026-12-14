import { ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import type { ProjectRecord } from "@/pages/PortfolioRoutes";
import { VideoPlayButton } from "@/components/VideoPlayButton";

type ProjectCardProps = {
  project: ProjectRecord;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <article className={`field-project-card tone-${project.tone}`}>
      <div className="field-project-card-media">
        <Link
          href={`/projects/${project.slug}`}
          className={`field-project-card-art${project.video ? " field-project-card-art--screenshot" : ""}`}
          aria-label={`Open ${project.title} project briefing`}
        >
          {project.visual ? (
            <img src={project.visual} alt="" loading="lazy" />
          ) : (
            <div className="minor-glyph">
              <small>FIELD / {number}<br />CONSTRAINT</small>
              <b>{project.title.slice(0, 1)}</b>
              <i /><i /><i />
              <em>ROUTE<br />{number}</em>
            </div>
          )}
          <span>{number}</span>
          <ArrowUpRight size={19} />
        </Link>
        {project.video && (
          <VideoPlayButton
            src={project.video}
            title={`${project.title} project`}
            variant="thumbnail"
          />
        )}
      </div>
      <Link href={`/projects/${project.slug}`} className="field-project-card-copy">
        <small>{project.type}</small>
        <h2>{project.title}</h2>
        <p>{project.tagline}</p>
        {project.highlights && (
          <div className="field-project-card-proof">
            {project.highlights.map((highlight) => (
              <span key={highlight.label}><b>{highlight.metric}</b><i>{highlight.label}</i></span>
            ))}
          </div>
        )}
        <div>{project.technologies.slice(0, 4).map((technology) => <i key={technology}>{technology}</i>)}</div>
      </Link>
    </article>
  );
}
