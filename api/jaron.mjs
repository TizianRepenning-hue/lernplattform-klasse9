// Vercel Serverless Function: OpenAI Responses API for Lernwerk's Jaron.
// Keep OPENAI_API_KEY in Vercel Environment Variables. Never place it in browser code.
const recentRequests = new Map();

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  // Browser requests must come from the same deployed site.
  const origin = req.headers.origin;
  const host = String(req.headers.host || "").toLowerCase();
  if (origin) {
    try {
      if (new URL(origin).host.toLowerCase() !== host) {
        return res.status(403).json({ error: "Request origin not allowed." });
      }
    } catch {
      return res.status(400).json({ error: "Invalid request origin." });
    }
  }

  // Best-effort per-instance rate limit to reduce accidental overuse.
  const forwarded = req.headers["x-vercel-forwarded-for"] || req.headers["x-forwarded-for"] || "unknown";
  const ip = String(forwarded).split(",")[0].trim().slice(0, 80);
  const now = Date.now();
  const bucket = recentRequests.get(ip);
  if (bucket && now - bucket.start < 60_000 && bucket.count >= 12) {
    return res.status(429).json({ error: "Zu viele Fragen in kurzer Zeit. Bitte versuche es gleich erneut." });
  }
  if (!bucket || now - bucket.start >= 60_000) {
    recentRequests.set(ip, { start: now, count: 1 });
  } else {
    bucket.count += 1;
  }
  // Keep the in-memory map bounded on warm server instances.
  if (recentRequests.size > 500) {
    for (const [key, value] of recentRequests) {
      if (now - value.start >= 60_000) recentRequests.delete(key);
    }
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "KI ist noch nicht eingerichtet." });
  }

  const body = req.body && typeof req.body === "object" ? req.body : {};
  let messages = Array.isArray(body.messages) ? body.messages.slice(-8) : [];
  if (!messages.length && typeof body.question === "string") {
    messages = [{ role: "user", content: body.question }];
  }

  if (!messages.length || messages.length > 8) {
    return res.status(400).json({ error: "Bitte sende eine gültige Frage." });
  }

  const safeMessages = [];
  for (const item of messages) {
    if (
      !item ||
      !["user", "assistant"].includes(item.role) ||
      typeof item.content !== "string" ||
      !item.content.trim() ||
      item.content.length > 1800
    ) {
      return res.status(400).json({ error: "Die Unterhaltung enthält ungültige Nachrichten." });
    }
    safeMessages.push({ role: item.role, content: item.content.trim() });
  }
  if (safeMessages[safeMessages.length - 1].role !== "user") {
    return res.status(400).json({ error: "Die letzte Nachricht muss eine Frage sein." });
  }

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-6-luna",
        instructions: [
          "Du bist Jaron, ein freundlicher, geduldiger Lernassistent für Schülerinnen und Schüler der Klassen 7 bis 11.",
          "Antworte auf Deutsch, außer die Aufgabe verlangt ausdrücklich eine andere Sprache.",
          "Erkläre altersgerecht, klar und in kleinen Schritten. Nutze kurze Beispiele und stelle bei Bedarf eine kleine Verständnisfrage.",
          "Unterstütze insbesondere Deutsch, Spanisch, Englisch, Mathematik, Naturwissenschaften, Geschichte, Erdkunde und Politik-Wirtschaft.",
          "Gib keine persönlichen Diagnosen und bitte nie um Passwörter, Kontaktdaten, Adresse oder andere persönliche Daten.",
          "Bei gefährlichen oder nicht altersgerechten Themen bleib allgemein, sicher und schulisch-informativ.",
          "Erfinde keine Quellen. Wenn du unsicher bist, sage das offen."
        ].join(" "),
        input: safeMessages,
        max_output_tokens: 600,
        store: false
      })
    });

    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      return res.status(502).json({ error: "Jaron konnte gerade keine KI-Antwort abrufen. Bitte versuche es später erneut." });
    }

    const answer = (data.output || [])
      .flatMap(item => Array.isArray(item.content) ? item.content : [])
      .filter(item => item && item.type === "output_text" && typeof item.text === "string")
      .map(item => item.text)
      .join("\n")
      .trim() || (typeof data.output_text === "string" ? data.output_text.trim() : "");

    if (!answer) {
      return res.status(502).json({ error: "Jaron hat gerade keine Antwort geliefert. Bitte versuche es erneut." });
    }

    return res.status(200).json({ answer });
  } catch {
    return res.status(502).json({ error: "Jaron ist gerade nicht erreichbar. Bitte versuche es später erneut." });
  }
}
