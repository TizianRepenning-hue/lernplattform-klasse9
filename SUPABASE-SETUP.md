# Lernwerk: GitHub-Anmeldung, Online-Konten und Synchronisierung

Lernwerk verwendet **GitHub als Anmeldemethode** und **Supabase als Backend** für Benutzerprofile, Lernfortschritt und Rangliste. Lernende melden sich also mit ihrem GitHub-Konto an; Supabase speichert die Lernwerk-Daten getrennt davon.

Wichtig: Ein GitHub-Konto allein ist keine Datenbank für Lernfortschritt oder Ranglisten. Das Supabase-Projekt bleibt dafür erforderlich. Die Website ist vorbereitet, aber die Anmeldung wird erst aktiv, wenn die Einrichtung unten abgeschlossen und getestet wurde.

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

## 2. GitHub-Anmeldung konfigurieren

Die GitHub-Anmeldung benötigt eine GitHub-OAuth-App. Eine erwachsene Vertrauensperson sollte die OAuth-App und das Supabase-Projekt einrichten.

1. Im Supabase-Dashboard **Authentication → Sign In / Providers → GitHub** öffnen und GitHub zunächst aktivieren bzw. die dort angezeigte **Callback URL** kopieren. Sie sieht ungefähr so aus:
   `https://<projekt-ref>.supabase.co/auth/v1/callback`
2. In GitHub zu **Settings → Developer settings → OAuth Apps** gehen und **New OAuth App** auswählen.
3. Als **Application name** zum Beispiel `Lernwerk` eintragen.
4. Als **Homepage URL** die tatsächliche Website-Adresse eintragen. Für GitHub Pages ist sie – sofern Pages für dieses Repository aktiviert ist – voraussichtlich:
   `https://tizianrepenning-hue.github.io/lernplattform-klasse9/`
5. Als **Authorization callback URL** exakt die zuvor aus Supabase kopierte Callback URL eintragen und die OAuth-App registrieren.
6. In GitHub die **Client ID** kopieren und ein **Client secret** erzeugen.
7. Zurück in Supabase unter **Authentication → Sign In / Providers → GitHub** die Client ID und das Client secret eintragen und speichern.
8. In Supabase unter **Authentication → URL Configuration** die tatsächliche Website-Adresse als **Site URL** setzen und als Redirect URL zulassen. Bei einer anderen Hosting-Adresse unbedingt die echte Adresse verwenden.

Das Client secret gehört **nur** in die GitHub-/Supabase-Konfiguration. Es darf niemals in `index.html`, GitHub-Dateien, Screenshots oder Chats eingefügt werden. Lernwerk fordert keine Berechtigung für GitHub-Repositories an; die Anmeldung dient nur zur Identifizierung des Kontos.

## 3. So funktioniert die Anmeldung

- Auf **„Mit GitHub anmelden“** klicken.
- GitHub öffnet die Autorisierungsseite. Dort wird angezeigt, welche Kontoinformationen die Anmeldung verwendet.
- Nach erfolgreicher Anmeldung kehrt man zu Lernwerk zurück.
- Danach einen erfundenen Ranglisten-Spitznamen festlegen. Bitte keinen vollständigen Namen, keine Schule und keine anderen persönlichen Angaben verwenden.
- **Abmelden** beendet nur die Sitzung auf diesem Gerät. Andere angemeldete Geräte bleiben angemeldet.

Die OAuth-Anmeldung folgt dem offiziellen Supabase-GitHub-Verfahren: GitHub-OAuth-App erstellen, Zugangsdaten im Supabase-Dashboard hinterlegen und im Browser `signInWithOAuth({ provider: 'github' })` aufrufen.

## 4. Was synchronisiert wird?

Nach der Anmeldung werden Lernfortschritt und Quizpunkte online gespeichert. Die Rangliste zeigt nur den Spitznamen und die Punktzahl. Die E-Mail-Adresse und der Lernverlauf werden nicht öffentlich in der Rangliste angezeigt.

Die Datenbank prüft die gewählte Antwort gegen die 140 freigegebenen Quizaufgaben, lässt jede Aufgabe pro Konto nur einmal zählen und verhindert direkte Änderungen an der Punktzahl. Die Prüfung läuft serverseitig über eine geschützte Datenbankfunktion.

## 5. Ordnerstruktur der Lernplattform

Die Startseite führt in zwei Klassenordner:

- **Neunte Klasse**
- **Siebte Klasse**

Darin liegen die Fächer. Jedes Fach enthält wiederum zwei Ordner:

- **Lerninhalte** – Erklärungen und Merkhilfen
- **Quizzes** – Fragen mit direktem Feedback und Quizpunkten

## Hinweis zum aktuellen Stand

Die GitHub-Anmeldung, Kontoverwaltung und Synchronisierung sind in `index.html` vorbereitet. **Sie sind noch nicht live**, solange kein Supabase-Projekt angelegt, das SQL-Setup ausgeführt, die GitHub-OAuth-App konfiguriert und Project URL sowie Publishable Key in `index.html` eingetragen wurden. Die GitHub-OAuth-Konfiguration kann ich nicht ohne Zugriff auf die jeweiligen Dashboards für dich aktivieren.

## 6. KI-Themengenerator und Internetrecherche aktivieren

Im Fachordner **„Eigene Inhalte & Buchscanner“** gibt es jetzt zwei Wege: Du kannst direkt ein Thema oder eine Frage eingeben und die KI recherchiert dazu im Internet; oder du liest eine Buchseite ein und lässt daraus ein Lernthema erstellen. Die KI erstellt eine eigene Erklärung, Beispiele und eine Quizfrage. Bei der freien Themeneingabe werden die recherchierten Quellen als Links angezeigt. Du kannst den Entwurf kontrollieren und anschließend als eigenes Thema speichern.

**Die KI-Funktion benötigt zusätzlich einen OpenAI API-Zugang und ist nicht automatisch aktiv.** Eine erziehungsberechtigte Person sollte die Einrichtung und mögliche Kostenkontrolle übernehmen.

1. Supabase CLI im Projektordner einrichten und mit dem Supabase-Projekt verknüpfen.
2. Den OpenAI API-Schlüssel ausschließlich als Supabase Secret hinterlegen:
   `supabase secrets set OPENAI_API_KEY=...`
3. Die Funktion bereitstellen:
   `supabase functions deploy book-to-topic`
4. Prüfen, dass die Edge Function JWT-Prüfung aktiviert lässt. Sie darf nicht öffentlich ohne Anmeldung aufrufbar sein.
5. Website neu laden, mit GitHub anmelden, ein Fach öffnen und **Eigene Inhalte & Buchscanner** auswählen. Für die Browser-Recherche ein Thema in **„Thema frei eingeben & im Internet recherchieren“** schreiben und **„Thema recherchieren & erstellen“** anklicken. Alternativ Foto/PDF einlesen und **„Mit KI ein Lernthema erstellen“** verwenden.

Der geheime OpenAI-Schlüssel gehört niemals in `index.html`, GitHub oder in einen Chat. Nur die Edge Function auf dem Server darf ihn lesen. Die Funktion nimmt für Buchtexte maximal 12.000 Zeichen und für frei eingegebene Themen 5 bis 500 Zeichen pro Anfrage an. Bei der freien Themeneingabe wird die integrierte OpenAI-Websuche verpflichtend verwendet. Suchquellen werden – sofern von der Websuche als Quellenangaben zurückgegeben – als Links angezeigt. Bei PDFs werden höchstens 30 Seiten verarbeitet; Bildseiten-OCR ist auf 12 Seiten begrenzt.

Die KI soll den Stoff zusammenfassen und eigenständige Erklärungen erstellen, keine längeren Buchpassagen kopieren. Prüfe jedes Ergebnis fachlich, bevor du es speicherst. Lade nur Seiten hoch, die du verwenden darfst, und beachte Urheberrecht sowie Datenschutz.
