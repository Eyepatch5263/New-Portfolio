/* Field System diagram renderer: diagram source is rendered client-side with Mermaid strict security and retained as a readable fallback. */
import { AlertTriangle, GitBranch, LoaderCircle } from "lucide-react";
import { useEffect, useId, useState } from "react";
import "../mermaid-diagram.css";

export function MermaidDiagram({ chart }: { chart: string }) {
  const instanceId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [svg, setSvg] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    async function renderChart() {
      try {
        setFailed(false);
        setSvg("");
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          themeVariables: {
            background: "#fcfaf5",
            primaryColor: "#eaf0ff",
            primaryBorderColor: "#2f5beb",
            primaryTextColor: "#131720",
            lineColor: "#2f5beb",
            secondaryColor: "#f6e1d8",
            tertiaryColor: "#f5f0e7",
            edgeLabelBackground: "#fcfaf5",
            fontFamily: "IBM Plex Mono, monospace",
          },
          flowchart: { htmlLabels: false, useMaxWidth: true, curve: "basis" },
        });
        const result = await mermaid.render(`field-system-mermaid-${instanceId}`, chart.trim());
        if (active) setSvg(result.svg);
      } catch {
        if (active) setFailed(true);
      }
    }
    renderChart();
    return () => { active = false; };
  }, [chart, instanceId]);

  return <figure className="mermaid-diagram">
    <figcaption><GitBranch size={14} /><span>ARCHITECTURE MAP / RENDERED MERMAID</span><i>source-backed</i></figcaption>
    <div className="mermaid-canvas" aria-label="Rendered architecture diagram">
      {svg ? <div dangerouslySetInnerHTML={{ __html: svg }} /> : failed ? <div className="mermaid-fallback"><AlertTriangle size={18} /><span>Diagram source preserved below.</span></div> : <div className="mermaid-loading"><LoaderCircle size={18} /><span>Mapping system path…</span></div>}
    </div>
    <details className="mermaid-source"><summary>{failed ? "Open diagram source" : "Inspect diagram source"}</summary><pre><code>{chart}</code></pre></details>
  </figure>;
}
