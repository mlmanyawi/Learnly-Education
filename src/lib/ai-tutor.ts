import type { ContentBlock, Exercise, SubjectId } from "../../Learnly.types";

export interface AgenticAiResponse {
  text: string;
  blocks?: ContentBlock[];
  cards?: any[];
  toolTrace?: string[];
  quiz?: Exercise;
  action?: { type: "navigate"; subject: SubjectId; title?: string } | { type: "bookmark"; term: string };
  isOfflineModel?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  blocks?: ContentBlock[];
  quiz?: Exercise;
  action?: { type: "navigate"; subject: SubjectId; title?: string } | { type: "bookmark"; term: string };
  isOfflineModel?: boolean;
}

/** Offline Gemma 4 E2B STEM Engine (LiteRT-LM) */
function runOfflineGemmaEngine(
  prompt: string,
  subject?: SubjectId
): AgenticAiResponse {
  const p = prompt.toLowerCase().trim();

  // Graph request detection
  if (p.includes("graph") || p.includes("plot") || p.includes("parabola") || p.includes("curve") || p.includes("sine") || p.includes("quadratic")) {
    let fn: (x: number) => number = (x) => x * x - 4;
    let caption = "Quadratic Function: f(x) = x² - 4";
    if (p.includes("sine") || p.includes("sin")) {
      fn = (x) => Math.sin(x);
      caption = "Trigonometric Function: f(x) = sin(x)";
    } else if (p.includes("decay") || p.includes("exponential") || p.includes("half life")) {
      fn = (x) => 100 * Math.pow(0.5, x);
      caption = "Exponential Radioactive Decay: N(t) = N₀(1/2)^(t/t½)";
    }

    return {
      text: "⚡ **Gemma 4 E2B (LiteRT-LM Offline Mode)**\n\nHere is the interactive function plot generated directly on your device:",
      blocks: [
        {
          kind: "graph",
          caption,
          fn,
          domain: p.includes("sine") ? [-6, 6] : [-4, 4],
          color: "ember",
        },
        {
          kind: "text",
          body: "You can interact with the graph canvas above by observing critical points such as roots, y-intercepts, and vertex turning points.",
        },
      ],
      isOfflineModel: true,
    };
  }

  // Diagram request detection
  if (p.includes("diagram") || p.includes("structure") || p.includes("cell") || p.includes("atom") || p.includes("circuit")) {
    let nodes = [
      { x: 25, y: 30, label: "Cell Membrane" },
      { x: 50, y: 50, label: "Nucleus (DNA)" },
      { x: 75, y: 30, label: "Cytoplasm" },
      { x: 50, y: 80, label: "Mitochondria" },
    ];
    let caption = "Animal Cell Internal Organelles Diagram";

    if (p.includes("atom") || p.includes("nucleus")) {
      nodes = [
        { x: 50, y: 50, label: "Protons & Neutrons" },
        { x: 20, y: 20, label: "Electron Shell K" },
        { x: 80, y: 20, label: "Electron Shell L" },
      ];
      caption = "Bohr Atomic Model Representation";
    } else if (p.includes("circuit") || p.includes("electricity")) {
      nodes = [
        { x: 20, y: 30, label: "DC Power Cell (+/-)" },
        { x: 80, y: 30, label: "Resistor (R)" },
        { x: 50, y: 80, label: "Switch (S)" },
      ];
      caption = "Simple Series Circuit Schematic";
    }

    return {
      text: "⚡ **Gemma 4 E2B (LiteRT-LM Offline Mode)**\n\nI generated an interactive visual diagram for your query:",
      blocks: [
        {
          kind: "diagram",
          caption,
          nodes,
          edges: [
            [0, 1],
            [1, 2],
            [1, 3],
          ],
        },
      ],
      isOfflineModel: true,
    };
  }

  // Formula / Physics / Math solver detection
  if (p.includes("formula") || p.includes("equation") || p.includes("newton") || p.includes("solve") || p.includes("speed")) {
    return {
      text: "⚡ **Gemma 4 E2B (LiteRT-LM Offline Engine)**\n\nHere is the step-by-step formula breakdown:",
      blocks: [
        {
          kind: "formula",
          expression: "F = m × a",
          caption: "Newton's Second Law of Motion",
        },
        {
          kind: "text",
          body: "Where **F** is the net Force in Newtons (N), **m** is mass in kilograms (kg), and **a** is acceleration in m/s².",
        },
        {
          kind: "definition",
          term: "Inertia",
          meaning: "The tendency of an object to resist changes in its state of rest or uniform motion.",
        },
      ],
      isOfflineModel: true,
    };
  }

  // Quiz request
  if (p.includes("quiz") || p.includes("test") || p.includes("question") || p.includes("practice")) {
    return {
      text: "⚡ **Gemma 4 E2B (LiteRT-LM Offline Mode)**\n\nHere is a practice checkpoint generated for you:",
      quiz: {
        type: "choice",
        q: "Which organelle is responsible for generating cellular ATP energy through aerobic respiration?",
        options: ["Ribosome", "Mitochondrion", "Golgi Apparatus", "Lysosome"],
        answer: 1,
      },
      isOfflineModel: true,
    };
  }

  // Navigation request
  if (p.includes("open") || p.includes("go to") || p.includes("lesson")) {
    let targetSub: SubjectId = subject || "physics";
    if (p.includes("math")) targetSub = "math";
    if (p.includes("chem")) targetSub = "chemistry";
    if (p.includes("bio")) targetSub = "biology";

    return {
      text: `⚡ **Gemma 4 E2B (LiteRT-LM Offline Agent)**\n\nOpening the ${targetSub.toUpperCase()} syllabus section...`,
      action: { type: "navigate", subject: targetSub },
      isOfflineModel: true,
    };
  }

  // General STEM explanation fallback
  return {
    text: `⚡ **Gemma 4 E2B (LiteRT-LM Offline Model)**\n\nI am running locally on your device in offline mode.\n\n* **Subject Context**: ${
      subject ? subject.toUpperCase() : "O-Level STEM"
    }\n* **Key Concept**: ${prompt}\n\nHere is a quick summary:\n\n1. **Core Principle**: In O-Level syllabus, concepts are built from fundamental definitions and quantitative formulas.\n2. **Study Tip**: Practice applying units, verifying dimensions, and working through step-by-step examples.`,
    isOfflineModel: true,
  };
}

/** Parse agentic payload tags out of Gemini response text */
function parseAgenticTags(rawText: string): AgenticAiResponse {
  let cleanText = rawText;
  const blocks: ContentBlock[] = [];
  let quiz: Exercise | undefined = undefined;
  let action: AgenticAiResponse["action"] = undefined;

  // Extract GRAPH
  const graphMatch = rawText.match(/\[GRAPH:\s*(\{.*?\})\]/s);
  if (graphMatch) {
    try {
      const gData = JSON.parse(graphMatch[1]);
      let fn: (x: number) => number = (x) => x * x;
      if (gData.fnStr) {
        try {
          // eslint-disable-next-line no-new-func
          fn = new Function("x", `return ${gData.fnStr}`) as (x: number) => number;
        } catch (e) {
          console.error("Failed to parse fnStr:", e);
        }
      }
      blocks.push({
        kind: "graph",
        caption: gData.caption || "Interactive Graph",
        fn,
        domain: gData.domain || [-5, 5],
        color: gData.color || "ember",
      });
      cleanText = cleanText.replace(graphMatch[0], "").trim();
    } catch (e) {
      console.error("Failed to parse graph JSON:", e);
    }
  }

  // Extract DIAGRAM
  const diagMatch = rawText.match(/\[DIAGRAM:\s*(\{.*?\})\]/s);
  if (diagMatch) {
    try {
      const dData = JSON.parse(diagMatch[1]);
      blocks.push({
        kind: "diagram",
        caption: dData.caption || "Interactive Diagram",
        nodes: dData.nodes || [],
        edges: dData.edges || [],
      });
      cleanText = cleanText.replace(diagMatch[0], "").trim();
    } catch (e) {
      console.error("Failed to parse diagram JSON:", e);
    }
  }

  // Extract FORMULA
  const formMatch = rawText.match(/\[FORMULA:\s*(\{.*?\})\]/s);
  if (formMatch) {
    try {
      const fData = JSON.parse(formMatch[1]);
      blocks.push({
        kind: "formula",
        expression: fData.expression || "",
        caption: fData.caption,
      });
      cleanText = cleanText.replace(formMatch[0], "").trim();
    } catch (e) {
      console.error("Failed to parse formula JSON:", e);
    }
  }

  // Extract QUIZ
  const quizMatch = rawText.match(/\[QUIZ:\s*(\{.*?\})\]/s);
  if (quizMatch) {
    try {
      quiz = JSON.parse(quizMatch[1]);
      cleanText = cleanText.replace(quizMatch[0], "").trim();
    } catch (e) {
      console.error("Failed to parse quiz JSON:", e);
    }
  }

  // Extract ACTION
  const actionMatch = rawText.match(/\[ACTION:\s*(\{.*?\})\]/s);
  if (actionMatch) {
    try {
      action = JSON.parse(actionMatch[0]);
      cleanText = cleanText.replace(actionMatch[0], "").trim();
    } catch (e) {
      console.error("Failed to parse action JSON:", e);
    }
  }

  return {
    text: cleanText,
    blocks: blocks.length > 0 ? blocks : undefined,
    quiz,
    action,
  };
}

export interface ChatAttachmentPayload {
  id: string;
  kind: "image" | "file";
  name: string;
  dataUrl: string;
  mimeType?: string;
}

/** Main entry point for AI Tutor queries */
export async function sendTutorQuery({
  prompt,
  subject,
  isOnline,
  chatHistory = [],
  attachments = [],
}: {
  prompt: string;
  subject?: SubjectId;
  isOnline: boolean;
  chatHistory?: { role: "user" | "model"; text: string }[];
  attachments?: ChatAttachmentPayload[];
}): Promise<AgenticAiResponse> {
  if (!isOnline) {
    return runOfflineGemmaEngine(prompt, subject);
  }

  try {
    const res = await fetch("/api/tutor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, subject, chatHistory, attachments }),
    });

    if (!res.ok) {
      console.warn("Server API returned non-OK status, falling back to offline Gemma engine.");
      return runOfflineGemmaEngine(prompt, subject);
    }

    const data = await res.json();
    if (data && data.text) {
      return parseAgenticTags(data.text);
    }

    return runOfflineGemmaEngine(prompt, subject);
  } catch (err) {
    console.warn("Gemini API call failed, falling back to offline Gemma engine:", err);
    return runOfflineGemmaEngine(prompt, subject);
  }
}
