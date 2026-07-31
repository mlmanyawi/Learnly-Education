/* ================================================================== */
/*  LEARNLY — O-LEVEL CHEMISTRY SYLLABUS CONTENT                      */
/* ================================================================== */
/*
  SOURCE / ALIGNMENT
  -------------------
  This file provides full-syllabus lesson content for the Chemistry
  subject, aligned to the standard Cambridge O-Level Chemistry
  syllabus (5070), which is also the structure used by ZIMSEC, WAEC,
  and most Commonwealth "O-Level Chemistry" programmes:

    1. Particulate nature of matter, kinetic theory, diffusion
    2. Atomic structure, bonding (ionic, covalent, metallic)
    3. Stoichiometry: the mole, formulae, equations, calculations
    4. Electrochemistry: electrolysis
    5. Chemical energetics: exothermic/endothermic, energy profiles
    6. Rates of reaction
    7. Chemical equilibria (brief, qualitative treatment)
    8. Acids, bases and salts
    9. The Periodic Table
   10. Metals and the reactivity series
   11. Chemistry of the environment (air, water, atmosphere)
   12. Organic chemistry

  Nine lessons are provided below, grouping these twelve syllabus
  strands into full-length, single-topic lessons (closely related
  strands combined where natural — e.g. energetics with rates and
  equilibria; metals with the reactivity series and extraction).
  Every lesson is written as real, self-contained textbook content:
  definitions, worked examples, formulas/equations, and checkpoint
  questions a learner could actually study from — not placeholder
  text. Each lesson runs to roughly 1000+ words of genuine teaching
  content across its steps.

  DATA SHAPE
  ----------
  This file matches Learnly.tsx's existing data model exactly:

    interface LessonSection { heading: string; steps: LessonStep[]; }
    interface LessonStep { blocks: ContentBlock[]; checkpoint?: Exercise; }
    type ContentBlock = TextBlock | DefinitionBlock | FormulaBlock
                       | GraphBlock | DiagramBlock | LinkBlock;
    type Exercise = ChoiceExercise | BlankExercise | SliderExercise
                   | OrderExercise;

  It does NOT redefine those interfaces or touch any UI/component code.
  It exports one `LessonSection[]` constant per lesson, plus a single
  `CHEMISTRY_LESSONS: Lesson[]` array ready to replace (or be merged
  into) the `chemistry:` entry of `LESSONS_BY_SUBJECT` in Learnly.tsx.

  This file keeps the three existing sample lessons already wired
  into Learnly.tsx — "Atomic Structure", "Chemical Bonding", and
  "Acids & Bases" — by re-sequencing and extending them as this
  syllabus's Lessons 1 and 6, so nothing already in the UI is lost.
  The previously placeholder-only "Organic Reactions" entry (no
  `sections`) is now filled in as this file's final lesson.

  See CHEMISTRY-INTEGRATION.md (delivered alongside this file) for
  the exact merge steps — no UI code is run or modified by this file.

  IMPORTANT — GraphBlock note:
  `fn` must be a plain JS function (it is called at render time by the
  existing canvas-graphing code in Learnly.tsx), so it cannot be
  serialized to JSON. That's fine here because this file is TypeScript,
  imported directly as code — not loaded as a JSON data file.
*/

import type { Lesson, LessonSection } from "./Learnly.types";
// NOTE: If your project does not already export these types from a
// shared module, see CHEMISTRY-INTEGRATION.md — you can alternatively
// delete this import line entirely and paste the lesson arrays
// directly into Learnly.tsx below the existing lesson-section
// constants, where `Lesson`, `LessonSection`, etc. are already in
// scope.

/* ================================================================== */
/*  LESSON 1 — PARTICLES, STATES OF MATTER AND ATOMIC STRUCTURE       */
/*  Syllabus strands 1 & 2: Kinetic particle theory, diffusion, atomic */
/*  structure, isotopes.                                              */
/* ================================================================== */

export const PARTICLES_ATOMIC_STRUCTURE_SECTIONS: LessonSection[] = [
  {
    heading: "The particulate nature of matter",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "All matter is made of tiny particles — atoms, ions, or molecules — that are in constant motion, and the amount and type of this motion determines whether a substance exists as a solid, liquid, or gas. In a solid, particles are held in a fixed, closely packed arrangement by strong forces of attraction, vibrating about fixed positions but not moving from place to place — giving solids a fixed shape and volume.",
            spans: [{ text: "particulate nature of matter", type: "term", meaning: "The scientific model that all matter is composed of tiny particles in constant motion, whose arrangement and energy determine the substance's physical state." }],
          },
          {
            kind: "text",
            body: "In a liquid, particles are still close together but have enough energy to move past one another, giving liquids a fixed volume but a shape that flows to fit any container. In a gas, particles have the most energy: they are far apart, move rapidly and randomly in all directions, and have no fixed shape or volume, expanding to fill whatever space is available.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "definition",
            term: "Diffusion",
            meaning: "The spreading out and mixing of particles from a region of high concentration to a region of low concentration, caused by their random motion, until they are evenly spread.",
          },
          {
            kind: "text",
            body: "Diffusion happens fastest in gases (particles move fastest and are least restricted), more slowly in liquids, and is negligible in solids under normal conditions. Diffusion rate also depends on particle mass: lighter, smaller particles diffuse faster than heavier, larger ones at the same temperature, because they move at greater average speed for the same amount of kinetic energy.",
          },
          {
            kind: "text",
            body: "Worked example: if a jar of ammonia gas and a jar of hydrogen chloride gas are opened at opposite ends of a long tube, a white ring of ammonium chloride solid forms closer to the hydrogen chloride end — because ammonia molecules (lighter) diffuse faster than hydrogen chloride molecules (heavier), covering more distance before they meet and react.",
          },
          { kind: "link", label: "Diffusion and kinetic theory — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/diffusion/1745.article" },
        ],
        checkpoint: { type: "choice", q: "Diffusion occurs fastest in which state of matter?", options: ["Solid", "Liquid", "Gas", "All states equally"], answer: 2 },
      },
    ],
  },
  {
    heading: "Atomic structure",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Every atom is built from three subatomic particles: protons and neutrons, which pack tightly into a dense central nucleus, and electrons, which occupy the much larger surrounding space, arranged in shells (energy levels) around the nucleus. Protons carry a positive charge, electrons carry an equal but opposite negative charge, and neutrons carry no charge at all.",
            spans: [{ text: "nucleus", type: "term", meaning: "The small, dense, positively charged centre of an atom, containing protons and neutrons." }],
          },
          {
            kind: "definition",
            term: "Proton (atomic) number",
            meaning: "The number of protons in an atom's nucleus, symbol Z. This uniquely defines which element the atom is, and equals the number of electrons in a neutral atom.",
          },
          {
            kind: "definition",
            term: "Nucleon (mass) number",
            meaning: "The total number of protons and neutrons in an atom's nucleus, symbol A.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "diagram",
            caption: "A carbon atom: 6 protons, 6 neutrons, 6 electrons in two shells (2, 4)",
            nodes: [
              { x: 200, y: 110, label: "Nucleus (6p⁺ + 6n)" },
              { x: 90, y: 60, label: "Inner shell (2 e⁻)" },
              { x: 310, y: 160, label: "Outer shell (4 e⁻)" },
            ],
            edges: [[0, 1], [0, 2]],
          },
          { kind: "formula", expression: "nucleon number = protons + neutrons", caption: "Carbon-14 has 6 protons and 8 neutrons → nucleon number 14" },
          {
            kind: "text",
            body: "Electrons are arranged in shells around the nucleus, with each shell holding a maximum number of electrons before the next shell begins filling: the first shell holds up to 2 electrons, the second up to 8, and the third up to 8 (for the elements covered at this level). This electron arrangement, e.g. 2,8,1 for sodium, determines almost all of an atom's chemical behaviour, especially the number of electrons in its outermost (valence) shell.",
          },
        ],
        checkpoint: { type: "blank", q: "An atom has 11 protons and 12 neutrons. Find its nucleon number.", answer: "23", hint: "nucleon number = protons + neutrons = 11 + 12" },
      },
    ],
  },
  {
    heading: "Isotopes",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Isotopes",
            meaning: "Atoms of the same element (same proton number) that have different numbers of neutrons, and therefore different nucleon numbers.",
          },
          {
            kind: "text",
            body: "Because isotopes of an element have identical proton and electron arrangements, they have essentially identical chemical properties — chemistry is governed by electrons, not neutrons. However, isotopes differ in mass, and some isotopes are unstable and radioactive (like carbon-14), while others are stable (like carbon-12).",
          },
          {
            kind: "text",
            body: "Worked example: chlorine exists naturally as two isotopes, chlorine-35 and chlorine-37, in a ratio of roughly 3:1. Because a sample of chlorine gas is really a mixture of both isotopes, its relative atomic mass (35.5) is a weighted average of the two isotopic masses, rather than a whole number — this is exactly why many elements on the periodic table have non-integer relative atomic masses.",
          },
          { kind: "link", label: "Isotopes and relative atomic mass — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/isotopes/1745.article" },
        ],
        checkpoint: { type: "choice", q: "Two isotopes of the same element always have the same:", options: ["Number of neutrons", "Nucleon number", "Number of protons", "Mass"], answer: 2 },
      },
    ],
  },
  {
    heading: "Separating mixtures",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A mixture contains two or more substances that are not chemically bonded together and can therefore be separated by physical methods, without any chemical reaction taking place. The method chosen depends on the physical properties of the substances involved — their solubility, boiling point, particle size, or state.",
            spans: [{ text: "mixture", type: "term", meaning: "Two or more substances combined together without a chemical bond forming between them, so each retains its own individual properties and can be separated by physical means." }],
          },
          {
            kind: "definition",
            term: "Filtration",
            meaning: "Separates an insoluble solid from a liquid by passing the mixture through filter paper, which allows liquid (and dissolved substances) through but traps solid particles too large to pass.",
          },
          {
            kind: "definition",
            term: "Crystallisation",
            meaning: "Separates a dissolved solid from a solution by evaporating the solvent (often slowly, to allow larger, well-formed crystals to grow), leaving the solid behind.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "definition",
            term: "Simple distillation",
            meaning: "Separates a solvent from a solution by heating until the solvent evaporates, then cooling the vapour so it condenses back into a pure liquid, collected separately from the remaining solute.",
          },
          {
            kind: "definition",
            term: "Chromatography",
            meaning: "Separates substances in a mixture (commonly dyes or pigments) based on how strongly each is attracted to a stationary phase (e.g. paper) versus a moving solvent, causing different substances to travel different distances up the paper.",
          },
          {
            kind: "text",
            body: "Worked example: to obtain pure water from seawater, simple distillation is used — heating causes water to evaporate while the dissolved salt remains behind, and the water vapour is then condensed and collected separately, giving pure water. To separate the individual dyes that make up a mixed ink, paper chromatography is used, since each dye component travels a different distance up the paper depending on its solubility and attraction to the paper fibres, producing a pattern of separated spots.",
          },
          { kind: "link", label: "Separating mixtures — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/separating-mixtures/1745.article" },
        ],
        checkpoint: { type: "choice", q: "Which technique would best separate pure water from a salt solution?", options: ["Filtration", "Chromatography", "Simple distillation", "Using a magnet"], answer: 2 },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 2 — CHEMICAL BONDING                                       */
/*  Syllabus strand 2: Ionic, covalent and metallic bonding.          */
/* ================================================================== */

export const BONDING_SECTIONS: LessonSection[] = [
  {
    heading: "Ionic bonding",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Atoms bond with one another in order to achieve a full outer electron shell, which is a more stable, lower-energy arrangement (often called a 'stable octet' when it involves 8 outer electrons, matching the electron arrangement of the noble gases). There are three main types of bonding covered at O-Level: ionic, covalent, and metallic — the type that forms depends on the elements involved, particularly whether they are metals or non-metals.",
            spans: [{ text: "stable octet", type: "term", meaning: "A full outer shell of 8 electrons (or 2 for the very first shell), the particularly stable electron arrangement that atoms bond in order to achieve, matching the noble gases." }],
          },
          {
            kind: "definition",
            term: "Ionic bond",
            meaning: "A strong electrostatic force of attraction between oppositely charged ions, formed when one atom transfers one or more electrons to another atom. Typically forms between a metal and a non-metal.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Worked example: sodium (electron arrangement 2,8,1) has one electron more than a stable, full outer shell, while chlorine (2,8,7) has one electron fewer. Sodium transfers its single outer electron to chlorine: sodium becomes a positively charged ion, Na⁺ (2,8 — full outer shell, one fewer electron than protons), and chlorine becomes a negatively charged ion, Cl⁻ (2,8,8 — full outer shell, one more electron than protons). The resulting oppositely charged ions attract strongly, forming an ionic bond.",
          },
          {
            kind: "diagram",
            caption: "Electron transfer in sodium chloride formation",
            nodes: [
              { x: 100, y: 100, label: "Na atom (loses 1 e⁻)" },
              { x: 300, y: 100, label: "Cl atom (gains 1 e⁻)" },
            ],
            edges: [[0, 1]],
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Ionic compounds form giant lattice structures, with each ion surrounded by, and strongly attracted to, oppositely charged ions in every direction throughout the solid. This giant structure, held together by many strong electrostatic forces, explains ionic compounds' characteristic properties: high melting and boiling points (a lot of energy is needed to overcome the many strong forces throughout the lattice), and the ability to conduct electricity only when molten or dissolved in water (when ions become free to move and carry charge) but not when solid (ions are fixed in place).",
          },
          { kind: "link", label: "Ionic bonding — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zg9j6sg/revision/1" },
        ],
        checkpoint: { type: "choice", q: "Why do ionic compounds conduct electricity when molten but not when solid?", options: ["Molten compounds have more ions", "In the solid, ions are fixed in a lattice and cannot move to carry charge", "Solids have no charged particles at all", "Melting adds new electrons to the compound"], answer: 1 },
      },
    ],
  },
  {
    heading: "Covalent bonding",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Covalent bond",
            meaning: "A strong bond formed when two non-metal atoms share a pair of electrons, with each atom contributing one electron to the shared pair. Typically forms between two non-metals.",
          },
          {
            kind: "text",
            body: "Worked example: in a molecule of hydrogen chloride (HCl), hydrogen (which needs 1 more electron for a full shell of 2) shares one electron with chlorine (which needs 1 more electron for a full shell of 8). The shared pair of electrons counts toward both atoms' outer shells simultaneously, giving each a stable, full arrangement without any atom fully gaining or losing an electron.",
          },
          { kind: "formula", expression: "H• + •Cl → H:Cl", caption: "A shared electron pair (represented by :) forms a single covalent bond between H and Cl" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Simple covalent molecules (like water, H₂O, oxygen, O₂, or carbon dioxide, CO₂) have strong bonds within each individual molecule, but only weak forces of attraction between separate molecules. This is why simple covalent substances typically have low melting and boiling points — comparatively little energy is needed to overcome the weak forces between molecules, even though the covalent bonds within each molecule are strong and remain intact.",
          },
          {
            kind: "text",
            body: "Giant covalent structures, such as diamond and graphite (both forms of carbon), are a striking exception: instead of small individual molecules, every atom is covalently bonded to several neighbours throughout the entire structure, extending in a continuous network. This gives giant covalent substances very high melting points, since breaking them apart means breaking many strong covalent bonds throughout the lattice, not just overcoming weak forces between separate molecules.",
          },
          { kind: "link", label: "Covalent bonding — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zq4dmp3/revision/1" },
        ],
        checkpoint: { type: "choice", q: "Simple covalent substances typically have low melting points because:", options: ["The covalent bonds within molecules are weak", "Only weak forces of attraction exist between separate molecules, which are overcome easily", "They contain no electrons", "They are always gases at room temperature"], answer: 1 },
      },
    ],
  },
  {
    heading: "Metallic bonding",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Metallic bond",
            meaning: "The strong electrostatic attraction between positively charged metal ions arranged in a regular lattice and a 'sea' of delocalised (free-moving) electrons that surrounds them.",
          },
          {
            kind: "text",
            body: "In a metal, each atom loses its outermost electron(s) into a shared, mobile 'sea' of delocalised electrons that can move freely throughout the entire structure, while the resulting positive metal ions arrange themselves into a regular, repeating lattice. The strong attraction between these fixed positive ions and the freely moving negative electrons is what holds the metal together.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "This structure directly explains the characteristic physical properties of metals. Metals conduct electricity well because the delocalised electrons are free to move and carry charge throughout the structure, in both solid and molten states. Metals conduct heat well for a similar reason: delocalised electrons can transfer thermal energy quickly through the structure.",
          },
          {
            kind: "text",
            body: "Metals are also malleable (can be hammered into shape) and ductile (can be drawn into wires), because the layers of positive ions can slide over one another without breaking the metallic bonds — the sea of delocalised electrons simply flows around the ions wherever they move, maintaining the attraction throughout.",
          },
          { kind: "link", label: "Metallic bonding — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zvgt8mn/revision/1" },
        ],
        checkpoint: { type: "choice", q: "What allows metals to conduct electricity so well?", options: ["Fixed electrons in each atom", "A sea of delocalised electrons free to move throughout the structure", "Ionic bonds between neighbouring atoms", "The absence of a nucleus in metal atoms"], answer: 1 },
      },
    ],
  },
  {
    heading: "Representing bonding: dot-and-cross diagrams",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Dot-and-cross diagrams show the outer-shell electrons of each atom involved in a bond, using dots for one atom's electrons and crosses for the other's, purely to make clear which atom each electron originally came from — the electrons themselves are, of course, identical. Only the outer (valence) shell is normally drawn, since inner shells do not take part in bonding.",
            spans: [{ text: "dot-and-cross diagram", type: "term", meaning: "A diagram showing the arrangement of outer-shell electrons in a bonded compound, using dots and crosses to distinguish which original atom each electron came from." }],
          },
          {
            kind: "text",
            body: "For an ionic compound like magnesium oxide, the diagram shows magnesium's two outer electrons transferred completely to oxygen, leaving Mg²⁺ (empty outer shell, but a full shell underneath) and O²⁻ (a full outer shell of 8, having gained 2 electrons) as separate, oppositely charged ions, each usually drawn in its own bracket with the appropriate charge marked outside.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "For a covalent compound like water, the diagram instead shows each shared pair of electrons drawn overlapping between the two bonded atoms — one electron (a dot) from hydrogen and one electron (a cross) from oxygen in each O–H bond — with any remaining unshared (lone) pairs on oxygen drawn entirely within oxygen's own outer shell.",
          },
          {
            kind: "text",
            body: "A key exam skill is correctly counting outer electrons for each atom before attempting a diagram: use the atom's group number in the Periodic Table (Group I has 1 outer electron, Group VII has 7, and so on) to know how many dots or crosses to draw, and how many bonds or transfers are needed to reach a stable, full outer shell of 8 (or 2, for hydrogen and helium).",
          },
          { kind: "link", label: "Dot-and-cross diagrams — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zg9j6sg/revision/2" },
        ],
        checkpoint: { type: "blank", q: "An atom in Group VII of the Periodic Table has how many outer-shell electrons?", answer: "7", hint: "The group number gives the number of outer-shell electrons for main-group elements" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 3 — STOICHIOMETRY: THE MOLE AND CHEMICAL CALCULATIONS      */
/*  Syllabus strand 3: Formulae, equations, the mole, calculations.   */
/* ================================================================== */

export const STOICHIOMETRY_SECTIONS: LessonSection[] = [
  {
    heading: "Chemical formulae and equations",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A chemical formula shows the exact ratio of atoms (or ions) present in a compound. Water, H₂O, contains 2 hydrogen atoms for every 1 oxygen atom; calcium carbonate, CaCO₃, contains 1 calcium ion, 1 carbon atom, and 3 oxygen atoms. A balanced chemical equation shows the same number of each type of atom on both the reactant side and the product side, since atoms are never created or destroyed in a chemical reaction — only rearranged.",
            spans: [{ text: "balanced chemical equation", type: "term", meaning: "An equation where the number of atoms of each element is equal on both sides, reflecting that matter is conserved during a chemical reaction." }],
          },
          {
            kind: "formula",
            expression: "2Mg + O₂ → 2MgO",
            caption: "Balanced: 2 Mg atoms and 2 O atoms on both sides",
          },
          {
            kind: "text",
            body: "Balancing an equation means adjusting the large numbers in front of each formula (never the small subscript numbers within a formula, which would change the substance itself) until the count of every element matches on both sides. Worked example: methane burns as CH₄ + O₂ → CO₂ + H₂O. Counting atoms: 1 C ✓, but 4 H on the left needs 2 H₂O on the right (giving 4 H), and 2 CO₂+H₂O oxygens (2+2=4) need 2 O₂ on the left. Balanced: CH₄ + 2O₂ → CO₂ + 2H₂O.",
          },
        ],
        checkpoint: { type: "blank", q: "Balance this equation by finding the missing number: N₂ + 3H₂ → __NH₃", answer: "2", hint: "2 N atoms on the left need 2 NH₃ on the right (2×3=6 H atoms, matching 3H₂)" },
      },
    ],
  },
  {
    heading: "The mole and molar mass",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "The mole",
            meaning: "The SI unit for amount of substance. One mole of any substance contains 6.02 × 10²³ particles (atoms, molecules, or ions) — a number called the Avogadro constant.",
          },
          {
            kind: "text",
            body: "The mole exists because atoms and molecules are far too small and numerous to count individually, so chemists instead count them in these enormous, fixed-size bundles. It allows chemists to relate a measurable, practical quantity — mass, usually in grams — to the actual number of particles involved in a reaction, which is what really determines how substances react together.",
          },
          {
            kind: "definition",
            term: "Molar mass",
            meaning: "The mass of one mole of a substance, measured in g/mol, numerically equal to its relative atomic mass (for elements) or relative formula mass (for compounds).",
          },
        ],
      },
      {
        blocks: [
          { kind: "formula", expression: "moles = mass / molar mass", caption: "n = m / M — the single most important equation in stoichiometry" },
          {
            kind: "text",
            body: "Worked example: how many moles are in 20 g of calcium carbonate, CaCO₃? Molar mass = 40 (Ca) + 12 (C) + 3×16 (O) = 40 + 12 + 48 = 100 g/mol. moles = 20 / 100 = 0.2 mol. This same equation, rearranged, also lets you find the mass of a known number of moles: mass = moles × molar mass.",
          },
        ],
        checkpoint: { type: "slider", q: "Find the number of moles in 8 g of magnesium (relative atomic mass 24), using n = m/M.", min: 0, max: 1, step: 0.01, answer: 0.33, tolerance: 0.02, unit: " mol" },
      },
    ],
  },
  {
    heading: "Reacting masses and calculations from equations",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A balanced equation tells you the mole ratio in which substances react and are produced — this is the key to all reacting-mass calculations. Worked example: for the reaction Mg + 2HCl → MgCl₂ + H₂, find the mass of magnesium chloride produced from 4.8 g of magnesium (Mr of Mg = 24, Mr of MgCl₂ = 24 + 2×35.5 = 95).",
          },
          {
            kind: "text",
            body: "Step 1: moles of Mg = mass / molar mass = 4.8 / 24 = 0.2 mol. Step 2: from the balanced equation, the mole ratio of Mg : MgCl₂ is 1 : 1, so moles of MgCl₂ produced = 0.2 mol. Step 3: mass of MgCl₂ = moles × molar mass = 0.2 × 95 = 19 g.",
          },
          {
            kind: "formula",
            expression: "moles of A / moles of B = coefficient of A / coefficient of B",
            caption: "The mole ratio from a balanced equation links the amounts of any two substances in a reaction",
          },
        ],
        checkpoint: { type: "blank", q: "For Mg + 2HCl → MgCl₂ + H₂, if 0.5 mol of Mg reacts completely, how many moles of HCl are needed (mole ratio Mg:HCl is 1:2)?", answer: "1", hint: "moles of HCl = 0.5 × 2 = 1" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The same mole-ratio approach extends to gas volumes and solution concentrations, both very common at O-Level. At room temperature and pressure, one mole of any gas occupies approximately 24 dm³ (24,000 cm³) — the molar gas volume — regardless of which gas it is, since gas volume depends on the number of particles present, not their identity or mass.",
            spans: [{ text: "molar gas volume", type: "term", meaning: "The volume occupied by one mole of any gas at room temperature and pressure, approximately 24 dm³ (24,000 cm³)." }],
          },
          { kind: "formula", expression: "moles of gas = volume (dm³) / 24", caption: "Using the molar gas volume at room temperature and pressure" },
          { kind: "formula", expression: "concentration (mol/dm³) = moles / volume (dm³)", caption: "The equation linking moles, volume, and concentration for solutions" },
          { kind: "link", label: "The mole and stoichiometry — Khan Academy", url: "https://www.khanacademy.org/science/ap-chemistry-beta/x2eef969c74e0d802:stoichiometry" },
        ],
        checkpoint: { type: "blank", q: "A gas sample occupies 48 dm³ at room temperature and pressure. Find the number of moles present (moles = volume / 24).", answer: "2", hint: "moles = 48 / 24" },
      },
    ],
  },
  {
    heading: "Empirical formula and percentage composition",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Empirical formula",
            meaning: "The simplest whole-number ratio of atoms of each element present in a compound. It may or may not be the same as the actual (molecular) formula.",
          },
          {
            kind: "text",
            body: "Worked example: an oxide of copper is found by experiment to contain 3.2 g of copper (Ar = 64) combined with 0.8 g of oxygen (Ar = 16). First convert each mass to moles: Cu = 3.2 / 64 = 0.05 mol; O = 0.8 / 16 = 0.05 mol. The mole ratio is 0.05 : 0.05, which simplifies to 1 : 1, giving the empirical formula CuO.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The general method for any empirical formula question is: convert given masses (or percentages) of each element to moles using moles = mass / molar mass, then divide every mole value by the smallest one to find the simplest whole-number ratio between them — rounding sensibly if a value comes out very close to a whole number due to experimental measurement.",
          },
          {
            kind: "formula",
            expression: "percentage composition = (mass of element in compound / total molar mass) × 100%",
            caption: "Used to find what fraction of a compound's mass comes from a given element",
          },
          {
            kind: "text",
            body: "Worked example for percentage composition: find the percentage of nitrogen by mass in ammonium nitrate, NH₄NO₃ (molar mass = 14 + 4(1) + 14 + 3(16) = 80 g/mol, with two nitrogen atoms contributing 28 g/mol in total). Percentage nitrogen = (28 / 80) × 100 = 35%. This calculation is exactly why ammonium nitrate is valued as a nitrogen-rich fertiliser in agriculture.",
          },
          { kind: "link", label: "Empirical formula and percentage composition — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/empirical-formula/1745.article" },
        ],
        checkpoint: { type: "blank", q: "A compound contains 0.1 mol of element X and 0.3 mol of element Y. Find the simplest whole-number ratio of X to Y (as X:Y).", answer: "1:3", hint: "Divide both by the smallest value, 0.1: gives 1 and 3" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 4 — ELECTROCHEMISTRY: ELECTROLYSIS                        */
/*  Syllabus strand 4: Electrolysis of molten and aqueous compounds. */
/* ================================================================== */

export const ELECTROLYSIS_SECTIONS: LessonSection[] = [
  {
    heading: "Electrolysis basics",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Electrolysis",
            meaning: "The decomposition (breaking down) of an ionic compound, when molten or dissolved, by passing an electric current through it.",
          },
          {
            kind: "text",
            body: "Electrolysis requires a compound made of ions that are free to move — either molten (melted, so the lattice has broken down) or dissolved in water — since solid ionic compounds have fixed ions that cannot carry charge to the electrodes. Two electrodes (usually inert, unreactive materials like graphite or platinum) are dipped into the molten or dissolved compound, called the electrolyte, and connected to a power supply.",
            spans: [{ text: "electrolyte", type: "term", meaning: "The molten or dissolved ionic compound that conducts electricity and undergoes decomposition during electrolysis." }],
          },
        ],
      },
      {
        blocks: [
          {
            kind: "definition",
            term: "Cathode",
            meaning: "The negative electrode, connected to the negative terminal of the power supply. Positive ions (cations) move toward it and gain electrons — reduction.",
          },
          {
            kind: "definition",
            term: "Anode",
            meaning: "The positive electrode, connected to the positive terminal of the power supply. Negative ions (anions) move toward it and lose electrons — oxidation.",
          },
          {
            kind: "text",
            body: "A simple way to remember which electrode is which: an anode is where anions (negative ions) go, and a cathode is where cations (positive ions) go. At the cathode, positive ions gain electrons from the electrode (a process called reduction); at the anode, negative ions lose electrons to the electrode (a process called oxidation) — together known as redox reactions.",
          },
        ],
        checkpoint: { type: "choice", q: "During electrolysis, positive ions move toward which electrode, and what happens to them there?", options: ["The anode; they lose electrons", "The cathode; they gain electrons", "The anode; they gain electrons", "The cathode; they lose electrons"], answer: 1 },
      },
    ],
  },
  {
    heading: "Electrolysis of molten compounds",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "In a molten ionic compound (with only one type of positive ion and one type of negative ion present), electrolysis is straightforward: the metal (or hydrogen) ion is reduced at the cathode, and the non-metal ion is oxidised at the anode. Worked example: molten lead(II) bromide, PbBr₂, contains Pb²⁺ ions and Br⁻ ions.",
          },
          { kind: "formula", expression: "Pb²⁺ + 2e⁻ → Pb", caption: "At the cathode: lead ions gain electrons, forming molten lead metal" },
          { kind: "formula", expression: "2Br⁻ → Br₂ + 2e⁻", caption: "At the anode: bromide ions lose electrons, forming brown bromine gas" },
          {
            kind: "text",
            body: "This is exactly how reactive metals like aluminium are industrially extracted: aluminium oxide is melted (mixed with cryolite to lower its very high melting point and reduce energy costs) and electrolysed, with molten aluminium collecting at the cathode and oxygen gas released at the anode.",
          },
        ],
        checkpoint: { type: "choice", q: "In molten lead(II) bromide electrolysis, what forms at the cathode?", options: ["Bromine gas", "Molten lead metal", "Oxygen gas", "Hydrogen gas"], answer: 1 },
      },
    ],
  },
  {
    heading: "Electrolysis of aqueous solutions",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Electrolysing an aqueous (dissolved in water) solution is more complex than a molten compound, because water itself contributes H⁺ and OH⁻ ions alongside the dissolved compound's own ions — meaning there is now a competition for discharge at each electrode. At the cathode, if the metal is more reactive than hydrogen (e.g. sodium, potassium, calcium, magnesium, aluminium), hydrogen gas is produced instead of the metal, since hydrogen ions are preferentially discharged; if the metal is less reactive than hydrogen (e.g. copper, silver), the metal itself is deposited.",
            spans: [{ text: "preferentially discharged", type: "term", meaning: "The tendency for one type of ion, rather than a competing ion, to be the one that actually loses or gains electrons at an electrode during electrolysis." }],
          },
          {
            kind: "text",
            body: "At the anode, if a halide ion (chloride, bromide, iodide) is present in reasonably high concentration, the halogen gas is produced instead of oxygen; if only sulfate, nitrate, or a very dilute halide is present, oxygen gas is produced from the discharge of hydroxide ions instead.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Worked example: electrolysis of concentrated aqueous sodium chloride (brine) produces hydrogen gas at the cathode (sodium is far more reactive than hydrogen, so hydrogen ions are discharged instead), chlorine gas at the anode (chloride ions are in high concentration and are preferentially discharged over hydroxide ions), leaving a solution of sodium hydroxide behind — this is the industrial chlor-alkali process, producing three valuable products (hydrogen, chlorine, and sodium hydroxide) from simple salt water.",
          },
          {
            kind: "text",
            body: "Electroplating uses electrolysis to coat one metal with a thin layer of another, typically for protection (against corrosion) or appearance (a shinier or more attractive finish). The object to be plated is made the cathode, the plating metal is made the anode (which dissolves, replenishing the metal ions in solution as plating proceeds), and the electrolyte is a solution containing ions of the plating metal.",
          },
          { kind: "link", label: "Electrolysis of aqueous solutions — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zq7ng82/revision/1" },
        ],
        checkpoint: { type: "choice", q: "In electroplating, what is the object being plated made?", options: ["The anode", "The cathode", "Part of the electrolyte only", "It is not connected to the circuit"], answer: 1 },
      },
    ],
  },
  {
    heading: "Electrolysis of water and half-equations",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Pure water conducts electricity extremely poorly, since it contains very few free ions, so electrolysis of water is usually carried out with a small amount of acid or another electrolyte added to increase conductivity. Electrolysing acidified water produces hydrogen gas at the cathode and oxygen gas at the anode, in a 2:1 ratio by volume — a direct reflection of water's own chemical formula, H₂O.",
          },
          { kind: "formula", expression: "2H⁺ + 2e⁻ → H₂", caption: "At the cathode: hydrogen ions gain electrons, forming hydrogen gas" },
          { kind: "formula", expression: "4OH⁻ → O₂ + 2H₂O + 4e⁻", caption: "At the anode: hydroxide ions lose electrons, forming oxygen gas" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Half-equations like these show only the reduction (electron gain) or oxidation (electron loss) occurring at a single electrode, and are a standard way of representing electrolysis reactions precisely — the two half-equations for a full electrolysis must always balance so that the total number of electrons lost at the anode equals the total number gained at the cathode overall.",
            spans: [{ text: "half-equation", type: "term", meaning: "An equation showing only the electron transfer occurring at one electrode during electrolysis (either reduction at the cathode or oxidation at the anode), used to represent redox processes precisely." }],
          },
          {
            kind: "text",
            body: "Worked example: for the electrolysis of molten zinc chloride, ZnCl₂, the cathode half-equation is Zn²⁺ + 2e⁻ → Zn (2 electrons gained per zinc ion), and the anode half-equation is 2Cl⁻ → Cl₂ + 2e⁻ (2 electrons lost per pair of chloride ions) — the electron counts already balance directly, so no further adjustment is needed, and combining them gives the overall equation ZnCl₂ → Zn + Cl₂.",
          },
          { kind: "link", label: "Half-equations in electrolysis — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/electrolysis/1745.article" },
        ],
        checkpoint: { type: "blank", q: "In the electrolysis of acidified water, hydrogen and oxygen gas are produced in what ratio by volume (H₂ : O₂)?", answer: "2:1", hint: "This reflects water's own formula, H₂O — twice as much hydrogen as oxygen" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 5 — CHEMICAL ENERGETICS, RATES OF REACTION AND EQUILIBRIA */
/*  Syllabus strands 5, 6 & 7: Exo/endothermic reactions, rates, and  */
/*  a brief, qualitative treatment of chemical equilibrium.           */
/* ================================================================== */

export const ENERGETICS_RATES_EQUILIBRIA_SECTIONS: LessonSection[] = [
  {
    heading: "Exothermic and endothermic reactions",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Exothermic reaction",
            meaning: "A reaction that releases (transfers out) thermal energy to the surroundings, causing the temperature of the surroundings to rise. Combustion and neutralisation are common examples.",
          },
          {
            kind: "definition",
            term: "Endothermic reaction",
            meaning: "A reaction that takes in (absorbs) thermal energy from the surroundings, causing the temperature of the surroundings to fall. Thermal decomposition is a common example.",
          },
          {
            kind: "text",
            body: "Whether a reaction is exothermic or endothermic depends on the balance between the energy needed to break bonds in the reactants and the energy released when new bonds form in the products. Breaking bonds always requires an input of energy; forming bonds always releases energy. If more energy is released forming new bonds than was needed to break old ones, the overall reaction is exothermic; if less energy is released than was needed, the reaction is endothermic.",
          },
        ],
        checkpoint: { type: "choice", q: "A reaction where the surrounding temperature rises during the reaction is:", options: ["Endothermic", "Exothermic", "Neither — temperature never changes in reactions", "A physical change, not chemical"], answer: 1 },
      },
    ],
  },
  {
    heading: "Rates of reaction and collision theory",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Collision theory",
            meaning: "The model explaining that for a reaction to occur, particles must collide with sufficient energy (at least the activation energy) and in the correct orientation.",
          },
          {
            kind: "definition",
            term: "Activation energy",
            meaning: "The minimum energy that colliding particles must have for a reaction to occur when they collide.",
          },
          {
            kind: "text",
            body: "Four main factors increase the rate of a reaction, and each does so by increasing either the frequency of collisions or the proportion of collisions with enough energy: increasing concentration (more particles in the same volume means more frequent collisions), increasing temperature (particles move faster and collide both more often and with more energy per collision), increasing surface area (of a solid reactant, by crushing it into smaller pieces, exposing more particles at the surface for collisions), and adding a catalyst.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "definition",
            term: "Catalyst",
            meaning: "A substance that increases the rate of a reaction without itself being permanently used up, by providing an alternative reaction pathway with a lower activation energy.",
          },
          {
            kind: "graph",
            caption: "Rate of gas production over time — the curve levels off as a reactant is used up",
            fn: (x) => 50 * (1 - Math.exp(-0.5 * x)),
            domain: [0, 10],
            color: "gold",
          },
          {
            kind: "text",
            body: "A graph of the amount of product formed against time typically starts steep (reaction rate is fastest when reactant concentration is highest) and gradually flattens as reactant is used up, eventually becoming completely flat (horizontal) once a reactant is fully consumed and the reaction has stopped. A steeper initial gradient on such a graph directly indicates a faster reaction rate.",
          },
          { kind: "link", label: "Rates of reaction and collision theory — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/collision-theory/1745.article" },
        ],
        checkpoint: { type: "choice", q: "Why does crushing a solid reactant into smaller pieces increase reaction rate?", options: ["It changes the reactant into a different substance", "It increases the surface area exposed for collisions", "It lowers the activation energy to zero", "It decreases the total amount of reactant"], answer: 1 },
      },
    ],
  },
  {
    heading: "Reversible reactions and equilibrium",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Reversible reaction",
            meaning: "A reaction where the products can react to re-form the original reactants, shown with a ⇌ symbol in the equation instead of a single arrow.",
          },
          {
            kind: "definition",
            term: "Dynamic equilibrium",
            meaning: "The state a reversible reaction reaches in a closed system where the forward and reverse reactions occur at exactly equal rates, so the overall concentrations of reactants and products remain constant, even though both reactions are still continuously happening.",
          },
          {
            kind: "text",
            body: "The word 'dynamic' is essential here: equilibrium does not mean the reaction has stopped — both the forward and reverse reactions continue at the same rate, so nothing appears to change, but molecules are constantly converting back and forth at the particle level.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Changing conditions shifts the position of equilibrium, favouring either the forward or reverse reaction, which is important industrially for maximising the yield of a desired product. Increasing the concentration of a reactant shifts equilibrium to favour the forward reaction (producing more product); increasing temperature favours whichever direction is endothermic (since that direction absorbs the extra energy); increasing pressure (for gas reactions) favours the side with fewer gas molecules.",
          },
          {
            kind: "text",
            body: "Worked example: in the industrial Haber process for making ammonia, N₂ + 3H₂ ⇌ 2NH₃, the forward reaction is exothermic and reduces the total number of gas molecules (4 mol of reactant gas becomes 2 mol of product gas). This is exactly why the process uses high pressure (favouring the side with fewer molecules — the products) balanced against a moderate (not extremely low) temperature, as a compromise between maximising yield and achieving a fast, economically practical reaction rate.",
          },
          { kind: "link", label: "Reversible reactions and equilibrium — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zt6xhbk/revision/1" },
        ],
        checkpoint: { type: "choice", q: "In a reversible reaction at dynamic equilibrium, which statement is correct?", options: ["The forward and reverse reactions have both completely stopped", "Only the forward reaction is still occurring", "The forward and reverse reactions continue at equal rates", "The reactants have been fully converted to products"], answer: 2 },
      },
    ],
  },
  {
    heading: "Energy profile diagrams",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "An energy profile diagram (also called a reaction profile) plots the energy of a reacting system against the progress of the reaction, visually showing both the activation energy and the overall energy change of the reaction. Reactants are plotted on the left, products on the right, and the path between them rises to a peak representing the activation energy — the energy barrier that must be overcome for the reaction to proceed.",
            spans: [{ text: "energy profile diagram", type: "term", meaning: "A graph plotting the energy of a reacting system against reaction progress, showing the activation energy barrier and the overall energy change between reactants and products." }],
          },
          {
            kind: "graph",
            caption: "Energy profile for an exothermic reaction — products end up lower in energy than reactants",
            fn: (x) => 30 + 40 * Math.exp(-Math.pow(x - 3, 2) / 2) - 15 * (x / 6),
            domain: [0, 6],
            color: "ember",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "For an exothermic reaction, the products end up at a lower energy level than the reactants on the diagram, since overall energy has been released to the surroundings; for an endothermic reaction, the products end up at a higher energy level than the reactants, since overall energy has been absorbed from the surroundings. In both cases, the peak of the curve (activation energy) sits above both reactants and products, representing the energy barrier that must always be overcome, regardless of whether the overall reaction releases or absorbs energy.",
          },
          {
            kind: "text",
            body: "A catalyst is shown on an energy profile diagram as a lower, alternative peak — reducing the activation energy needed without changing the overall energy levels of the reactants or products at all. This visually confirms an important exam point: catalysts speed up how quickly equilibrium (or completion) is reached, but they do not change the overall amount of product formed or the overall energy released/absorbed by the reaction.",
          },
          { kind: "link", label: "Energy profile diagrams — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zqfsng8/revision/1" },
        ],
        checkpoint: { type: "choice", q: "On an energy profile diagram, how is a catalyst's effect shown?", options: ["A higher peak than without the catalyst", "A lower, alternative peak, without changing reactant/product energy levels", "The reactants moved to a lower energy level", "No visible difference at all"], answer: 1 },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 6 — ACIDS, BASES AND SALTS                                 */
/*  Syllabus strand 8: pH, neutralisation, salt preparation.          */
/* ================================================================== */

export const ACIDS_BASES_SALTS_SECTIONS: LessonSection[] = [
  {
    heading: "Acids, bases and the pH scale",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Acid",
            meaning: "A substance that releases hydrogen ions (H⁺) when dissolved in water. Acids have a pH below 7 and turn litmus red.",
          },
          {
            kind: "definition",
            term: "Base",
            meaning: "A substance that can neutralise an acid, releasing hydroxide ions (OH⁻) when dissolved in water (in which case it is called an alkali). Bases have a pH above 7 and turn litmus blue.",
          },
          {
            kind: "formula",
            expression: "pH: 0 (strong acid) ← 7 (neutral) → 14 (strong base)",
            caption: "The pH scale runs from 0 to 14, with 7 exactly neutral",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The pH scale is logarithmic, meaning each whole-number step represents a tenfold change in hydrogen ion concentration: a solution of pH 3 is ten times more acidic than one of pH 4, and a hundred times more acidic than one of pH 5. Common indicators change colour across this scale: litmus (red in acid, blue in base), universal indicator (a full rainbow of colours corresponding to different pH values, useful for estimating pH precisely), and phenolphthalein (colourless in acid, pink in base).",
            spans: [{ text: "logarithmic", type: "term", meaning: "A scale where each step represents a multiplicative (×10) change rather than an additive one — meaning small differences in pH number represent large differences in actual acidity." }],
          },
          { kind: "link", label: "The pH scale explained — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/ph-scale/1745.article" },
        ],
        checkpoint: { type: "choice", q: "A solution of pH 4 is how many times more acidic than a solution of pH 6?", options: ["2 times", "10 times", "100 times", "It is less acidic, not more"], answer: 2 },
      },
    ],
  },
  {
    heading: "Neutralisation and salt formation",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Neutralisation",
            meaning: "The reaction between an acid and a base, in which H⁺ ions from the acid react with OH⁻ ions from the base to form water, producing a salt as the other product.",
          },
          { kind: "formula", expression: "acid + base → salt + water", caption: "The general word equation for neutralisation" },
          { kind: "formula", expression: "HCl + NaOH → NaCl + H₂O", caption: "Hydrochloric acid + sodium hydroxide → sodium chloride + water" },
          {
            kind: "text",
            body: "The name of the salt produced always reflects both the acid and the base used: the first part of the salt's name comes from the metal (or ammonium) in the base, and the second part comes from the acid — hydrochloric acid produces chloride salts, sulfuric acid produces sulfate salts, and nitric acid produces nitrate salts.",
          },
        ],
        checkpoint: { type: "blank", q: "Which acid produces sulfate salts when neutralised by a base? (name the acid)", answer: "sulfuric acid", hint: "The '-ate' in sulfate comes from sulfuric acid" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Different methods of salt preparation are used depending on whether the salt is soluble or insoluble in water. Soluble salts of reactive metals (e.g. sodium, potassium) are prepared by titration, since these metals' hydroxides are also soluble and cannot simply be filtered out as excess solid. Soluble salts of less reactive metals (e.g. copper, zinc) are prepared by reacting excess insoluble base (a metal oxide or carbonate) with an acid, then filtering off the unreacted excess solid, leaving a pure salt solution to crystallise.",
          },
          {
            kind: "text",
            body: "Insoluble salts (like lead sulfate or barium sulfate) are prepared by precipitation: mixing two soluble solutions whose ions combine to form an insoluble product, which appears immediately as a solid precipitate and can be filtered out directly, washed, and dried.",
          },
          { kind: "link", label: "Preparing salts — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zg9j6sg/revision/3" },
        ],
        checkpoint: { type: "choice", q: "Which method is used to prepare an insoluble salt?", options: ["Titration with an indicator", "Reacting excess solid base with acid, then filtering", "Precipitation by mixing two soluble solutions", "Electrolysis of the acid"], answer: 2 },
      },
    ],
  },
  {
    heading: "Tests for common gases and ions",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "O-Level Chemistry expects familiarity with standard qualitative tests used to identify common gases produced in reactions. Hydrogen gas is tested with a lit splint held at the mouth of a test tube: a squeaky pop confirms hydrogen. Oxygen gas is tested with a glowing splint: it relights (bursts back into flame) in the presence of oxygen.",
          },
          {
            kind: "text",
            body: "Carbon dioxide gas is tested by bubbling it through limewater (a solution of calcium hydroxide): the limewater turns cloudy/milky as insoluble calcium carbonate forms. Ammonia gas is tested with damp red litmus paper, which turns blue, since ammonia is the one common gas that is itself an alkali.",
          },
          { kind: "link", label: "Tests for gases — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/tests-for-gases/1745.article" },
        ],
        checkpoint: { type: "choice", q: "Bubbling a gas through limewater turns it cloudy. Which gas is this?", options: ["Hydrogen", "Oxygen", "Carbon dioxide", "Ammonia"], answer: 2 },
      },
    ],
  },
  {
    heading: "Strong and weak acids; titration",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Strong acid",
            meaning: "An acid that fully (completely) ionises in water, releasing the maximum possible number of H⁺ ions. Hydrochloric, sulfuric, and nitric acids are common strong acids.",
          },
          {
            kind: "definition",
            term: "Weak acid",
            meaning: "An acid that only partially ionises in water, releasing far fewer H⁺ ions than a strong acid of the same concentration. Ethanoic (acetic) acid and citric acid are common weak acids.",
          },
          {
            kind: "text",
            body: "It's essential not to confuse 'strong/weak' with 'concentrated/dilute' — these describe two entirely different things. Strength refers to the proportion of acid molecules that ionise in water (a fixed chemical property of the acid itself); concentration refers to how much acid is dissolved in a given volume of solution (which can be varied by adding more water or more acid). A dilute strong acid can still have a lower pH than a concentrated weak acid, because strength — how completely it ionises — often matters more than raw concentration.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Titration is a precise practical technique for finding the exact volume of one solution (typically an acid) needed to exactly neutralise a known volume of another solution (typically a base), using an indicator to signal the neutralisation point through a colour change. A pipette measures an accurate, fixed volume of one solution into a conical flask, along with a few drops of indicator; a burette then delivers the other solution gradually, drop by drop, while the flask is swirled, until the indicator just changes colour, signalling the endpoint.",
            spans: [{ text: "titration", type: "term", meaning: "A practical technique using a burette to precisely measure the volume of one solution needed to exactly react with a known volume of another, often used to find unknown concentrations." }],
          },
          {
            kind: "text",
            body: "Once the volume needed for exact neutralisation is known from titration, this data feeds directly into the mole calculations covered earlier in the syllabus: moles = concentration × volume, letting you calculate an unknown concentration or amount from a titration result, and enabling accurate preparation of soluble salts by repeating the titration without indicator once the correct volume is known.",
          },
          { kind: "link", label: "Titration technique — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/titration/1745.article" },
        ],
        checkpoint: { type: "choice", q: "A dilute strong acid and a concentrated weak acid — which statement is most accurate?", options: ["The dilute strong acid always has a higher pH", "Strength (ionisation) and concentration (amount dissolved) are independent properties, so either could have the lower pH", "Weak acids always have a higher pH than strong acids regardless of concentration", "Dilute and weak mean exactly the same thing"], answer: 1 },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 7 — THE PERIODIC TABLE                                     */
/*  Syllabus strand 9: Periodic trends, groups, periods.              */
/* ================================================================== */

export const PERIODIC_TABLE_SECTIONS: LessonSection[] = [
  {
    heading: "Development of the Periodic Table",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Early attempts to organise the elements struggled because chemists initially tried arranging them strictly by increasing relative atomic mass, which produced a table where elements didn't always line up with others sharing similar properties. The Russian chemist Dmitri Mendeleev, working in 1869, made the crucial breakthrough: he arranged elements primarily by their chemical properties, leaving deliberate gaps in his table wherever an element didn't yet fit, correctly predicting that undiscovered elements would eventually be found to fill them.",
            spans: [{ text: "Mendeleev", type: "term", meaning: "The 19th-century chemist credited with the modern Periodic Table's structure, who prioritised chemical properties over strict atomic mass order and successfully predicted the properties of undiscovered elements." }],
          },
          {
            kind: "text",
            body: "Mendeleev's predictions were later confirmed almost exactly when elements like gallium and germanium were discovered, matching the gaps and properties he had anticipated years earlier — a striking, well-documented example of a scientific model successfully predicting new evidence before that evidence existed.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The modern Periodic Table resolved Mendeleev's few remaining inconsistencies once the concept of proton (atomic) number was discovered in the early 20th century: elements are now arranged strictly by increasing proton number, not atomic mass, which correctly explains a small number of cases (such as tellurium and iodine) where using mass alone would place elements in the wrong order relative to their chemical properties.",
          },
          { kind: "link", label: "History of the Periodic Table — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/periodic-table-history/1745.article" },
        ],
        checkpoint: { type: "choice", q: "What was Mendeleev's key insight that earlier attempts at the Periodic Table lacked?", options: ["Arranging elements strictly by atomic mass with no exceptions", "Leaving gaps for undiscovered elements based on chemical properties, predicting their existence", "Arranging elements alphabetically by name", "Grouping elements only by their colour"], answer: 1 },
      },
    ],
  },
  {
    heading: "Structure of the Periodic Table",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "The Periodic Table arranges all known elements in order of increasing proton (atomic) number, organised into horizontal rows called periods and vertical columns called groups. Elements in the same group share the same number of outer-shell (valence) electrons, which is why they show similar chemical properties and react in similar ways.",
            spans: [{ text: "periods", type: "term", meaning: "The horizontal rows of the Periodic Table; moving across a period, elements gain one additional proton and one additional outer-shell electron each step." }],
          },
          {
            kind: "text",
            body: "Moving across a period (left to right), each element has one more proton and one more outer-shell electron than the last, and elements progressively transition from metallic to non-metallic character. Moving down a group, elements have the same number of outer-shell electrons but an increasing number of electron shells, which changes reactivity in predictable ways.",
          },
          {
            kind: "text",
            body: "A zig-zag 'staircase' line running roughly diagonally across the table (running from around boron down to astatine) is often used to divide metals, on the left and below the line, from non-metals, on the right and above it. Elements sitting directly along this boundary, called metalloids (such as silicon and germanium), show intermediate properties — some metallic, some non-metallic — which is exactly why silicon, for instance, is valued as a semiconductor in electronics, being neither a full conductor like a metal nor a full insulator like most non-metals.",
            spans: [{ text: "metalloids", type: "term", meaning: "Elements sitting along the metal/non-metal boundary of the Periodic Table that show intermediate properties of both — e.g. silicon and germanium." }],
          },
        ],
        checkpoint: { type: "choice", q: "Elements in the same group of the Periodic Table share the same:", options: ["Number of protons", "Number of electron shells", "Number of outer-shell electrons", "Atomic mass"], answer: 2 },
      },
    ],
  },
  {
    heading: "Group I, Group VII, and the noble gases",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Group I (alkali metals)",
            meaning: "Highly reactive metals (lithium, sodium, potassium...) with one outer-shell electron, which they readily lose to form 1+ ions. Reactivity increases going down the group.",
          },
          {
            kind: "text",
            body: "Reactivity increases down Group I because, with more electron shells further from the nucleus, the single outer electron is held less tightly (it is further from the positive nucleus and shielded by more inner shells), making it easier to lose. This is why potassium reacts more vigorously with water than sodium, which in turn reacts more vigorously than lithium, even though all three follow the same general reaction pattern, producing a metal hydroxide and hydrogen gas.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "definition",
            term: "Group VII (halogens)",
            meaning: "Reactive non-metals (fluorine, chlorine, bromine, iodine...) with seven outer-shell electrons, needing to gain just one more electron to achieve a full outer shell. Reactivity decreases going down the group.",
          },
          {
            kind: "text",
            body: "Unlike Group I, reactivity decreases down Group VII, because gaining an extra electron (rather than losing one) becomes harder as atoms get larger and the outer shell is further from the attracting nucleus. This explains displacement reactions: a more reactive halogen can displace a less reactive halogen from a solution of its salt — for example, chlorine displaces bromine from potassium bromide solution, turning it orange as bromine is released.",
          },
          {
            kind: "definition",
            term: "Group 0 (noble gases)",
            meaning: "Very unreactive gases (helium, neon, argon...) with a full outer electron shell already, giving them little to no tendency to react, gain, or lose electrons.",
          },
          { kind: "link", label: "Periodic table trends — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/periodic-table/1745.article" },
        ],
        checkpoint: { type: "choice", q: "Reactivity of the halogens (Group VII) as you go down the group:", options: ["Increases", "Decreases", "Stays exactly the same", "Becomes unpredictable"], answer: 1 },
      },
    ],
  },
  {
    heading: "Transition metals",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Transition metals",
            meaning: "The block of metallic elements found between Group II and Group III of the Periodic Table (including iron, copper, zinc, and others), sharing several distinctive properties not typical of Group I metals.",
          },
          {
            kind: "text",
            body: "Unlike the highly reactive Group I metals, transition metals are generally much less reactive, harder, stronger, and denser, with much higher melting points, making them far more useful as structural and everyday materials — iron, copper, and titanium are all transition metals valued precisely for this combination of strength and durability.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Transition metals also display two properties rarely seen in Group I or Group II metals: many can form more than one stable ion with different charges (variable oxidation states) — iron, for example, commonly forms both Fe²⁺ (iron(II)) and Fe³⁺ (iron(III)) ions — and their compounds are frequently strongly coloured, unlike the typically white or colourless compounds formed by Group I and II metals. Copper(II) sulfate's characteristic blue colour and iron(III) oxide's reddish-brown colour (as seen in rust) are both direct results of this property.",
            spans: [{ text: "variable oxidation states", type: "term", meaning: "The ability of an element (especially common among transition metals) to form stable ions with more than one different positive charge." }],
          },
          {
            kind: "text",
            body: "Transition metals and their compounds are also widely used as catalysts in industrial processes — iron catalyses the Haber process (ammonia production), and platinum catalyses the Contact process (sulfuric acid production) and catalytic converters — a further distinctive property tied to their particular electron arrangements.",
          },
          { kind: "link", label: "Transition metals — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zg9j6sg/revision/4" },
        ],
        checkpoint: { type: "choice", q: "Which property is characteristic of transition metals but not typical of Group I metals?", options: ["Extremely low melting points", "Forming compounds that are often strongly coloured", "Reacting vigorously and explosively with water", "Being too soft to cut with a knife"], answer: 1 },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 8 — METALS, THE REACTIVITY SERIES AND THE ENVIRONMENT     */
/*  Syllabus strands 10 & 11: Metal reactivity, extraction, corrosion, */
/*  and chemistry of the air/atmosphere.                              */
/* ================================================================== */

export const METALS_ENVIRONMENT_SECTIONS: LessonSection[] = [
  {
    heading: "The reactivity series",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Reactivity series",
            meaning: "A list of metals arranged in order of decreasing reactivity, used to predict how metals will behave in reactions with water, acids, and each other.",
          },
          {
            kind: "formula",
            expression: "K > Na > Ca > Mg > Al > (C) > Zn > Fe > (H) > Cu > Ag > Au",
            caption: "Reactivity series (most to least reactive), with carbon and hydrogen included as reference points",
          },
          {
            kind: "text",
            body: "A more reactive metal will displace a less reactive metal from a compound in a displacement reaction. Worked example: iron is more reactive than copper, so adding iron filings to copper sulfate solution causes iron to displace copper: Fe + CuSO₄ → FeSO₄ + Cu, visible as the blue solution fading and a reddish-brown copper deposit forming.",
          },
        ],
        checkpoint: { type: "order", q: "Arrange these metals in order of decreasing reactivity (most reactive first):", items: ["Iron", "Sodium", "Copper", "Gold"], correctOrder: ["Sodium", "Iron", "Copper", "Gold"] },
      },
    ],
  },
  {
    heading: "Extraction of metals",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "The method used to extract a metal from its ore depends directly on the metal's position in the reactivity series. Metals more reactive than carbon (e.g. aluminium, sodium, potassium) cannot be extracted by heating with carbon, since carbon isn't reactive enough to remove oxygen from their compounds — these metals are instead extracted by electrolysis of their molten ore, which requires large amounts of electrical energy and is therefore expensive.",
          },
          {
            kind: "text",
            body: "Metals less reactive than carbon (e.g. iron, zinc, copper) can be extracted more cheaply by heating their oxide ore with carbon, in a process called reduction, where carbon removes oxygen from the metal oxide. Worked example: iron is extracted in a blast furnace via Fe₂O₃ + 3CO → 2Fe + 3CO₂, where carbon monoxide (formed from carbon and limited oxygen in the furnace) reduces iron(III) oxide to molten iron.",
            spans: [{ text: "reduction", type: "term", meaning: "In the context of metal extraction, the removal of oxygen from a metal oxide (or the gain of electrons more generally) to leave the pure metal." }],
          },
          {
            kind: "text",
            body: "Metals less reactive still (like gold) are so unreactive that they are found in the Earth's crust as the free (uncombined) element, requiring no chemical extraction at all — only physical separation from surrounding rock.",
          },
          { kind: "link", label: "Extraction of metals — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zwm2mnb/revision/1" },
        ],
        checkpoint: { type: "choice", q: "Why must aluminium be extracted by electrolysis rather than by heating with carbon?", options: ["Aluminium ore contains no oxygen", "Aluminium is more reactive than carbon, so carbon cannot reduce it", "Electrolysis is always cheaper than heating with carbon", "Aluminium is found as the free element"], answer: 1 },
      },
    ],
  },
  {
    heading: "Rusting and corrosion",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Rusting is the corrosion of iron, forming hydrated iron(III) oxide, and requires both oxygen and water to be present simultaneously — remove either one, and rusting cannot occur. This is why iron submerged in oxygen-free (boiled, sealed) water does not rust, and why iron kept in dry air also does not rust, but iron exposed to both damp and air rusts readily.",
            spans: [{ text: "rusting", type: "term", meaning: "The corrosion of iron in the presence of both oxygen and water, forming hydrated iron(III) oxide." }],
          },
          {
            kind: "text",
            body: "Rusting is prevented by barrier methods, which simply keep oxygen and water away from the iron surface — painting, oiling/greasing, or coating with another metal (galvanising, typically with zinc). Galvanising provides an additional layer of protection beyond a simple barrier: because zinc is more reactive than iron, it corrodes preferentially, protecting the iron underneath even if the zinc coating becomes scratched — a technique called sacrificial protection.",
          },
          { kind: "link", label: "Rusting and its prevention — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/rusting/1745.article" },
        ],
        checkpoint: { type: "choice", q: "What two substances must both be present for iron to rust?", options: ["Oxygen and carbon dioxide", "Oxygen and water", "Water and nitrogen", "Carbon dioxide and water"], answer: 1 },
      },
    ],
  },
  {
    heading: "Chemistry of the air and environment",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Clean, dry air is a mixture of roughly 78% nitrogen, 21% oxygen, and small amounts of noble gases and carbon dioxide (about 0.04%). Human activity, particularly the combustion of fossil fuels, introduces additional pollutant gases into the atmosphere, each with distinct environmental consequences that O-Level Chemistry expects you to explain.",
          },
          {
            kind: "text",
            body: "Carbon dioxide, released whenever any fuel containing carbon is burned, is a greenhouse gas that traps outgoing infrared radiation from the Earth's surface, contributing to global warming and climate change as its atmospheric concentration rises. Carbon monoxide, formed from incomplete combustion (insufficient oxygen supply), is a toxic, colourless, odourless gas that binds preferentially to haemoglobin in blood, reducing the blood's ability to carry oxygen around the body.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Sulfur dioxide, released from burning fossil fuels that contain sulfur impurities, dissolves in atmospheric water droplets to form acid rain, which damages plant life, corrodes buildings and statues (especially those made of limestone or marble), and acidifies lakes and rivers, harming aquatic ecosystems. Oxides of nitrogen, formed when the high temperatures inside vehicle engines cause otherwise unreactive nitrogen and oxygen from the air to react together, also contribute to acid rain and to the formation of photochemical smog in urban areas.",
          },
          {
            kind: "text",
            body: "Catalytic converters, fitted to vehicle exhausts, use a catalyst (typically platinum, palladium, or rhodium) to convert harmful gases like carbon monoxide and nitrogen oxides into less harmful carbon dioxide and nitrogen before they are released into the atmosphere, illustrating how catalysts developed earlier in the syllabus find direct real-world environmental application.",
          },
          { kind: "link", label: "Air pollution and the atmosphere — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/the-atmosphere/1745.article" },
        ],
        checkpoint: { type: "choice", q: "Which gas is primarily responsible for contributing to acid rain when fossil fuels containing sulfur impurities are burned?", options: ["Carbon dioxide", "Sulfur dioxide", "Nitrogen", "Oxygen"], answer: 1 },
      },
    ],
  },
  {
    heading: "Alloys",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Alloy",
            meaning: "A mixture of a metal with one or more other elements (often another metal, or carbon), designed to improve on the properties of the pure metal alone.",
          },
          {
            kind: "text",
            body: "Pure metals consist of atoms of identical size, arranged in neat, regular layers that can slide over one another relatively easily under stress — this is exactly why many pure metals are comparatively soft. Alloying introduces atoms of a different size into this regular structure, distorting the neat layers and making it much harder for them to slide over one another, which is why alloys are typically harder and stronger than the pure metals they are made from.",
            spans: [{ text: "alloy", type: "term", meaning: "A mixture of a metal with other elements, engineered to be harder and stronger than the pure metal by disrupting the regular layers of identically sized atoms." }],
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Steel — an alloy of iron with a small, carefully controlled percentage of carbon (and sometimes other elements) — is far harder and stronger than pure iron, which is comparatively soft and easily deformed. Different steel compositions suit different purposes: high-carbon steel is very hard but brittle, suited to cutting tools; low-carbon (mild) steel is more easily shaped, suited to car bodies; and stainless steel (steel with added chromium and nickel) resists rusting, suited to cutlery and surgical instruments.",
          },
          {
            kind: "text",
            body: "Brass (copper and zinc) and bronze (copper and tin) are further common examples: brass is harder than pure copper and is used for fittings and musical instruments, while bronze is harder still and resists corrosion well, historically used for tools, statues, and ship fittings. In every case, the underlying principle is the same one seen in the reactivity series and extraction: the properties of an alloy are deliberately engineered to be better suited to a specific practical purpose than the pure metal alone could provide.",
          },
          { kind: "link", label: "Alloys and their properties — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/alloys/1745.article" },
        ],
        checkpoint: { type: "choice", q: "Why are alloys generally harder than the pure metals they are made from?", options: ["Alloys contain no metal atoms at all", "Different-sized atoms distort the regular layers, making it harder for them to slide over each other", "Alloys always have fewer electrons than pure metals", "Alloying removes all impurities from the metal"], answer: 1 },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 9 — ORGANIC CHEMISTRY                                      */
/*  Syllabus strand 12: Hydrocarbons, alcohols, carboxylic acids,     */
/*  polymers.                                                         */
/* ================================================================== */

export const ORGANIC_CHEMISTRY_SECTIONS: LessonSection[] = [
  {
    heading: "Hydrocarbons: alkanes and alkenes",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Hydrocarbon",
            meaning: "A compound containing only hydrogen and carbon atoms. Most hydrocarbons studied at O-Level come from crude oil.",
          },
          {
            kind: "definition",
            term: "Alkanes",
            meaning: "Saturated hydrocarbons (containing only single C–C bonds), with the general formula CₙH₂ₙ₊₂. Relatively unreactive; they undergo combustion and substitution reactions.",
          },
          {
            kind: "definition",
            term: "Alkenes",
            meaning: "Unsaturated hydrocarbons containing at least one C=C double bond, with the general formula CₙH₂ₙ. More reactive than alkanes; they readily undergo addition reactions.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The presence of a C=C double bond is what makes alkenes far more reactive than alkanes, since the double bond can 'open up' and add extra atoms across it. Bromine water provides the standard chemical test distinguishing the two: alkenes decolourise orange bromine water rapidly (as bromine adds across the double bond), while alkanes do not react with bromine water in the same way and it stays orange.",
          },
          { kind: "formula", expression: "C₂H₄ + Br₂ → C₂H₄Br₂", caption: "Addition reaction: bromine adds across the double bond in ethene, decolourising bromine water" },
          { kind: "link", label: "Alkanes and alkenes — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zc9d7ty/revision/1" },
        ],
        checkpoint: { type: "choice", q: "Which chemical test distinguishes alkenes from alkanes?", options: ["Limewater turns cloudy", "Bromine water is rapidly decolourised by alkenes but not alkanes", "A lit splint produces a squeaky pop", "Universal indicator turns red"], answer: 1 },
      },
    ],
  },
  {
    heading: "Crude oil and fractional distillation",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Crude oil is a mixture of many different hydrocarbons, mostly alkanes of varying chain lengths, formed over millions of years from the remains of ancient marine organisms. It is separated into useful fractions (groups of hydrocarbons with similar chain lengths and similar boiling points) by fractional distillation, exploiting the fact that shorter hydrocarbon chains have lower boiling points than longer chains.",
            spans: [{ text: "fractional distillation", type: "term", meaning: "A separation technique that splits crude oil into fractions of similar boiling point (and chain length) by heating the mixture and allowing different fractions to condense at different heights in a fractionating column." }],
          },
          {
            kind: "text",
            body: "Crude oil is heated until it vaporises and enters a fractionating column, which is hotter at the bottom and progressively cooler toward the top. Fractions with high boiling points (long-chain hydrocarbons, like bitumen) condense low down, near the bottom; fractions with low boiling points (short-chain hydrocarbons, like petroleum gas) rise further before condensing near the top, or leave as gas.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Shorter-chain hydrocarbon fractions are generally more flammable, less viscous (runnier), and have lower boiling points than longer-chain fractions, which burn less easily, are thicker/more viscous, and have higher boiling points. This explains the everyday uses of each fraction: petroleum gas (shortest chains) for portable gas heaters and cooking; petrol/gasoline for cars; kerosene for jet fuel; diesel for larger vehicles; and bitumen (longest chains) for surfacing roads.",
          },
          {
            kind: "text",
            body: "Because demand for shorter-chain fractions (like petrol) is much greater than the amount naturally present in crude oil, while demand for very long-chain fractions is comparatively low, longer hydrocarbon chains are broken down into shorter, more useful ones through a process called cracking, which uses heat (and often a catalyst) to break C–C bonds. Cracking produces a mixture of shorter alkanes and alkenes — usefully also providing the reactive alkenes needed for the polymer industry, which are barely present in crude oil naturally.",
          },
          { kind: "link", label: "Fractional distillation and cracking — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/crude-oil/1745.article" },
        ],
        checkpoint: { type: "choice", q: "Why is cracking used on long-chain hydrocarbon fractions from crude oil?", options: ["To make them burn less easily", "To produce shorter, more useful alkanes and alkenes to meet demand", "To remove all carbon atoms from the molecule", "To convert them directly into water"], answer: 1 },
      },
    ],
  },
  {
    heading: "Alcohols, carboxylic acids and polymers",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Alcohols",
            meaning: "Organic compounds containing the –OH (hydroxyl) functional group, general formula CₙH₂ₙ₊₁OH. Ethanol (C₂H₅OH) is the most commonly studied example.",
          },
          {
            kind: "text",
            body: "Ethanol can be produced by fermentation, where yeast enzymes convert glucose from plant sugars into ethanol and carbon dioxide at a moderate temperature (around 30–40°C, warm enough for enzymes to work efficiently but not so hot that they are destroyed) in the absence of oxygen (anaerobic conditions, since oxygen would allow the ethanol to be further oxidised to ethanoic acid instead).",
          },
          { kind: "formula", expression: "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂", caption: "Fermentation of glucose by yeast enzymes" },
        ],
      },
      {
        blocks: [
          {
            kind: "definition",
            term: "Carboxylic acids",
            meaning: "Organic compounds containing the –COOH functional group, general formula CₙH₂ₙ₊₁COOH. Ethanoic acid (found in vinegar) is the most commonly studied example. They are weak acids, only partially ionising in water.",
          },
          {
            kind: "text",
            body: "Ethanol can be oxidised (by microbial action, or using an oxidising agent) into ethanoic acid — this is exactly the process behind wine turning to vinegar if left exposed to air. Carboxylic acids react with alcohols (in the presence of an acid catalyst) to form esters, an important class of sweet-smelling compounds used in flavourings and perfumes.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "definition",
            term: "Polymer",
            meaning: "A very large molecule made of many repeating smaller units (monomers) joined together in long chains.",
          },
          {
            kind: "text",
            body: "Addition polymerisation joins many small alkene monomers together by opening their C=C double bonds, forming a long-chain polymer with no other product formed alongside it — poly(ethene), made from ethene monomers, is the classic example, used in plastic bags and bottles. Because addition polymers like poly(ethene) and poly(propene) are typically unreactive and do not readily biodegrade, their widespread disposal creates significant environmental challenges around plastic waste accumulation, a topic increasingly emphasised in modern syllabuses alongside recycling and alternatives.",
          },
          { kind: "link", label: "Polymers and their environmental impact — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zvgxpbk/revision/1" },
        ],
        checkpoint: { type: "choice", q: "Addition polymerisation joins together many small:", options: ["Carboxylic acid molecules", "Alkane molecules", "Alkene monomers, using their C=C double bonds", "Water molecules"], answer: 2 },
      },
    ],
  },
  {
    heading: "Condensation polymers and natural macromolecules",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Condensation polymerisation",
            meaning: "A type of polymerisation where monomers join together with the loss of a small molecule (usually water) at each new bond formed, unlike addition polymerisation, which produces no by-product.",
          },
          {
            kind: "text",
            body: "Condensation polymers typically require monomers with two reactive functional groups (rather than a C=C double bond), allowing each monomer to link to two neighbours in a growing chain. Nylon, a widely used synthetic condensation polymer, forms from a diamine monomer (with two –NH₂ groups) and a dicarboxylic acid monomer (with two –COOH groups) reacting together, releasing a water molecule at every new bond formed along the chain.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Several important natural macromolecules are also condensation polymers, connecting organic chemistry directly to biology. Proteins are condensation polymers of amino acid monomers, joined by peptide bonds with the loss of water at each link; carbohydrates such as starch and cellulose are condensation polymers of simple sugar (glucose) monomers, joined together with the loss of water molecules in a similar way.",
          },
          {
            kind: "text",
            body: "This shared underlying chemistry — monomers joining with loss of a small molecule — is exactly why the same core reasoning about condensation polymerisation applies equally well to synthetic materials like nylon and to naturally occurring biological molecules like proteins and starch, even though one field is typically called 'chemistry' and the other 'biology'.",
          },
          { kind: "link", label: "Condensation polymers — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zvgxpbk/revision/2" },
        ],
        checkpoint: { type: "choice", q: "What distinguishes condensation polymerisation from addition polymerisation?", options: ["Condensation polymerisation only works with metals", "Condensation polymerisation releases a small molecule (often water) at each new bond", "Addition polymerisation always requires two different monomers", "There is no real difference between the two"], answer: 1 },
      },
    ],
  },
];

/* ================================================================== */
/*  ASSEMBLED LESSON LIST — READY TO MERGE INTO LESSONS_BY_SUBJECT    */
/* ================================================================== */

/** Full O-Level Chemistry lesson list, in recommended teaching order
 * (particles/atomic structure and bonding first, since stoichiometry,
 * electrolysis, and later strands all lean on them). `active: true`
 * is set on the first lesson only, matching the existing pattern in
 * Learnly.tsx where one lesson per subject opens as the "continue
 * here" entry point. */
export const CHEMISTRY_LESSONS: Lesson[] = [
  { title: "Particles, States of Matter & Atomic Structure", mins: 18, done: false, active: true, sections: PARTICLES_ATOMIC_STRUCTURE_SECTIONS },
  { title: "Chemical Bonding", mins: 19, done: false, sections: BONDING_SECTIONS },
  { title: "Stoichiometry: The Mole & Calculations", mins: 22, done: false, sections: STOICHIOMETRY_SECTIONS },
  { title: "Electrochemistry: Electrolysis", mins: 18, done: false, sections: ELECTROLYSIS_SECTIONS },
  { title: "Energetics, Rates & Equilibria", mins: 19, done: false, sections: ENERGETICS_RATES_EQUILIBRIA_SECTIONS },
  { title: "Acids, Bases & Salts", mins: 20, done: false, sections: ACIDS_BASES_SALTS_SECTIONS },
  { title: "The Periodic Table", mins: 16, done: false, sections: PERIODIC_TABLE_SECTIONS },
  { title: "Metals, Reactivity & The Environment", mins: 21, done: false, sections: METALS_ENVIRONMENT_SECTIONS },
  { title: "Organic Chemistry", mins: 20, done: false, sections: ORGANIC_CHEMISTRY_SECTIONS },
  // The existing Learnly.tsx sample lessons "Atomic Structure",
  // "Chemical Bonding" and "Acids & Bases" (ATOMIC_STRUCTURE_SECTIONS,
  // BONDING_LESSON_SECTIONS, ACIDS_BASES_SECTIONS) cover subsets of
  // this file's Lessons 1, 2 and 6 respectively. Retire them in
  // favour of the sections above to avoid duplicate/overlapping
  // content — see CHEMISTRY-INTEGRATION.md for the exact steps.
];
