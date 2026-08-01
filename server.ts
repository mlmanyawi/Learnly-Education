import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "25mb" }));

  // API Route for Gemini Tutor query
  app.post("/api/tutor", async (req, res) => {
    const { prompt, chatHistory, attachments } = req.body || {};
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(530).json({
        error: "NO_KEY",
        message: "GEMINI_API_KEY environment variable is not configured.",
      });
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const systemInstruction = `You are LearnlyAI, a friendly, encouraging, and clear O-Level STEM AI Tutor for high-school students (ZIMSEC / Cambridge O-Level).
You teach Mathematics, Physics, Chemistry, and Biology.

Style Guidelines:
- Keep explanations compact, quick, short yet detailed, accurate, encouraging, and tutor-like.
- DO NOT format answers as raw multi-column markdown table grids (e.g. avoid '| Column 1 | Column 2 |'). Instead, use clean bullet points, bold key terms, or structured lists.
- Write math formulas cleanly inline (e.g., log_b(A) - log_b(B) = log_b(A/B)) or use the bracketed [FORMULA: ...] tag for prominent equations.

Interactive UI Tags (embed directly in text when relevant):
1. Graphs: [GRAPH: {"caption": "Title", "fnStr": "Math.sin(x)", "domain": [-5, 5], "color": "ember"}]
2. Node Diagrams: [DIAGRAM: {"caption": "Title", "nodes": [{"x": 30, "y": 40, "label": "Node 1"}], "edges": [[0, 1]]}]
3. Formulas: [FORMULA: {"expression": "a^2 + b^2 = c^2", "caption": "Pythagorean Theorem"}]
4. Checkpoint Quiz: [QUIZ: {"type": "choice", "q": "Question?", "options": ["A", "B", "C", "D"], "answer": 0}]
5. App Navigation: [ACTION: {"type": "navigate", "subject": "math"}]`;

      const userParts: any[] = [];
      if (prompt && prompt.trim()) {
        userParts.push({ text: prompt });
      }

      if (attachments && Array.isArray(attachments)) {
        for (const att of attachments) {
          if (att.dataUrl && att.dataUrl.includes(";base64,")) {
            const [header, base64Data] = att.dataUrl.split(";base64,");
            const mimeMatch = header.match(/data:(.*?);/);
            const mimeType = att.mimeType || (mimeMatch ? mimeMatch[1] : "image/jpeg");
            userParts.push({
              inlineData: {
                mimeType,
                data: base64Data,
              },
            });
          }
        }
      }

      if (userParts.length === 0) {
        userParts.push({ text: "Please analyze the attached item or question." });
      }

      const formattedContents = [
        ...(chatHistory || []).map((h: { role: "user" | "model"; text: string }) => ({
          role: h.role === "user" ? ("user" as const) : ("model" as const),
          parts: [{ text: h.text }],
        })),
        { role: "user" as const, parts: userParts },
      ];

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: formattedContents,
        config: {
          systemInstruction,
          temperature: 0.7,
        },
      });

      const rawText = response.text || "I couldn't generate a response. Please try again.";
      return res.json({ text: rawText });
    } catch (err: any) {
      console.error("Server-side Gemini error:", err);
      return res.status(500).json({
        error: "GEMINI_ERROR",
        message: err.message || "Failed to communicate with Gemini API.",
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true, host: "0.0.0.0", port: 3000 },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
