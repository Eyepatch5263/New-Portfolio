/* Field System MDX reader: renders repository-provided Markdown as content, never executable MDX or HTML. */
import { Fragment, type ReactNode } from "react";
import { FileCode2, Image as ImageIcon } from "lucide-react";
import "../mdx-reader.css";
import "../mdx-table-fix.css";
import { MermaidDiagram } from "./MermaidDiagram";

const imageSources: Record<string, string> = {
  "/docker.png": "/docker_9277cd75.png",
  "/github.webp": "/github_89a1d546.webp",
  "/http.jpg": "/http_67fea2a4.jpg",
  "/k8s-architecture.png": "/k8s-architecture_0f7091c1.png",
  "/k8s.png": "/k8s_f94fe372.png",
  "/kubernetes-setup.png": "/kubernetes-setup_a1b7bb9d.png",
  "/rate-limiter.jpeg": "/rate-limiter_57b63d62.jpeg",
  "/software-architecture.webp": "/software-architecture_551ad4eb.webp",
  "/yt.jpg": "/yt_8e49395e.jpg",
};

type Block =
  | { kind: "heading"; level: number; value: string }
  | { kind: "paragraph"; value: string }
  | { kind: "code"; language: string; value: string }
  | { kind: "list"; ordered: boolean; items: string[] }
  | { kind: "quote"; value: string }
  | { kind: "table"; rows: string[][] }
  | { kind: "image"; alt: string; src: string }
  | { kind: "rule" };

function normalizeMdx(source: string) {
  return source
    .replace(/^---[\s\S]*?---\s*/, "")
    .replace(/<Mermaid\s+chart=\{`([\s\S]*?)`\}\s*\/>/g, (_match, diagram: string) => `\n\n\`\`\`mermaid\n${diagram.trim()}\n\`\`\`\n\n`)
    .replace(/<Mermaid\s+chart=\{`([\s\S]*?)`\}\s*>\s*<\/Mermaid>/g, (_match, diagram: string) => `\n\n\`\`\`mermaid\n${diagram.trim()}\n\`\`\`\n\n`)
    .replace(/\r\n/g, "\n");
}

function isSpecial(line: string) {
  return /^(#{1,6}\s|```|>\s|[-*+]\s|\d+\.\s|\|\s|!\[|---\s*$)/.test(line);
}

function cells(line: string) {
  return line.trim().replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());
}

function parseMarkdown(source: string): Block[] {
  const lines = normalizeMdx(source).split("\n");
  const blocks: Block[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index].trim();
    if (!line) { index += 1; continue; }
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) { blocks.push({ kind: "heading", level: heading[1].length, value: heading[2] }); index += 1; continue; }
    if (/^---\s*$/.test(line)) { blocks.push({ kind: "rule" }); index += 1; continue; }
    if (line.startsWith("```")) {
      const language = line.slice(3).trim() || "text"; const content: string[] = []; index += 1;
      while (index < lines.length && !lines[index].trim().startsWith("```")) { content.push(lines[index]); index += 1; }
      if (index < lines.length) index += 1;
      blocks.push({ kind: "code", language, value: content.join("\n") }); continue;
    }
    const image = line.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (image) { blocks.push({ kind: "image", alt: image[1], src: image[2] }); index += 1; continue; }
    if (line.startsWith(">")) {
      const quote: string[] = []; while (index < lines.length && lines[index].trim().startsWith(">")) { quote.push(lines[index].trim().replace(/^>\s?/, "")); index += 1; }
      blocks.push({ kind: "quote", value: quote.join(" ") }); continue;
    }
    if (/^\|/.test(line)) {
      const rows: string[][] = []; while (index < lines.length && /^\|/.test(lines[index].trim())) { const row = cells(lines[index]); if (!row.every((cell) => /^:?-{3,}:?$/.test(cell))) rows.push(row); index += 1; }
      blocks.push({ kind: "table", rows }); continue;
    }
    const listMatch = line.match(/^(\d+)\.\s+(.+)$/); const unordered = line.match(/^[-*+]\s+(.+)$/);
    if (listMatch || unordered) {
      const ordered = Boolean(listMatch); const items: string[] = [];
      while (index < lines.length) { const item = ordered ? lines[index].trim().match(/^\d+\.\s+(.+)$/) : lines[index].trim().match(/^[-*+]\s+(.+)$/); if (!item) break; items.push(item[1]); index += 1; }
      blocks.push({ kind: "list", ordered, items }); continue;
    }
    const paragraph: string[] = [line]; index += 1;
    while (index < lines.length && lines[index].trim() && !isSpecial(lines[index].trim())) { paragraph.push(lines[index].trim()); index += 1; }
    blocks.push({ kind: "paragraph", value: paragraph.join(" ") });
  }
  return blocks;
}

function Inline({ value }: { value: string }) {
  const parts = value.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\)|\*[^*]+\*)/g).filter(Boolean);
  return <>{parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>;
    if (part.startsWith("[") && part.includes("](")) { const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/); return match ? <a key={index} href={match[2]} target="_blank" rel="noreferrer">{match[1]}</a> : part; }
    if (part.startsWith("*") && part.endsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
    return <Fragment key={index}>{part}</Fragment>;
  })}</>;
}

export function MdxArticle({ source }: { source: string }) {
  return <div className="mdx-reader">{parseMarkdown(source).map((block, index) => {
    if (block.kind === "heading") {
      if (block.level <= 2) return <h2 key={index}><Inline value={block.value} /></h2>;
      if (block.level === 3) return <h3 key={index}><Inline value={block.value} /></h3>;
      return <h5 key={index}><Inline value={block.value} /></h5>;
    }
    if (block.kind === "paragraph") return <p key={index}><Inline value={block.value} /></p>;
    if (block.kind === "rule") return <hr key={index} />;
    if (block.kind === "quote") return <blockquote key={index}><Inline value={block.value} /></blockquote>;
    if (block.kind === "list") { const List = block.ordered ? "ol" : "ul"; return <List key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex}><Inline value={item} /></li>)}</List>; }
    if (block.kind === "code") return block.language === "mermaid" ? <MermaidDiagram chart={block.value} key={index} /> : <div className="mdx-code" key={index}><div><FileCode2 size={14} /><span>{`Code / ${block.language}`}</span></div><pre><code>{block.value}</code></pre></div>;
    if (block.kind === "image") { const src = imageSources[block.src]; return <figure key={index} className="mdx-image">{src ? <img src={src} alt={block.alt} /> : <div className="mdx-image-missing"><ImageIcon size={18} /> Source image: {block.alt || block.src}</div>}<figcaption>{block.alt || "Source illustration"}</figcaption></figure>; }
    if (block.kind === "table") { const headers = block.rows[0] || []; return <div className="mdx-table-wrap" key={index}><table><thead><tr>{headers.map((header, headerIndex) => <th key={headerIndex}><Inline value={header} /></th>)}</tr></thead><tbody>{block.rows.slice(1).map((row, rowIndex) => <tr key={rowIndex}>{headers.map((header, cellIndex) => <td key={cellIndex} data-label={header}><Inline value={row[cellIndex] || "—"} /></td>)}</tr>)}</tbody></table></div>; }
    return null;
  })}</div>;
}
