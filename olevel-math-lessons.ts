/* ==================================================================
 *  LEARNLY — O-LEVEL MATHEMATICS SYLLABUS CONTENT PACK
 *  Aligned to ZIMSEC 4008/4028 & Cambridge O-Level (4024) Mathematics
 * ================================================================== *
 *
 *  WHAT THIS FILE IS
 *  ------------------
 *  A drop-in content pack of 8 full Mathematics lessons, written to
 *  the EXACT data shapes already used in Learnly.tsx:
 *    ContentBlock  (text | definition | formula | graph | diagram | link)
 *    Exercise      (choice | blank | slider | order)
 *    LessonStep    { blocks: ContentBlock[]; checkpoint?: Exercise }
 *    LessonSection { heading: string; steps: LessonStep[] }
 *    Lesson        { title; mins; done; active?; sections? }
 *
 *  No UI, component, or renderer code is touched or duplicated here.
 *  This file only exports data — the same kind of data that
 *  QUADRATICS_LESSON_SECTIONS / TRIG_IDENTITIES_SECTIONS / etc.
 *  already are in Learnly.tsx. It is designed to be merged in by
 *  copy-paste or import, not to replace any existing file wholesale.
 *
 *  WHY THESE 8 LESSONS, IN THIS ORDER
 *  ------------------------------------
 *  The current app ships 6 Math lessons that skew heavily toward
 *  calculus (Quadratics, Functions & Graphs, Limits, Derivatives,
 *  Integrals, Trig Identities) with three of the six still using the
 *  generic placeholder. That's a Form-5/6 "Additional Maths" slice,
 *  not a full O-Level (Form 1–4) course. A real ZIMSEC/Cambridge
 *  O-Level Mathematics syllabus is built from these examinable
 *  strands: Number, Sets, Financial Mathematics, Algebra, Geometry,
 *  Mensuration, Trigonometry, Statistics & Probability, Vectors &
 *  Matrices, Graphs & Variation, and Transformations.
 *
 *  This pack covers the eight foundational, always-examined topics a
 *  learner meets BEFORE reaching quadratics/calculus, so it slots in
 *  as prerequisite content ahead of the app's existing lessons:
 *
 *    1. Real Numbers & Directed Number Operations   (Number)
 *    2. Sets and Venn Diagrams                       (Sets)
 *    3. Algebraic Expressions, Equations & Factorising (Algebra)
 *    4. Ratio, Rate, Proportion & Financial Mathematics (Number/Finance)
 *    5. Geometry — Angles, Polygons & Circle Theorems  (Geometry)
 *    6. Mensuration — Perimeter, Area & Volume         (Mensuration)
 *    7. Trigonometry of Right-Angled Triangles         (Trigonometry)
 *    8. Statistics — Data, Averages & Representation   (Statistics)
 *
 *  Together with the app's existing 6 lessons, Mathematics now spans
 *  the full O-Level arc: Number/Algebra basics → Geometry/Mensuration
 *  → Trig/Statistics → Functions/Quadratics → Calculus.
 *
 *  DEPTH
 *  -----
 *  Each lesson is 1000+ words of real explanatory prose (not filler),
 *  organised as 3–4 LessonSections of 2–3 LessonSteps each. Every
 *  step is still "one screen" — one to three short blocks, exactly
 *  like the app's existing lessons — the word count comes from having
 *  MORE steps and sections, not from oversized paragraphs. Worked
 *  examples use real numbers a ZIMSEC/Cambridge candidate would
 *  actually be asked, not toy numbers.
 *
 *  HOW TO INTEGRATE (for the agentic AI)
 *  --------------------------------------
 *  1. Copy every `const ..._SECTIONS: LessonSection[] = [...]` block
 *     below into Learnly.tsx, placed near the other *_SECTIONS
 *     constants (i.e. anywhere after the `Exercise` type and
 *     `LessonSection`/`LessonStep`/`ContentBlock` interfaces are
 *     declared, since these consts reference those types).
 *  2. Splice the 8 lesson entries from `OLEVEL_MATH_LESSONS` below
 *     into `LESSONS_BY_SUBJECT.math`, in front of the existing 6
 *     entries (Quadratic Equations, Functions & Graphs, ...), so the
 *     sequence reads Number → Algebra → Geometry → ... → Calculus.
 *     Only ONE lesson in the whole subject should carry
 *     `active: true` (the "continue learning" entry point) — this
 *     pack marks its own first lesson active and REMOVES `active`
 *     from "Quadratic Equations" in the existing array to avoid two
 *     active lessons in one subject.
 *  3. Nothing else needs to change. `SUBJECTS` derives its lesson
 *     count from `LESSONS_BY_SUBJECT[s.id].length` automatically, so
 *     the Math subject card's "14 lessons" figure updates itself.
 *
 *  This file exports:
 *    - 8 `LessonSection[]` consts (one per lesson)
 *    - `OLEVEL_MATH_LESSONS: Lesson[]` — the 8 lessons pre-assembled,
 *      ready to spread into `LESSONS_BY_SUBJECT.math`
 * ================================================================== */

/* ---- Local type aliases, matching Learnly.tsx's data model --------
 * These are NOT new types — they are copies of the interfaces already
 * declared in Learnly.tsx, included here only so this file type-checks
 * standalone before being merged in. Delete this block once the
 * consts below are pasted into Learnly.tsx itself (the real
 * interfaces already declared there will apply instead). */
type ColorKey = "ember" | "signal" | "mint" | "gold";

interface TextBlock {
  kind: "text";
  body: string;
  spans?: { text: string; type: "term" | "emphasis"; meaning?: string }[];
}
interface DefinitionBlock { kind: "definition"; term: string; meaning: string; }
interface FormulaBlock { kind: "formula"; expression: string; caption?: string; }
interface GraphBlock {
  kind: "graph";
  caption?: string;
  fn: (x: number) => number;
  domain: [number, number];
  color?: ColorKey;
}
interface DiagramBlock {
  kind: "diagram";
  caption?: string;
  nodes: { x: number; y: number; label: string }[];
  edges?: [number, number][];
}
interface LinkBlock { kind: "link"; label: string; url: string; }
type ContentBlock = TextBlock | DefinitionBlock | FormulaBlock | GraphBlock | DiagramBlock | LinkBlock;

interface ChoiceExercise { type: "choice"; q: string; options: string[]; answer: number; }
interface BlankExercise { type: "blank"; q: string; answer: string; hint?: string; }
interface SliderExercise { type: "slider"; q: string; min: number; max: number; step: number; answer: number; tolerance: number; unit?: string; }
interface OrderExercise { type: "order"; q: string; items: string[]; correctOrder: string[]; }
type Exercise = ChoiceExercise | BlankExercise | SliderExercise | OrderExercise;

interface LessonStep { blocks: ContentBlock[]; checkpoint?: Exercise; }
interface LessonSection { heading: string; steps: LessonStep[]; }
interface Lesson { title: string; mins: number; done: boolean; active?: boolean; sections?: LessonSection[]; }

/* ================================================================== */
/*  LESSON 1 — REAL NUMBERS & DIRECTED NUMBER OPERATIONS               */
/* ================================================================== */

const REAL_NUMBERS_SECTIONS: LessonSection[] = [
  {
    heading: "The number system",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Every number you have ever used belongs to a family, and O-Level Mathematics asks you to know exactly which family is which. The counting numbers 1, 2, 3, 4... are called natural numbers. Add zero, and you get the whole numbers. Add negative versions of every whole number, and you get the integers — the numbers on a number line stretching infinitely in both directions.",
            spans: [
              { text: "natural numbers", type: "term", meaning: "The counting numbers: 1, 2, 3, 4, and so on, never including zero or negatives." },
              { text: "integers", type: "term", meaning: "All whole numbers, both positive and negative, including zero: ..., -2, -1, 0, 1, 2, ..." },
            ],
          },
          { kind: "definition", term: "Rational number", meaning: "Any number that can be written as a fraction a/b, where a and b are integers and b is not zero. This includes all integers, all terminating decimals, and all repeating decimals." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Not every number fits into a neat fraction. Numbers like √2 and π have decimal expansions that go on forever without ever settling into a repeating pattern. These are called irrational numbers, and together with the rationals they make up the real numbers — every number you will meet at O-Level sits somewhere on this real number line.",
            spans: [{ text: "irrational numbers", type: "term", meaning: "Numbers whose decimal expansion never terminates and never repeats — they cannot be written as a simple fraction." }],
          },
          { kind: "formula", expression: "Natural ⊂ Whole ⊂ Integers ⊂ Rational ⊂ Real", caption: "Each family is fully contained inside the next — every natural number is also an integer, a rational number, and a real number." },
        ],
        checkpoint: { type: "choice", q: "Which of these numbers is irrational?", options: ["0.75", "√2", "-3", "7/2"], answer: 1 },
      },
    ],
  },
  {
    heading: "Directed numbers — addition and subtraction",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Directed numbers are simply positive and negative numbers used together, and the name comes from thinking of them as having a direction along the number line — positive to the right, negative to the left. Zimbabwean exam papers test this constantly through temperature changes, bank balances, and altitude problems, so the rules need to become automatic rather than something you re-derive every time.",
          },
          { kind: "definition", term: "Directed number", meaning: "A number with an assigned sign (+ or −) showing its position relative to zero on the number line." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Adding a negative number is identical to subtracting its positive value, and subtracting a negative number is identical to adding its positive value. This 'two negatives make a positive' rule only applies when the signs sit next to each other — it does not change how you add two numbers that are already both negative.",
            spans: [{ text: "two negatives make a positive", type: "emphasis" }],
          },
          { kind: "formula", expression: "7 − (−3) = 7 + 3 = 10", caption: "Subtracting a negative flips to addition" },
        ],
      },
      {
        blocks: [
          { kind: "formula", expression: "(−8) + (−5) = −13", caption: "Adding two negatives: add the sizes, keep the negative sign" },
          {
            kind: "text",
            body: "A useful way to picture this on a hot Harare afternoon: if the temperature is −8 degrees relative to some reference and drops a further 5 degrees, it is now 13 degrees below that reference — the sizes combine, and the negative direction stays the same.",
          },
        ],
        checkpoint: { type: "blank", q: "Evaluate: −12 − (−7) = ____", answer: "-5", hint: "Subtracting a negative becomes adding: −12 + 7" },
      },
    ],
  },
  {
    heading: "Directed numbers — multiplication and division",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Multiplication and division of directed numbers follow a sign rule that is worth memorising as a single sentence: same signs give a positive answer, different signs give a negative answer. This applies identically whether you are multiplying or dividing.",
          },
          { kind: "definition", term: "Sign rule", meaning: "(+)×(+) = +, (−)×(−) = +, (+)×(−) = −, (−)×(+) = −. The same pattern holds for division." },
        ],
      },
      {
        blocks: [
          { kind: "formula", expression: "(−6) × (−4) = 24        (−6) × 4 = −24", caption: "Same signs multiply to positive; different signs multiply to negative" },
          {
            kind: "text",
            body: "A common exam trap is a string of several directed numbers multiplied together, like (−2) × (−3) × (−5). Here you pair signs from left to right: the first two negatives make a positive, and that positive multiplied by the remaining negative gives a final negative answer.",
          },
        ],
        checkpoint: { type: "choice", q: "What is (−2) × (−3) × (−5)?", options: ["30", "−30", "10", "−10"], answer: 1 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Order of operations, often remembered as BODMAS (Brackets, Of, Division, Multiplication, Addition, Subtraction), applies to directed numbers exactly as it does to ordinary numbers. Always resolve brackets first, then powers, then multiplication and division from left to right, and finally addition and subtraction from left to right.",
            spans: [{ text: "BODMAS", type: "term", meaning: "The agreed order for evaluating an expression: Brackets, Of/Orders (powers), Division and Multiplication, Addition and Subtraction." }],
          },
          { kind: "formula", expression: "−3 + 4 × (−2) = −3 + (−8) = −11", caption: "Multiplication is done before addition, even with directed numbers" },
        ],
        checkpoint: { type: "blank", q: "Evaluate using BODMAS: 10 − 2 × (−3) = ____", answer: "16", hint: "Do the multiplication first: 2 × (−3) = −6, then 10 − (−6)" },
      },
    ],
  },
  {
    heading: "Powers, roots and standard form",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A power (or index) tells you how many times a base number is multiplied by itself. Square roots and cube roots reverse this process — the square root of 49 asks 'what number, multiplied by itself, gives 49?' and the answer is 7, since 7 × 7 = 49.",
            spans: [{ text: "power", type: "term", meaning: "A shorthand for repeated multiplication: a^n means a multiplied by itself n times." }],
          },
          { kind: "formula", expression: "5³ = 5 × 5 × 5 = 125        √49 = 7        ∛27 = 3", caption: "Powers build up; roots reverse them" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Very large or very small numbers, common in science and finance questions, are written more conveniently in standard form (also called scientific notation): a number between 1 and 10, multiplied by a power of ten. Zimbabwe's population, national budget figures, and distances in physics problems are all naturally suited to this notation.",
            spans: [{ text: "standard form", type: "term", meaning: "A number written as A × 10ⁿ, where 1 ≤ A < 10 and n is an integer." }],
          },
          { kind: "definition", term: "Standard form", meaning: "A × 10ⁿ, where A is between 1 (inclusive) and 10 (exclusive), and n is a positive or negative integer showing how many places the decimal point moves." },
        ],
      },
      {
        blocks: [
          { kind: "formula", expression: "45 000 000 = 4.5 × 10⁷        0.00032 = 3.2 × 10⁻⁴", caption: "Positive index for large numbers, negative index for small numbers" },
          {
            kind: "link",
            label: "Standard form practice questions — Revision.co.zw",
            url: "https://revision.co.zw",
          },
        ],
        checkpoint: { type: "blank", q: "Write 6 200 000 in standard form (use × for multiplication, e.g. 6.2×10^6): ____", answer: "6.2×10^6", hint: "Move the decimal point until only one non-zero digit is in front of it, and count how many places it moved" },
      },
    ],
  },
  {
    heading: "Factors, multiples, HCF and LCM",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A factor of a number divides into it exactly, with no remainder. A multiple of a number is what you get by multiplying it by an integer. These two ideas sit at the heart of simplifying fractions, and they resurface later in algebra when you factorise expressions the same way you factorise numbers.",
            spans: [
              { text: "factor", type: "term", meaning: "A number that divides exactly into another number, leaving no remainder." },
              { text: "multiple", type: "term", meaning: "The result of multiplying a number by a positive integer." },
            ],
          },
          { kind: "definition", term: "Prime number", meaning: "A number greater than 1 with exactly two factors: 1 and itself. 2, 3, 5, 7, 11, and 13 are the first six primes." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The Highest Common Factor (HCF) of two numbers is the largest number that divides into both exactly. The Lowest Common Multiple (LCM) is the smallest number that both original numbers divide into exactly. Both are found most reliably through prime factorisation — breaking each number down into a product of primes.",
            spans: [
              { text: "Highest Common Factor", type: "term", meaning: "HCF: the largest number that is a factor of two or more given numbers." },
              { text: "Lowest Common Multiple", type: "term", meaning: "LCM: the smallest number that is a multiple of two or more given numbers." },
            ],
          },
          { kind: "formula", expression: "24 = 2³ × 3        36 = 2² × 3²", caption: "Prime factorisation of 24 and 36" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "To find the HCF from prime factorisations, take the lowest power of every prime that appears in both lists. To find the LCM, take the highest power of every prime that appears in either list. For 24 and 36 above, the HCF uses 2² × 3 = 12, and the LCM uses 2³ × 3² = 72.",
          },
          {
            kind: "diagram",
            caption: "Prime factor trees for 24 and 36",
            nodes: [
              { x: 90, y: 50, label: "24" },
              { x: 60, y: 130, label: "2 × 12" },
              { x: 120, y: 170, label: "2 × 2 × 2 × 3" },
              { x: 310, y: 50, label: "36" },
              { x: 280, y: 130, label: "2 × 18" },
              { x: 340, y: 170, label: "2 × 2 × 3 × 3" },
            ],
            edges: [[0, 1], [1, 2], [3, 4], [4, 5]],
          },
        ],
        checkpoint: { type: "choice", q: "Given 24 = 2³ × 3 and 36 = 2² × 3², what is the HCF of 24 and 36?", options: ["6", "12", "18", "72"], answer: 1 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "HCF and LCM are not just abstract exercises — ZIMSEC and Cambridge papers regularly wrap them inside word problems. A classic version: two bells ring every 18 minutes and 24 minutes; if they ring together now, the LCM of 18 and 24 tells you exactly when they will next ring together.",
          },
          { kind: "link", label: "HCF and LCM worked examples — Revision.co.zw", url: "https://revision.co.zw" },
        ],
        checkpoint: { type: "slider", q: "Two lights flash every 8 seconds and every 12 seconds. If they flash together now, in how many seconds will they next flash together (the LCM of 8 and 12)?", min: 0, max: 48, step: 1, answer: 24, tolerance: 0, unit: " s" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 2 — SETS AND VENN DIAGRAMS                                  */
/* ================================================================== */

const SETS_VENN_DIAGRAMS_SECTIONS: LessonSection[] = [
  {
    heading: "What is a set?",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A set is simply a well-defined collection of objects, called its elements or members. 'Well-defined' means anyone looking at the rule would agree on exactly which objects belong — 'the set of even numbers less than 10' is well-defined, but 'the set of tall students' is not, because tall means different things to different people.",
            spans: [{ text: "set", type: "term", meaning: "A well-defined collection of distinct objects, called elements." }],
          },
          { kind: "definition", term: "Element", meaning: "A member of a set. We write 3 ∈ A to mean '3 is an element of set A', and 3 ∉ A to mean '3 is not an element of A'." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Sets are usually named with a capital letter and written using curly brackets. You can list every element (roster notation) or describe the rule that defines membership (set-builder notation) — both describe exactly the same set.",
          },
          { kind: "formula", expression: "A = {2, 4, 6, 8}   =   {x : x is an even number, 0 < x < 10}", caption: "Roster notation on the left, set-builder notation on the right — identical sets" },
        ],
        checkpoint: { type: "choice", q: "If A = {1, 3, 5, 7, 9}, which statement is true?", options: ["4 ∈ A", "5 ∈ A", "9 ∉ A", "A has 4 elements"], answer: 1 },
      },
    ],
  },
  {
    heading: "Special sets and subsets",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "The universal set, written ξ (or sometimes U), is the set containing everything currently under discussion — every element relevant to the problem. The empty set, written ∅ or { }, contains no elements at all. Every set, including the empty set itself, is automatically a subset of the universal set.",
            spans: [
              { text: "universal set", type: "term", meaning: "The set of all elements being considered in a particular problem, denoted ξ." },
              { text: "empty set", type: "term", meaning: "The set with no elements, written ∅ or { }." },
            ],
          },
          { kind: "definition", term: "Subset", meaning: "Set A is a subset of set B (written A ⊆ B) if every element of A is also an element of B." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The complement of a set A, written A′, is everything in the universal set that is NOT in A. If ξ = {1,2,3,...,10} and A = {2,4,6,8,10}, then A′ = {1,3,5,7,9} — every element of ξ that A leaves out.",
            spans: [{ text: "complement", type: "term", meaning: "A′ contains every element of the universal set that is not in A." }],
          },
          { kind: "formula", expression: "n(ξ) = n(A) + n(A′)", caption: "The number of elements in ξ splits exactly between A and its complement" },
        ],
        checkpoint: { type: "blank", q: "If ξ = {1,2,3,4,5,6,7,8} and A = {1,2,3,4}, list A′ as comma-separated numbers: ____", answer: "5,6,7,8", hint: "A′ is everything in ξ that isn't in A" },
      },
    ],
  },
  {
    heading: "Union, intersection and Venn diagrams",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A Venn diagram represents sets as overlapping circles inside a rectangle (the universal set). The two operations you need most are union and intersection. The union of A and B, written A ∪ B, is everything in A OR B (or both) — you combine the two circles. The intersection, written A ∩ B, is only what's in BOTH A and B — the overlapping region.",
            spans: [
              { text: "union", type: "term", meaning: "A ∪ B contains every element that is in A, in B, or in both." },
              { text: "intersection", type: "term", meaning: "A ∩ B contains only the elements that are in both A and B." },
            ],
          },
          {
            kind: "diagram",
            caption: "Two overlapping sets A and B inside universal set ξ",
            nodes: [
              { x: 140, y: 90, label: "A only" },
              { x: 260, y: 90, label: "B only" },
              { x: 200, y: 90, label: "A ∩ B" },
            ],
            edges: [[0, 2], [1, 2]],
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "If A = {1,2,3,4,5} and B = {4,5,6,7}, then A ∪ B = {1,2,3,4,5,6,7} — every element listed once, even though 4 and 5 appear in both original sets. Meanwhile A ∩ B = {4,5}, since those are the only two numbers common to both.",
          },
          { kind: "formula", expression: "n(A ∪ B) = n(A) + n(B) − n(A ∩ B)", caption: "Subtracting the overlap once avoids double-counting shared elements" },
        ],
        checkpoint: { type: "choice", q: "If n(A) = 12, n(B) = 9, and n(A ∩ B) = 4, what is n(A ∪ B)?", options: ["21", "17", "13", "25"], answer: 1 },
      },
      {
        blocks: [
          { kind: "link", label: "Venn diagram set-notation practice — Revision.co.zw", url: "https://revision.co.zw" },
        ],
        checkpoint: { type: "blank", q: "In a class of 30 pupils, 18 study French, 15 study Spanish, and 7 study both. How many study French or Spanish (or both)? ____", answer: "26", hint: "Use n(A∪B) = n(A) + n(B) − n(A∩B): 18 + 15 − 7" },
      },
    ],
  },
  {
    heading: "Solving real problems with Venn diagrams",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Exam questions rarely stop at simple union and intersection — they usually describe a real situation with two or three overlapping groups and ask you to sketch the Venn diagram, fill in the correct region counts, then read off an answer. The trick is always to fill in the innermost (most overlapping) region first, and work outward.",
          },
          { kind: "definition", term: "Region", meaning: "One distinct, non-overlapping area of a Venn diagram, corresponding to a unique combination of set membership (e.g. 'in A and B but not C')." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Suppose in a survey of 50 people, 28 like tea, 24 like coffee, and 10 like neither. Since 10 like neither, 40 people like at least one drink. Using n(A∪B) = n(A) + n(B) − n(A∩B), we get 40 = 28 + 24 − n(A∩B), so n(A∩B) = 12 people like both tea and coffee.",
          },
          {
            kind: "diagram",
            caption: "Filled Venn diagram: Tea, Coffee, and Neither",
            nodes: [
              { x: 130, y: 80, label: "Tea only: 16" },
              { x: 270, y: 80, label: "Coffee only: 12" },
              { x: 200, y: 80, label: "Both: 12" },
              { x: 200, y: 170, label: "Neither: 10" },
            ],
            edges: [[0, 2], [1, 2]],
          },
        ],
        checkpoint: { type: "slider", q: "In the tea/coffee survey above (28 tea, 24 coffee, 10 neither, out of 50 total), how many people like tea ONLY (not coffee)?", min: 0, max: 28, step: 1, answer: 16, tolerance: 0, unit: "" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Three-set Venn diagram problems work the same way but need more careful bookkeeping: start from the very centre (all three sets overlapping), then work outward to each pairwise overlap, and finally to each 'only' region. Drawing and labelling the diagram before doing any arithmetic is the single habit that prevents the most mistakes.",
          },
          { kind: "formula", expression: "n(A∪B∪C) = n(A)+n(B)+n(C) − n(A∩B) − n(B∩C) − n(A∩C) + n(A∩B∩C)", caption: "The three-set union formula — add singles, subtract pairwise overlaps, add back the triple overlap" },
        ],
        checkpoint: { type: "order", q: "Arrange the steps for solving a three-circle Venn diagram problem in the order you should do them:", items: ["Fill in the 'only' regions using subtraction", "Read off the final answer from the completed diagram", "Fill in the centre (all three sets overlap)", "Fill in each pairwise overlap region"], correctOrder: ["Fill in the centre (all three sets overlap)", "Fill in each pairwise overlap region", "Fill in the 'only' regions using subtraction", "Read off the final answer from the completed diagram"] },
      },
    ],
  },
  {
    heading: "Set difference and shading notation",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Beyond union and intersection, ZIMSEC and Cambridge papers also test set difference, written A − B (or sometimes A \\ B), which means 'everything in A that is NOT in B'. This is not the same as B − A, so order matters — a common mark-losing mix-up.",
            spans: [{ text: "set difference", type: "term", meaning: "A − B contains every element of A that is not also in B. It is not symmetric: A − B is generally different from B − A." }],
          },
          { kind: "definition", term: "A − B", meaning: "The set of elements belonging to A but not to B — equivalent to A ∩ B′." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "On a Venn diagram, shading is used to show exactly which region a given set expression represents. Questions often give you a shaded diagram and ask for the matching set notation, or give you notation and ask you to shade the correct region — you need to be fluent in both directions.",
          },
          { kind: "formula", expression: "A ∩ B′  =  A − B  =  'in A, but not in B'", caption: "Three equivalent ways of describing the same shaded region" },
        ],
        checkpoint: { type: "choice", q: "If A = {2,4,6,8} and B = {4,8,12}, what is A − B?", options: ["{2,6}", "{4,8}", "{12}", "{2,4,6,8,12}"], answer: 0 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "A useful habit for shading questions: build up complex expressions from simple ones. To shade (A ∪ B)′, first lightly shade A ∪ B (everything in either circle), then your final answer is everything OUTSIDE that shaded region, within the rectangle representing ξ.",
          },
          {
            kind: "diagram",
            caption: "(A ∪ B)′ — the region outside both circles, but still inside ξ",
            nodes: [
              { x: 150, y: 90, label: "A" },
              { x: 250, y: 90, label: "B" },
              { x: 340, y: 40, label: "(A∪B)′ shaded here" },
            ],
            edges: [],
          },
        ],
        checkpoint: { type: "blank", q: "In words, what region does A′ ∩ B′ represent? Type: 'outside both' or 'inside both'", answer: "outside both", hint: "A′ means outside A, B′ means outside B — the intersection needs both conditions true" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 3 — ALGEBRAIC EXPRESSIONS, EQUATIONS & FACTORISING          */
/* ================================================================== */

const ALGEBRA_EXPRESSIONS_SECTIONS: LessonSection[] = [
  {
    heading: "Expanding brackets and collecting like terms",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Algebra uses letters to stand in for numbers we don't yet know, so that a single rule can describe every possible case at once rather than one number at a time. Before solving equations, you need two mechanical skills to become second nature: expanding brackets, and collecting like terms.",
            spans: [{ text: "like terms", type: "term", meaning: "Terms that contain exactly the same letter(s) raised to exactly the same power — e.g. 3x and 7x, or 2x² and −5x²." }],
          },
          { kind: "definition", term: "Term", meaning: "A single piece of an algebraic expression, separated from the rest by + or − signs, e.g. in 3x + 5y − 2, the terms are 3x, 5y, and −2." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "To expand a single bracket, multiply everything inside it by whatever sits outside. Every term inside gets multiplied — this is the single most common place marks are dropped, when a candidate multiplies only the first term and forgets the rest.",
          },
          { kind: "formula", expression: "3(2x + 5) = 6x + 15", caption: "Both terms inside the bracket are multiplied by 3" },
        ],
        checkpoint: { type: "blank", q: "Expand: 4(3x − 2) = ____", answer: "12x-8", hint: "Multiply both 3x and −2 by 4" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Two brackets multiplied together — like (x + 2)(x + 5) — expand using the same idea, but every term in the first bracket must multiply every term in the second. Many students remember this using FOIL: First, Outer, Inner, Last, describing the four multiplications needed.",
            spans: [{ text: "FOIL", type: "term", meaning: "First × First, Outer × Outer, Inner × Inner, Last × Last — the four products needed to expand two binomials." }],
          },
          { kind: "formula", expression: "(x + 2)(x + 5) = x² + 5x + 2x + 10 = x² + 7x + 10", caption: "FOIL applied, then the two middle terms (5x and 2x) are collected" },
        ],
        checkpoint: { type: "choice", q: "Expand (x + 3)(x − 4):", options: ["x² − x − 12", "x² + x − 12", "x² − 7x − 12", "x² − x + 12"], answer: 0 },
      },
    ],
  },
  {
    heading: "Factorising — the reverse process",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Factorising is expanding in reverse: you start with an expanded expression and rewrite it as a product of brackets (or a bracket and a common factor). The simplest kind pulls out a common factor shared by every term.",
            spans: [{ text: "factorising", type: "term", meaning: "Rewriting an expression as a product of simpler factors, rather than a sum of terms." }],
          },
          { kind: "formula", expression: "6x + 9 = 3(2x + 3)", caption: "3 is the highest common factor of 6x and 9, so it comes outside the bracket" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "For a quadratic expression like x² + bx + c (where the coefficient of x² is 1), factorising means finding two numbers that multiply to give c and add to give b. Those two numbers become the second terms inside each bracket.",
          },
          { kind: "formula", expression: "x² + 9x + 20 = (x + 4)(x + 5)     since 4×5=20, 4+5=9", caption: "Two numbers, one job: multiply to c, add to b" },
        ],
        checkpoint: { type: "blank", q: "Factorise: x² + 7x + 12 = (x + __)(x + 4)", answer: "3", hint: "Which number, times 4, gives 12? Check it also adds with 4 to give 7" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "When c is negative, the two numbers must have opposite signs; when b is negative but c is positive, both numbers are negative. Reading the signs correctly before hunting for the two numbers saves a lot of wasted guessing.",
          },
          { kind: "formula", expression: "x² − x − 12 = (x − 4)(x + 3)     since (−4)×3=−12, −4+3=−1", caption: "Opposite signs because c is negative" },
        ],
        checkpoint: { type: "choice", q: "Factorise x² − 5x + 6:", options: ["(x−2)(x−3)", "(x+2)(x+3)", "(x−1)(x−6)", "(x−2)(x+3)"], answer: 0 },
      },
    ],
  },
  {
    heading: "Solving linear equations",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A linear equation contains a variable raised only to the power 1 — no x², no square roots of x. Solving one means isolating the variable on its own, using the golden rule: whatever you do to one side, you must do to the other, to keep the equation balanced.",
            spans: [{ text: "linear equation", type: "term", meaning: "An equation in which the highest power of the variable is 1, giving a straight-line graph when plotted." }],
          },
          { kind: "definition", term: "Balancing", meaning: "Performing the identical operation (add, subtract, multiply, divide) to both sides of an equation so that equality is preserved." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Work through operations in reverse order to how they were applied to x. If an equation reads 3x + 7 = 22, subtract 7 from both sides first (undoing the addition), then divide both sides by 3 (undoing the multiplication) to isolate x.",
          },
          { kind: "formula", expression: "3x + 7 = 22  →  3x = 15  →  x = 5", caption: "Subtract 7, then divide by 3 — reversing the order operations were applied" },
        ],
        checkpoint: { type: "blank", q: "Solve for x: 5x − 4 = 21. x = ____", answer: "5", hint: "Add 4 to both sides first, then divide by 5" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "When the variable appears on both sides of the equation, gather all x-terms on one side and all number terms on the other before doing anything else — moving terms across the equals sign always flips their sign.",
          },
          { kind: "formula", expression: "5x + 2 = 2x + 14  →  3x = 12  →  x = 4", caption: "2x moved to the left becomes −2x; 2 moved to the right becomes −2" },
        ],
        checkpoint: { type: "choice", q: "Solve: 4x − 3 = 2x + 9. What is x?", options: ["3", "4", "6", "9"], answer: 1 },
      },
    ],
  },
  {
    heading: "Solving quadratic equations by factorising",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A quadratic equation set equal to zero can be solved directly once it's factorised, using a single powerful idea: if two brackets multiply to give zero, at least one of those brackets must itself equal zero, since nothing else can multiply with something else to produce zero.",
            spans: [{ text: "quadratic equation", type: "term", meaning: "An equation containing an x² term as its highest power, generally written ax² + bx + c = 0." }],
          },
          { kind: "definition", term: "Zero Product Property", meaning: "If A × B = 0, then either A = 0 or B = 0 (or both). This is the reasoning that lets a factorised quadratic be solved directly." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Once you have x² + 7x + 10 = 0 factorised as (x + 2)(x + 5) = 0, apply the Zero Product Property: either x + 2 = 0, giving x = −2, or x + 5 = 0, giving x = −5. Both values genuinely solve the original equation — always check by substituting back in if time allows.",
          },
          { kind: "formula", expression: "(x + 2)(x + 5) = 0  →  x = −2  or  x = −5", caption: "Two solutions from one factorised quadratic" },
        ],
        checkpoint: { type: "blank", q: "Solve x² − 9 = 0 for the positive value of x. x = ____", answer: "3", hint: "x² − 9 factorises as (x−3)(x+3) using difference of two squares" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "A special factorising pattern worth memorising is the difference of two squares: a² − b² always factorises as (a − b)(a + b), with no middle term to hunt for. Recognising this pattern instantly on sight — whenever you see one square term minus another — saves significant working time in an exam.",
            spans: [{ text: "difference of two squares", type: "term", meaning: "The pattern a² − b² = (a−b)(a+b), useful whenever an expression is one perfect square minus another." }],
          },
          { kind: "link", label: "Factorising practice questions — Revision.co.zw", url: "https://revision.co.zw" },
        ],
        checkpoint: { type: "choice", q: "Factorise x² − 16 using the difference of two squares:", options: ["(x−4)(x−4)", "(x−4)(x+4)", "(x−8)(x+2)", "(x+16)(x−1)"], answer: 1 },
      },
    ],
  },
  {
    heading: "Simultaneous equations",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Simultaneous equations are two (or more) equations that must both be true at the same time, sharing the same two unknowns — usually x and y. Rather than infinitely many solutions that satisfy one equation alone, exactly one pair of values (in the linear case) satisfies both together.",
            spans: [{ text: "simultaneous equations", type: "term", meaning: "Two or more equations sharing the same variables, solved together to find the single pair of values that satisfies all of them at once." }],
          },
          { kind: "definition", term: "Elimination method", meaning: "Adding or subtracting the two equations (after scaling if needed) so that one variable cancels out entirely, leaving a single equation in one unknown." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "To eliminate a variable, first make its coefficient identical (ignoring sign) in both equations, by multiplying one or both equations through by a suitable number. If the matching coefficients have the same sign, subtract the equations; if opposite signs, add them.",
          },
          { kind: "formula", expression: "3x + 2y = 16  and  5x − 2y = 8  →  add them: 8x = 24  →  x = 3", caption: "The +2y and −2y cancel when the equations are added" },
        ],
        checkpoint: { type: "blank", q: "Using 8x = 24 above, and substituting x = 3 into 3x + 2y = 16, solve for y. y = ____", answer: "3.5", hint: "3(3) + 2y = 16, so 9 + 2y = 16, so 2y = 7" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The substitution method offers a second route to the same answer: rearrange one equation to make one variable the subject, then substitute that expression into the other equation. This is especially efficient whenever one equation already has an isolated variable, such as y = 2x + 1.",
            spans: [{ text: "substitution method", type: "term", meaning: "Rearranging one equation to isolate a variable, then replacing that variable in the other equation with the resulting expression." }],
          },
          { kind: "formula", expression: "y = 2x + 1, x + y = 10  →  x + (2x + 1) = 10  →  3x = 9  →  x = 3, y = 7", caption: "Substituting the expression for y turns two equations into one" },
        ],
        checkpoint: { type: "choice", q: "Given y = x + 4 and 2x + y = 13, what is the value of x?", options: ["2", "3", "4", "6"], answer: 1 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Word problems are the most common way ZIMSEC and Cambridge examiners test this topic: two quantities described in words become two equations, which you then solve exactly as above. The hard part is translating the words correctly — read the question twice and define your variables explicitly before writing any equation.",
          },
          { kind: "link", label: "Simultaneous equations word problems — Revision.co.zw", url: "https://revision.co.zw" },
        ],
        checkpoint: { type: "blank", q: "A number of pens (x) and pencils (y) satisfy x + y = 12 and x − y = 2. How many pens (x) are there? ____", answer: "7", hint: "Add the two equations: 2x = 14" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 4 — RATIO, RATE, PROPORTION & FINANCIAL MATHEMATICS         */
/* ================================================================== */

const RATIO_FINANCE_SECTIONS: LessonSection[] = [
  {
    heading: "Ratio and sharing in a given ratio",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A ratio compares two or more quantities of the same kind, showing how many times bigger one is than another without stating actual amounts. Ratios are always simplified the same way fractions are — by dividing every part by their highest common factor.",
            spans: [{ text: "ratio", type: "term", meaning: "A comparison of two or more quantities, written with a colon, e.g. 3:5, showing their relative sizes." }],
          },
          { kind: "definition", term: "Equivalent ratios", meaning: "Ratios that represent the same comparison, found by multiplying or dividing every part by the same number, e.g. 2:3 is equivalent to 4:6." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "To share an amount in a given ratio, first add the parts of the ratio together to find the total number of parts, then divide the amount by that total to find the value of one part, and finally multiply by each original number to find each individual share.",
          },
          { kind: "formula", expression: "Share $600 in the ratio 2:3:5.  Total parts = 10.  One part = $60.  Shares: $120, $180, $300", caption: "Add the parts, divide the total, multiply back out" },
        ],
        checkpoint: { type: "blank", q: "Share $840 in the ratio 3:4. What is the smaller share? ____", answer: "360", hint: "Total parts = 7, so one part = $120. Smaller share is 3 parts" },
      },
    ],
  },
  {
    heading: "Rates and speed",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A rate compares two quantities measured in different units — kilometres per hour, dollars per kilogram, words per minute. Speed is the most heavily examined rate at O-Level, linking distance, time, and speed in a single, unavoidable relationship you must be able to rearrange instantly.",
            spans: [{ text: "rate", type: "term", meaning: "A comparison between two quantities measured in different units, e.g. km/h or $/kg." }],
          },
          { kind: "formula", expression: "Speed = Distance ÷ Time", caption: "The base relationship — every other version rearranges from this one" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Rearranged, the same relationship gives Distance = Speed × Time, and Time = Distance ÷ Speed. Rather than memorising three separate formulas, memorise the one and rearrange it under exam pressure — this is more reliable than trying to recall which of three versions applies.",
          },
          {
            kind: "graph",
            caption: "Distance-time graph: constant speed of 60 km/h",
            fn: (x) => 60 * x,
            domain: [0, 3],
            color: "signal",
          },
        ],
        checkpoint: { type: "slider", q: "A car travels 180 km in 3 hours at constant speed. What is its speed in km/h?", min: 0, max: 100, step: 5, answer: 60, tolerance: 0, unit: " km/h" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "On a distance-time graph, the gradient (slope) of the line at any point IS the speed at that moment — a steeper line means faster travel, a flat horizontal section means the object has stopped, and a line sloping back toward the time axis means the object is returning to its starting point.",
            spans: [{ text: "gradient", type: "term", meaning: "On a distance-time graph, the steepness of the line, calculated as change in distance divided by change in time — numerically equal to speed." }],
          },
          { kind: "link", label: "Distance-time and speed-time graphs — Revision.co.zw", url: "https://revision.co.zw" },
        ],
        checkpoint: { type: "choice", q: "On a distance-time graph, a horizontal (flat) section means the object is:", options: ["Moving very fast", "Stopped", "Moving backward", "Accelerating"], answer: 1 },
      },
    ],
  },
  {
    heading: "Direct and inverse proportion",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Two quantities are in direct proportion when one increases as the other increases, at a constant rate — doubling one doubles the other. Two quantities are in inverse proportion when one increases as the other decreases — doubling one HALVES the other. Recognising which type a word problem describes is the essential first step.",
            spans: [
              { text: "direct proportion", type: "term", meaning: "y = kx for some constant k — as x increases, y increases at the same constant rate." },
              { text: "inverse proportion", type: "term", meaning: "y = k/x for some constant k — as x increases, y decreases, with their product always constant." },
            ],
          },
          { kind: "definition", term: "Constant of proportionality", meaning: "The fixed number k linking two directly or inversely proportional quantities, found from one known pair of values before predicting others." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "If 5 identical books cost $40, and books are directly proportional to cost, then one book costs $8 (dividing), so 8 books cost $64 (multiplying back up). This 'unitary method' — find the value of ONE unit first — solves almost every direct proportion problem cleanly.",
          },
          { kind: "formula", expression: "5 books = $40  →  1 book = $8  →  8 books = $64", caption: "The unitary method: divide down to one unit, then multiply back up" },
        ],
        checkpoint: { type: "blank", q: "If 6 workers can build a wall in 40 days, and this is an inverse proportion problem, how many days would 8 workers take? ____", answer: "30", hint: "More workers means fewer days — the product (workers × days) stays constant at 240" },
      },
    ],
  },
  {
    heading: "Percentages, profit, loss and simple interest",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Financial mathematics questions dominate the real-world section of O-Level papers, and nearly all of them reduce to percentages applied to money. Profit and loss are always calculated as a percentage of the ORIGINAL cost price, never the selling price — a frequent and costly error.",
            spans: [{ text: "cost price", type: "term", meaning: "The original price paid for an item, before any profit or loss is applied — always the base for percentage profit/loss calculations." }],
          },
          { kind: "formula", expression: "Percentage profit = (Profit ÷ Cost Price) × 100%", caption: "Always divide by cost price, not selling price" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Simple interest grows by the same fixed amount every year, calculated only on the original principal — unlike compound interest, which recalculates on the growing balance each year. ZIMSEC O-Level focuses primarily on simple interest, using a formula worth committing to memory exactly.",
            spans: [{ text: "simple interest", type: "term", meaning: "Interest calculated only on the original principal amount, and identical every year the money is invested or borrowed." }],
          },
          { kind: "formula", expression: "I = (P × R × T) / 100", caption: "Principal × Rate (%) × Time (years), divided by 100" },
        ],
        checkpoint: { type: "slider", q: "Find the simple interest on $500 invested at 6% per year for 4 years. I = P×R×T/100", min: 0, max: 200, step: 5, answer: 120, tolerance: 0, unit: " $" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "A common exam format gives a cost price and a selling price and asks for the percentage profit or loss. Work out the actual profit (or loss) in dollars first — selling price minus cost price — then convert that dollar figure into a percentage of the cost price.",
          },
          { kind: "link", label: "Profit, loss and simple interest practice — Revision.co.zw", url: "https://revision.co.zw" },
        ],
        checkpoint: { type: "blank", q: "An item bought for $80 is sold for $92. What is the percentage profit? ____ %", answer: "15", hint: "Profit = $12. Percentage = (12÷80)×100" },
      },
    ],
  },
  {
    heading: "Compound measures — density and population density",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A compound measure combines two different quantities into one rate, exactly like speed combined distance and time. Density is the compound measure linking mass and volume, and it tells you how tightly packed the material inside an object is — a crucial idea in both physics and everyday material science.",
            spans: [{ text: "density", type: "term", meaning: "Mass per unit volume, usually measured in g/cm³ or kg/m³, showing how tightly packed the material of an object is." }],
          },
          { kind: "formula", expression: "Density = Mass ÷ Volume", caption: "Rearranges to Mass = Density × Volume, and Volume = Mass ÷ Density" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Just like the speed formula earlier in this lesson, memorise ONE version of the density relationship and rearrange it as needed, rather than three separate formulas. A metal block with a high density packs more mass into the same volume than a block of a lighter material the same size.",
          },
          { kind: "formula", expression: "A block has mass 270 g and volume 30 cm³.  Density = 270 ÷ 30 = 9 g/cm³", caption: "This density (9 g/cm³) is close to that of copper" },
        ],
        checkpoint: { type: "blank", q: "A stone has mass 150 g and volume 60 cm³. What is its density? ____ g/cm³", answer: "2.5", hint: "Density = Mass ÷ Volume = 150 ÷ 60" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Population density is a second, closely related compound measure, linking number of people to land area rather than mass to volume — used constantly in Geography-adjacent Maths questions about Zimbabwe and other countries, comparing how crowded different regions are.",
            spans: [{ text: "population density", type: "term", meaning: "Number of people per unit area of land, usually given as people per km²." }],
          },
          { kind: "formula", expression: "Population density = Total population ÷ Land area", caption: "Same structural idea as density, applied to people instead of mass" },
        ],
        checkpoint: { type: "slider", q: "A district has a population of 240 000 people and a land area of 800 km². What is the population density?", min: 0, max: 500, step: 10, answer: 300, tolerance: 0, unit: " people/km²" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 5 — GEOMETRY: ANGLES, POLYGONS & CIRCLE THEOREMS            */
/* ================================================================== */

const GEOMETRY_ANGLES_CIRCLES_SECTIONS: LessonSection[] = [
  {
    heading: "Angle facts on straight lines and around points",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Geometry at O-Level rewards a small set of memorised facts applied carefully to a diagram, rather than raw calculation. The two most basic facts anchor almost everything else: angles on a straight line add up to 180°, and angles around a single point add up to 360°.",
            spans: [
              { text: "angles on a straight line", type: "term", meaning: "Any angles that sit together along a straight line always sum to exactly 180°." },
              { text: "angles around a point", type: "term", meaning: "All the angles meeting at a single point, going all the way around, sum to exactly 360°." },
            ],
          },
          { kind: "definition", term: "Vertically opposite angles", meaning: "The pair of equal angles formed opposite each other when two straight lines cross." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "When two straight lines cross, they form two pairs of vertically opposite angles, which are always equal to each other. Combined with the straight-line fact, this means that once you know just ONE of the four angles at a crossing point, you can find all four.",
          },
          {
            kind: "diagram",
            caption: "Two straight lines crossing, forming four angles",
            nodes: [
              { x: 200, y: 60, label: "a" },
              { x: 280, y: 100, label: "b" },
              { x: 200, y: 140, label: "a" },
              { x: 120, y: 100, label: "b" },
            ],
            edges: [[0, 2], [1, 3]],
          },
        ],
        checkpoint: { type: "blank", q: "Two straight lines cross. One angle formed is 65°. What is its vertically opposite angle? ____ °", answer: "65", hint: "Vertically opposite angles are always equal" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Parallel lines cut by a transversal (a line crossing both) create two further important angle pairs. Corresponding angles (in matching positions at each crossing) are equal, and alternate angles (on opposite sides of the transversal, between the parallel lines) are also equal.",
            spans: [
              { text: "corresponding angles", type: "term", meaning: "Angles in matching positions where a transversal crosses two parallel lines — always equal." },
              { text: "alternate angles", type: "term", meaning: "Angles on opposite sides of the transversal, between two parallel lines, forming a Z-shape — always equal." },
            ],
          },
          { kind: "formula", expression: "Co-interior angles: a + b = 180°", caption: "Same-side interior angles between parallel lines are supplementary, not equal" },
        ],
        checkpoint: { type: "choice", q: "Two parallel lines are cut by a transversal. One angle is 70°. Its co-interior (same-side interior) angle is:", options: ["70°", "110°", "180°", "20°"], answer: 1 },
      },
    ],
  },
  {
    heading: "Angles in triangles and polygons",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "The angles inside any triangle always sum to exactly 180°, regardless of the triangle's shape or size — this single fact, combined with recognising isosceles and equilateral triangles, solves the overwhelming majority of triangle-angle problems at O-Level.",
            spans: [{ text: "isosceles triangle", type: "term", meaning: "A triangle with two equal sides and, as a direct consequence, two equal base angles." }],
          },
          { kind: "definition", term: "Exterior angle of a triangle", meaning: "The angle formed outside the triangle when one side is extended; it equals the sum of the two interior opposite angles." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "For any polygon with n sides, the sum of interior angles follows a formula derived by splitting the polygon into triangles from one vertex — a pentagon splits into 3 triangles, a hexagon into 4, and in general an n-sided polygon splits into (n − 2) triangles.",
          },
          { kind: "formula", expression: "Sum of interior angles = (n − 2) × 180°", caption: "n is the number of sides of the polygon" },
        ],
        checkpoint: { type: "blank", q: "What is the sum of interior angles of a hexagon (6 sides)? ____ °", answer: "720", hint: "(6−2) × 180" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "For a regular polygon (all sides and angles equal), dividing the interior angle sum by the number of sides gives the size of each individual interior angle. The exterior angles of ANY convex polygon, meanwhile, always sum to exactly 360° regardless of how many sides it has.",
            spans: [{ text: "regular polygon", type: "term", meaning: "A polygon with all sides equal in length and all interior angles equal in size." }],
          },
          { kind: "formula", expression: "Exterior angle of a regular polygon = 360° ÷ n", caption: "Each exterior angle of a regular n-sided polygon" },
        ],
        checkpoint: { type: "slider", q: "What is the size of each interior angle of a regular hexagon? (720° ÷ 6)", min: 0, max: 180, step: 10, answer: 120, tolerance: 0, unit: "°" },
      },
    ],
  },
  {
    heading: "Circle theorems I — angles at the centre and in semicircles",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Circle theorems are a dedicated topic within O-Level Geometry, testing angle relationships specific to circles. The first and most powerful: the angle at the centre of a circle is always exactly TWICE the angle at the circumference, when both angles are subtended by (stand on) the same arc.",
            spans: [{ text: "subtended", type: "term", meaning: "An angle is 'subtended' by an arc or chord when its two arms reach out to the two endpoints of that arc or chord." }],
          },
          { kind: "definition", term: "Angle at the centre theorem", meaning: "The angle subtended at the centre of a circle by an arc is exactly double the angle subtended at the circumference by the same arc." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "A direct and very useful special case follows: the angle in a semicircle is always exactly 90°. This happens because the 'centre angle' in this case is a straight line (180°, since the diameter passes through the centre), so the circumference angle must be half of that — 90°.",
          },
          {
            kind: "diagram",
            caption: "Angle in a semicircle is always 90°",
            nodes: [
              { x: 90, y: 130, label: "A" },
              { x: 310, y: 130, label: "B (diameter)" },
              { x: 200, y: 60, label: "C — 90° here" },
            ],
            edges: [[0, 2], [1, 2], [0, 1]],
          },
        ],
        checkpoint: { type: "choice", q: "AB is a diameter of a circle, and C is any point on the circumference. What is angle ACB?", options: ["45°", "60°", "90°", "It depends on where C is"], answer: 2 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "A related theorem states that angles subtended by the same arc, from the same side of it, at the circumference, are always equal to each other — often called 'angles in the same segment'. Combined with the centre-angle theorem, this covers most standard circle-angle exam questions.",
            spans: [{ text: "angles in the same segment", type: "term", meaning: "Angles subtended at the circumference by the same arc, from points on the same side of the arc, are always equal to one another." }],
          },
          { kind: "link", label: "Circle theorems reference and diagrams — Revision.co.zw", url: "https://revision.co.zw" },
        ],
        checkpoint: { type: "blank", q: "The angle at the centre of a circle is 100°, subtended by the same arc as an angle at the circumference. What is the circumference angle? ____ °", answer: "50", hint: "Centre angle is always double the circumference angle" },
      },
    ],
  },
  {
    heading: "Circle theorems II — cyclic quadrilaterals and tangents",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A cyclic quadrilateral is a four-sided shape with all four vertices lying on the same circle. Its defining theorem: opposite angles in a cyclic quadrilateral always add up to 180° — they are supplementary. This gives you an immediate route to any missing angle once three are known.",
            spans: [{ text: "cyclic quadrilateral", type: "term", meaning: "A quadrilateral whose four vertices all lie on a single circle." }],
          },
          { kind: "formula", expression: "In cyclic quadrilateral ABCD: angle A + angle C = 180°,  angle B + angle D = 180°", caption: "Opposite angles are always supplementary" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "A tangent to a circle touches the circle at exactly one point and is always perpendicular (at 90°) to the radius drawn to that point of contact. This single fact solves many tangent problems immediately, since a right angle appears wherever a tangent meets a radius.",
            spans: [{ text: "tangent", type: "term", meaning: "A straight line that touches a circle at exactly one point, always perpendicular to the radius at that point." }],
          },
          { kind: "formula", expression: "Tangent ⊥ Radius, at the point of contact", caption: "A 90° angle is guaranteed wherever a tangent touches the circle" },
        ],
        checkpoint: { type: "choice", q: "A cyclic quadrilateral has angle A = 110°. What is angle C (opposite A)?", options: ["70°", "90°", "110°", "180°"], answer: 0 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "One further tangent fact frequently tested: two tangents drawn from the same external point to a circle are always equal in length, and the line joining that external point to the centre bisects the angle between the two tangents. This creates a pair of congruent right-angled triangles you can use directly.",
          },
        ],
        checkpoint: { type: "blank", q: "Two tangents are drawn from an external point P to a circle, touching at A and B. If PA = 8 cm, what is the length of PB? ____ cm", answer: "8", hint: "Tangents from the same external point are always equal in length" },
      },
    ],
  },
  {
    heading: "Similar and congruent triangles",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Two shapes are congruent when they are identical in every way — same size, same shape, same angles — one is simply a copy of the other, possibly rotated, reflected, or moved. Two shapes are similar when they have the same shape but different sizes, meaning matching angles are equal and matching sides are all in the same ratio.",
            spans: [
              { text: "congruent", type: "term", meaning: "Two shapes that are identical in size and shape — every corresponding side and angle matches exactly." },
              { text: "similar", type: "term", meaning: "Two shapes with the same shape but different sizes — matching angles are equal, and matching sides share a constant scale factor." },
            ],
          },
          { kind: "definition", term: "Scale factor", meaning: "The constant number you multiply every length on one similar shape by, to get the matching length on the other." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "To prove two triangles are congruent, you don't need all six matching measurements — one of four standard conditions is enough: SSS (all three sides match), SAS (two sides and the angle between them match), ASA (two angles and the side between them match), or RHS (right angle, hypotenuse, and one other side match).",
            spans: [{ text: "SSS, SAS, ASA, RHS", type: "term", meaning: "The four standard sets of minimum information that guarantee two triangles are congruent." }],
          },
          { kind: "formula", expression: "SSS · SAS · ASA · RHS", caption: "Any one of these four conditions is sufficient proof of congruency" },
        ],
        checkpoint: { type: "choice", q: "Two right-angled triangles have equal hypotenuses and one equal other side. Which congruency condition applies?", options: ["SSS", "SAS", "ASA", "RHS"], answer: 3 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "For similar triangles, once you've confirmed two matching angles are equal (which automatically makes the third pair equal too, since angles in a triangle sum to 180°), every pair of corresponding sides shares the same scale factor, which lets you find any missing length by proportion.",
          },
          { kind: "formula", expression: "If scale factor = 2, then AREA scale factor = 2² = 4, and VOLUME scale factor = 2³ = 8", caption: "Length, area, and volume scale differently — a critical distinction in similarity problems" },
        ],
        checkpoint: { type: "blank", q: "Two similar triangles have a length scale factor of 3. What is the AREA scale factor? ____", answer: "9", hint: "Area scale factor = (length scale factor)²" },
      },
      {
        blocks: [
          { kind: "link", label: "Similarity and congruency practice — Revision.co.zw", url: "https://revision.co.zw" },
        ],
        checkpoint: { type: "slider", q: "Two similar shapes have a length scale factor of 4. A shape's volume in the smaller version is 5 cm³. What is the volume of the larger similar shape? (5 × 4³)", min: 0, max: 400, step: 5, answer: 320, tolerance: 0, unit: " cm³" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 6 — MENSURATION: PERIMETER, AREA & VOLUME                   */
/* ================================================================== */

const MENSURATION_SECTIONS: LessonSection[] = [
  {
    heading: "Perimeter and area of common 2D shapes",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Mensuration is the branch of mathematics concerned with measuring lengths, areas, and volumes of shapes and solids. Perimeter is the total distance around the outside edge of a shape, measured in the same length units throughout (cm, m, km). Area measures the surface enclosed, always in SQUARED units (cm², m²).",
            spans: [
              { text: "perimeter", type: "term", meaning: "The total distance around the boundary of a two-dimensional shape." },
              { text: "area", type: "term", meaning: "The amount of surface enclosed within a two-dimensional shape, measured in squared units." },
            ],
          },
          { kind: "definition", term: "Composite shape", meaning: "A shape built from two or more simpler shapes joined together, whose area is found by adding or subtracting the areas of its simpler parts." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The rectangle and triangle area formulas anchor almost every other 2D area calculation, since most composite shapes can be broken down into rectangles and triangles. A parallelogram's area formula is identical in structure to a rectangle's — base times perpendicular height.",
          },
          { kind: "formula", expression: "Rectangle: A = l × w        Triangle: A = ½ × b × h        Parallelogram: A = b × h", caption: "Three foundational area formulas" },
        ],
        checkpoint: { type: "blank", q: "A triangle has base 12 cm and perpendicular height 8 cm. What is its area? ____ cm²", answer: "48", hint: "A = ½ × 12 × 8" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "A trapezium (a quadrilateral with exactly one pair of parallel sides) has its own dedicated formula, averaging the two parallel sides before multiplying by the perpendicular height between them. This formula appears often enough on O-Level papers that it deserves to be memorised directly rather than derived each time.",
            spans: [{ text: "trapezium", type: "term", meaning: "A quadrilateral with exactly one pair of parallel sides, often called a trapezoid in some countries." }],
          },
          { kind: "formula", expression: "Trapezium: A = ½ × (a + b) × h", caption: "a and b are the two parallel sides, h is the perpendicular distance between them" },
        ],
        checkpoint: { type: "slider", q: "A trapezium has parallel sides of 10 cm and 14 cm, with a perpendicular height of 6 cm. What is its area?", min: 0, max: 100, step: 1, answer: 72, tolerance: 0, unit: " cm²" },
      },
    ],
  },
  {
    heading: "Circles — circumference and area",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Every circle calculation traces back to just two formulas, both built on the constant π (pi), which links a circle's diameter to its circumference in a ratio that never changes: approximately 3.14159, usually rounded to 3.14 or used as the π button on a calculator.",
            spans: [{ text: "π (pi)", type: "term", meaning: "The constant ratio of a circle's circumference to its diameter, approximately 3.14159, the same for every circle regardless of size." }],
          },
          { kind: "formula", expression: "Circumference = πd = 2πr        Area = πr²", caption: "d is diameter, r is radius (d = 2r)" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "A frequent exam trap swaps radius and diameter — always check which one the question actually gives you. If a question states 'diameter 14 cm', the radius used inside the area formula must be halved to 7 cm before squaring, or the answer will be four times too large.",
          },
          { kind: "formula", expression: "Diameter 14 cm  →  radius 7 cm  →  Area = π × 7² ≈ 154 cm²", caption: "Halving diameter to radius before squaring" },
        ],
        checkpoint: { type: "blank", q: "A circle has radius 5 cm. Using π ≈ 3.14, what is its area? ____ cm² (to 1 decimal place)", answer: "78.5", hint: "Area = π × 5² = π × 25" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "An arc is a portion of a circle's circumference, and a sector is the pie-slice-shaped region enclosed between two radii and an arc. Both scale down from the full circle formulas in direct proportion to the angle at the centre, out of the full 360°.",
            spans: [
              { text: "arc", type: "term", meaning: "A portion of the circumference of a circle, between two points on the circle." },
              { text: "sector", type: "term", meaning: "The pie-slice region of a circle enclosed by two radii and the arc between them." },
            ],
          },
          { kind: "formula", expression: "Arc length = (θ/360) × 2πr        Sector area = (θ/360) × πr²", caption: "θ is the angle at the centre, in degrees" },
        ],
        checkpoint: { type: "choice", q: "A sector has a central angle of 90° in a circle of radius 8 cm. What fraction of the full circle's area does it represent?", options: ["1/2", "1/4", "1/8", "1/3"], answer: 1 },
      },
    ],
  },
  {
    heading: "Volume and surface area of 3D solids",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Volume measures the space enclosed inside a three-dimensional solid, always in CUBED units (cm³, m³). Surface area measures the total area of every face on the outside of the solid, added together — still in squared units, since it's fundamentally a 2D measurement wrapped around a 3D shape.",
            spans: [{ text: "volume", type: "term", meaning: "The amount of three-dimensional space enclosed inside a solid, measured in cubic units." }],
          },
          { kind: "definition", term: "Prism", meaning: "A solid with a constant cross-section along its entire length — a cube, cuboid, and cylinder are all prisms." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "For any prism, volume is found by a single elegant idea: multiply the area of the constant cross-section by the length (or height) of the prism. This one relationship handles cuboids, triangular prisms, and cylinders identically — only the cross-section formula changes.",
          },
          { kind: "formula", expression: "Volume of any prism = Cross-sectional area × Length", caption: "The universal prism-volume relationship" },
        ],
        checkpoint: { type: "blank", q: "A cylinder has a circular cross-section of area 50 cm² and a length (height) of 10 cm. What is its volume? ____ cm³", answer: "500", hint: "Volume = cross-sectional area × length" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "A cylinder's volume applies the prism idea directly, using πr² as the circular cross-sectional area. Its curved surface area unrolls (imagine peeling the label off a tin) into a rectangle whose width equals the circle's circumference and whose height equals the cylinder's height.",
          },
          { kind: "formula", expression: "Cylinder volume = πr²h        Curved surface area = 2πrh", caption: "r is the radius of the circular end, h is the cylinder's height" },
        ],
        checkpoint: { type: "slider", q: "A cylinder has radius 3 cm and height 10 cm. Using π ≈ 3.14, what is its volume to the nearest whole number?", min: 0, max: 400, step: 1, answer: 283, tolerance: 3, unit: " cm³" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Cones and spheres carry their own distinct formulas, both worth memorising directly rather than derived, since they don't follow the simple prism pattern. Pyramids follow a similar one-third rule to cones, using base area in place of πr².",
          },
          { kind: "formula", expression: "Cone volume = (1/3)πr²h        Sphere volume = (4/3)πr³", caption: "Both formulas must be memorised — they don't derive from the prism rule" },
        ],
        checkpoint: { type: "choice", q: "A sphere and a cylinder have the same radius. Which formula uses a factor of 4/3?", options: ["Cylinder volume", "Sphere volume", "Cone volume", "None of them"], answer: 1 },
      },
      {
        blocks: [
          { kind: "link", label: "Volume and surface area worked examples — Revision.co.zw", url: "https://revision.co.zw" },
        ],
        checkpoint: { type: "blank", q: "A cone has radius 6 cm and height 10 cm. Using π ≈ 3.14, calculate its volume to the nearest whole number. ____ cm³", answer: "377", hint: "Volume = (1/3) × 3.14 × 6² × 10 = (1/3) × 3.14 × 36 × 10" },
      },
    ],
  },
  {
    heading: "Unit conversion and composite solids",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A frequently tested trap involves converting between units of length, area, and volume — and the conversion factor is NOT the same for all three, because area involves squaring and volume involves cubing the linear conversion factor. Converting 1 metre to 100 centimetres is straightforward, but converting 1 m² to cm² is not simply ×100.",
            spans: [{ text: "conversion factor", type: "term", meaning: "The multiplier used to change a measurement from one unit to another, e.g. 100 to convert metres to centimetres." }],
          },
          { kind: "definition", term: "Squaring/cubing rule", meaning: "If the linear conversion factor is k, the area conversion factor is k², and the volume conversion factor is k³." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Since 1 m = 100 cm, converting area requires squaring that factor: 1 m² = 100² cm² = 10 000 cm². Converting volume requires cubing it: 1 m³ = 100³ cm³ = 1 000 000 cm³. Forgetting to square or cube the conversion factor is one of the most common lost-mark mistakes on mensuration papers.",
          },
          { kind: "formula", expression: "1 m = 100 cm     1 m² = 10 000 cm²     1 m³ = 1 000 000 cm³", caption: "Linear ×100, area ×100², volume ×100³" },
        ],
        checkpoint: { type: "blank", q: "Convert 3 m² into cm². ____ cm²", answer: "30000", hint: "3 × 10 000, since 1 m² = 10 000 cm²" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Composite solids are built by joining two or more simple solids together — a common exam shape is a cylinder topped with a cone, or a cuboid with a pyramid roof. The rule is always the same: find the volume of each individual simple solid separately, then add them together for the total.",
            spans: [{ text: "composite solid", type: "term", meaning: "A 3D shape built by joining two or more simple solids, whose total volume is found by adding (or sometimes subtracting) the volumes of its parts." }],
          },
          {
            kind: "diagram",
            caption: "A composite solid: cylinder with a cone on top",
            nodes: [
              { x: 200, y: 160, label: "Cylinder" },
              { x: 200, y: 70, label: "Cone" },
            ],
            edges: [[0, 1]],
          },
        ],
        checkpoint: { type: "choice", q: "A composite solid is a cylinder with a hemisphere removed from its top. To find its volume, you should:", options: ["Add the two volumes", "Subtract the hemisphere volume from the cylinder volume", "Multiply the two volumes", "Divide the cylinder by the hemisphere"], answer: 1 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Surface area of a composite solid needs even more care than volume, because the faces where the two solids JOIN are hidden inside the shape and must be excluded from the total — only the OUTSIDE, visible surface counts. Sketching the solid and marking each visible face before calculating prevents this common error.",
          },
          { kind: "link", label: "Composite solids and unit conversion practice — Revision.co.zw", url: "https://revision.co.zw" },
        ],
        checkpoint: { type: "slider", q: "A cuboid measures 2 m by 3 m. Convert this area to cm² (2×3=6 m², then ×10 000).", min: 0, max: 100000, step: 1000, answer: 60000, tolerance: 0, unit: " cm²" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 7 — TRIGONOMETRY OF RIGHT-ANGLED TRIANGLES                  */
/* ================================================================== */

const TRIGONOMETRY_RIGHT_TRIANGLES_SECTIONS: LessonSection[] = [
  {
    heading: "Pythagoras' theorem",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Pythagoras' theorem describes a fixed relationship between the three sides of any right-angled triangle, and it works in ONLY right-angled triangles — checking for the right angle before applying it is essential. The longest side, always opposite the right angle, is called the hypotenuse.",
            spans: [{ text: "hypotenuse", type: "term", meaning: "The longest side of a right-angled triangle, always found directly opposite the 90° angle." }],
          },
          { kind: "formula", expression: "a² + b² = c²", caption: "c is always the hypotenuse; a and b are the two shorter sides" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "To find the hypotenuse, square both shorter sides, add the results, then take the square root. To find a shorter side instead, square the hypotenuse and the OTHER known short side, subtract, then take the square root — the operation flips from addition to subtraction.",
          },
          { kind: "formula", expression: "Hypotenuse: c = √(a² + b²)        Shorter side: a = √(c² − b²)", caption: "Addition to find the hypotenuse; subtraction to find a shorter side" },
        ],
        checkpoint: { type: "blank", q: "A right-angled triangle has shorter sides 6 cm and 8 cm. What is the hypotenuse? ____ cm", answer: "10", hint: "√(6² + 8²) = √(36+64) = √100" },
      },
    ],
  },
  {
    heading: "Sine, cosine and tangent",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Trigonometric ratios link an angle inside a right-angled triangle to the ratio between two of its sides. Every side is named relative to the angle you're currently working with: the hypotenuse is always the longest side, the opposite side is across from the angle, and the adjacent side is next to the angle (but is not the hypotenuse).",
            spans: [
              { text: "opposite", type: "term", meaning: "The side of a right-angled triangle directly across from the angle currently being used." },
              { text: "adjacent", type: "term", meaning: "The side of a right-angled triangle next to the angle currently being used, excluding the hypotenuse." },
            ],
          },
          { kind: "definition", term: "SOH-CAH-TOA", meaning: "A memory aid: Sine = Opposite/Hypotenuse, Cosine = Adjacent/Hypotenuse, Tangent = Opposite/Adjacent." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "SOH-CAH-TOA gives you three ratios, and choosing the right one depends entirely on which two sides the question involves — one of them will be unknown (what you're solving for), and you need one more known side plus the angle to proceed.",
          },
          { kind: "formula", expression: "sin θ = Opp/Hyp        cos θ = Adj/Hyp        tan θ = Opp/Adj", caption: "Three ratios, chosen by which two sides are in play" },
        ],
        checkpoint: { type: "choice", q: "A right-angled triangle has a 30° angle. You know the hypotenuse and want to find the side OPPOSITE the 30° angle. Which ratio do you use?", options: ["Sine", "Cosine", "Tangent", "Pythagoras only"], answer: 0 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "To find a missing SIDE, rearrange the chosen ratio to make that side the subject, then substitute the known angle and side using a calculator. To find a missing ANGLE instead, you need the inverse trig functions (sin⁻¹, cos⁻¹, tan⁻¹), applied once the ratio of the two known sides is calculated.",
          },
          { kind: "formula", expression: "sin(30°) = x / 12  →  x = 12 × sin(30°) = 6", caption: "Rearranged to solve for a missing opposite side" },
        ],
        checkpoint: { type: "slider", q: "A right-angled triangle has hypotenuse 20 cm and an angle of 30°. Find the side opposite that angle: x = 20 × sin(30°)", min: 0, max: 20, step: 1, answer: 10, tolerance: 0.5, unit: " cm" },
      },
    ],
  },
  {
    heading: "Finding a missing angle",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "When both a known side and the side you need are already given, but the angle itself is unknown, you calculate the ratio of the two known sides first, and THEN apply the inverse trig function to undo the sine, cosine, or tangent and recover the angle.",
            spans: [{ text: "inverse trig function", type: "term", meaning: "sin⁻¹, cos⁻¹, or tan⁻¹ — the operation that reverses a trig ratio to recover the original angle." }],
          },
          { kind: "formula", expression: "tan θ = Opp/Adj = 8/6  →  θ = tan⁻¹(8/6) ≈ 53.1°", caption: "Ratio first, then the inverse function recovers the angle" },
        ],
        checkpoint: { type: "blank", q: "A right-angled triangle has opposite side 5 cm and adjacent side 12 cm. Find the angle: θ = tan⁻¹(5/12). Give your answer to the nearest whole degree. ____ °", answer: "23", hint: "tan⁻¹(5/12) ≈ 22.6°, which rounds to 23°" },
      },
      {
        blocks: [
          {
            kind: "graph", caption: "y = sin(x) for x from 0° to 90° (in radians, 0 to 1.57)", fn: (x) => Math.sin(x), domain: [0, 1.57], color: "gold",
          },
          {
            kind: "text",
            body: "Notice sine climbs steadily from 0 at a 0° angle up to 1 at a 90° angle — this is why the sine ratio is only ever between 0 and 1 for angles in a right-angled triangle, and why a calculated sine value greater than 1 always signals an arithmetic mistake, never a valid answer.",
          },
        ],
        checkpoint: { type: "choice", q: "Which of these could NEVER be a valid value for sin(θ) in a right-angled triangle?", options: ["0.5", "0.87", "1.3", "0.1"], answer: 2 },
      },
    ],
  },
  {
    heading: "Angles of elevation, depression and bearings",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Real-world trigonometry problems dress up SOH-CAH-TOA in practical language. The angle of elevation is measured UPWARD from the horizontal to an object above (like a bird looking up at a plane); the angle of depression is measured DOWNWARD from the horizontal to an object below (like a plane's pilot looking down at a bird).",
            spans: [
              { text: "angle of elevation", type: "term", meaning: "The angle measured upward from the horizontal line of sight to an object above the observer." },
              { text: "angle of depression", type: "term", meaning: "The angle measured downward from the horizontal line of sight to an object below the observer." },
            ],
          },
          { kind: "definition", term: "Alternate angle relationship", meaning: "The angle of elevation from point A to point B always equals the angle of depression from point B to point A, since both are alternate angles on the same transversal between two parallel horizontal lines." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Bearings measure direction as a clockwise angle from North, always written using exactly three digits (so 45° becomes 045°). A bearing of 090° is due East, 180° is due South, and 270° is due West — sketching a quick diagram with North marked first prevents almost every bearings mistake.",
            spans: [{ text: "bearing", type: "term", meaning: "A direction measured clockwise from North, expressed as a three-digit angle between 000° and 360°." }],
          },
          { kind: "link", label: "Bearings and elevation/depression practice — Revision.co.zw", url: "https://revision.co.zw" },
        ],
        checkpoint: { type: "blank", q: "A ship sails on a bearing of 060° from a port. What compass direction is this closest to? Type: North, East, South, or West", answer: "East", hint: "060° is between 000° (North) and 090° (East), closer to East" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "A classic elevation problem: from a point 40 m from the base of a tower, the angle of elevation to the top is 35°. Since we know the adjacent side (40 m) and want the opposite side (tower height), tangent is the correct ratio: height = 40 × tan(35°).",
          },
        ],
        checkpoint: { type: "slider", q: "From 50 m away, the angle of elevation to the top of a building is 40°. Find the building's height: h = 50 × tan(40°). Round to the nearest metre.", min: 0, max: 60, step: 1, answer: 42, tolerance: 2, unit: " m" },
      },
    ],
  },
  {
    heading: "The sine rule and cosine rule",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "SOH-CAH-TOA only works inside right-angled triangles. For any OTHER triangle — one with no 90° angle at all — two further rules take over: the sine rule and the cosine rule, both linking sides and angles without needing a right angle anywhere in the shape.",
            spans: [{ text: "sine rule", type: "term", meaning: "A relationship valid in any triangle, linking each side to the sine of its opposite angle." }],
          },
          { kind: "formula", expression: "a/sin A = b/sin B = c/sin C", caption: "Each side divided by the sine of its OPPOSITE angle gives the same value throughout the triangle" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The sine rule is used whenever you know a matching angle-side PAIR (an angle and the side directly opposite it) plus one more piece of information — either another angle, or another side. You set two of the three equal fractions and solve for whichever unknown you need.",
          },
          { kind: "formula", expression: "a/sin(40°) = 12/sin(65°)  →  a = 12 × sin(40°)/sin(65°) ≈ 8.5", caption: "Cross-multiplying the sine rule to solve for a missing side" },
        ],
        checkpoint: { type: "choice", q: "The sine rule is most useful when you know:", options: ["Three sides only", "An angle-side pair, plus one more side or angle", "Two sides and the angle between them only", "Nothing about the triangle"], answer: 1 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The cosine rule instead handles triangles where you know either all three sides, or two sides and the INCLUDED angle between them (not opposite it) — situations the sine rule cannot solve directly, since no complete angle-side pair is available.",
            spans: [{ text: "cosine rule", type: "term", meaning: "A relationship valid in any triangle, generalising Pythagoras' theorem to include a cosine term for triangles without a right angle." }],
          },
          { kind: "formula", expression: "a² = b² + c² − 2bc·cos A", caption: "When angle A = 90°, cos A = 0 and this reduces to Pythagoras' theorem exactly" },
        ],
        checkpoint: { type: "blank", q: "In the cosine rule a² = b² + c² − 2bc·cos A, if angle A is 90°, what does cos A equal, making the formula reduce to Pythagoras? ____", answer: "0", hint: "cos(90°) = 0, removing the last term entirely" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "To find a missing ANGLE using the cosine rule when all three sides are known, rearrange the formula to isolate cos A, calculate that value, then apply cos⁻¹ to recover the angle itself — the same inverse-function idea used throughout trigonometry.",
          },
          { kind: "formula", expression: "cos A = (b² + c² − a²) / (2bc)", caption: "The rearranged cosine rule, solving for an unknown angle from three known sides" },
        ],
        checkpoint: { type: "choice", q: "You know all three sides of a triangle but no angles. Which rule finds a missing angle?", options: ["Sine rule only", "Cosine rule (rearranged)", "Pythagoras only", "SOH-CAH-TOA directly"], answer: 1 },
      },
      {
        blocks: [
          { kind: "link", label: "Sine rule and cosine rule practice — Revision.co.zw", url: "https://revision.co.zw" },
        ],
        checkpoint: { type: "slider", q: "A triangle has sides b = 7, c = 10, and the included angle A = 60°. Using a² = b² + c² − 2bc·cos(60°), and cos(60°) = 0.5, find a² first: a² = 49 + 100 − 70. What is a² ?", min: 0, max: 150, step: 1, answer: 79, tolerance: 0, unit: "" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 8 — STATISTICS: DATA, AVERAGES & REPRESENTATION             */
/* ================================================================== */

const STATISTICS_SECTIONS: LessonSection[] = [
  {
    heading: "Mean, median and mode",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Statistics is the study of collecting, organising, and interpreting data. Three 'averages' summarise a data set with a single representative number, and each tells you something slightly different — knowing when to use which one matters as much as calculating them correctly.",
            spans: [{ text: "average", type: "term", meaning: "A single value used to represent or summarise a whole set of data — mean, median, and mode are the three main types." }],
          },
          { kind: "definition", term: "Mean", meaning: "The sum of all values divided by the number of values — the most commonly used average, but sensitive to extreme outliers." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The median is the middle value when data is arranged in order from smallest to largest. With an odd number of values, it's the single middle one; with an even number, it's the mean of the two middle values. Unlike the mean, the median ignores extreme outliers entirely.",
            spans: [{ text: "median", type: "term", meaning: "The middle value of a data set arranged in ascending order; unaffected by extreme outliers." }],
          },
          { kind: "formula", expression: "Data: 3, 5, 5, 7, 9, 12, 20  →  Median = 7 (the 4th of 7 values)", caption: "With 7 values, the median is the 4th value once ordered" },
        ],
        checkpoint: { type: "blank", q: "Find the median of: 4, 8, 2, 10, 6. First order them, then find the middle value. ____", answer: "6", hint: "Ordered: 2, 4, 6, 8, 10 — the middle (3rd) value" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The mode is simply the value that appears most often in a data set — the only average that can also apply to non-numerical data, like favourite colours or subjects. A data set can have one mode, more than one mode (bimodal, or multimodal), or no mode at all if every value appears equally often.",
            spans: [{ text: "mode", type: "term", meaning: "The value that occurs most frequently in a data set. There can be one, several, or no mode." }],
          },
          { kind: "link", label: "Mean, median and mode practice — Revision.co.zw", url: "https://revision.co.zw" },
        ],
        checkpoint: { type: "choice", q: "Which average is calculated by adding all values and dividing by how many there are?", options: ["Median", "Mode", "Mean", "Range"], answer: 2 },
      },
    ],
  },
  {
    heading: "Range and grouped frequency tables",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "The range measures spread rather than central tendency — how far apart the data values are — calculated as the highest value minus the lowest. A small range means the data clusters tightly together; a large range means the data is widely scattered.",
            spans: [{ text: "range", type: "term", meaning: "The difference between the highest and lowest values in a data set: Range = Maximum − Minimum." }],
          },
          { kind: "definition", term: "Frequency", meaning: "The number of times a particular value, or a value within a particular class interval, occurs in a data set." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "When raw data is grouped into class intervals (for example, ages 0–9, 10–19, 20–29), you no longer have exact individual values, so calculations use the MID-POINT of each interval as a representative value, multiplied by that interval's frequency to build an estimate of the mean.",
            spans: [{ text: "class interval", type: "term", meaning: "A range of values (e.g. 10–19) into which raw data is grouped for a frequency table, used when there are too many individual values to list separately." }],
          },
          { kind: "formula", expression: "Estimated mean = Σ(midpoint × frequency) ÷ Σ(frequency)", caption: "Σ means 'sum of' — add up every row's product, then divide by total frequency" },
        ],
        checkpoint: { type: "blank", q: "A class interval is 20–29. What is its midpoint? ____", answer: "24.5", hint: "Midpoint = (20 + 29) ÷ 2" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "It's called an ESTIMATED mean for grouped data specifically because the midpoint is only an assumption — you don't actually know where within each interval the true values fall, so the calculated mean is necessarily an approximation rather than an exact figure.",
          },
        ],
        checkpoint: { type: "choice", q: "Why is the mean of grouped data called an 'estimate'?", options: ["Because grouped data is always wrong", "Because midpoints are assumed, not the exact original values", "Because you can't calculate a real mean from a table", "Because frequency tables don't allow means"], answer: 1 },
      },
    ],
  },
  {
    heading: "Representing data — bar charts, pie charts and histograms",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A pie chart divides a full circle (360°) proportionally among categories, based on each category's share of the total. To find any one sector's angle, divide that category's frequency by the total frequency, then multiply by 360°.",
            spans: [{ text: "pie chart", type: "term", meaning: "A circular chart divided into sectors, where each sector's angle is proportional to the frequency of the category it represents." }],
          },
          { kind: "formula", expression: "Sector angle = (Category frequency ÷ Total frequency) × 360°", caption: "Every sector's share of the full circle matches its share of the total data" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "A bar chart uses separated bars of equal width to compare frequencies across distinct, non-continuous categories (like favourite fruit, or class grades A–E) — bar height (or length) is directly proportional to frequency, and the gaps between bars emphasise that categories are distinct.",
          },
          {
            kind: "diagram",
            caption: "A simple bar chart comparing four categories",
            nodes: [
              { x: 90, y: 160, label: "A" },
              { x: 170, y: 120, label: "B" },
              { x: 250, y: 90, label: "C" },
              { x: 330, y: 140, label: "D" },
            ],
            edges: [],
          },
        ],
        checkpoint: { type: "slider", q: "In a survey of 180 people, 45 chose 'Blue' as their favourite colour. What angle (in degrees) would the Blue sector take on a pie chart?", min: 0, max: 180, step: 5, answer: 90, tolerance: 0, unit: "°" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "A histogram looks similar to a bar chart but is fundamentally different: it represents CONTINUOUS data (like height or time) with NO gaps between bars, since the classes flow continuously into one another. For unequal class widths, the vertical axis becomes frequency DENSITY, not raw frequency, to keep bar area (not height) proportional to frequency.",
            spans: [{ text: "frequency density", type: "term", meaning: "Frequency divided by class width — used as the vertical axis of a histogram so that BAR AREA, not height, represents frequency correctly when class widths differ." }],
          },
          { kind: "formula", expression: "Frequency density = Frequency ÷ Class width", caption: "Essential when class widths are unequal, so area still equals frequency" },
        ],
        checkpoint: { type: "choice", q: "What is the key visual difference between a bar chart and a histogram?", options: ["Histograms use colour, bar charts don't", "Histograms have no gaps between bars (continuous data)", "Bar charts can't have a title", "There is no real difference"], answer: 1 },
      },
    ],
  },
  {
    heading: "Probability basics",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Probability measures how likely an event is to happen, expressed as a number from 0 (impossible) to 1 (certain), either as a fraction, decimal, or percentage. The basic formula compares the number of favourable outcomes to the total number of equally likely outcomes.",
            spans: [{ text: "probability", type: "term", meaning: "A measure of how likely an event is to occur, ranging from 0 (impossible) to 1 (certain)." }],
          },
          { kind: "formula", expression: "P(event) = (Number of favourable outcomes) ÷ (Total number of possible outcomes)", caption: "The foundational probability formula, assuming all outcomes are equally likely" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "For two independent events (where one doesn't affect the other, like two separate dice rolls), the probability of BOTH happening is found by MULTIPLYING their individual probabilities together. For mutually exclusive events (which cannot both happen at once, like rolling a 2 AND a 5 on one single die), the probability of EITHER happening is found by ADDING them.",
            spans: [
              { text: "independent events", type: "term", meaning: "Two events where the outcome of one has no effect on the outcome of the other." },
              { text: "mutually exclusive", type: "term", meaning: "Two events that cannot both occur at the same time." },
            ],
          },
          { kind: "formula", expression: "Independent (AND): P(A and B) = P(A) × P(B)        Mutually exclusive (OR): P(A or B) = P(A) + P(B)", caption: "Multiply for AND with independent events; add for OR with mutually exclusive events" },
        ],
        checkpoint: { type: "blank", q: "A fair coin is tossed twice. What is the probability of getting heads both times? Give as a fraction like 1/4", answer: "1/4", hint: "P(H) × P(H) = 1/2 × 1/2" },
      },
      {
        blocks: [
          {
            kind: "link", label: "Probability tree diagrams and practice — Revision.co.zw", url: "https://revision.co.zw",
          },
        ],
        checkpoint: { type: "slider", q: "A bag contains 5 red and 3 blue balls (8 total). What is the probability of picking a red ball, as a decimal to 2 dp?", min: 0, max: 1, step: 0.05, answer: 0.625, tolerance: 0.02, unit: "" },
      },
    ],
  },
  {
    heading: "Scatter diagrams and correlation",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A scatter diagram plots pairs of related data (like height against arm span, or study hours against exam score) as individual points, revealing whether a relationship exists between the two variables at a glance, without any calculation needed first.",
            spans: [{ text: "scatter diagram", type: "term", meaning: "A graph plotting pairs of related data as individual points, used to reveal whether a relationship exists between two variables." }],
          },
          { kind: "definition", term: "Correlation", meaning: "A measure of how strongly two variables are related, and in which direction — positive, negative, or none." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Positive correlation means both variables increase together — points trend upward from left to right. Negative correlation means one variable increases as the other decreases — points trend downward from left to right. No correlation means the points scatter with no visible pattern at all.",
            spans: [
              { text: "positive correlation", type: "term", meaning: "As one variable increases, the other also tends to increase — points trend upward left to right." },
              { text: "negative correlation", type: "term", meaning: "As one variable increases, the other tends to decrease — points trend downward left to right." },
            ],
          },
          {
            kind: "diagram",
            caption: "Positive correlation: points trending upward",
            nodes: [
              { x: 80, y: 170, label: "" }, { x: 140, y: 150, label: "" }, { x: 200, y: 120, label: "" },
              { x: 260, y: 90, label: "" }, { x: 320, y: 60, label: "" },
            ],
            edges: [],
          },
        ],
        checkpoint: { type: "choice", q: "A scatter diagram shows that as ice cream sales increase, umbrella sales decrease. This is:", options: ["Positive correlation", "Negative correlation", "No correlation", "Not measurable"], answer: 1 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "A line of best fit is a single straight line drawn through a scatter diagram, following the general trend of the points as closely as possible, with roughly equal numbers of points above and below it. It should NOT necessarily pass through the origin, and it should NOT be forced to touch every point.",
            spans: [{ text: "line of best fit", type: "term", meaning: "A straight line drawn through a scatter diagram to represent the overall trend, used to estimate values between or beyond the plotted data." }],
          },
          { kind: "formula", expression: "Interpolation: estimating WITHIN the range of plotted data (reliable)", caption: "Reading a value from the line of best fit, between two known data points" },
        ],
        checkpoint: { type: "blank", q: "Estimating a value using the line of best fit, but OUTSIDE the range of the original data, is called extra_____ (fill the missing word: extrapolation)", answer: "polation", hint: "Extra + this word = extrapolation, the opposite of interpolation" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Extrapolation — predicting beyond the range of the actual collected data — is considerably less reliable than interpolation, since there's no guarantee the same trend continues outside the range you actually observed. Exam questions often specifically test whether you recognise this limitation, not just whether you can read the line of best fit.",
          },
          { kind: "link", label: "Scatter diagrams and correlation practice — Revision.co.zw", url: "https://revision.co.zw" },
        ],
        checkpoint: { type: "choice", q: "Why is extrapolation considered less reliable than interpolation?", options: ["It requires a calculator", "It predicts outside the range of actual observed data", "It only works with negative correlation", "It is always mathematically impossible"], answer: 1 },
      },
    ],
  },
];

/* ================================================================== */
/*  ASSEMBLED LESSON ARRAY — ready to splice into LESSONS_BY_SUBJECT    */
/* ================================================================== *
 *
 *  Splice these 8 entries into LESSONS_BY_SUBJECT.math, ahead of the
 *  6 existing entries (Quadratic Equations, Functions & Graphs, ...),
 *  e.g.:
 *
 *    math: [
 *      ...OLEVEL_MATH_LESSONS,
 *      { title: "Quadratic Equations", mins: 12, done: false, sections: QUADRATICS_LESSON_SECTIONS },
 *      { title: "Functions & Graphs", mins: 18, done: false },
 *      ... (remove `active: true` from Quadratic Equations — this pack's
 *          first lesson is now the active one instead)
 *    ],
 *
 *  `mins` estimates below scale with each lesson's actual depth (word
 *  count, number of steps, and number of checkpoints), following the
 *  same rough pacing as the app's existing lessons (10-25 mins).
 * ================================================================== */

export const OLEVEL_MATH_LESSONS: Lesson[] = [
  { title: "Real Numbers & Directed Numbers", mins: 16, done: false, active: true, sections: REAL_NUMBERS_SECTIONS },
  { title: "Sets and Venn Diagrams", mins: 15, done: false, sections: SETS_VENN_DIAGRAMS_SECTIONS },
  { title: "Algebraic Expressions & Equations", mins: 18, done: false, sections: ALGEBRA_EXPRESSIONS_SECTIONS },
  { title: "Ratio, Rate & Financial Maths", mins: 16, done: false, sections: RATIO_FINANCE_SECTIONS },
  { title: "Geometry — Angles & Circle Theorems", mins: 19, done: false, sections: GEOMETRY_ANGLES_CIRCLES_SECTIONS },
  { title: "Mensuration — Area & Volume", mins: 17, done: false, sections: MENSURATION_SECTIONS },
  { title: "Trigonometry", mins: 18, done: false, sections: TRIGONOMETRY_RIGHT_TRIANGLES_SECTIONS },
  { title: "Statistics & Probability", mins: 19, done: false, sections: STATISTICS_SECTIONS },
];

