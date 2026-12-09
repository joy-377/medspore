"""Local-only browser checks against the static checkout using Python Playwright."""

import functools
import json
import os
import re
import struct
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

    def test_v24_mobile_layout_and_pastel_identity_in_both_themes(self):
        surfaces = {}
        for theme in ("light", "dark"):
            _, page = self.page(service_workers="block", color_scheme=theme)
            self.load(page, "/")
            subject = page.locator(".v24-subject").first
            expect(subject).to_be_visible()
            expect(page.locator(".v24-subject")).to_have_count(19)
            expect(page.get_by_role("heading", name="Welcome, Future Doctor!")).to_be_visible()
            expect(page.get_by_role("heading", name="Continue Learning")).to_have_count(0)
            surfaces[theme] = subject.evaluate("e => getComputedStyle(e).backgroundColor")
            self.assertEqual(len(set(page.locator(".v24-subject").evaluate_all(
                "cards => cards.map(card => getComputedStyle(card).backgroundColor)"
            ))), 19)
            contrast = page.locator(".v24-subject").evaluate_all("""cards => {
              const luminance = rgb => rgb.match(/\\d+/g).slice(0, 3).map(Number).map(n => {
                const x = n / 255;
                return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
              }).reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0);
              return cards.flatMap(card => {
                const surface = luminance(getComputedStyle(card).backgroundColor);
                return [...card.querySelectorAll('h3, small, strong, p')].map(label => {
                  const text = luminance(getComputedStyle(label).color);
                  return (Math.max(text, surface) + .05) / (Math.min(text, surface) + .05);
                });
              });
            }""")
            self.assertGreaterEqual(min(contrast), 4.5, theme)
            for width in (320, 360, 390, 430, 600, 768, 820, 1024, 1280, 1366, 1440, 1920):
                with self.subTest(theme=theme,width=width):
                    page.set_viewport_size({"width":width,"height":880})
                    overflow = page.evaluate("document.documentElement.scrollWidth - innerWidth")
                    self.assertLessEqual(overflow, 0)
                    if width >= 980:
                        self.assertLess(page.locator(".v26-desktop-nav").bounding_box()["y"], 65)
                    else:
                        self.assertLess(page.get_by_role("button", name="Open menu").bounding_box()["y"], 65)
                        nav_y = page.locator(".bottom-nav").bounding_box()["y"]
                        if width < 740:
                            self.assertGreater(nav_y, 790)
                        else:
                            self.assertLess(nav_y, 65)
            page.add_style_tag(content='body { font-family: "DejaVu Sans", monospace; }')
            for width in (360, 740, 768, 980, 1024):
                with self.subTest(theme=theme, width=width, font="DejaVu Sans"):
                    page.set_viewport_size({"width": width, "height": 880})
                    self.assertEqual(page.evaluate("document.documentElement.scrollWidth - innerWidth"), 0)
                    self.assertTrue(page.locator(".v24-articles .v24-feature").evaluate_all(
                        "cards => cards.every(card => card.scrollWidth <= card.clientWidth)"
                    ))
        self.assertEqual(surfaces["light"],surfaces["dark"])

    def test_v24_daily_navigation_and_independent_progress(self):
        _, page = self.page(service_workers="block")
        self.load(page, "/daily/")
        expect(page.locator(".v24-daily-dates button")).to_have_count(6)
        pearl = page.locator(".v24-daily-pearl a")
        expect(pearl).to_have_count(1)
        first_pearl = pearl.get_attribute("href")
        expect(page.locator(".v24-question-meta, .explanation")).to_have_count(0)
        first = page.locator(".question-text").inner_text()
        page.locator("[data-action='practice-answer']").first.click()
        expect(page.locator(".v24-rationale")).to_have_count(3)
        expect(pearl).to_have_attribute("href", first_pearl)
        self.assertTrue(page.locator(".v24-question-actions").evaluate(
            "e => Boolean(e.compareDocumentPosition(document.querySelector('.explanation')) & Node.DOCUMENT_POSITION_FOLLOWING)"
        ))
        page.get_by_role("button",name="Navigator").click()
        dialog = page.get_by_role("dialog",name="Question Navigator")
        expect(dialog).to_be_visible()
        page.keyboard.press("Escape")
        expect(dialog).to_have_count(0)
        expect(page.get_by_role("button",name="Navigator")).to_be_focused()
        page.get_by_role("button",name="Next question").click()
        expect(page.locator(".v24-session-head")).to_contain_text("Question 2 of 10")
        page.reload()
        expect(page.locator(".v24-session-head")).to_contain_text("Question 2 of 10")
        page.locator(".v24-daily-dates button").nth(1).click()
        self.assertNotEqual(page.locator(".question-text").inner_text(),first)
        page.locator(".v24-daily-dates button").last.click()
        expect(page.get_by_text("Daily set unavailable")).to_be_visible()
        page.locator(".v24-daily-dates button").first.click()
        expect(page.locator(".v24-session-head")).to_contain_text("Question 2 of 10")
        expect(pearl).to_have_attribute("href", first_pearl)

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

    def test_daily_completion_does_not_double_count_on_review(self):
        _, page = self.page(service_workers="block")
        self.load(page, "/daily/")
        for _ in range(10):
            page.locator("[data-action='practice-answer']").first.click()
            page.locator("[data-action='practice-next']").click()
        expect(page.get_by_text("You've completed 10 questions", exact=False)).to_be_visible()
        page.reload()
        expect(page.get_by_text("You've completed 10 questions", exact=False)).to_be_visible()
        page.get_by_role("button", name="Review this set").click()
        expect(page.locator(".v24-rationale")).to_have_count(3)
        expect(page.locator("[data-action='practice-answer']").first).to_be_disabled()
        self.load(page, "/insights/")
        expect(page.locator(".v24-activity-total")).to_have_text("10")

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

    def test_fixed_mock_locks_elapsed_sections_and_preserves_attempt(self):
        _, page = self.page(service_workers="block")
        self.load(page, "/tests/")
        page.get_by_role("button", name="NEET PG Full Grand Mock", exact=False).click()
        page.locator(".ms-test-set").first.click()
        page.locator("#agree-test").check()
        page.locator("[data-action='start-prepared']").click()
        answer = page.locator("[data-action='exam-answer']").first
        answer.click()
        expect(page.locator(".v24-session-head")).to_contain_text("Section 1/")
        page.get_by_role("button", name="Save & Exit").click()
        page.clock.set_fixed_time("2026-12-07T12:43:00+05:30")
        self.load(page, "/exam/")
        expect(page.locator(".v24-session-head")).to_contain_text("Section 2/")
        expect(page.locator(".v24-session-head")).to_contain_text("1 answered")
        page.get_by_role("button", name="Navigator").click()
        expect(page.get_by_role("button", name="Question 1, answered, locked")).to_be_disabled()

    def test_article_and_topic_are_readable_without_javascript(self):
        _, page = self.page(java_script_enabled=False, service_workers="block")
        self.load(page, "/articles/")
        expect(page.get_by_role("navigation", name="Article categories").get_by_role("link")).to_have_count(9)
        article = page.locator("main a[href^='/articles/']:not([href='/articles/'])").first
        if article.count() == 0:
            article = page.locator("a[href^='/articles/']:not([href='/articles/'])").first
        article.click()
        expect(page.locator("h1").first).to_be_visible()
        self.assertGreater(len(page.locator("body").inner_text()), 500)
        self.load(page, "/topics/anatomy/1/")
        expect(page.get_by_text("Practice examples", exact=True)).to_be_visible()

    def test_menu_contains_focus_and_restores_the_trigger(self):
        _, page = self.page(service_workers="block", viewport={"width":390,"height":844})
        self.load(page, "/")
        trigger = page.get_by_role("button", name="Open menu")
        trigger.click()
        close = page.locator(".v24-menu-close")
        expect(close).to_be_focused()
        expect(page.locator(".app-main")).to_have_attribute("inert", "")
        page.keyboard.press("Shift+Tab")
        self.assertTrue(page.evaluate("document.querySelector('#sidebar').contains(document.activeElement)"))
        page.keyboard.press("Tab")
        expect(close).to_be_focused()
        page.keyboard.press("Escape")
        expect(trigger).to_be_focused()
        expect(trigger).to_have_attribute("aria-expanded", "false")

    def test_rejected_native_share_has_selectable_link_when_clipboard_denied(self):
        _, page = self.page(service_workers="block")
        page.add_init_script("""
          Object.defineProperty(navigator, 'share', {value: async () => { throw new Error('unavailable'); }});
          Object.defineProperty(navigator, 'clipboard', {value: {writeText: async () => { throw new Error('denied'); }}});
        """)
        self.load(page, "/question/?id=1000")
        page.locator("[data-action='practice-answer']").first.click()
        page.get_by_role("button", name="Share", exact=True).click()
        page.get_by_role("button", name="Share Question Link").click()
        field = page.get_by_role("textbox", name="Question link")
        expect(field).to_be_focused()
        expect(field).to_have_value("https://medspore.pages.dev/question/?id=1000")

    def test_downloaded_subject_opens_filtered_qbank_offline(self):
        context, page = self.page()
        self.load(page, "/subjects/anatomy/")
        page.wait_for_function("navigator.serviceWorker.controller")
        button = page.locator("[data-action=subject-offline]:not([data-media])")
        button.click()
        expect(button).to_have_text("Saved offline", timeout=30000)
        context.set_offline(True)
        self.load(page, "/qbank/?subject=anatomy")
        expect(page.locator("#qbank-match")).to_contain_text("2,532 matching MCQs")

    def test_text_question_sharing_copy_and_portrait(self):
        context, page = self.page(service_workers="block", accept_downloads=True)
        context.grant_permissions(["clipboard-read", "clipboard-write"])
        page.add_init_script("Object.defineProperty(navigator, 'share', {value: undefined})")
        self.load(page, "/question/?id=1000")
        page.locator("[data-action='practice-answer']").first.click()
        page.get_by_role("button", name="Share", exact=True).click()
        page.get_by_role("button", name="Share Question Link").click()
        expect(page.get_by_text("Share preview and question link copied.")).to_be_visible()
        clip = page.evaluate("navigator.clipboard.readText()")
        self.assertIn("https://medspore.pages.dev/question/?id=1000", clip)
        self.assertNotIn("Correct answer", clip)
        with page.expect_download() as item:
            page.get_by_role("button", name="Share as Story / Image").click()
        png = item.value.path().read_bytes()
        self.assertEqual(png[:8], b"\x89PNG\r\n\x1a\n")
        self.assertEqual(struct.unpack(">II", png[16:24]), (1080, 1920))

    def test_whole_subject_qbank_counts_without_catalogue_until_start(self):
        _, page = self.page(service_workers="block")
        catalogue = []
        page.on("request", lambda request: catalogue.append(request.url)
                if "/data/catalog/" in request.url else None)
        self.load(page, "/qbank/?subject=anatomy")
        expect(page.locator("#qbank-match")).to_have_text("2,532 matching MCQs")
        page.locator("#qbank-type").select_option("image")
        expect(page.locator("#qbank-match")).to_have_text("586 matching MCQs")
        self.assertEqual(catalogue, [])
        page.get_by_role("button", name="Generate Practice Test").click()
        expect(page.locator("#view h1")).to_have_text("General Instructions")
        self.assertEqual(len(catalogue), 1)
        self.assertTrue(catalogue[0].endswith("/data/catalog/anatomy.json"))

    def test_hydrated_metadata_follows_internal_navigation(self):
        _, page = self.page(service_workers="block")
        path = "/articles/601-brachial-plexus-injuries-clinical-deformities/"
        canonical = page.locator('link[rel="canonical"]')
        robots = page.locator('meta[name="robots"]')
        self.load(page, path)
        expect(page.locator('#view .ms-hero h1')).to_be_visible()
        expect(page).to_have_title("Brachial Plexus Injuries & Clinical Deformities | MedSpore")
        expect(canonical).to_have_attribute("href", f"https://medspore.pages.dev{path}")
        page.get_by_role("link", name="Practise Anatomy questions").click()
        expect(page).to_have_title("Anatomy MCQs by Topic | MedSpore")
        expect(canonical).to_have_attribute("href", "https://medspore.pages.dev/subjects/anatomy/")
        expect(robots).to_have_attribute("content", "index,follow")
        expect(page.locator('script[type="application/ld+json"]')).to_have_count(0)
        page.locator("a[href='/qbank/']:visible").filter(has_text="Custom").first.click()
        expect(robots).to_have_attribute("content", "noindex,follow")
        expect(canonical).to_have_attribute("href", "https://medspore.pages.dev/qbank/")

    def test_v25_public_start_and_legal_theme(self):
        context, page = self.page(service_workers="block", viewport={"width": 390, "height": 840})
        context.add_init_script("""localStorage.setItem('medspore-v1-state',
            JSON.stringify({settings:{theme:'dark'}}))""")
        page.route("**/js/main.js", lambda route: route.abort())
        self.load(page, "/")
        expect(page.locator(".ms-public-header")).to_contain_text("MedSpore")
        expect(page.locator(".ms-public-preview .v24-hero")).to_be_visible()
        expect(page.locator(".v24-subject[href='/subjects/anatomy/']")).to_be_visible()
        self.load(page, "/about.html")
        expect(page.locator("html")).to_have_attribute("data-theme", "dark")
        expect(page.get_by_role("heading", name="About MedSpore")).to_be_visible()

    def test_v25_custom_mobile_list_exam_clock_and_back(self):
        _, page = self.page(service_workers="block", viewport={"width": 390, "height": 840})
        self.load(page, "/")
        page.locator(".v26-daily-actions").get_by_role("link", name="Create Custom Test", exact=False).click()
        expect(page.locator(".q-sub:visible")).to_have_count(4)
        page.get_by_role("button", name="Show all 19 subjects").click()
        expect(page.locator(".q-sub:visible")).to_have_count(19)
        page.locator("input[data-action=qbank-subject][data-subject=anatomy]").check()
        page.get_by_role("button", name="Show fewer subjects").click()
        expect(page.locator(".q-sub:visible")).to_have_count(4)
        expect(page.locator("#qbank-match")).to_have_text("2,532 matching MCQs")
        page.get_by_role("link", name="Back", exact=True).click()
        expect(page.get_by_role("heading", name="Welcome, Future Doctor!")).to_be_visible()
        page.get_by_role("link", name="Tests", exact=True).click()
        expect(page.locator(".ms-test-set")).to_have_count(0)
        page.get_by_role("button", name="Subject-wise Tests").click()
        page.get_by_role("button", name="Anatomy", exact=False).click()
        expect(page.locator(".ms-test-set").first).to_contain_text("24 min")
        page.get_by_role("button", name="INI-CET", exact=True).click()
        expect(page.locator(".ms-test-set").first).to_contain_text("18 min")
        page.locator(".ms-test-set").first.click()
        expect(page.locator(".ms-instruction-stats")).to_contain_text("18 min")

    def test_v26_stable_hero_article_rotation_and_daily_metadata(self):
        _, page = self.page(service_workers="block")
        self.load(page, "/")
        hero = page.locator("#view .v24-hero h2")
        expect(hero).to_be_visible()
        headline = hero.inner_text()
        article = page.locator(".v24-articles h3").first.inner_text()
        self.assertEqual(headline.split(), ["Stay", "Curious,", "Keep", "Learning."])
        page.reload()
        expect(hero).to_have_text(headline)
        self.assertEqual(page.locator(".v24-articles h3").first.inner_text(), article)
        page.clock.set_fixed_time("2026-12-08T12:00:00+05:30")
        page.reload()
        expect(hero).to_have_text(headline)
        self.assertNotEqual(page.locator(".v24-articles h3").first.inner_text(), article)
        self.load(page, "/daily/")
        expect(page.locator(".v24-question-meta")).to_have_count(0)
        page.locator("[data-action='practice-answer']").first.click()
        expect(page.locator(".v24-question-meta")).to_contain_text("ID")
        expect(page.locator(".choice.correct")).to_have_count(1)
        self.assertEqual(set(page.locator(".question-card .choice").evaluate_all(
            "(choices) => choices.map(x => getComputedStyle(x).opacity)"
        )), {"1"})
        page.get_by_role("button", name="Navigator").click()
        expect(page.get_by_role("dialog").locator("button.is-correct,button.is-incorrect")).to_have_count(1)
        page.keyboard.press("Escape")
        expect(page.get_by_role("dialog")).to_have_count(0)

    def test_v26_search_and_dialog_back_preserve_route(self):
        _, page = self.page(service_workers="block")
        self.load(page, "/")
        page.get_by_role("button",name="Open menu").click()
        page.locator("#sidebar").get_by_role("button",name="Medical Articles",exact=True).click()
        first = page.url
        page.get_by_role("button",name="Search MedSpore").click()
        page.locator("#site-search").fill("Brachial plexus")
        expect(page.locator("#site-search-results").get_by_role("link",name="Brachial Plexus Injuries",exact=False)).to_be_visible()
        page.go_back()
        expect(page.get_by_role("dialog")).to_have_count(0)
        self.assertEqual(page.url,first)
        page.go_back()
        expect(page.locator("#view .v26-hero")).to_be_visible()
        self.assertEqual(urlsplit(page.url).path,"/")

    def test_v26_session_settings_keep_answers_and_clock(self):
        _, page = self.page(service_workers="block",viewport={"width":390,"height":844})
        self.load(page, "/qbank/?subject=anatomy")
        page.locator("#qbank-count").select_option("10")
        page.locator("[data-action=qbank-start]").click()
        page.locator("#agree-test").check()
        page.locator("[data-action=start-prepared]").click()
        page.locator("[data-action=exam-answer]").first.click()
        deadline=page.evaluate("import('/js/core/storage.js').then(m=>m.getState().activeTest.endsAt)")
        page.get_by_role("button",name="Practice settings").click()
        page.get_by_role("button",name="Dark",exact=True).click()
        expect(page.locator("html")).to_have_attribute("data-theme","dark")
        page.get_by_role("button",name="Sound on",exact=True).click()
        page.keyboard.press("Escape")
        expect(page.get_by_role("dialog")).to_have_count(0)
        expect(page.locator(".choice.selected")).to_have_count(1)
        self.assertEqual(deadline,page.evaluate("import('/js/core/storage.js').then(m=>m.getState().activeTest.endsAt)"))
        expect(page.locator(".choice.correct,.choice.incorrect")).to_have_count(0)

    def test_v27_insights_profile_and_navigation(self):
        _, page = self.page(service_workers="block", viewport={"width":1280,"height":900})
        self.load(page, "/insights/")
        expect(page.locator("#ms-speed")).to_have_count(0)
        expect(page.get_by_role("heading",name="Average Speed")).to_have_count(0)
        expect(page.locator("#ms-consistency")).to_be_visible()
        expect(page.locator("#ms-weak-topics")).to_be_visible()
        self.assertAlmostEqual(page.locator("#ms-activity").bounding_box()["y"], page.locator("#ms-consistency").bounding_box()["y"], delta=3)
        self.assertLess(page.locator("#ms-activity").bounding_box()["y"], page.locator("#ms-weak-topics").bounding_box()["y"])
        self.assertLess(page.locator("#ms-weak-topics").bounding_box()["y"], page.locator("#ms-mastery").bounding_box()["y"])
        self.assertEqual(page.locator(".v26-desktop-nav a").count(),5)
        page.get_by_role("button",name="Open menu").click()
        expect(page.locator("#sidebar")).to_have_class(re.compile("is-open"))
        page.keyboard.press("Escape")
        page.get_by_role("button",name="Profile and settings").click()
        expect(page.locator("#study-preferences")).to_be_visible()
        expect(page.locator("#install-medspore")).to_be_visible()
        expect(page.get_by_role("dialog")).to_have_count(0)

    def test_v27_mock_width_and_article_cards(self):
        _, page = self.page(service_workers="block", viewport={"width":1280,"height":900})
        self.load(page, "/tests/")
        page.get_by_role("button", name="NEET PG Full Grand Mock", exact=False).click()
        expanded = page.locator(".ms-test-item.v27-expanded")
        expect(expanded).to_have_count(1)
        expect(expanded.locator(".ms-test-set-grid > *")).to_have_count(10)
        self.assertAlmostEqual(expanded.bounding_box()["width"], page.locator(".ms-test-content").bounding_box()["width"], delta=3)
        self.load(page, "/articles/")
        expect(page.locator("#article-cards .v27-article-card")).to_have_count(200)
        page.set_viewport_size({"width":390,"height":844})
        self.assertLessEqual(page.evaluate("document.documentElement.scrollWidth-innerWidth"),0)

    def test_v27_public_directory_without_javascript(self):
        _, page = self.page(service_workers="block", java_script_enabled=False)
        page.goto(self.base+"/study-library/")
        expect(page.locator(".v27-study-directory section")).to_have_count(19)
        expect(page.locator(".v27-study-directory a[href='/topics/anatomy/1/']")).to_have_count(1)

    def test_v26_guest_trends_zero_goal_and_dismissal(self):
        _, page = self.page(service_workers="block")
        self.load(page, "/")
        expect(page.locator("#guest-sync-reminder")).to_be_empty()
        page.evaluate("""localStorage.setItem('medspore-v1-state',JSON.stringify({
          settings:{theme:'system',dailyGoal:0},
          activity:{'2026-12-07':2,'2026-12-06':1,'2026-11-30':1},
          answers:[{id:'q1',subjectId:'anatomy',date:'2026-12-07',correct:true,seconds:15},
            {id:'q2',subjectId:'anatomy',date:'2026-12-06',correct:true,seconds:20},
            {id:'q3',subjectId:'anatomy',date:'2026-11-30',correct:false,seconds:30}]
        }))""")
        page.reload()
        expect(page.get_by_text("No goal set")).to_be_visible()
        expect(page.get_by_text("+100 pp · 7 days vs prior")).to_be_visible()
        expect(page.get_by_text("Keep your learning progress safe")).to_be_visible()
        page.get_by_role("button",name="Not now").click()
        page.reload()
        expect(page.locator("#guest-sync-reminder")).to_be_empty()
        self.load(page, "/insights/")
        expect(page.locator(".v26-chart-day")).to_have_count(7)
        expect(page.get_by_text("Set a daily goal to see goal attainment.")).to_be_visible()
        page.emulate_media(color_scheme="dark")
        expect(page.locator("html")).to_have_attribute("data-theme","dark")

    def test_saved_and_mistake_libraries_transfer_to_qbank(self):
        _, page = self.page(service_workers="block")
        self.load(page, "/question/?id=1000")
        page.locator("[data-action='practice-answer']").first.click()
        save = page.locator("[data-action='save-question']").first
        expect(save).to_be_visible()
        record_id = save.get_attribute("data-id")
        save.click()
        page.wait_for_function("""id => {
          const state = JSON.parse(localStorage.getItem('medspore-v1-state'));
          return state?.savedQuestions?.includes(id) && state?.mistakeIds?.includes(id);
        }""", arg=record_id)
        for path, revision in (("/saved/", "saved"), ("/mistakes/", "wrong")):
            with self.subTest(revision=revision):
                self.load(page, path)
                page.locator(f"a[href='/qbank/?revision={revision}']").click()
                expect(page.locator("#qbank-revision")).to_have_value(revision)
                page.locator("#qbank-type").select_option("image")
                expect(page.locator("#qbank-match")).to_have_text("0 matching MCQs")
                expect(page.locator("[data-action='qbank-start']")).to_be_disabled()
                page.locator("#qbank-type").select_option("text")
                expect(page.locator("#qbank-match")).to_have_text("1 matching MCQs")

    def test_revised_articles_render_at_original_canonicals_without_javascript(self):
        _, page = self.page(java_script_enabled=False, service_workers="block")
        cases = {
            "109-top-5-dangerous-drug-drug-interactions": (
                "Five medicine pairs to look up", "massive, irreversible"
            ),
            "501-cardiovascular-endocrine-drug-of-choice-doc": (
                "Verify the protocol separately", "rapid bolus 6 mg"
            ),
        }
        for slug, (heading, withdrawn) in cases.items():
            path = f"/articles/{slug}/"
            self.load(page, path)
            expect(page.locator("link[rel=canonical]")).to_have_attribute("href", f"https://medspore.pages.dev{path}")
            expect(page.get_by_role("heading", name=heading)).to_be_visible()
            expect(page.get_by_text("awaiting medical fact-checking", exact=False)).to_be_visible()
            self.assertNotIn(withdrawn, page.locator("main").inner_text())

    def test_public_subject_guides_and_topic_example_without_javascript(self):
        _, page = self.page(java_script_enabled=False, service_workers="block")
        subjects = sorted((ROOT / "subjects").glob("*/index.html"))
        self.assertEqual(len(subjects), 19)
        for subject in subjects:
            with self.subTest(subject=subject.parent.name):
                self.load(page, f"/subjects/{subject.parent.name}/")
                expect(page.get_by_role("heading", name="How to revise", exact=False)).to_be_visible()
                expect(page.locator(".subject-study-guide a[href^='/articles/']").first).to_be_visible()
                expect(page.get_by_role("heading", name="Topic outline")).to_be_visible()
        self.load(page, "/topics/anatomy/1/")
        expect(page.get_by_role("heading", name="Revision approach")).to_be_visible()
        expect(page.get_by_role("navigation", name="Breadcrumb").get_by_role("link", name="Anatomy")).to_be_visible()

    def test_subject_topic_cards_fit_narrow_screens_when_expanded(self):
        for theme in ("light", "dark"):
            _, page = self.page(service_workers="block", color_scheme=theme)
            self.load(page, "/subjects/anatomy/")
            page.add_style_tag(content='body { font-family: "DejaVu Sans", monospace; }')
            page.locator(".ms-subtopic-details summary").first.click()
            for width in (360, 390):
                with self.subTest(theme=theme, width=width):
                    page.set_viewport_size({"width": width, "height": 850})
                    self.assertEqual(page.evaluate("document.documentElement.scrollWidth - innerWidth"), 0)

    def test_guest_preferences_survive_reload(self):
        _, page = self.page(service_workers="block", color_scheme="light")
        self.load(page, "/settings/")
        page.get_by_role("button", name="Dark", exact=True).click()
        expect(page.locator("html")).to_have_attribute("data-theme", "dark")
        page.locator("#daily-goal-input").fill("42")
        page.get_by_role("button", name="Save preferences").click()
        page.wait_for_function("""() => {
          const settings = JSON.parse(localStorage.getItem('medspore-v1-state'))?.settings;
          return settings?.dailyGoal === 42 && settings?.theme === 'dark';
        }""")
        page.reload()
        expect(page.locator("#daily-goal-input")).to_have_value("42")
        expect(page.locator("html")).to_have_attribute("data-theme", "dark")

    def test_held_article_and_legacy_payload_follow_review_status(self):
        _, page = self.page(service_workers="block", java_script_enabled=False)
        slug = "919-neonatal-resuscitation-program-nrp-guidelines"
        self.load(page, f"/articles/{slug}/")
        expect(page.get_by_text("Protocol details on hold", exact=True)).to_be_visible()
        expect(page.get_by_role("heading", name="Protocol material under review")).to_be_visible()
        expect(page.get_by_role("heading", name="Practice MCQs")).to_have_count(0)
        for slug in (slug, "109-top-5-dangerous-drug-drug-interactions", "501-cardiovascular-endocrine-drug-of-choice-doc"):
            article = page.request.get(f"{self.base}/data/articles/{slug}.json").json()
            self.assertNotIn("body", article)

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

    def test_worker_update_preserves_daily_progress_and_skips_xml(self):
        context, page = self.page()
        self.load(page, "/")
        page.wait_for_function("navigator.serviceWorker.controller")
        self.load(page, "/daily/")
        page.locator("[data-action='practice-answer']").first.click()
        page.get_by_role("button", name="Next question").click()
        page.wait_for_function("async () => Boolean(await caches.match('/daily/'))")
        page.evaluate("""async () => {
          const previous = await caches.open('medspore-v24-r1-subject-fixture');
          await previous.put('/offline-probe', new Response('preserved'));
          await previous.put('/data/articles/919-neonatal-resuscitation-program-nrp-guidelines.json', new Response('superseded'));
          await caches.open('medspore-obsolete-fixture');
          await navigator.serviceWorker.register('/sw.js?update-fixture=1');
        }""")
        self.assertTrue(page.evaluate("""async () => {
          for (let attempt = 0; attempt < 100; attempt++) {
            const worker = navigator.serviceWorker.controller;
            if (worker?.scriptURL.includes('update-fixture=1') && worker.state === 'activated'
                && !await caches.has('medspore-obsolete-fixture')) return true;
            await new Promise(resolve => setTimeout(resolve, 50));
          }
          return false;
        }"""))
        self.assertTrue(page.evaluate("async () => Boolean(await caches.match('/offline-probe'))"))
        manifest = page.evaluate("fetch('/manifest.webmanifest').then(r => r.json())")
        self.assertEqual((manifest["start_url"], manifest["display"]), ("/", "standalone"))
        self.assertEqual({icon["sizes"] for icon in manifest["icons"]}, {"192x192", "512x512"})
        self.assertIn("xml", page.evaluate("fetch('/sitemap.xml').then(r => r.headers.get('Content-Type'))"))
        context.set_offline(True)
        page.reload()
        expect(page.locator(".v24-session-head")).to_contain_text("Question 2 of 10")
        self.assertEqual(page.evaluate("fetch('/sitemap.xml').then(r => r.status).catch(() => 'network only')"), "network only")
        self.assertEqual(page.evaluate("fetch('/data/articles/919-neonatal-resuscitation-program-nrp-guidelines.json').then(r => r.status)"), 503)


if __name__ == "__main__":
    unittest.main(verbosity=2)
