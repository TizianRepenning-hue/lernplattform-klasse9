# Lernwerk: Lokale Benutzerkonten ohne API

Lernwerk verwendet jetzt ein **lokales Benutzerkonto-System**. Für Konto erstellen, anmelden, Lernfortschritt und Quizpunkte wird kein Supabase-Projekt und keine externe Auth-API benötigt.

## Benutzerkonto erstellen

1. Lernwerk über die HTTPS-Adresse öffnen.
2. Einen Benutzernamen mit 3–20 Kleinbuchstaben, Zahlen oder Unterstrichen wählen.
3. Ein Passwort mit mindestens 8 Zeichen festlegen.
4. Auf **Konto erstellen** klicken.
5. Bei späteren Besuchen Benutzername und Passwort eingeben und **Anmelden** wählen.

Das Passwort wird mit PBKDF2 (SHA-256, zufälligem Salt und 210.000 Iterationen) gehasht. Es wird nicht im Klartext in localStorage abgelegt.

## Wichtige Grenzen des lokalen Modus

- Konten und Lernstände werden nur im Browser auf diesem Gerät gespeichert.
- Es gibt keine Synchronisierung zwischen Geräten und keine gemeinsame Online-Rangliste.
- Werden Browserdaten oder Website-Speicher gelöscht, können Konten und Lernstände verloren gehen.
- Ein lokales Browserkonto ist keine zentrale Identitätsprüfung und sollte nicht für sensible Daten verwendet werden.
- Für die sichere Passwortableitung muss der Browser Web Crypto unterstützen. GitHub Pages stellt HTTPS bereit.

## KI- und Buchscanner-Funktionen

Die Anmeldung und das normale Lernen funktionieren ohne API. KI-Recherche und KI-Erstellung aus Buchseiten benötigen dagegen weiterhin einen externen KI-Dienst mit API-Zugang. Im reinen Offline-Kontomodus sind diese KI-Funktionen nicht verfügbar. Der normale Lernstoff, Quizzes und lokale Fortschrittsspeicherung bleiben nutzbar.

## Technischer Stand

Die Konten werden im Browser unter dem Schlüssel `lernwerk_local_accounts_v1` gespeichert. Die aktive Sitzung liegt unter `lernwerk_local_session_v1`. Es wird kein Supabase-JavaScript geladen und es werden keine Authentifizierungsanfragen an einen Server gesendet.
