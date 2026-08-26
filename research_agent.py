"""AI Product Ops research agent.

Run:
  python research_agent.py --input apps_seed.json --output research_output.json

The pipeline is intentionally inspectable: fetch official docs, extract a small text window,
ask a structured-output LLM for a normalized record, then apply deterministic quality gates.
The case-study page uses a precomputed sample for a fast static review experience.
"""
import argparse, json, re, time
from concurrent.futures import ThreadPoolExecutor, as_completed
from urllib.parse import urlparse
import requests

try:
    from openai import OpenAI
except ImportError:
    OpenAI = None

SCHEMA_HINT = {
  "category": "string", "what_it_does": "string", "auth": "string",
  "access": "self-serve|trial|paid|admin|partner|unknown", "api_surface": "string",
  "mcp": "yes|no|unclear", "buildability": "ready|conditional|outreach|blocked",
  "blocker": "string", "evidence_url": "string", "confidence": "high|medium|low"
}

def fetch(url):
    try:
        r = requests.get(url, timeout=12, headers={"User-Agent":"OpsLedgerResearch/1.0"})
        return {"status": r.status_code, "text": re.sub(r"\\s+", " ", r.text)[:12000]}
    except Exception as exc:
        return {"status": 0, "text": "", "error": str(exc)}

def classify(item, page):
    if OpenAI is None:
        return {**item, "api_surface":"manual review required", "mcp":"unclear", "buildability":"conditional", "blocker":"LLM dependency not installed", "confidence":"low", "evidence_url":item["docs"]}
    client = OpenAI()
    prompt = f"""You are researching an app for an AI agent integration catalog. Return JSON only, matching this shape exactly: {json.dumps(SCHEMA_HINT)}. Use only evidence in the supplied page text; if missing, say unknown rather than guessing. App seed: {json.dumps(item)}. Page text: {page['text']}"""
    resp = client.chat.completions.create(model="gpt-5-mini", messages=[{"role":"system","content":"Be conservative, evidence-first, and concise."},{"role":"user","content":prompt}], response_format={"type":"json_object"}, max_completion_tokens=800)
    out = json.loads(resp.choices[0].message.content)
    return {**item, **out, "evidence_url": out.get("evidence_url") or item["docs"]}

def quality_gate(row):
    required = ["name","category","docs","auth","access","api_surface","buildability","evidence_url"]
    missing = [k for k in required if not row.get(k)]
    row["quality_gate"] = "pass" if not missing and row.get("evidence_url", "").startswith("http") else "review"
    row["missing"] = missing
    return row

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--input", default="apps_seed.json"); ap.add_argument("--output", default="research_output.json"); ap.add_argument("--workers", type=int, default=6); args = ap.parse_args()
    items = json.load(open(args.input))
    results = []
    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        jobs = {pool.submit(fetch, item["docs"]): item for item in items}
        for fut in as_completed(jobs):
            item = jobs[fut]; page = fut.result()
            try: row = classify(item, page)
            except Exception as exc: row = {**item, "error": str(exc), "confidence":"low", "evidence_url":item["docs"]}
            results.append(quality_gate(row))
    results.sort(key=lambda x: x["id"])
    json.dump({"generated_at": time.strftime("%Y-%m-%dT%H:%M:%SZ"), "count":len(results), "rows":results}, open(args.output,"w"), indent=2)
    print(f"wrote {len(results)} rows to {args.output}; quality pass={sum(r['quality_gate']=='pass' for r in results)}")

if __name__ == "__main__": main()
