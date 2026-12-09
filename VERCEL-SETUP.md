# Lernwerk: Jaron-KI mit Vercel einrichten

## Was bereits im Projekt steckt

- Die Lernplattform kann weiterhin statisch auf GitHub Pages geöffnet werden.
- Profile, Quizpunkte und die Rangliste werden lokal im Browser gespeichert.
- `api/jaron.mjs` ist eine sichere Vercel-Serverfunktion. Sie hält den geheimen API-Schlüssel außerhalb des öffentlichen Frontend-Codes.
- Auf GitHub Pages ohne Backend bleibt Jaron im vorbereiteten Offline-Modus.

## Jaron als echte KI aktivieren

1. Das GitHub-Repository in einem Vercel-Projekt importieren und den normalen Vercel-Deploy ausführen.
2. In Vercel unter **Project Settings → Environment Variables** die Variable `OPENAI_API_KEY` anlegen. Den Schlüssel ausschließlich dort als geheimen Wert hinterlegen – niemals in `index.html`, GitHub oder in einem Chat.
3. Optional `OPENAI_MODEL` auf ein Modell setzen, das für das API-Projekt freigeschaltet ist. Ohne diese Variable verwendet die Funktion standardmäßig `gpt-6-luna`.
4. Das Projekt neu deployen. Danach die von Vercel bereitgestellte Website öffnen. Die Anfrage `/api/jaron` wird dann von `api/jaron.mjs` verarbeitet.

**Wichtig:** Der API-Zugang wird separat nach tatsächlicher Nutzung abgerechnet. Das Einrichten des API-Kontos und der Abrechnung sollte eine erziehungsberechtigte Person übernehmen. Ein API-Schlüssel darf nicht veröffentlicht werden. Die Funktion begrenzt Fragen pro IP-Adresse nach bestem Bemühen; das ist kein vollständiger Schutz vor Missbrauch.

## Profile und Rangliste

Das Profil-System ist absichtlich ein lokaler Mehrspieler-Modus auf einem Gerät: Man kann mehrere Spitznamen anlegen und die Quizpunkte getrennt vergleichen. Die Daten bleiben im Browser dieses Geräts. Es gibt noch keine Anmeldung mit Passwort, keine Synchronisierung zwischen Geräten und keine gemeinsame öffentliche Rangliste. Dafür wäre zusätzlich ein Datenbank- und Authentifizierungsdienst mit korrekt eingerichteten Zugriffsregeln nötig.

## Datenschutz

An Jaron werden nur die Chat-Nachrichten übermittelt, die für die Antwort benötigt werden. Die Serverfunktion setzt `store: false` bei der API-Anfrage und schreibt keine Chattexte in eigene Logs. Trotzdem sollte man keine persönlichen oder vertraulichen Angaben in einen Lernchat schreiben.
