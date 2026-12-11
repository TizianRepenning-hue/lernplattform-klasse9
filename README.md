# Lernwerk 7–11

Lernplattform für die Klassen 7 bis 11 am Gymnasium. Klasse 7 hat einen eigenen Themenbestand. Die Klassen 8, 10 und 11 ergänzen die Grundlagen aus Klasse 9 mit gekennzeichneten Vertiefungen. Die Reihenfolge und Schwerpunkte können je nach Schule abweichen.

[Website öffnen](https://tizianrepenning-hue.github.io/lernplattform-klasse9/)

- **Lernen:** Klasse, Fach und Thema wählen. Die Adresse des Themas lässt sich direkt teilen. „Weiterlernen“ öffnet die zuletzt gelesene Erklärung.
- **Üben:** Der gemischte Wissenstest verwendet die gewählte Klasse. Bei „Wahr oder falsch?“ schreibst du eigene Korrekturen und vergleichst sie mit der Musterlösung. Fehler kannst du direkt wiederholen.
- **Eigene Inhalte:** Lerntexte und Quizfragen erstellen oder Text aus Fotos und PDFs erkennen. Eine optionale KI-Anbindung kann aus dem Text einen Entwurf erstellen. [KI-Einrichtung](SUPABASE-SETUP.md)

Fortschritt, Quizpunkte und eigene Inhalte gehören zum jeweiligen Browserprofil. Eigene Inhalte lassen sich im Editor als JSON exportieren.

## Lokal starten

Öffne `index.html` im Browser oder starte einen lokalen HTTP-Server.

```sh
python -m http.server 8000
```

Danach [localhost:8000](http://localhost:8000/) öffnen. Für Kamera und Zwischenablage empfiehlt sich localhost oder HTTPS.

## Tests

```sh
node --test tests/*.test.mjs
python -m pip install playwright==1.56.0
python -m playwright install chromium
python tests/browser_test.py
```

GitHub Actions führt die Tests aus. Der Pages-Workflow veröffentlicht den Stand von `main`.

## Dateien

- `lernwerk.css` enthält das Layout und das schwarze Glass-Design.
- `learning-content.js` enthält die Fächer, Lerninhalte und Fragen.
- `learning-navigation.js` verwaltet Themenlinks, Lernpfad und „Weiterlernen“.
- `mixed-quiz.js` enthält die Abläufe des gemischten Wissenstests.
