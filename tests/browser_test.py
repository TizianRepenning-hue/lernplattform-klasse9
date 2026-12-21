import http.server
import json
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
        cls.browser = playwright.chromium.launch(
            executable_path=executable,
            args=["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"],
        )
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

    def test_chess_mobile_tap_moves_and_profile_persists(self):
        self.page.goto(self.url + "schach/")
        board = self.page.locator("#board")
        expect(board.locator(".square")).to_have_count(64)
        source = board.locator('[data-square="e2"]')
        target = board.locator('[data-square="e4"]')
        source.click()
        expect(source).to_have_class(__import__("re").compile(r".*selected.*"))
        expect(target).to_have_class(__import__("re").compile(r".*legal.*"))
        target.click()
        expect(target.locator(".piece")).to_have_text("♙")
        self.page.locator("#profileUsername").fill("Testspieler")
        self.page.locator("#customElo").fill("1800")
        self.page.locator("#saveProfile").click()
        expect(self.page.locator("#profileName")).to_have_text("Testspieler")
        expect(self.page.locator("#customEloValue")).to_have_text("1800")
        self.page.reload()
        expect(self.page.locator("#profileName")).to_have_text("Testspieler")
        expect(self.page.locator("#customEloValue")).to_have_text("1800")
        expect(self.page.locator("#actualEloValue")).to_have_text("1200")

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

    def open_editor(self):
        self.page.locator("#grade9Folder").click()
        self.page.locator("#subjects button").first.click()
        self.page.locator("#openMyContent").click()

    def test_duplicate_titles_link_to_the_exact_lesson(self):
        self.page.locator("#grade9Folder").click()
        self.page.locator("#subjects button").filter(has_text="Mathematik").first.click()
        self.page.locator("#openLessonsFolder").click()
        matching = self.page.locator("#lessons .topic-tile").filter(
            has=self.page.locator("strong", has_text="Prozentrechnung"),
        )
        expect(matching).to_have_count(2)
        matching.first.click()
        lesson = self.page.locator("#lessons .lesson > p").inner_text()
        self.page.get_by_role("button", name="Zur Themenübersicht", exact=False).click()
        matching.last.click()
        variant = self.page.locator("#lessons .lesson > p").inner_text()
        self.assertNotEqual(lesson, variant)
        self.page.reload()
        expect(self.page.locator("#lessons .lesson > p")).to_have_text(variant)

    def test_grade7_trainers_and_search_filters(self):
        self.page.locator("#grade7Folder").click()
        expect(self.page.locator("#grade7area")).to_be_visible()
        spanish = self.page.locator("#spanish7question")
        spelling = self.page.locator("#spelling7question")
        spanish.get_by_role("button", name="Buenos días").click()
        expect(spanish).to_contain_text("Richtig!")
        self.page.locator("#spelling7next").click()
        spelling.get_by_role("button", name="beim Lesen", exact=True).click()
        expect(spelling).to_contain_text("Richtig!")
        expect(spanish).to_contain_text("Richtig!")
        self.page.locator("#spanish7next").click()
        expect(spanish).to_contain_text("hermano")
        self.page.locator("#grade7cards .card").first.get_by_role("button", name="15", exact=True).click()
        expect(self.page.locator("#grade7cards .card").first).to_contain_text("Richtig!")
        expect(self.page.locator("#points")).to_have_text("3")
        self.page.locator("#search").fill("unauffindbar")
        expect(self.page.locator("#noSubjects")).to_be_visible()
        self.page.locator("#search").clear()
        self.page.locator("#filter").select_option("lang")
        expect(self.page.locator("#subjects button")).to_have_count(4)
        self.page.locator("#backToFolders").click()
        expect(self.page.locator("#grade7area")).to_be_hidden()

    def test_subject_quiz_difficulty_and_progress_survive_reload(self):
        self.page.locator("#hardMode").click()
        self.page.locator("#grade9Folder").click()
        self.page.locator("#subjects button").first.click()
        self.page.locator("#openLessonsFolder").click()
        self.page.locator("#lessons .topic-tile").first.click()
        expect(self.page.locator(".hardtask")).to_be_visible()
        self.page.locator("#easyMode").click()
        expect(self.page.locator(".hardtask")).to_be_hidden()
        self.page.locator(".mark").click()
        expect(self.page.locator("#done")).to_have_text("1")
        self.page.reload()
        expect(self.page.locator(".mark")).to_contain_text("Als gelernt markiert")
        self.page.locator("#folderBack").click()
        self.page.locator("#openQuizFolder").click()
        self.page.locator("#lessons .topic-tile").first.click()
        correct = self.page.evaluate("parse(subjectRawItems()[0]).correct")
        answers = self.page.locator("#lessons .answers button")
        answers.nth((correct + 1) % answers.count()).click()
        expect(self.page.locator("#lessons .feedback")).to_contain_text("Noch nicht")
        answers.nth(correct).click()
        expect(self.page.locator("#points")).to_have_text("1")
        self.page.reload()
        expect(self.page.locator("#points")).to_have_text("1")

    def test_custom_content_edit_quiz_import_export_and_delete(self):
        self.open_editor()
        self.page.locator("#customTitle").fill("Eigene Karte")
        self.page.locator("#bookSummary").fill("Eine eigene Zusammenfassung für den Lernzettel auf Lernwerk.")
        self.page.locator("#useSummary").click()
        self.page.locator("#customQuestion").fill("Wie viel ist 2 + 2?")
        for field, value in zip("ABC", ("3", "4", "5")):
            self.page.locator(f"#custom{field}").fill(value)
        self.page.locator("#customCorrect").select_option("1")
        self.page.locator("#saveCustom").click()
        card = self.page.locator("#customList article")
        card.get_by_role("button", name="3", exact=True).click()
        expect(card).to_contain_text("Noch nicht ganz")
        card.get_by_role("button", name="4", exact=True).click()
        expect(card).to_contain_text("Richtig!")
        card.get_by_role("button", name="Bearbeiten").click()
        self.page.locator("#customTitle").fill("Verworfener Entwurf")
        self.page.locator("#cancelCustomEdit").click()
        expect(card).to_contain_text("Eigene Karte")
        card.get_by_role("button", name="Bearbeiten").click()
        self.page.locator("#customTitle").fill("Geänderte Karte")
        self.page.locator("#saveCustom").click()
        expect(card).to_contain_text("Geänderte Karte")
        with self.page.expect_download() as downloaded:
            self.page.locator("#exportCustom").click()
        backup = Path(downloaded.value.path()).read_bytes()
        original = json.loads(backup)
        key = next(iter(original))
        self.assertEqual(original[key][0]["title"], "Geänderte Karte")
        incoming = {key: [{**original[key][0], "title": "Importierte Karte"}]}
        with self.page.expect_file_chooser() as picker:
            self.page.locator("#chooseCustomImport").click()
        picker.value.set_files({
            "name": "import.json", "mimeType": "application/json",
            "buffer": json.dumps(incoming).encode(),
        })
        expect(card).to_have_count(2)
        self.page.locator("#importCustom").set_input_files({
            "name": "invalid.json", "mimeType": "application/json",
            "buffer": json.dumps({key: [None]}).encode(),
        })
        expect(self.page.locator("#scanStatus")).to_contain_text("Import fehlgeschlagen")
        expect(card).to_have_count(2)
        self.page.reload()
        expect(card).to_have_count(2)
        self.page.once("dialog", lambda dialog: dialog.accept())
        card.filter(has_text="Importierte Karte").get_by_role("button", name="Löschen").click()
        expect(card).to_have_count(1)

    def test_jaron_chat_shortcuts_calculator_copy_and_exit(self):
        self.page.context.grant_permissions(["clipboard-read", "clipboard-write"])
        self.page.locator("#openJaronDrawer").click()
        expect(self.page.locator("#openJaronDrawer")).to_have_attribute("aria-expanded", "true")
        answer = self.page.locator("#jaronAnswer")
        for shortcut in self.page.locator("[data-jaron]").all():
            prompt = shortcut.get_attribute("data-jaron")
            shortcut.click()
            expect(answer.locator(".user").last).to_have_text(prompt)
            expect(answer.locator(".assistant").last).not_to_be_empty()
        self.page.locator("#jaronGrade").select_option("11")
        self.page.locator("#jaronMode").select_option("practice")
        self.page.locator("#jaronQuestion").fill("Was ist der Satz des Pythagoras?")
        self.page.locator("#askJaron").click()
        expect(self.page.locator("#skipJaronCheck")).to_be_visible()
        self.page.locator("#jaronQuestion").fill("Das ist sicher falsch.")
        self.page.locator("#jaronQuestion").press("Enter")
        expect(answer.locator(".assistant").last).to_contain_text("Musterlösung")
        self.page.locator("#jaronMode").select_option("explain")
        self.page.locator("#jaronQuestion").fill("Rechne aus 2,5 + 3")
        self.page.locator("#jaronQuestion").press("Enter")
        expect(answer.locator(".assistant").last).to_contain_text("5,5")
        self.page.locator("#copyChatGPTPrompt").click()
        expect(self.page.locator("#chatgptPrompt")).to_have_value(self.page.evaluate("navigator.clipboard.readText()"))
        expect(self.page.locator("#chatgptStatus")).to_contain_text("kopiert")
        self.page.locator(".jaron-calculator summary").click()
        display = self.page.locator("#jaronCalcDisplay")
        display.fill("(3 + 2) × 4")
        display.press("Enter")
        expect(display).to_have_value("20")
        self.page.locator('[data-calc="percent"]').click()
        self.page.locator('[data-calc="="]').click()
        expect(display).to_have_value("0.2")
        display.press("Escape")
        expect(display).to_have_value("")
        self.page.locator("#closeJaronDrawer").click()
        expect(self.page.locator("#openJaronDrawer")).to_have_attribute("aria-expanded", "false")

    def test_scanner_capture_upload_and_close(self):
        self.page.context.grant_permissions(["camera"])
        self.open_editor()
        self.page.evaluate("""() => {
          window.Tesseract = {createWorker: async () => ({
            setParameters: async () => {},
            recognize: async canvas => ({data: {text: 'Text aus Bild: ' + canvas.width}}),
          })};
        }""")
        self.page.locator("#scanBook").click()
        expect(self.page.locator("#scanStatus")).to_contain_text("zuerst ein Foto oder PDF")
        self.page.locator("#openWebcam").click()
        expect(self.page.locator("#scanStatus")).to_contain_text("Webcam ist bereit")
        expect(self.page.locator("#openWebcam")).to_be_disabled()
        self.page.locator("#captureBookPhoto").click()
        expect(self.page.locator("#scannedText")).not_to_have_value("")
        recognized = self.page.locator("#scannedText").input_value()
        expect(self.page.locator("#openCamera")).to_be_enabled()
        expect(self.page.locator("#webcamPanel")).to_be_hidden()
        self.page.locator("#openWebcam").click()
        expect(self.page.locator("#scanStatus")).to_contain_text("Webcam ist bereit")
        self.page.locator("#closeWebcam").click()
        expect(self.page.locator("#webcamPanel")).to_be_hidden()
        with self.page.expect_file_chooser() as picker:
            self.page.locator("#openCamera").click()
        self.assertEqual(picker.value.element.get_attribute("id"), "cameraFile")
        picker.value.set_files({
            "name": "fehler.png", "mimeType": "image/png", "buffer": b"broken image",
        })
        expect(self.page.locator("#scanStatus")).to_contain_text("Einlesen fehlgeschlagen")
        expect(self.page.locator("#scannedText")).to_have_value(recognized)

    def test_configured_ai_client_book_and_research(self):
        self.page.add_init_script("""(() => {
          window.lernwerkTopicAiClient = {functions: {invoke: async (name, {body}) => ({
            data: {
              topic: {title: body.mode + ' Klasse ' + body.grade, explanation: 'Eine Erklärung.',
                question: 'Frage?', answers: ['A', 'B', 'C'], correct: 1},
              sources: [{url: 'https://example.org/', title: 'Beispielquelle'}],
            },
          })}};
        })();""")
        self.page.reload()
        self.open_editor()
        self.page.locator("#scannedText").fill("Lerntext mit ausreichend Zeichen für das Buch. " * 4)
        self.page.locator("#makeAiTopic").click()
        expect(self.page.locator("#customTitle")).to_have_value("book Klasse 9")
        expect(self.page.locator("#customCorrect")).to_have_value("1")
        self.page.locator("#topicPrompt").fill("Wasserkreislauf")
        self.page.locator("#makeResearchTopic").click()
        expect(self.page.locator("#customTitle")).to_have_value("topic Klasse 9")
        expect(self.page.locator("#topicSources a")).to_have_attribute("href", "https://example.org/")


if __name__ == "__main__":
    unittest.main()
