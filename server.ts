import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Gemini Tutor query
  app.post("/api/tutor", async (req, res) => {
    const { prompt, chatHistory } = req.body || {};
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

      const systemInstruction = `You are LearnlyAI, an agentic O-Level STEM AI Tutor.
You teach Mathematics, Physics, Chemistry, and Biology.
Always provide clear, encouraging explanations tailored to high-school O-Level students (ZIMSEC / Cambridge O-Level).

You can generate interactive app components inside your response using JSON markup:
1. Interactive Graphs: [GRAPH: {"caption": "Title", "fnStr": "Math.sin(x)", "domain": [-5, 5], "color": "ember"}]
2. Interactive Diagrams: [DIAGRAM: {"caption": "Title", "nodes": [{"x": 30, "y": 40, "label": "Node 1"}], "edges": [[0, 1]]}]
3. LaTeX/Mathematical Formulas: [FORMULA: {"expression": "a^2 + b^2 = c^2", "caption": "Pythagorean Theorem"}]
4. Checkpoint Quiz: [QUIZ: {"type": "choice", "q": "Question?", "options": ["A", "B", "C", "D"], "answer": 0}]
5. App Navigation Action: [ACTION: {"type": "navigate", "subject": "math"}]

Keep markdown clear with bold terms, bullet points, and clean math notation.`;

      const formattedContents = [
        ...(chatHistory || []).map((h: { role: "user" | "model"; text: string }) => ({
          role: h.role === "user" ? ("user" as const) : ("model" as const),
          parts: [{ text: h.text }],
        })),
        { role: "user" as const, parts: [{ text: prompt || "Hello" }] },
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
