"""Validate protected routes and optional anonymous HTTP responses."""

import argparse
import concurrent.futures
import json
import re
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from datetime import date
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "medspore.pages.dev"
BASE = "https://" + ORIGIN
NAMESPACE = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
MASTER = "/sitemap.xml"
XML_TYPES = {"application/xml", "text/xml"}
CRAWLERS = ("googlebot", "mediapartners-google")


class Page(HTMLParser):
    def __init__(self, source):
        super().__init__()
        self.canonicals = []
        self.links = set()
        self.noindex = False
        self.feed(source)

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "link" and "canonical" in (attrs.get("rel") or "").lower().split():
            self.canonicals.append(attrs.get("href"))
        if tag == "a" and attrs.get("href"):
            self.links.add(attrs["href"])
        if tag == "meta" and (attrs.get("name") or "").lower() in ("robots", "googlebot", "mediapartners-google"):
            self.noindex |= contains_noindex(attrs.get("content") or "")


def contains_noindex(value):
    return bool({"noindex", "none"}.intersection(re.split(r"[,\s]+", value.lower())))


def file_for(path):
    path = unquote(path)
    return ROOT / (path.lstrip("/") + ("index.html" if path.endswith("/") else ""))


def canonical_path(url):
    parsed = urlsplit(url)
    assert parsed.scheme == "https" and parsed.netloc == ORIGIN and not parsed.query and not parsed.fragment, f"Invalid sitemap URL: {url}"
    assert re.fullmatch(r"/(?:[\w-]+/)*(?:[\w.-]+\.html)?", parsed.path, flags=re.ASCII), f"Invalid page path: {url}"
    return parsed.path


def parse_sitemap(body, kind):
    assert len(body) <= 52_428_800, "Oversized sitemap"
    text = body.decode("utf-8-sig")
    assert "<!DOCTYPE" not in text and "<!ENTITY" not in text, "Sitemap must not declare entities"
    root = ET.fromstring(text)
    allowed = {"urlset": "url", "sitemapindex": "sitemap"}
    name = root.tag.removeprefix(NAMESPACE)
    assert name in allowed and root.tag == NAMESPACE + name, "Unexpected sitemap XML root or namespace"
    assert kind is None or kind == name, "Child sitemap must be a URL set"
    locations = []
    for entry in root:
        assert entry.tag == NAMESPACE + allowed[name], "Unexpected sitemap entry"
        found = entry.findall(NAMESPACE + "loc")
        assert len(found) == 1 and found[0].text and found[0].text == found[0].text.strip(), "Invalid sitemap loc"
        modifications = entry.findall(NAMESPACE + "lastmod")
        assert len(modifications) < 2, "Duplicate sitemap lastmod"
        if modifications:
            value = modifications[0].text or ""
            assert re.fullmatch(r"\d{4}-\d{2}-\d{2}", value), "Invalid sitemap lastmod"
            date.fromisoformat(value)
        locations.append(found[0].text)
    assert 0 < len(locations) <= 50_000 and len(locations) == len(set(locations)), "Invalid or duplicate sitemap URLs"
    return name, locations


def sitemap_urls(read):
    kind, master = parse_sitemap(read(MASTER), None)
    if kind == "urlset":
        return master, [MASTER]
    urls, files = [], [MASTER]
    for child in master:
        assert re.fullmatch(re.escape(BASE) + r"/sitemaps/[a-z0-9-]+\.xml", child), f"Invalid child sitemap: {child}"
        route = urlsplit(child).path
        files.append(route)
        urls.extend(parse_sitemap(read(route), "urlset")[1])
    assert len(set(urls)) == len(urls), "Duplicate URLs across child sitemaps"
    return urls, files


def robots_allowances(robots, paths):
    directives = []
    agents, rules = [], []
    for raw in robots.splitlines():
        line = raw.partition("#")[0].strip()
        key, _, value = line.partition(":")
        key, value = key.lower(), value.strip()
        if key == "user-agent":
            if rules:
                directives.append((agents, rules))
                agents, rules = [], []
            agents.append(value.lower())
        elif agents and key in ("allow", "disallow") and value:
            pattern = re.escape(value.removesuffix("$")).replace(r"\*", ".*")
            rules.append((len(value.rstrip("$")), key == "allow", re.compile("^" + pattern + ("$" if value.endswith("$") else ""))))
    directives.append((agents, rules))
    for agent in CRAWLERS:
        relevant = [(names, rs) for names, rs in directives if agent in names]
        if not relevant:
            relevant = [(names, rs) for names, rs in directives if "*" in names]
        compiled = [rule for _, rs in relevant for rule in rs]
        for path in paths:
            matching = [(length, allow) for length, allow, pattern in compiled if pattern.search(path)]
            assert not matching or max(matching)[1], f"robots.txt blocks {agent} from {path}"


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, request, fp, code, message, headers, newurl):
        return None


def check_http(base_url, expected, *, preview=False):
    base = urlsplit(base_url)
    allowed = (base.scheme == "https" and re.fullmatch(r"[a-z0-9-]+\.medspore\.pages\.dev", base.netloc)) if preview else (
        (base.scheme == "https" and base.netloc == ORIGIN) or
        (base.scheme == "http" and base.hostname in {"127.0.0.1", "localhost"}))
    assert allowed and not any(
                (base.username, base.password, base.query, base.fragment, base.path.rstrip("/"))
            ), "Use a MedSpore Cloudflare preview origin" if preview else "Use the production origin or an HTTP loopback origin"
    opener = urllib.request.build_opener(NoRedirect())
    def get(path, mime):
        request = urllib.request.Request(base_url.rstrip("/") + path, headers={"User-Agent": "MedSpore-Release-Check/1.0"})
        with opener.open(request, timeout=12) as response:
            assert response.status == 200, f"Expected anonymous HTTP 200: {path}"
            assert response.headers.get_content_type() in mime, f"Wrong content type: {path}"
            blocked = contains_noindex(response.headers.get("X-Robots-Tag", ""))
            assert blocked == preview, f"Unexpected HTTP indexing policy: {path}"
            return response.read(52_428_801)
    urls, checked_files = sitemap_urls(lambda path: get(path, XML_TYPES))
    assert set(urls) == set(expected), "HTTP sitemap does not match local reviewed sitemap inventory"
    robots = get("/robots.txt", {"text/plain"}).decode("utf-8")
    assert any(line.lower() == "sitemap: " + (BASE + MASTER).lower() for line in robots.splitlines()), "HTTP robots.txt lacks the production sitemap declaration"
    paths = [canonical_path(url) for url in urls]
    robots_allowances(robots, paths)
    def verify(url):
        path = canonical_path(url)
        page = Page(get(path, {"text/html"}).decode("utf-8"))
        assert page.canonicals == [url] and not page.noindex, f"Wrong canonical or indexing block in HTTP body: {path}"
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        list(pool.map(verify, urls))
    print(f"PASS HTTP: {len(checked_files)} XML files and {len(urls)} canonical HTML pages via exact anonymous GET.")


def main(http_base=None, preview_base=None):
    baseline = json.loads((ROOT / "tools/baselines/routes.json").read_text())
    pages = {}
    for filename, canonicals in baseline["html"].items():
        page = Page((ROOT / filename).read_text(encoding="utf-8"))
        assert page.canonicals == canonicals, f"Canonical changed: {filename}"
        pages[ROOT / filename] = page

    urls, files = sitemap_urls(lambda path: file_for(path).read_bytes())
    assert set(baseline["sitemap"]).issubset(urls), "Existing sitemap URLs were removed"
    paths = [canonical_path(url) for url in urls]
    robots = (ROOT / "robots.txt").read_text(encoding="utf-8")
    assert f"Sitemap: {BASE}{MASTER}" in robots.splitlines(), "robots.txt lacks the production sitemap declaration"
    robots_allowances(robots, paths + files)
    missing_links = set()
    for url, path in zip(urls, paths):
        file = file_for(path)
        page = pages.get(file) or Page(file.read_text(encoding="utf-8"))
        assert page.canonicals == [url] and not page.noindex, f"Sitemap page is not canonical/indexable: {url}"
        for href in page.links:
            target = urlsplit(urljoin(url, href))
            if target.scheme in ("https", "http") and target.netloc == ORIGIN:
                if not file_for(target.path).is_file() and not target.path.startswith("/share/mcq/"):
                    missing_links.add((url, target.path))
    new_failures = missing_links.difference(map(tuple, baseline["known_missing_links"]))
    assert not new_failures, f"New broken static links: {sorted(new_failures)}"
    print(f"PASS: {len(pages):,} protected HTML paths, {len(urls):,} sitemap URLs, "
          f"{len(files)} XML files, {len(missing_links)} known broken links.")
    if http_base:
        check_http(http_base, urls)
    if preview_base:
        check_http(preview_base, urls, preview=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--http-base", help="Check anonymous GET against loopback or MedSpore production.")
    parser.add_argument("--preview-base", help="Check MedSpore preview responses for HTTP noindex and production canonicals.")
    try:
        options = parser.parse_args()
        main(options.http_base, options.preview_base)
    except (AssertionError, OSError, ET.ParseError, ValueError) as error:
        parser.exit(1, f"FAIL: {error}\n")
