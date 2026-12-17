import { useEffect } from "react";
import { useLocation } from "wouter";
import { articleRecords, projectRecords } from "@/pages/PortfolioRoutes";

const SITE_ORIGIN = "https://pratyushworks.tech";
const DEFAULT_TITLE = "Pratyush Pragyey — Software Engineer & Systems Designer";
const DEFAULT_DESCRIPTION =
  "Pratyush Pragyey is a software engineer building scalable products and systems people can use.";

type SeoMeta = {
  title: string;
  description: string;
  canonicalPath?: string;
  noindex?: boolean;
};

function resolveSeoMeta(pathname: string): SeoMeta {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

  if (normalized === "/") {
    return {
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      canonicalPath: "/",
    };
  }

  if (normalized === "/projects") {
    return {
      title: "Work Index — Pratyush Pragyey",
      description:
        "Selected engineering projects and system briefings by Pratyush Pragyey.",
      canonicalPath: "/projects",
    };
  }

  if (normalized.startsWith("/projects/")) {
    const slug = normalized.slice("/projects/".length);
    const project = projectRecords.find((item) => item.slug === slug);
    if (project) {
      return {
        title: `${project.title} — Pratyush Pragyey`,
        description: project.tagline,
        canonicalPath: `/projects/${project.slug}`,
      };
    }
    return {
      title: "Project Not Found — Pratyush Pragyey",
      description: DEFAULT_DESCRIPTION,
      noindex: true,
    };
  }

  if (normalized === "/blog") {
    return {
      title: "Writing Index — Pratyush Pragyey",
      description:
        "Engineering notes and technical writing on distributed systems, backend architecture, and developer tools.",
      canonicalPath: "/blog",
    };
  }

  if (normalized.startsWith("/blog/")) {
    const slug = normalized.slice("/blog/".length);
    const article = articleRecords.find((item) => item.slug === slug);
    if (article) {
      return {
        title: `${article.title} — Pratyush Pragyey`,
        description: article.excerpt,
        canonicalPath: `/blog/${article.slug}`,
      };
    }
    return {
      title: "Article Not Found — Pratyush Pragyey",
      description: DEFAULT_DESCRIPTION,
      noindex: true,
    };
  }

  return {
    title: "Page Not Found — Pratyush Pragyey",
    description: DEFAULT_DESCRIPTION,
    noindex: true,
  };
}

function upsertMeta(name: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.name = name;
    document.head.appendChild(tag);
  }
  tag.content = content;
}

function removeMeta(name: string) {
  document.head.querySelector(`meta[name="${name}"]`)?.remove();
}

function setCanonical(href?: string) {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    existing?.remove();
    return;
  }
  if (existing) {
    existing.href = href;
    return;
  }
  const link = document.createElement("link");
  link.rel = "canonical";
  link.href = href;
  document.head.appendChild(link);
}

/** Synchronizes document title, description, robots, and canonical URL for the active SPA route. */
export function RouteSeo() {
  const [location] = useLocation();

  useEffect(() => {
    const meta = resolveSeoMeta(location);
    document.title = meta.title;
    upsertMeta("description", meta.description);

    if (meta.noindex) {
      upsertMeta("robots", "noindex, nofollow");
      setCanonical(undefined);
    } else {
      removeMeta("robots");
      setCanonical(meta.canonicalPath ? `${SITE_ORIGIN}${meta.canonicalPath}` : undefined);
    }
  }, [location]);

  return null;
}
