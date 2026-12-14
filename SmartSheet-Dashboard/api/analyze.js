import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: "La clé OPENAI_API_KEY n'est pas configurée sur le serveur." });
  }
  try {
    const { headers = [], rows = [], question = "Résume toutes mes données." } = req.body || {};
    if (!Array.isArray(headers) || !Array.isArray(rows)) return res.status(400).json({ error: "Données invalides." });
    if (rows.length > 5000) return res.status(413).json({ error: "Limite de 5 000 lignes par analyse. Filtrez ou réduisez le fichier." });
    const preview = rows.slice(0, 300);
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.2,
      messages: [
        { role: "system", content: "Tu es SmartSheet AI, un analyste de données. Réponds en français, clairement, avec titres et listes. Base-toi uniquement sur les données fournies. Signale explicitement si l'échantillon est limité. Ne prétends pas avoir analysé les lignes non fournies." },
        { role: "user", content: `Question: ${question}\nColonnes: ${JSON.stringify(headers)}\nNombre total de lignes: ${rows.length}\nÉchantillon (maximum 300 lignes): ${JSON.stringify(preview)}` }
      ]
    });
    return res.status(200).json({ answer: response.choices[0]?.message?.content || "Aucune réponse générée." });
  } catch (error) {
    console.error("SmartSheet AI error:", error);
    return res.status(500).json({ error: "L'analyse IA a échoué. Vérifiez la configuration et réessayez." });
  }
}
