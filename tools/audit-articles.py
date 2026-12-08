"""Read-only inventory and triage for repository article content."""

import argparse
from collections import Counter, defaultdict
from html.parser import HTMLParser
import json
from pathlib import Path
import re
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
COLLECTION = ROOT / "data/articles"
RISK = re.compile(r"management|treatment|drug|antibiotic|dose|pregnan|neonat|emergency|dka|resuscitat|hyperkal|stemi|stroke", re.I)


class Markup(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.text = []
        self.links = []
        self.risky = []

    def handle_data(self, data):
        self.text.append(data)

    def handle_starttag(self, tag, attrs):
        if tag in {"script", "iframe", "object", "embed", "form", "base", "meta"}:
            self.risky.append(tag)
        for key, value in attrs:
            if key.startswith("on") or (key in {"href", "src", "action"} and value and
                    urlsplit(value).scheme.lower() not in {"", "https", "http", "mailto"}):
                self.risky.append(f"{tag}[{key}]")
            if key == "href" and value:
                self.links.append(value)


def normal(text):
    return " ".join(re.findall(r"\w+", text.casefold()))


def audit():
    catalogue = json.loads((COLLECTION / "index.json").read_text())
    slugs = {entry["slug"] for entry in catalogue}
    bodies = defaultdict(list)
    categories = Counter()
    findings = []
    seen = set()
    for slug in sorted(slugs):
        article = json.loads((COLLECTION / (slug + ".json")).read_text())
        assert article["slug"] == slug and article["id"] not in seen, f"Article identity: {slug}"
        seen.add(article["id"])
        categories[article["category"]] += 1
        sections = article.get("sections", [])
        parsed = Markup()
        for section in sections:
            parsed.feed(section.get("html") or "")
            parsed.text.extend([section.get("text") or "", *(section.get("points") or [])])
        parsed.close()
        key = normal(" ".join(parsed.text))
        if key:
            bodies[key].append(slug)
        summary = normal(article.get("preview") or "")
        headings = [normal(section.get("title") or "") for section in sections]
        citations = [cite for cite in article.get("references", []) if cite.get("url")]
        numeric_sources = [cite for cite in article.get("valueSources", []) if cite.get("url")]
        flags = []
        if not key:
            flags.append("no-substantive-body")
        if not headings or any(not heading for heading in headings):
            flags.append("missing-section-heading")
        if len(headings) != len(set(headings)):
            flags.append("duplicate-section-heading")
        if summary and key and len(key) < 2 * len(summary) and summary in key:
            flags.append("body-near-summary-length")
        if not (citations or numeric_sources or any(url.startswith("https://") for url in parsed.links)):
            flags.append("no-linked-sources-detected")
        status = article.get("reviewStatus") or "undocumented"
        if status == "legacy-medical-fact-check-required":
            flags.append("legacy-fact-check-required")
        if article.get("clinicalReview") or RISK.search(article["title"]) and ("no-linked-sources-detected" in flags or status in ("undocumented", "legacy-medical-fact-check-required")):
            flags.append("priority-clinical-review")
        if any(link.get("slug") not in slugs for link in article.get("inlineLinks", [])):
            flags.append("invalid-related-article")
        for link in parsed.links:
            path = urlsplit(link).path
            if path.startswith("/articles/") and path.strip("/").split("/")[-1] not in slugs:
                flags.append("missing-inline-article")
                break
        if (ROOT / "articles" / slug / "index.html").is_file() is False:
            flags.append("missing-rendered-route")
        if parsed.risky:
            flags.append("unsafe-markup-review")
        findings.append({"id": article["id"], "slug": slug, "category": article["category"], "reviewStatus": status,
                         "sections": len(sections), "bodyWords": len(key.split()), "flags": flags})
    assert len(catalogue) == len(slugs) == 200
    counts = Counter(flag for row in findings for flag in row["flags"])
    return {"count": len(findings), "categories": dict(categories), "flags": dict(counts),
            "identicalBodies": [slugs for slugs in bodies.values() if len(slugs) > 1],
            "note": "Flags are structural triage. They do not establish clinical accuracy or originality.",
            "articles": findings}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--json", action="store_true", help="Include the per-article review queue")
    result = audit()
    if not parser.parse_args().json:
        result.pop("articles")
    print(json.dumps(result, indent=2))
    if result["flags"].get("unsafe-markup-review") or result["flags"].get("missing-rendered-route"):
        raise SystemExit(1)
