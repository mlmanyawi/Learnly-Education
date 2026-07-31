import type { LucideIcon } from "lucide-react";

export type SubjectId = "math" | "physics" | "chemistry" | "biology";
export type ColorKey = "ember" | "signal" | "mint" | "gold";

export interface TextBlock {
  kind: "text";
  body: string;
  spans?: { text: string; type: "term" | "emphasis"; meaning?: string }[];
}

export interface DefinitionBlock {
  kind: "definition";
  term: string;
  meaning: string;
}

export interface FormulaBlock {
  kind: "formula";
  expression: string;
  caption?: string;
}

export interface GraphBlock {
  kind: "graph";
  caption?: string;
  fn: (x: number) => number;
  domain: [number, number];
  color?: ColorKey;
}

export interface DiagramBlock {
  kind: "diagram";
  caption?: string;
  nodes: { x: number; y: number; label: string }[];
  edges?: [number, number][];
}

export interface LinkBlock {
  kind: "link";
  label: string;
  url: string;
}

export type ContentBlock = TextBlock | DefinitionBlock | FormulaBlock | GraphBlock | DiagramBlock | LinkBlock;

export interface ChoiceExercise { type: "choice"; q: string; options: string[]; answer: number; }
export interface BlankExercise { type: "blank"; q: string; answer: string; hint?: string; }
export interface SliderExercise { type: "slider"; q: string; min: number; max: number; step: number; answer: number; tolerance: number; unit?: string; }
export interface OrderExercise { type: "order"; q: string; items: string[]; correctOrder: string[]; }
export type Exercise = ChoiceExercise | BlankExercise | SliderExercise | OrderExercise;

export interface LessonStep {
  blocks: ContentBlock[];
  checkpoint?: Exercise;
}

export interface LessonSection {
  heading: string;
  steps: LessonStep[];
}

export interface Lesson {
  title: string;
  mins: number;
  done: boolean;
  active?: boolean;
  sections?: LessonSection[];
}
