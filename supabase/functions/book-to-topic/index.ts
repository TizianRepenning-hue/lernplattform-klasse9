// Supabase Edge Function: book-to-topic
// Deploy with: supabase functions deploy book-to-topic
// Set secret: supabase secrets set OPENAI_API_KEY=...
// Keep Supabase JWT verification enabled for this function.
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405, headers: corsHeaders });
  }

  try {
    const apiKey = Deno.env.get("OPENAI_API_KEY");
    if (!apiKey) {
      return Response.json({ error: "OPENAI_API_KEY ist auf dem Server nicht eingerichtet." }, { status: 503, headers: corsHeaders });
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json({ error: "Ungültige Anfrage." }, { status: 400, headers: corsHeaders });
    }
    const mode = body.mode === "topic" ? "topic" : "book";
    const subject = typeof body.subject === "string" ? body.subject.trim().slice(0, 80) || "Allgemein" : "Allgemein";
    const requestedGrade = Number(body.grade);
    const grade = [7, 8, 9, 10, 11].includes(requestedGrade) ? requestedGrade : 9;
    const topicRequest = typeof body.topic === "string" ? body.topic.trim() : "";
    const sourceText = typeof body.text === "string" ? body.text.trim() : "";

    if (mode === "topic" && (topicRequest.length < 5 || topicRequest.length > 500)) {
      return Response.json({ error: "Bitte gib ein Thema mit 5 bis 500 Zeichen ein." }, { status: 400, headers: corsHeaders });
    }
    if (mode === "book" && sourceText.length < 100) {
      return Response.json({ error: "Der erkannte Text ist zu kurz." }, { status: 400, headers: corsHeaders });
    }
    if (mode === "book" && sourceText.length > 12000) {
      return Response.json({ error: "Bitte höchstens 12.000 Zeichen auf einmal verarbeiten." }, { status: 413, headers: corsHeaders });
    }

    const commonInstructions = `Erstelle für Lernende der ${grade}. Klasse am Gymnasium Niedersachsen ein eigenständiges Lernthema im Fach ${subject}.
Schreibe auf Deutsch, außer das Fach ist eine Fremdsprache; dann erkläre auf Deutsch und verwende passende Originalbeispiele.
Die Erklärung soll substanziell und gut gegliedert sein: wichtige Begriffe, verständliche Schritte, mindestens zwei passende Beispiele, typische Fehler und ein kurzer Merksatz.
Erstelle genau eine eindeutige Multiple-Choice-Frage mit drei kurzen Antwortmöglichkeiten und markiere den Index der richtigen Antwort (0, 1 oder 2).
Antworte ausschließlich als gültiges JSON mit diesen Feldern:
{"title":"...","explanation":"...","question":"...","answers":["...","...","..."],"correct":0}
Erfinde keine Fakten. Unterscheide gesicherte Informationen von Unsicherheiten. Kopiere keine längeren Passagen aus Quellen oder Lehrbüchern, sondern formuliere eigenständig.`;

    const prompt = mode === "topic"
      ? `${commonInstructions}
Nutze die integrierte Internetrecherche (web search), um das Thema mit aktuellen und fachlich verlässlichen Informationen vorzubereiten. Suche mindestens zwei geeignete Quellen, bevor du die Erklärung schreibst. Bevorzuge für Schulthemen Bildungsangebote, Museen, Universitäten, öffentliche Institutionen und etablierte Fachquellen. Verwende die Recherche, um Fakten zu prüfen und die Erklärung verständlich zu machen. Gib im Antworttext kurze Quellenhinweise, soweit passend; die Web-Quellenangaben sollen erhalten bleiben.
Vom Lernenden eingegebenes Thema / Fragestellung:
${topicRequest}`
      : `${commonInstructions}
Fasse das folgende Material in eigenen Worten zusammen. Ergänze nur dann Hintergrundwissen, wenn es nötig ist, und markiere Unklarheiten vorsichtig.
Ausgangsmaterial:
${sourceText}`;

    const aiResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: Deno.env.get("OPENAI_MODEL") || "gpt-6.2-astra",
        input: prompt,
        tools: mode === "topic" ? [{ type: "web_search", search_context_size: "medium" }] : [],
        tool_choice: mode === "topic" ? "required" : "auto",
        text: { format: { type: "json_object" } },
        max_output_tokens: 2600,
        store: false,
      }),
    });

    const payload = await aiResponse.json();
    if (!aiResponse.ok) {
      console.error("OpenAI request failed:", payload?.error?.message || aiResponse.status);
      return Response.json({ error: "Die KI konnte das Thema gerade nicht erstellen. Prüfe API-Zugang und Guthaben." }, { status: 502, headers: corsHeaders });
    }

    const outputText = (payload.output || [])
      .flatMap((item: any) => item.content || [])
      .filter((part: any) => part.type === "output_text")
      .map((part: any) => part.text)
      .join("\n");

    const topic = JSON.parse(outputText);
    if (
      typeof topic.title !== "string" ||
      typeof topic.explanation !== "string" ||
      typeof topic.question !== "string" ||
      !Array.isArray(topic.answers) ||
      topic.answers.length !== 3 ||
      !Number.isInteger(topic.correct) ||
      topic.correct < 0 ||
      topic.correct > 2
    ) {
      throw new Error("Ungültiges Themenformat");
    }

    const seenUrls = new Set<string>();
    const sources = (payload.output || [])
      .flatMap((item: any) => item.content || [])
      .flatMap((part: any) => part.annotations || [])
      .filter((annotation: any) => annotation.type === "url_citation" && typeof annotation.url === "string")
      .filter((annotation: any) => {
        try {
          const url = new URL(annotation.url);
          if (url.protocol !== "https:" || seenUrls.has(url.href)) return false;
          seenUrls.add(url.href);
          return true;
        } catch {
          return false;
        }
      })
      .slice(0, 6)
      .map((annotation: any) => ({ title: String(annotation.title || annotation.url).slice(0, 180), url: annotation.url }));

    return Response.json({ topic, sources }, { headers: corsHeaders });
  } catch (error) {
    console.error("book-to-topic error:", error);
    return Response.json({ error: "Beim Erstellen des Lernthemas ist ein Fehler aufgetreten." }, { status: 500, headers: corsHeaders });
  }
});
