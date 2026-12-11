# Optionale KI-Anbindung für Lernwerk

Lernwerk speichert Fortschritt und eigene Lerninhalte lokal im Browser. Texterkennung für Buchseiten, Lernen und Quizzes können ohne Supabase genutzt werden.

Damit die beiden KI-Buttons verfügbar werden, benötigt eine eigene Installation einen Supabase-Client, der die Edge Function `book-to-topic` aufrufen darf.

1. Hinterlege den vom Server benötigten `OPENAI_API_KEY` als Supabase Function Secret.
2. Stelle `supabase/functions/book-to-topic` in deinem Projekt bereit. Verwende für eine öffentlich erreichbare Installation eine serverseitige Zugriffskontrolle.
3. Initialisiere einen berechtigten Supabase-Client vor dem Hauptskript in `index.html`. Weise ihn in `topic-ai-config.js` über `window.lernwerkTopicAiClient = client` zu. Die Anwendung erwartet die Methode `client.functions.invoke(name, options)`.

Der OpenAI-Schlüssel und Supabase-Service-Role-Schlüssel bleiben auf dem Server. Der Buchtext oder die Themenanfrage wird beim Klick auf einen KI-Button an die Edge Function übertragen. Ohne konfigurierten Client bleiben die KI-Buttons deaktiviert und der Editor zeigt den Status an.
