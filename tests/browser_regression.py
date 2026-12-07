"""Local-only browser checks against the static checkout using Python Playwright."""

import functools
import json
import os
import threading
import unittest
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
FIXED_DATE = "2026-12-07T12:00:00+05:30"


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


class BrowserRegression(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        handler = functools.partial(Handler, directory=ROOT)
        server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        cls.addClassCleanup(server.server_close)
        cls.addClassCleanup(server.shutdown)
        cls.base = f"http://127.0.0.1:{server.server_port}"
        playwright = cls.enterClassContext(sync_playwright())
        cls.browser = playwright.chromium.launch(
            executable_path=os.environ.get("MEDSPORE_CHROMIUM")
        )
        cls.addClassCleanup(cls.browser.close)

    def page(self, **options):
        context = self.browser.new_context(**options)
        self.addCleanup(context.close)
        context.route("**/*", lambda route: route.continue_()
                      if route.request.url.startswith(self.base + "/") else route.abort())
        page = context.new_page()
        page.set_default_timeout(10000)
        page.clock.set_fixed_time(FIXED_DATE)
        return context, page

    def load(self, page, path):
        self.assertEqual(page.goto(self.base + path).status, 200, path)

    def test_home_navigation_and_existing_overflow_limits(self):
        _, page = self.page(service_workers="block")
        profile = os.environ.get("MEDSPORE_OVERFLOW_PROFILE", "cloud-chromium")
        profiles = json.loads((ROOT / "tools/baselines/mobile-overflow.json").read_text())
        limits = profiles[profile]
        self.load(page, "/")
        expect(page.locator("#view").get_by_role("heading", name="Daily Goal")).to_be_visible()
        expect(page.locator("#view").get_by_role("heading", name="Clinical Pearl")).to_be_visible()
        for width, max_overflow in limits.items():
            with self.subTest(width=width):
                page.set_viewport_size({"width": int(width), "height": 900})
                overflow = page.evaluate("document.documentElement.scrollWidth - innerWidth")
                self.assertLessEqual(overflow, max_overflow)
        self.load(page, "/subjects/anatomy/")
        expect(page.locator("#view [data-action='topic-practice']").first).to_be_visible()

    def test_daily_answer_and_saved_question_survive_reload(self):
        _, page = self.page(service_workers="block")
        self.load(page, "/daily/")
        page.locator("#view [data-action='practice-answer']").first.click()
        expect(page.locator("#view .explanation").first).to_be_visible()
        save = page.locator("#view [data-action='save-question']").first
        question_id = save.get_attribute("data-id")
        save.click()
        # Persistence is debounced, so wait for the saved ID in guest storage.
        page.wait_for_function(
            "id => Object.values(localStorage).some(value => {"
            "try { return JSON.parse(value)?.savedQuestions?.includes(id); }"
            "catch { return false; } })",
            arg=question_id,
        )
        page.reload()
        expect(page.locator("#view .explanation").first).to_be_visible()
        expect(page.locator("#view [data-action='save-question']").first).to_contain_text("Saved")

    def test_qbank_exam_submits_and_enters_results(self):
        _, page = self.page(service_workers="block")
        self.load(page, "/qbank/?subject=anatomy")
        expect(page.locator("#qbank-match")).to_contain_text("matching MCQs")
        page.locator("#qbank-count").select_option("10")
        page.locator("[data-action='qbank-start']").click()
        page.locator("#agree-test").check()
        page.locator("[data-action='start-prepared']").click()
        page.locator("#view [data-action='exam-answer']").first.click()
        expect(page.locator("#view .explanation")).to_have_count(0)
        expect(page.locator("#view .choice.correct")).to_have_count(0)
        page.get_by_role("button", name="Submit Test / Finish Early", exact=True).click()
        page.locator("[data-action='confirm-submit']").click()
        page.wait_for_url("**/result/?*")
        self.assertEqual(urlsplit(page.url).path, "/result/")
        expect(page.locator("#view a[data-go^='/review/'], #view button[data-go^='/review/']").first).to_be_visible()

    def test_article_and_topic_are_readable_without_javascript(self):
        _, page = self.page(java_script_enabled=False, service_workers="block")
        self.load(page, "/articles/")
        article = page.locator("main a[href^='/articles/']:not([href='/articles/'])").first
        if article.count() == 0:
            article = page.locator("a[href^='/articles/']:not([href='/articles/'])").first
        article.click()
        expect(page.locator("h1").first).to_be_visible()
        self.assertGreater(len(page.locator("body").inner_text()), 500)
        self.load(page, "/topics/anatomy/1/")
        expect(page.get_by_text("Practice examples", exact=True)).to_be_visible()

    def test_warm_home_loads_offline(self):
        context, page = self.page()
        self.load(page, "/")
        page.wait_for_function("navigator.serviceWorker.controller")
        # Wait for the worker to cache the same guest page and module requests.
        self.load(page, "/")
        heading = page.locator("#view").get_by_role("heading", name="Daily Goal")
        expect(heading).to_be_visible()
        page.wait_for_function("async () => Boolean(await caches.match('/js/features/home.js'))")
        context.set_offline(True)
        page.reload()
        expect(heading).to_be_visible()


if __name__ == "__main__":
    unittest.main(verbosity=2)
