"""Protect existing public HTML and sitemap routes using the Phase 0 inventory."""

import json
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "medspore.pages.dev"


class Page(HTMLParser):
    def __init__(self, filename):
        super().__init__()
        self.canonicals = []
        self.links = set()
        self.noindex = False
        self.feed(filename.read_text(encoding="utf-8"))

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "link" and "canonical" in (attrs.get("rel") or "").lower().split():
            self.canonicals.append(attrs.get("href"))
        if tag == "a" and attrs.get("href"):
            self.links.add(attrs["href"])
        if tag == "meta" and (attrs.get("name") or "").lower() == "robots":
            self.noindex |= "noindex" in (attrs.get("content") or "").lower().replace(",", " ").split()


def file_for(path):
    path = unquote(path)
    return ROOT / (path.lstrip("/") + ("index.html" if path.endswith("/") else ""))


def main():
    baseline = json.loads((ROOT / "tools/baselines/routes.json").read_text())
    pages = {}
    for filename, canonicals in baseline["html"].items():
        page = Page(ROOT / filename)
        assert page.canonicals == canonicals, f"Canonical changed: {filename}"
        pages[ROOT / filename] = page

    sitemap = ET.parse(ROOT / "sitemap.xml")
    urls = [entry.findtext("{*}loc") for entry in sitemap.getroot()]
    assert None not in urls and len(set(urls)) == len(urls), "Invalid or duplicate sitemap URL"
    assert set(baseline["sitemap"]).issubset(urls), "Existing sitemap URLs were removed"
    missing_links = set()
    for url in urls:
        parsed = urlsplit(url)
        assert parsed.scheme == "https" and parsed.netloc == ORIGIN, f"Invalid sitemap origin: {url}"
        file = file_for(parsed.path)
        page = pages.get(file) or Page(file)
        assert page.canonicals == [url] and not page.noindex, f"Sitemap page is not canonical/indexable: {url}"
        for href in page.links:
            target = urlsplit(urljoin(url, href))
            if target.scheme in ("https", "http") and target.netloc == ORIGIN:
                if not file_for(target.path).is_file() and not target.path.startswith("/share/mcq/"):
                    missing_links.add((url, target.path))
    new_failures = missing_links.difference(map(tuple, baseline["known_missing_links"]))
    assert not new_failures, f"New broken static links: {sorted(new_failures)}"
    print(f"PASS: {len(pages):,} protected HTML paths, {len(urls):,} sitemap URLs, "
          f"{len(missing_links)} known broken links.")


if __name__ == "__main__":
    main()
