import http.server
import os
from pathlib import Path
import threading
import unittest

from playwright.sync_api import expect, sync_playwright


class LernwerkBrowserTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        os.chdir(Path(__file__).resolve().parents[1])
        cls.server = http.server.ThreadingHTTPServer(
            ("127.0.0.1", 0), http.server.SimpleHTTPRequestHandler
        )
        cls.addClassCleanup(cls.server.server_close)
        thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        thread.start()
        cls.addClassCleanup(cls.server.shutdown)
        cls.url = f"http://127.0.0.1:{cls.server.server_port}/"
        playwright = cls.enterClassContext(sync_playwright())
        executable = os.environ.get("CHROMIUM_PATH")
        cls.browser = playwright.chromium.launch(executable_path=executable)
        cls.addClassCleanup(cls.browser.close)

    def setUp(self):
        self.page = self.browser.new_page(viewport={"width": 390, "height": 844})
        self.addCleanup(self.page.close)
        self.errors = []
        self.page.on("pageerror", lambda error: self.errors.append(str(error)))
        # Keep question order deterministic while exercising the normal UI.
        self.page.add_init_script("Math.random = () => 0.99999;")
        self.page.goto(self.url)

    def tearDown(self):
        self.assertEqual(self.errors, [])

    def test_mix_quiz_honors_grade_and_finishes(self):
        self.page.locator("#grade11Folder").click()
        expect(self.page.locator("#mixGrade")).to_contain_text("Klasse 11")
        expected = self.page.evaluate("""() => currentSubjects()
          .flatMap(subject => subject.slice(4).map(parse))
          .filter(item => item.q && item.a[item.correct]).slice(0, 10)""")
        self.page.locator("#mix").click()
        quiz = self.page.locator("#mixArea")
        for index, item in enumerate(expected):
            expect(quiz.locator("h3")).to_have_text(item["q"])
            quiz.locator(".answers button").nth(item["correct"]).click()
            quiz.get_by_role(
                "button", name="Ergebnis anzeigen" if index == 9 else "Weiter", exact=True
            ).click()
        expect(quiz).to_contain_text("10 von 10 richtig")
        expect(self.page.locator("#points")).to_have_text("10")

    def test_false_statement_can_be_corrected_and_repeated(self):
        self.page.locator("#trueFalse").click()
        quiz = self.page.locator("#mixArea")
        expect(quiz).to_contain_text("Satz des Pythagoras")
        quiz.get_by_role("button", name="Falsch", exact=True).click()
        quiz.locator("textarea").fill("Er gilt für rechtwinklige Dreiecke.")
        quiz.get_by_role("button", name="Musterlösung ansehen").click()
        expect(quiz.locator(".feedback")).to_contain_text("Hypotenuse")
        quiz.get_by_role("button", name="Noch einmal üben").click()
        for index in range(1, 10):
            quiz.get_by_role("button", name="Weiter", exact=True).click()
            quiz.get_by_role("button", name="Wahr", exact=True).click()
        quiz.get_by_role("button", name="Ergebnis anzeigen").click()
        quiz.get_by_role("button", name="Fehler wiederholen", exact=False).click()
        expect(quiz).to_contain_text("Satz des Pythagoras")

    def test_topic_links_back_forward_resume_and_ai_status(self):
        self.page.locator("#grade8Folder").click()
        self.page.locator("#subjects button").first.click()
        self.page.locator("#openLessonsFolder").click()
        topic = self.page.locator("#lessons .topic-tile").first
        expect(topic).to_contain_text("Grundlagen · Klasse 9")
        topic.click()
        title = self.page.locator("#lessons .lesson h3").inner_text()
        link = self.page.url
        expect(self.page.locator("#learningPath")).to_contain_text(title)
        self.page.go_back()
        expect(topic).to_be_visible()
        self.page.go_forward()
        expect(self.page.locator("#lessons .lesson h3")).to_have_text(title)
        self.page.reload()
        expect(self.page.locator("#lessons .lesson h3")).to_have_text(title)
        self.page.goto(self.url)
        self.page.get_by_role("link", name="Weiterlernen").click()
        expect(self.page).to_have_url(link)
        self.page.locator("#folderBack").click()
        self.page.locator("#openMyContent").click()
        expect(self.page.locator("#makeAiTopic")).to_be_disabled()
        expect(self.page.locator("#makeResearchTopic")).to_be_disabled()
        expect(self.page.locator("#topicAiStatus")).to_contain_text("KI-Dienst nicht eingerichtet")


if __name__ == "__main__":
    unittest.main()
