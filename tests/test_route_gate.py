"""Exercise the route gate against small local fixtures."""

import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from tools import check_routes

HOME = "https://medspore.pages.dev/"
XMLNS = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'
SUBJECT = HOME + "subject/"


class RouteGateTest(unittest.TestCase):
    def setUp(self):
        self.root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.enterContext(patch.object(check_routes, "ROOT", self.root))
        self.write("tools/baselines/routes.json", json.dumps({
            "html": {"index.html": [HOME], "subject/index.html": [SUBJECT]},
            "sitemap": [HOME, SUBJECT],
            "known_missing_links": [[SUBJECT, "/known-missing/"]],
        }))
        self.write("robots.txt", f"User-agent: *\nAllow: /\nSitemap: {HOME}sitemap.xml\n")
        self.page("index.html", HOME)
        self.page("subject/index.html", SUBJECT, "/known-missing/")
        self.write("sitemap.xml", f"<urlset {XMLNS}><url><loc>{HOME}</loc></url>"
                   f"<url><loc>{SUBJECT}</loc></url></urlset>")

    def write(self, name, contents):
        path = self.root / name
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(contents, encoding="utf-8")

    def page(self, name, canonical, link=None):
        anchor = f'<a href="{link}">Question</a>' if link else ""
        self.write(name, f'<link rel="canonical" href="{canonical}">{anchor}')

    def test_known_link_can_remain_or_be_removed(self):
        check_routes.main()
        self.page("subject/index.html", SUBJECT)
        check_routes.main()

    def test_new_link_to_known_broken_target_is_rejected(self):
        self.page("index.html", HOME, "/known-missing/")
        with self.assertRaisesRegex(AssertionError, "New broken static links"):
            check_routes.main()

    def test_changed_canonical_is_rejected(self):
        self.page("subject/index.html", HOME)
        with self.assertRaisesRegex(AssertionError, "Canonical changed"):
            check_routes.main()

    def test_removed_sitemap_url_is_rejected(self):
        self.write("sitemap.xml", f"<urlset {XMLNS}><url><loc>{HOME}</loc></url></urlset>")
        with self.assertRaisesRegex(AssertionError, "sitemap URLs were removed"):
            check_routes.main()

    def test_nested_sitemap_index_matches_the_same_inventory(self):
        self.write("sitemaps/main.xml", f"<urlset {XMLNS}><url><loc>{HOME}</loc></url>"
                   f"<url><loc>{SUBJECT}</loc></url></urlset>")
        self.write("sitemap.xml", f"<sitemapindex {XMLNS}><sitemap><loc>{HOME}sitemaps/main.xml</loc></sitemap></sitemapindex>")
        check_routes.main()

    def test_wrong_xml_namespace_is_rejected(self):
        self.write("sitemap.xml", "<urlset><url><loc>" + HOME + "</loc></url></urlset>")
        with self.assertRaisesRegex(AssertionError, "namespace"):
            check_routes.main()

    def test_lastmod_must_be_a_valid_calendar_date(self):
        template = f"<urlset {XMLNS}><url><loc>{HOME}</loc><lastmod>{{}}</lastmod></url></urlset>"
        self.assertEqual(check_routes.parse_sitemap(template.format('2026-12-08').encode(), None)[1], [HOME])
        with self.assertRaises(ValueError):
            check_routes.parse_sitemap(template.format('2026-02-30').encode(), None)

    def test_preview_check_rejects_production_origin_before_http(self):
        with self.assertRaisesRegex(AssertionError, "preview origin"):
            check_routes.check_http(HOME, [HOME], preview=True)

    def test_specific_robots_disallow_overrides_wildcard_allow(self):
        self.write("robots.txt", f"User-agent: *\nAllow: /\nDisallow: /subject/\nSitemap: {HOME}sitemap.xml\n")
        with self.assertRaisesRegex(AssertionError, "robots.txt blocks googlebot"):
            check_routes.main()


if __name__ == "__main__":
    unittest.main()
