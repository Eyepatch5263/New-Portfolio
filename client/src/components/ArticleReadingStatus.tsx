/* Field System reading status: a compact source-reading instrument tied to the current article’s actual scroll range. */
import { Clock3 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import "../reading-status.css";

function estimateMinutes(source: string) {
  const words = source
    .replace(/^---[\s\S]*?---\s*/, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/<Mermaid[\s\S]*?\/>/g, "")
    .replace(/[#>*_`|\[\]()!-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}

export function ArticleReadingStatus({ source, scopeId }: { source: string; scopeId: string }) {
  const [progress, setProgress] = useState(0);
  const minutes = useMemo(() => estimateMinutes(source), [source]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const scope = document.getElementById(scopeId);
      if (!scope) return;
      const start = scope.getBoundingClientRect().top + window.scrollY;
      const end = start + scope.offsetHeight - window.innerHeight;
      const nextProgress = end <= start ? 100 : Math.min(100, Math.max(0, ((window.scrollY - start) / (end - start)) * 100));
      setProgress(Math.round(nextProgress));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [scopeId]);

  return <>
    <div className="article-progress-track" role="progressbar" aria-label="Article reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
      <span style={{ transform: `scaleX(${progress / 100})` }} />
    </div>
    <div className="article-reading-status" aria-label={`Estimated reading time: ${minutes} minutes`}>
      <span className="reading-status-label">READING STATUS</span>
      <span className="reading-status-time"><Clock3 size={13} /> {minutes} min read</span>
    </div>
  </>;
}
