// Supabase Edge Function: book-to-topic
// Deploy with: supabase functions deploy book-to-topic
// Set secret: supabase secrets set OPENAI_API_KEY=...
// The Supabase gateway verifies the user's JWT before this function runs.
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

    const body = await req.json();
    const text = typeof body.text === "string" ? body.text.trim() : "";
    const subject = typeof body.subject === "string" ? body.subject.slice(0, 80) : "Allgemein";
    const grade = Number(body.grade) === 7 ? 7 : 9;

    if (text.length < 100) {
      return Response.json({ error: "Der erkannte Text ist zu kurz." }, { status: 400, headers: corsHeaders });
    }
    if (text.length > 12000) {
      return Response.json({ error: "Bitte höchstens 12.000 Zeichen auf einmal verarbeiten." }, { status: 413, headers: corsHeaders });
    }

    const prompt = `Erstelle für Lernende der ${grade}. Klasse am Gymnasium Niedersachsen ein eigenständiges Lernthema im Fach ${subject} auf Grundlage des folgenden Materials.
Schreibe auf Deutsch, außer das Fach ist eine Fremdsprache; dann erkläre auf Deutsch und verwende passende Originalbeispiele.
Fasse in eigenen Worten zusammen. Kopiere keine längeren Passagen aus dem Ausgangstext und erfinde keine Fakten. Wenn der Ausgangstext unklar ist, formuliere vorsichtig.
Die Erklärung soll substanziell sein: Definitionen, verständliche Schritte, mindestens zwei passende Beispiele, typische Fehler und ein kurzer Merksatz.
Erstelle genau eine eindeutige Multiple-Choice-Frage mit drei kurzen Antwortmöglichkeiten und markiere den Index der richtigen Antwort (0, 1 oder 2).
Antworte ausschließlich als gültiges JSON mit diesen Feldern:
{"title":"...","explanation":"...","question":"...","answers":["...","...","..."],"correct":0}
Ausgangsmaterial:
${text}`;

    const aiResponse = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-6.2-astra",
        input: prompt,
        text: { format: { type: "json_object" } },
        max_output_tokens: 1800,
        store: false,
      }),
    });

    const payload = await aiResponse.json();
    if (!aiResponse.ok) {
      console.error("OpenAI request failed:", payload?.error?.message || aiResponse.status);
      return Response.json({ error: "Die KI konnte das Thema gerade nicht erstellen." }, { status: 502, headers: corsHeaders });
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

    return Response.json({ topic }, { headers: corsHeaders });
  } catch (error) {
    console.error("book-to-topic error:", error);
    return Response.json({ error: "Beim Erstellen des Lernthemas ist ein Fehler aufgetreten." }, { status: 500, headers: corsHeaders });
  }
});
