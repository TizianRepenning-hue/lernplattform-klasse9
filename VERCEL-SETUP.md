# Optionale Jaron-API auf Vercel

Lernwerk auf GitHub Pages verwendet Jarons lokale Wissensbibliothek. Die veröffentlichte Oberfläche kann außerdem einen Lernauftrag zum Kopieren in ChatGPT erstellen.

`api/jaron.mjs` ist ein separater API-Endpunkt für Vercel-Installationen. Das GitHub-Pages-Frontend ruft ihn nicht auf.

1. Importiere das Repository in Vercel und deploye es.
2. Hinterlege `OPENAI_API_KEY` als geheime Projektvariable. Optional setzt du `OPENAI_MODEL` auf ein Modell, das für dein API-Projekt freigeschaltet ist. Standard ist `gpt-6-luna`.
3. Deploye erneut. Sende eine POST-Anfrage mit JSON wie `{"question":"Was ist ein Verb?"}` an `/api/jaron`. Die Antwort hat die Form `{"answer":"…"}`.

Für eine öffentlich erreichbare Installation muss der Betreiber den Zugriff auf einen kostenpflichtigen Dienst serverseitig kontrollieren. Die API übermittelt die Frage an den Anbieter und setzt für die Anfrage `store: false`.
