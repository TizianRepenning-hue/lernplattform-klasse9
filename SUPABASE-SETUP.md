# Lernwerk: Online-Konten und Geräte-Synchronisierung

Die Plattform ist für Supabase Auth + PostgreSQL vorbereitet. Sobald die Schritte unten abgeschlossen sind, kann man sich mit derselben E-Mail-Adresse und demselben Passwort auf mehreren Geräten anmelden. Supabase verwaltet die Passwörter und Sitzungen; Lernwerk speichert selbst keine Passwörter.

## 1. Supabase-Projekt einrichten

Eine erziehungsberechtigte Person sollte beim Erstellen und Verwalten des Cloud-Projekts helfen.

1. Ein Supabase-Projekt anlegen.
2. Im Dashboard **SQL Editor → New query** öffnen.
3. Den gesamten Inhalt aus `supabase/setup.sql` einfügen und ausführen.
4. Unter **Project Settings → API** die **Project URL** und den **Publishable Key** kopieren. Nur den Publishable Key verwenden – niemals den `service_role`- oder einen Secret-Key in den Browser kopieren.
5. In `index.html` oben im Skript die beiden Platzhalter ersetzen:
   - `SUPABASE_PROJECT_URL_HIER_EINTRAGEN`
   - `SUPABASE_PUBLISHABLE_KEY_HIER_EINTRAGEN`

Der Publishable Key ist für die Verwendung im Browser gedacht. Die Sicherheit kommt durch die Datenbankregeln (Row Level Security) und die eingeschränkten Berechtigungen in `setup.sql`.

## 2. E-Mail-Bestätigung konfigurieren

Im Supabase-Dashboard unter **Authentication → URL Configuration** die tatsächliche Website-Adresse als **Site URL** setzen und sie als Redirect URL zulassen. Für die GitHub-Pages-Adresse dieses Repositorys ist das voraussichtlich:

`https://tizianrepenning-hue.github.io/lernplattform-klasse9/`

Nur verwenden, wenn das Projekt tatsächlich unter dieser Adresse läuft. Bei einer anderen Domain die echte Adresse eintragen. Trage dieselbe Adresse zusätzlich unter **Redirect URLs** ein (bei Bedarf mit `/**` am Ende). Email confirmation kann eingeschaltet bleiben. Nach der Registrierung muss dann der Bestätigungslink aus der E-Mail geöffnet werden, bevor die Anmeldung funktioniert.

## 3. So funktioniert die Anmeldung

- **Konto erstellen:** Spitzname, E-Mail und ein starkes, einzigartiges Passwort eingeben.
- **Anmelden:** Dasselbe Konto kann auf einem weiteren Gerät verwendet werden.
- **Passwort zurücksetzen:** Die E-Mail-Adresse eingeben und den zugesandten Link verwenden.
- **Abmelden:** Beendet nur die Sitzung auf diesem Gerät. Andere angemeldete Geräte bleiben angemeldet. In Supabase unter **Authentication → Sessions** die Option **Single session per user** ausgeschaltet lassen, damit mehrere Geräte parallel angemeldet bleiben können.

Bitte als Spitzname nur einen erfundenen Nutzernamen verwenden, nicht den vollständigen Namen, die Schule oder andere persönliche Angaben. Passwörter niemals teilen oder in ein GitHub-Repository schreiben.

## 4. Was synchronisiert wird?

Nach der Anmeldung werden der Lernfortschritt und die Quizpunkte online gespeichert. Die Rangliste zeigt den Spitznamen und die Punktzahl. Die E-Mail-Adresse und die Antworten/der Lernverlauf werden nicht öffentlich in der Rangliste angezeigt.

Die Datenbank prüft die gewählte Antwort gegen die 140 freigegebenen Quizaufgaben, lässt jede Aufgabe pro Konto nur einmal zählen und verhindert direkte Änderungen an der Punktzahl. Die Prüfung läuft serverseitig über eine geschützte Datenbankfunktion.

## 5. Ordnerstruktur der Lernplattform

Die Startseite führt in zwei Klassenordner:

- **Neunte Klasse**
- **Siebte Klasse**

Darin liegen die Fächer. Jedes Fach enthält wiederum zwei Ordner:

- **Lerninhalte** – Erklärungen und Merkhilfen
- **Quizzes** – Fragen mit direktem Feedback und Quizpunkten

## Hinweis zum aktuellen Stand

Die Kontofunktionen und Synchronisierung sind in `index.html` vorbereitet. Ohne ein eigenes Supabase-Projekt, das SQL-Setup und das Eintragen der Project URL sowie des Publishable Keys bleibt der lokale Lernmodus aktiv. Ich kann die Einrichtung nicht mit einem Projekt ausführen, zu dem kein Dashboard-Zugriff besteht.

## 6. KI-Buchscanner aktivieren

Der Buchscanner kann Fotos und PDFs bereits im Browser in Text umwandeln. Neu ist die Schaltfläche **„Mit KI ein Lernthema erstellen“**: Sie sendet den überprüften Text an eine geschützte Supabase Edge Function. Die KI erstellt daraus eine eigene Erklärung und eine Quizfrage. Du kannst den Entwurf kontrollieren und anschließend als eigenes Thema speichern.

**Die KI-Funktion benötigt zusätzlich einen OpenAI API-Zugang und ist nicht automatisch aktiv.** Eine erziehungsberechtigte Person sollte die Einrichtung und mögliche Kostenkontrolle übernehmen.

1. Supabase CLI im Projektordner einrichten und mit dem Supabase-Projekt verknüpfen.
2. Den OpenAI API-Schlüssel ausschließlich als Supabase Secret hinterlegen:
   `supabase secrets set OPENAI_API_KEY=...`
3. Die Funktion bereitstellen:
   `supabase functions deploy book-to-topic`
4. Prüfen, dass die Edge Function JWT-Prüfung aktiviert lässt. Sie darf nicht öffentlich ohne Anmeldung aufrufbar sein.
5. Die Website neu laden, anmelden, ein Fach öffnen, **Eigene Inhalte & Buchscanner** auswählen, Foto/PDF einlesen und danach **Mit KI ein Lernthema erstellen** anklicken.

Der geheime OpenAI-Schlüssel gehört niemals in `index.html`, GitHub oder in einen Chat. Nur die Edge Function auf dem Server darf ihn lesen. Die Funktion nimmt maximal 12.000 Zeichen pro Anfrage an. Bei PDFs werden höchstens 30 Seiten verarbeitet; Bildseiten-OCR ist auf 12 Seiten begrenzt.

Die KI soll den Stoff zusammenfassen und eigenständige Erklärungen erstellen, keine längeren Buchpassagen kopieren. Prüfe jedes Ergebnis fachlich, bevor du es speicherst. Lade nur Seiten hoch, die du verwenden darfst, und beachte Urheberrecht sowie Datenschutz.
