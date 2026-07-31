/* ================================================================== */
/*  LEARNLY — O-LEVEL BIOLOGY SYLLABUS CONTENT                        */
/* ================================================================== */
/*
  SOURCE / ALIGNMENT
  -------------------
  This file provides full-syllabus lesson content for the Biology
  subject, aligned to the standard Cambridge O-Level Biology syllabus
  (5090), which is also the structure used by ZIMSEC, WAEC, and most
  Commonwealth "O-Level Biology" programmes:

    1. Characteristics and classification of living organisms
    2. Cells, movement in and out of cells
    3. Biological molecules, enzymes and nutrition
    4. Transport (plants and humans)
    5. Gas exchange and respiration
    6. Coordination, response and drugs
    7. Reproduction and inheritance (genetics)
    8. Ecology and human influence on the environment

  Nine lessons are provided below, grouping these eight syllabus
  strands into full-length, single-topic lessons (Transport, the
  largest strand, splits into two lessons — plant transport and human
  circulation — matching how Physics/Chemistry split their largest
  strands). Every lesson is written as real, self-contained textbook
  content: definitions, worked examples, labelled-diagram descriptions,
  and checkpoint questions a learner could actually study from — not
  placeholder text. Each lesson runs well over 1000 words of genuine
  teaching content across its steps.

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
  `BIOLOGY_LESSONS: Lesson[]` array ready to replace (or be merged
  into) the `biology:` entry of `LESSONS_BY_SUBJECT` in Learnly.tsx.

  See BIOLOGY-INTEGRATION.md (delivered alongside this file) for the
  exact merge steps — no UI code is run or modified by this file.

  IMPORTANT — GraphBlock note:
  `fn` must be a plain JS function (it is called at render time by the
  existing canvas-graphing code in Learnly.tsx), so it cannot be
  serialized to JSON. That's fine here because this file is TypeScript,
  imported directly as code — not loaded as a JSON data file.
*/

import type { Lesson, LessonSection } from "./Learnly.types";
// NOTE: If your project does not already export these types from a
// shared module, see BIOLOGY-INTEGRATION.md — you can alternatively
// delete this import line entirely and paste the lesson arrays
// directly into Learnly.tsx below the existing lesson-section
// constants, where `Lesson`, `LessonSection`, etc. are already in scope.

/* ================================================================== */
/*  LESSON 1 — CHARACTERISTICS & CLASSIFICATION OF LIVING ORGANISMS   */
/*  Syllabus strand 1: What makes something "alive", and how living   */
/*  things are grouped.                                               */
/* ================================================================== */

export const CHARACTERISTICS_CLASSIFICATION_SECTIONS: LessonSection[] = [
  {
    heading: "The eight characteristics of life",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Biology is the study of living organisms, and every living thing — from a bacterium to a blue whale — shares a set of characteristic life processes. Biologists remember these using the mnemonic MRS GREN: Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition. An organism does not need to display every process at every single moment, but it must be capable of all of them at some point to be classed as living.",
            spans: [{ text: "MRS GREN", type: "term", meaning: "A mnemonic for the seven (sometimes listed as eight) life processes: Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition." }],
          },
          { kind: "definition", term: "Movement", meaning: "An action by an organism, or part of it, causing a change of position or place. In animals this is usually whole-body locomotion; in plants it is often just growth movements, such as roots growing downward or leaves turning toward light." },
        ],
      },
      {
        blocks: [
          { kind: "definition", term: "Respiration", meaning: "The chemical reactions in cells that break down nutrient molecules to release energy for metabolism. This happens in every living cell, continuously, and is not the same as breathing (gas exchange)." },
          {
            kind: "text",
            body: "Sensitivity is the ability to detect and respond to changes in the internal or external environment, called stimuli. Growth is a permanent increase in size and dry mass through an increase in cell number, cell size, or both. Reproduction is the process by which organisms produce offspring, ensuring the continuation of the species. Excretion is the removal from organisms of the waste products of metabolism, toxic materials, and substances in excess of requirements — distinct from egestion, which is simply the removal of undigested food.",
            spans: [{ text: "Excretion", type: "term", meaning: "Removal of metabolic waste products (e.g. carbon dioxide, urea) — not the same as egestion, which removes undigested food that never entered the body's cells." }],
          },
        ],
        checkpoint: { type: "choice", q: "A student says 'egestion and excretion are the same thing.' What is wrong with this statement?", options: ["Nothing, they are identical", "Egestion removes undigested food; excretion removes metabolic waste made by cells", "Excretion only happens in plants", "Egestion is the same as respiration"], answer: 1 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Nutrition is the taking in of nutrients that are organic substances and mineral ions, containing raw materials or energy for growth and tissue repair, absorbing and assimilating them. Nutrition splits organisms into two broad groups: autotrophs (such as green plants), which manufacture their own organic nutrients from simple inorganic raw materials using light energy, and heterotrophs (such as animals and fungi), which obtain their organic nutrients from other organisms.",
            spans: [
              { text: "autotrophs", type: "term", meaning: "Organisms that make their own food from simple inorganic substances, usually via photosynthesis — e.g. green plants and algae." },
              { text: "heterotrophs", type: "term", meaning: "Organisms that cannot make their own food and must consume other organisms to obtain organic nutrients — e.g. animals, fungi." },
            ],
          },
          { kind: "formula", expression: "MRS GREN = Movement + Respiration + Sensitivity + Growth + Reproduction + Excretion + Nutrition", caption: "All seven processes together define a living organism" },
        ],
        checkpoint: { type: "blank", q: "A virus can reproduce but only inside a host cell, and shows none of the other life processes independently. Most biologists therefore classify viruses as ____ (living / non-living).", answer: "non-living", hint: "It must be capable of ALL the MRS GREN processes independently to count as living" },
      },
    ],
  },
  {
    heading: "Classification and the binomial system",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Classification is the organisation of living organisms into groups according to their similarities, historically based on observable (phenotypic) features, and increasingly today on genetic relationships revealed by DNA sequencing. The largest, broadest groups are called kingdoms, and organisms are progressively divided into smaller, more specific groups sharing more features in common, down through phylum, class, order, family, genus, and finally species.",
            spans: [{ text: "species", type: "term", meaning: "A group of organisms with similar characteristics that can interbreed and produce fertile offspring." }],
          },
          { kind: "definition", term: "Species", meaning: "A group of organisms that can potentially interbreed to produce fertile offspring. This is the basic, most specific unit of classification." },
        ],
      },
      {
        blocks: [
          {
            kind: "diagram",
            caption: "The classification hierarchy, broadest to narrowest",
            nodes: [
              { x: 200, y: 30, label: "Kingdom" },
              { x: 200, y: 80, label: "Phylum" },
              { x: 200, y: 130, label: "Class → Order → Family" },
              { x: 200, y: 180, label: "Genus" },
              { x: 200, y: 220, label: "Species" },
            ],
            edges: [[0, 1], [1, 2], [2, 3], [3, 4]],
          },
          {
            kind: "text",
            body: "Every species is given a unique two-part scientific name under the binomial system devised by Carl Linnaeus, avoiding the confusion of local common names, which vary between languages and regions. The first word is the genus (always capitalised), and the second is the species (always lower case); both are conventionally written in italics, e.g. Homo sapiens for modern humans, or Panthera leo for the lion.",
            spans: [{ text: "binomial system", type: "term", meaning: "The internationally standard system of naming species using two parts: genus name, then species name, e.g. Homo sapiens." }],
          },
        ],
        checkpoint: { type: "choice", q: "In the scientific name Panthera leo, what does 'Panthera' represent?", options: ["The species", "The genus", "The kingdom", "The common name"], answer: 1 },
      },
    ],
  },
  {
    heading: "The five kingdoms",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Living organisms are traditionally divided into five kingdoms. The Animalia (animals) are multicellular organisms with cells lacking cell walls, generally able to move and feeding heterotrophically. The Plantae (plants) are multicellular organisms with cells containing cellulose cell walls and, in most cells, chloroplasts, feeding autotrophically via photosynthesis. The Fungi (moulds, yeasts, mushrooms) have cell walls made of chitin rather than cellulose, cannot photosynthesise, and feed saprotrophically — releasing enzymes onto food and absorbing the digested products.",
            spans: [{ text: "saprotrophically", type: "term", meaning: "A form of nutrition where an organism secretes digestive enzymes onto dead or decaying material outside its body, then absorbs the soluble products." }],
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The Prokaryotae (bacteria) are single-celled organisms lacking a true, membrane-bound nucleus — their genetic material floats freely in the cytoplasm as a single circular loop of DNA. They also lack mitochondria and other membrane-bound organelles. The Protoctista is a diverse catch-all kingdom of mostly single-celled organisms that don't fit neatly elsewhere, including Amoeba and algae such as Chlorella.",
            spans: [{ text: "Prokaryotae", type: "term", meaning: "The kingdom of bacteria — single-celled organisms without a true, membrane-bound nucleus." }],
          },
          { kind: "link", label: "The five kingdoms of life — overview", url: "https://www.biologyonline.com/dictionary/five-kingdom-classification" },
        ],
        checkpoint: { type: "blank", q: "An organism's cells have no true nucleus and its DNA is a single circular loop free in the cytoplasm. Which kingdom does it belong to?", answer: "Prokaryotae", hint: "Bacteria lack a membrane-bound nucleus" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Viruses sit outside this five-kingdom system entirely, and their classification is genuinely debated among biologists. A virus is a tiny, non-cellular particle consisting of genetic material (DNA or RNA) enclosed in a protein coat, incapable of independent metabolism, growth, or reproduction — it can only replicate by hijacking the biochemical machinery of a living host cell, inserting its genetic material and forcing the host to manufacture new virus particles. Because a virus cannot independently carry out most of the MRS GREN processes, most biologists classify viruses as non-living, though this remains a genuinely contested boundary case rather than a settled fact.",
            spans: [{ text: "virus", type: "term", meaning: "A tiny, non-cellular infectious particle made of genetic material in a protein coat, able to replicate only inside a living host cell." }],
          },
          { kind: "definition", term: "Pathogen", meaning: "Any disease-causing organism or agent, including certain bacteria, viruses, fungi, and protoctists." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Dichotomous keys are a practical classification tool used to identify an unknown organism, working through a series of paired statements, each offering two contrasting options about an observable feature (e.g. 'has wings / does not have wings'), where choosing the correct option at each stage leads either to another pair of statements or to the final identification. Because each step relies on a clear, observable, either/or distinction, a well-constructed dichotomous key allows even an unfamiliar organism to be reliably identified without needing to already know what it is.",
            spans: [{ text: "dichotomous key", type: "term", meaning: "A tool for identifying organisms using a series of paired, either/or statements about observable features, each choice narrowing down the possibilities until the organism is identified." }],
          },
          {
            kind: "text",
            body: "Worked example: given the paired statement 'Has a backbone? Yes → go to statement 2. No → invertebrate.', an organism showing a clear internal vertebral column would be directed onward to further vertebrate-specific statements (e.g. distinguishing fish, amphibians, reptiles, birds and mammals by features like scales, feathers, or fur), while an organism without one is immediately classified as an invertebrate and the key ends there for that branch.",
          },
        ],
        checkpoint: { type: "choice", q: "Why can viruses not simply be added as a sixth kingdom alongside the existing five?", options: ["They are too small to observe", "They are non-cellular and cannot independently carry out most life processes, making their status as 'living' genuinely disputed", "They only infect plants, not animals", "They have no genetic material at all"], answer: 1 },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 2 — CELLS & MOVEMENT OF SUBSTANCES IN AND OUT OF CELLS     */
/*  Syllabus strand 2: Cell structure, specialisation, and diffusion, */
/*  osmosis and active transport.                                    */
/* ================================================================== */

export const CELLS_MOVEMENT_SECTIONS: LessonSection[] = [
  {
    heading: "Animal and plant cells compared",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "All living organisms are built from cells — the basic structural and functional unit of life. Every cell contains a nucleus (or, in bacteria, a nucleoid region), cytoplasm where chemical reactions occur, and a cell membrane controlling what enters and leaves. Plant and animal cells share these core features but differ in three key extras that reflect their different lifestyles.",
            spans: [{ text: "cell membrane", type: "term", meaning: "A thin, partially permeable structure surrounding the cytoplasm, controlling the exchange of materials between the cell and its environment." }],
          },
          { kind: "definition", term: "Nucleus", meaning: "A structure, enclosed by a membrane, that contains the chromosomes (genetic material) and controls the activities of the cell." },
        ],
      },
      {
        blocks: [
          {
            kind: "diagram",
            caption: "Extra structures found in plant cells but not animal cells",
            nodes: [
              { x: 90, y: 60, label: "Cell wall (cellulose)" },
              { x: 310, y: 60, label: "Chloroplasts" },
              { x: 200, y: 150, label: "Large permanent vacuole" },
            ],
          },
          {
            kind: "text",
            body: "Plant cells possess a rigid cellulose cell wall outside the cell membrane, giving the cell a fixed shape and structural support so plants can stand upright without a skeleton. Most plant cells also contain chloroplasts, the organelles where photosynthesis occurs, and a large, permanent, sap-filled vacuole that maintains cell rigidity (turgor) and stores cell sap. Animal cells lack all three, have an irregular shape, and any vacuoles present are small and temporary.",
          },
        ],
        checkpoint: { type: "choice", q: "Which structure allows plant cells to keep a fixed, rigid shape even without a skeleton?", options: ["Nucleus", "Cell membrane", "Cellulose cell wall", "Mitochondrion"], answer: 2 },
      },
    ],
  },
  {
    heading: "Specialised cells and organisation levels",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Multicellular organisms show cell specialisation — cells become adapted in structure to carry out a specific function efficiently, at the cost of being able to do anything else. A red blood cell, for example, is packed with haemoglobin and has no nucleus, maximising the internal space available for carrying oxygen; a nerve cell (neurone) is extremely elongated with branching endings, allowing it to carry electrical impulses over long distances and connect to many other cells.",
            spans: [{ text: "cell specialisation", type: "term", meaning: "The process by which cells develop different structures suited to a particular function." }],
          },
          { kind: "definition", term: "Root hair cell", meaning: "A specialised plant cell with a long, thin extension into the soil, greatly increasing surface area for water and mineral ion absorption." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "In complex organisms, similar specialised cells are grouped together into a tissue — a group of cells with similar structures, working together to perform a shared function (e.g. muscle tissue, xylem tissue). Different tissues working together to perform a particular function form an organ (e.g. the heart, a leaf), and different organs working together form an organ system (e.g. the digestive system), the highest level of organisation below the whole organism.",
            spans: [{ text: "tissue", type: "term", meaning: "A group of cells with similar structure, working together to perform a shared function." }],
          },
          { kind: "formula", expression: "Cell → Tissue → Organ → Organ System → Organism", caption: "The levels of biological organisation, simplest to most complex" },
        ],
        checkpoint: { type: "order", q: "Arrange these levels of organisation from simplest to most complex:", items: ["Organ system", "Tissue", "Cell", "Organ"], correctOrder: ["Cell", "Tissue", "Organ", "Organ system"] },
      },
    ],
  },
  {
    heading: "Diffusion",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Diffusion is the net movement of particles from a region of their higher concentration to a region of their lower concentration, down a concentration gradient, as a result of the random motion of particles. It requires no energy input from the cell (it is a passive process), and continues until particles are evenly distributed, though random motion continues even at equilibrium.",
            spans: [{ text: "diffusion", type: "term", meaning: "Net movement of particles from an area of higher concentration to an area of lower concentration, down a concentration gradient, due to random particle motion." }],
          },
          { kind: "definition", term: "Concentration gradient", meaning: "The difference in concentration of a substance between two regions, which determines the direction and rate of diffusion." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Diffusion is how oxygen moves from air in the alveoli (where its concentration is high) into blood (where it is lower), and how carbon dioxide moves the opposite way. The rate of diffusion increases with a steeper concentration gradient, a shorter diffusion distance, a larger surface area, and a higher temperature (since particles move faster). This is exactly why gas-exchange surfaces like alveoli and gills are thin and have a large surface area — to maximise diffusion rate.",
          },
          { kind: "link", label: "Diffusion in living organisms — overview", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/2-movement-of-substances/2-1-diffusion/2-1-1-diffusion/" },
        ],
        checkpoint: { type: "blank", q: "Alveoli walls are extremely thin and have a huge surface area. This structure maximises the rate of ____.", answer: "diffusion", hint: "The passive movement of gas particles down a concentration gradient" },
      },
    ],
  },
  {
    heading: "Osmosis and active transport",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Osmosis is a special case of diffusion: the net movement of water molecules from a region of higher water potential (dilute solution) to a region of lower water potential (concentrated solution), through a partially permeable membrane. Like diffusion, osmosis is passive and needs no energy from the cell — water simply moves down its own concentration gradient.",
            spans: [{ text: "osmosis", type: "term", meaning: "The net movement of water molecules from a region of higher water potential to a region of lower water potential, through a partially permeable membrane." }],
          },
          { kind: "definition", term: "Partially permeable membrane", meaning: "A membrane that allows some molecules (like water) to pass through freely, while restricting others (like large dissolved solutes)." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Placing plant cells in pure water causes them to take in water by osmosis and become turgid (firm, swollen) — the cellulose cell wall prevents bursting, unlike an animal cell in the same situation, which would lyse (burst) because it has no wall. Placing plant cells in a concentrated (hypertonic) solution causes water loss, and the cell becomes flaccid; in extreme cases the cell membrane pulls away from the cell wall entirely, a state called plasmolysis.",
            spans: [{ text: "plasmolysis", type: "term", meaning: "The shrinking of plant cell contents and pulling away of the cell membrane from the cell wall, caused by severe water loss through osmosis." }],
          },
        ],
        checkpoint: { type: "choice", q: "An animal cell (e.g. a red blood cell) is placed in pure water. What happens to it?", options: ["It becomes turgid but stays intact, like a plant cell", "It takes in water by osmosis and bursts (lyses), since it has no cell wall", "Nothing — animal cells are unaffected by osmosis", "It shrinks and plasmolyses"], answer: 1 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Active transport is the movement of particles through a cell membrane from a region of lower concentration to a region of higher concentration (against the concentration gradient), using energy released from respiration. This is essential whenever an organism needs to absorb a substance that is already more concentrated inside the cell than outside — diffusion alone could never achieve this, since it always runs down the gradient.",
            spans: [{ text: "active transport", type: "term", meaning: "Movement of particles against a concentration gradient (low to high), requiring energy from respiration." }],
          },
          { kind: "formula", expression: "Diffusion & osmosis: high → low, no energy needed | Active transport: low → high, energy required", caption: "The key distinction between passive and active movement" },
          { kind: "link", label: "Active transport vs diffusion — comparison", url: "https://www.bbc.co.uk/bitesize/guides/z9j8jty/revision/3" },
        ],
        checkpoint: { type: "blank", q: "Root hair cells absorb mineral ions from soil even when soil ion concentration is lower than inside the cell. This must use ____ ____ (two words).", answer: "active transport", hint: "The only process that can move substances against a concentration gradient" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 3 — BIOLOGICAL MOLECULES, ENZYMES & NUTRITION              */
/*  Syllabus strand 3: Carbohydrates, proteins, lipids, enzyme action */
/*  and human/plant nutrition.                                       */
/* ================================================================== */

export const MOLECULES_ENZYMES_NUTRITION_SECTIONS: LessonSection[] = [
  {
    heading: "Carbohydrates, proteins and lipids",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "All living things are built from a small number of biological molecule classes. Carbohydrates contain the elements carbon, hydrogen, and oxygen (with hydrogen and oxygen usually in a 2:1 ratio, as in water) and serve mainly as an energy source. Simple sugars (monosaccharides) like glucose join together to form larger molecules: two sugars linked form a disaccharide (like sucrose), while many linked together form a polysaccharide, such as starch (energy storage in plants), glycogen (energy storage in animals), or cellulose (structural support in plant cell walls).",
            spans: [{ text: "polysaccharide", type: "term", meaning: "A large carbohydrate molecule made of many monosaccharide (simple sugar) units joined together, e.g. starch, glycogen, cellulose." }],
          },
          { kind: "definition", term: "Monosaccharide", meaning: "The simplest, single-unit form of a carbohydrate, e.g. glucose — the basic building block from which larger carbohydrates are made." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Proteins contain carbon, hydrogen, oxygen and nitrogen (some also contain sulfur), and are built from long chains of amino acid subunits folded into specific three-dimensional shapes. This shape is critical to function: proteins form structural materials (like keratin in hair, collagen in skin), transport molecules (like haemoglobin), antibodies, hormones, and — importantly for this lesson — enzymes.",
            spans: [{ text: "amino acid", type: "term", meaning: "The basic building-block subunit of proteins; long chains of amino acids fold to form a protein's specific three-dimensional shape." }],
          },
          {
            kind: "text",
            body: "Lipids (fats and oils) contain carbon, hydrogen and oxygen, but with far less oxygen relative to carbon and hydrogen than carbohydrates, making them energy-dense. Each lipid molecule is built from one glycerol molecule joined to three fatty acid chains. Lipids serve as long-term energy stores, thermal insulation, and make up cell membranes.",
          },
        ],
        checkpoint: { type: "choice", q: "Which biological molecule class is the only one of the three to routinely contain nitrogen as well as carbon, hydrogen and oxygen?", options: ["Carbohydrates", "Lipids", "Proteins", "All three contain nitrogen equally"], answer: 2 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Food tests allow these molecules to be identified in the laboratory. The Benedict's test detects reducing sugars: heating a food sample with blue Benedict's solution produces a colour change through green, yellow, to brick-red precipitate if reducing sugar is present, with more sugar giving a more complete colour change. The iodine test detects starch: adding iodine solution turns from browny-orange to blue-black if starch is present.",
          },
          { kind: "formula", expression: "Benedict's test: blue → green → yellow → orange → brick-red precipitate (increasing sugar)", caption: "Colour progression indicates roughly how much reducing sugar is present" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The Biuret test detects proteins: adding Biuret reagent (or sodium hydroxide followed by dilute copper sulfate) to a sample turns it from blue to purple/lilac if protein is present. The emulsion test detects lipids: shaking the sample vigorously with ethanol, then pouring into water, produces a cloudy white emulsion if fat is present (a clear solution indicates no fat).",
          },
          { kind: "link", label: "Food tests summary — practical biology", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/3-biological-molecules/3-2-food-tests/" },
        ],
        checkpoint: { type: "blank", q: "A food sample turns purple/lilac when Biuret reagent is added. This confirms the presence of ____.", answer: "protein", hint: "The Biuret test specifically detects this molecule class" },
      },
    ],
  },
  {
    heading: "Enzymes",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Enzymes are proteins that function as biological catalysts, speeding up the rate of specific chemical reactions in living organisms without being used up or permanently changed themselves. Each enzyme has an active site — a precisely shaped region into which its specific substrate molecule fits, much like a key fitting a particular lock, which is why enzymes are highly specific to one reaction (or a small group of very similar reactions).",
            spans: [
              { text: "enzyme", type: "term", meaning: "A protein that functions as a biological catalyst, speeding up a specific reaction without being permanently altered." },
              { text: "active site", type: "term", meaning: "The region of an enzyme molecule, precisely shaped to fit a specific substrate, where the catalysed reaction occurs." },
            ],
          },
          { kind: "definition", term: "Substrate", meaning: "The molecule an enzyme acts upon, binding to the enzyme's active site to undergo a reaction." },
        ],
      },
      {
        blocks: [
          {
            kind: "diagram",
            caption: "The lock-and-key model of enzyme action",
            nodes: [
              { x: 90, y: 100, label: "Enzyme (active site)" },
              { x: 200, y: 100, label: "Substrate binds" },
              { x: 310, y: 100, label: "Products released" },
            ],
            edges: [[0, 1], [1, 2]],
          },
        ],
        checkpoint: { type: "choice", q: "Why can an enzyme usually only catalyse one specific reaction (or a very similar group)?", options: ["Enzymes are always used up after one reaction", "The active site's shape is precisely complementary to only one substrate shape", "Enzymes work at random on any molecule they contact", "Enzymes contain carbohydrate, not protein"], answer: 1 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Enzyme activity is strongly affected by temperature and pH. As temperature rises from low levels, reaction rate increases because particles move faster and collide more often with sufficient energy (more successful collisions per second). However, past the enzyme's optimum temperature (around 37°C for most human enzymes), the rate falls sharply, because heat causes the enzyme's precise 3D shape — including the active site — to break down irreversibly. This is called denaturation.",
            spans: [{ text: "denaturation", type: "term", meaning: "A permanent change to an enzyme's (or other protein's) shape, caused by excess heat or extreme pH, which destroys its ability to function." }],
          },
          { kind: "graph", caption: "Typical enzyme activity vs. temperature — rises then collapses past the optimum", fn: (x) => x < 37 ? (x * x) / 20 : Math.max(0, 68.5 - (x - 37) * 6), domain: [0, 60], color: "mint" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Each enzyme also has an optimum pH, at which it works fastest; moving away from this optimum in either direction (too acidic or too alkaline) also denatures the enzyme, since pH affects the bonds holding its 3D shape together. Pepsin, a stomach protein-digesting enzyme, has an optimum pH around 2 (strongly acidic, matching stomach conditions), while most enzymes in the small intestine work best around pH 7–8.",
          },
          { kind: "link", label: "Enzymes: temperature and pH effects", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/3-biological-molecules/3-4-enzymes/" },
        ],
        checkpoint: { type: "blank", q: "Heating an enzyme far past its optimum temperature permanently destroys its active site shape. This process is called ____.", answer: "denaturation", hint: "The permanent loss of a protein's functional 3D shape" },
      },
    ],
  },
  {
    heading: "Human nutrition and digestion",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A balanced diet supplies carbohydrates and lipids (energy), proteins (growth and repair), vitamins and mineral ions (small quantities, essential for specific functions), fibre (roughage, aiding gut muscle movement), and water. Vitamin C deficiency causes scurvy; vitamin D deficiency (or lack of calcium) causes rickets in children (weak, bendable bones); iron deficiency causes anaemia (reduced oxygen-carrying capacity of blood).",
            spans: [{ text: "balanced diet", type: "term", meaning: "A diet containing all necessary nutrients in the correct proportions and quantities needed to maintain a healthy body." }],
          },
          { kind: "definition", term: "Digestion", meaning: "The breakdown of large, insoluble food molecules into small, soluble molecules that can be absorbed into the blood or lymph." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Digestion is both mechanical (chewing, and churning by stomach muscles, which increases surface area for enzymes) and chemical (enzyme-catalysed breakdown of large molecules). Carbohydrase enzymes (like amylase, present in saliva and pancreatic juice) break down starch into simple sugars. Protease enzymes (like pepsin in the stomach and trypsin from the pancreas) break down proteins into amino acids. Lipase enzymes break down lipids into fatty acids and glycerol.",
          },
          { kind: "formula", expression: "Starch → (amylase) → maltose → (maltase) → glucose", caption: "Carbohydrate digestion is a stepwise enzyme process" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "After digestion, small soluble molecules are absorbed across the wall of the small intestine into the blood (glucose, amino acids) or lymphatic system (fatty acids, glycerol). The small intestine is superbly adapted for absorption: its inner wall is folded into millions of finger-like projections called villi, each covered in even smaller microvilli, which together create an enormous surface area. Villi also have a thin single-cell-thick wall (short diffusion distance) and a dense capillary network (maintaining a steep concentration gradient by constantly carrying absorbed nutrients away).",
            spans: [{ text: "villi", type: "term", meaning: "Finger-like projections lining the small intestine wall, which greatly increase surface area for the absorption of digested food." }],
          },
          { kind: "link", label: "Human digestive system — structure and function", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/7-human-nutrition/7-4-absorption/" },
        ],
        checkpoint: { type: "choice", q: "Which feature of villi is NOT one of the reasons they are efficient at absorption?", options: ["Enormous surface area from finger-like folding", "Thin, single-cell-thick walls", "Dense network of capillaries maintaining a concentration gradient", "A thick, tough outer cuticle layer"], answer: 3 },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 4 — TRANSPORT IN PLANTS                                    */
/*  Syllabus strand 4a: Xylem, phloem, transpiration and translocation*/
/* ================================================================== */

export const TRANSPORT_IN_PLANTS_SECTIONS: LessonSection[] = [
  {
    heading: "Xylem and phloem",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Plants transport substances using two separate specialised tissues running throughout roots, stems and leaves. Xylem tissue transports water and dissolved mineral ions upward from the roots to the stem and leaves, in one direction only. Xylem vessels are made of dead cells joined end to end, with no cell contents and no end walls, forming a continuous hollow tube reinforced with a strengthening substance called lignin.",
            spans: [
              { text: "xylem", type: "term", meaning: "Plant tissue made of dead, hollow, lignified vessels that transport water and mineral ions upward from roots to leaves." },
              { text: "lignin", type: "term", meaning: "A rigid strengthening substance deposited in xylem vessel walls, providing structural support to the plant as well as waterproofing the tube." },
            ],
          },
          { kind: "definition", term: "Phloem", meaning: "Living plant tissue that transports dissolved food (mainly sucrose and amino acids) around the plant, in both directions, in a process called translocation." },
        ],
      },
      {
        blocks: [
          {
            kind: "diagram",
            caption: "Xylem vs. phloem — direction and content of transport",
            nodes: [
              { x: 90, y: 60, label: "Xylem: water/ions, roots → leaves only" },
              { x: 310, y: 60, label: "Phloem: sugars/amino acids, both directions" },
            ],
          },
          {
            kind: "text",
            body: "Unlike xylem, phloem tissue is made of living cells arranged into sieve tubes, connected end to end through perforated sieve plates, each sieve tube cell accompanied by a companion cell that provides the energy needed for translocation (an active process, unlike the passive movement of water in xylem). Translocation can move dissolved sugars both up and down the plant, from wherever they are made or stored (a 'source', e.g. leaves) to wherever they are needed or stored ('sinks', e.g. roots, growing fruit).",
            spans: [{ text: "translocation", type: "term", meaning: "The movement of dissolved food substances (mainly sugars) through phloem tissue, from sources to sinks, in either direction." }],
          },
        ],
        checkpoint: { type: "choice", q: "Which statement correctly distinguishes xylem from phloem?", options: ["Xylem carries sugar; phloem carries water", "Xylem is living tissue; phloem is dead tissue", "Xylem transports one-way (up only); phloem can transport both ways", "They are identical tissues with different names"], answer: 2 },
      },
    ],
  },
  {
    heading: "Transpiration",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Transpiration is the loss of water vapour from a plant's leaves, mainly through tiny pores called stomata, by evaporation followed by diffusion. Water evaporates from the moist cell walls of mesophyll cells inside the leaf into the internal air spaces, then diffuses out through open stomata into the drier air outside, down a concentration gradient created because the air outside the leaf usually has lower water vapour concentration than the humid air spaces inside.",
            spans: [
              { text: "transpiration", type: "term", meaning: "The loss of water vapour from a plant's aerial surfaces, mainly through the stomata of leaves, driven by evaporation and diffusion." },
              { text: "stomata", type: "term", meaning: "Small pores, mostly on the underside of leaves, each surrounded by a pair of guard cells that open and close to regulate gas exchange and water loss." },
            ],
          },
          { kind: "definition", term: "Guard cells", meaning: "A pair of specialised, bean-shaped cells surrounding each stoma, which change shape to open or close the pore in response to water availability and light." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Transpiration is not merely a side-effect of gas exchange — it drives the transpiration stream, the continuous, unbroken column of water pulled up through the xylem from roots to leaves. As water evaporates from leaf cells, those cells draw replacement water from neighbouring cells, which in turn draw from the xylem below, creating a continuous pulling tension transmitted all the way down to the roots, drawing more water in from the soil.",
          },
          { kind: "formula", expression: "Water uptake by roots → up through xylem → evaporation from leaf cells → diffusion out through stomata", caption: "The transpiration stream, root to atmosphere" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Transpiration rate is affected by four main environmental factors. Higher temperature increases the rate, since it speeds evaporation and diffusion, and warmer air holds more water vapour, steepening the concentration gradient. Higher light intensity increases the rate, mainly because more stomata open (to allow CO₂ in for photosynthesis), increasing the pathway for water loss. Higher wind speed increases the rate, by rapidly moving humid air away from the leaf surface, maintaining a steep concentration gradient. Higher humidity decreases the rate, since it reduces the concentration gradient between the leaf's internal air spaces and the outside air.",
          },
          { kind: "link", label: "Factors affecting transpiration rate", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/6-transport-in-plants/6-2-transpiration/" },
        ],
        checkpoint: { type: "blank", q: "A leaf loses water faster on a hot, dry, windy day than on a cool, humid, still day. The environmental factor that DECREASES transpiration rate when it is high is ____.", answer: "humidity", hint: "This factor reduces the water-vapour concentration gradient when it increases" },
      },
    ],
  },
  {
    heading: "Measuring transpiration and water uptake",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Because directly measuring water lost as vapour is difficult, transpiration rate is usually estimated in the laboratory using a potometer, an apparatus that measures the rate of water uptake by a cut shoot — a reasonable proxy, since almost all water taken up by a shoot is eventually lost through transpiration rather than being used in photosynthesis or retained.",
            spans: [{ text: "potometer", type: "term", meaning: "Laboratory apparatus that measures the rate of water uptake by a leafy shoot, used to estimate transpiration rate under different conditions." }],
          },
          {
            kind: "text",
            body: "A potometer works by tracking the movement of an air bubble along a graduated capillary tube connected to the cut shoot's stem — as the shoot draws up water, the bubble moves along the scale, and the distance moved per unit time gives the rate of water uptake. Repeating the measurement under different conditions (varying temperature, light, humidity, or air movement with a fan) while keeping other variables constant lets students investigate each factor's effect on transpiration rate experimentally.",
          },
        ],
        checkpoint: { type: "slider", q: "In a potometer experiment, an air bubble moves 24 mm along the capillary scale in 4 minutes. What is the rate of water uptake in mm per minute?", min: 0, max: 12, step: 1, answer: 6, tolerance: 0, unit: " mm/min" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Water uptake by roots relies on root hair cells, specialised epidermal cells with a long, thin extension into the surrounding soil, dramatically increasing the surface area available for absorbing water and dissolved mineral ions. Water moves into root hair cells by osmosis, since soil water is generally more dilute (higher water potential) than the cell's cytoplasm, and mineral ions — often present at lower concentration in the soil than inside the root cell — are absorbed by active transport, requiring energy from respiration to move them against their concentration gradient.",
            spans: [{ text: "root hair cell", type: "term", meaning: "A specialised epidermal cell in plant roots with a thin extension into the soil, greatly increasing surface area for water and mineral ion uptake." }],
          },
          { kind: "definition", term: "Wilting", meaning: "The drooping of a plant's leaves and stem, occurring when water loss through transpiration exceeds water uptake by the roots, causing cells to lose turgor pressure." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Once inside the root, water crosses from cell to cell (and eventually into the xylem) by osmosis, moving down a water potential gradient maintained by continuous evaporation from the leaves at the top of the transpiration stream, pulling water upward through a chain reaction of osmotic gradients from soil to root to stem to leaf. Under drought conditions, when soil water becomes scarce, root water uptake can fall below the rate of transpiration loss, and if this deficit continues, leaf and stem cells lose turgor pressure, causing the visible drooping known as wilting — an early warning sign that, left unaddressed, can lead to permanent damage or death of the plant.",
          },
          { kind: "link", label: "Root structure and water uptake", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/6-transport-in-plants/6-1-water-uptake/" },
        ],
        checkpoint: { type: "blank", q: "When water loss by transpiration exceeds water uptake by the roots, plant cells lose turgor pressure and the plant visibly droops — a state called ____.", answer: "wilting", hint: "A common visible sign of water stress in plants" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 5 — TRANSPORT IN HUMANS: THE CIRCULATORY SYSTEM            */
/*  Syllabus strand 4b: Heart, blood vessels and blood components.    */
/* ================================================================== */

export const TRANSPORT_IN_HUMANS_SECTIONS: LessonSection[] = [
  {
    heading: "The double circulatory system",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Humans have a closed double circulatory system: blood is enclosed within vessels at all times (closed), and passes through the heart twice on each complete circuit of the body (double). The pulmonary circulation carries deoxygenated blood from the heart to the lungs to collect oxygen and release carbon dioxide, then returns oxygenated blood to the heart. The systemic circulation then carries this oxygenated blood from the heart to all other body tissues, returning deoxygenated blood to the heart to begin again.",
            spans: [{ text: "double circulatory system", type: "term", meaning: "A circulatory system in which blood passes through the heart twice for each complete circuit of the body — once via the lungs (pulmonary), once via the rest of the body (systemic)." }],
          },
          { kind: "definition", term: "Pulmonary circulation", meaning: "The part of the circulatory system carrying blood between the heart and the lungs." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "This double-pump design is a major advantage over a single circulation: it allows blood to be re-pressurised by the heart after passing through the low-pressure capillaries of the lungs, before being sent at high pressure around the rest of the body. A single circulation, by contrast, would deliver oxygenated blood to the body at a much lower, less effective pressure, since it would have already lost pressure crossing the lung capillaries.",
          },
          { kind: "link", label: "Double circulatory system explained", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/8-transport-in-humans/8-1-the-circulatory-system/" },
        ],
        checkpoint: { type: "choice", q: "What is the main advantage of a double circulatory system over a single one?", options: ["It uses less blood overall", "Blood is re-pressurised by the heart after the lungs, delivering it to the body at higher pressure", "It only requires one atrium", "It removes the need for red blood cells"], answer: 1 },
      },
    ],
  },
  {
    heading: "Structure of the heart",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "The heart is a muscular double pump, divided into four chambers: two upper atria (singular: atrium), which receive blood returning to the heart, and two lower, thicker-walled ventricles, which pump blood out of the heart. The left side of the heart handles oxygenated blood and the right side handles deoxygenated blood, kept completely separate by a muscular wall called the septum, preventing the two from mixing.",
            spans: [{ text: "septum", type: "term", meaning: "The muscular wall dividing the left and right sides of the heart, preventing oxygenated and deoxygenated blood from mixing." }],
          },
          { kind: "definition", term: "Ventricle", meaning: "One of the two lower, muscular chambers of the heart, responsible for pumping blood out into arteries." },
        ],
      },
      {
        blocks: [
          {
            kind: "diagram",
            caption: "Simplified path of blood flow through the heart",
            nodes: [
              { x: 60, y: 60, label: "Right atrium" },
              { x: 60, y: 160, label: "Right ventricle" },
              { x: 340, y: 60, label: "Left atrium" },
              { x: 340, y: 160, label: "Left ventricle" },
            ],
            edges: [[0, 1], [2, 3]],
          },
          {
            kind: "text",
            body: "Notably, the left ventricle has a much thicker muscular wall than the right ventricle, because it must generate enough pressure to pump blood all the way around the entire body (systemic circulation), whereas the right ventricle only needs to pump blood the short distance to the nearby lungs (pulmonary circulation). Valves within the heart (and in veins throughout the body) prevent the backflow of blood, ensuring it flows in one direction only.",
          },
        ],
        checkpoint: { type: "blank", q: "The left ventricle wall is much thicker than the right ventricle wall because it must pump blood all the way around the ____ circulation.", answer: "systemic", hint: "The circuit serving the whole body, as opposed to just the lungs" },
      },
    ],
  },
  {
    heading: "Blood vessels: arteries, veins and capillaries",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Arteries carry blood away from the heart, generally at high pressure, and so have thick, muscular, elastic walls able to withstand and smooth out pressure surges from each heartbeat, with a narrow central lumen (channel). Veins carry blood back toward the heart, at much lower pressure, so have thinner walls and a wider lumen, and — critically — contain valves at intervals to prevent blood flowing backward, since low pressure alone cannot reliably keep blood moving in the correct direction, especially against gravity.",
            spans: [
              { text: "arteries", type: "term", meaning: "Blood vessels carrying blood away from the heart, with thick, elastic, muscular walls to withstand high pressure." },
              { text: "veins", type: "term", meaning: "Blood vessels carrying blood back toward the heart, with thinner walls and valves to prevent backflow at low pressure." },
            ],
          },
          { kind: "definition", term: "Capillaries", meaning: "The smallest blood vessels, with walls just one cell thick, connecting arteries to veins and allowing efficient exchange of substances with surrounding tissue." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Capillaries are where the actual exchange of substances between blood and body tissues happens — oxygen and nutrients diffuse out to cells, while carbon dioxide and other waste products diffuse in. Their walls are only one cell thick (minimising diffusion distance) and they form vast, branching networks (maximising surface area) permeating almost every tissue in the body, so no cell is ever far from a capillary.",
          },
          { kind: "formula", expression: "Arteries (high pressure, thick walls) → Capillaries (exchange, one cell thick) → Veins (low pressure, valves)", caption: "The general path of blood through the vessel types" },
          { kind: "link", label: "Blood vessels compared: structure and function", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/8-transport-in-humans/8-2-blood-vessels/" },
        ],
        checkpoint: { type: "choice", q: "Which feature is characteristic of veins but NOT arteries?", options: ["Thick muscular walls", "Carrying blood away from the heart", "Valves to prevent backflow of blood", "Walls one cell thick"], answer: 2 },
      },
    ],
  },
  {
    heading: "Blood composition",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Blood is a tissue consisting of a liquid component, plasma, in which several types of cells are suspended. Plasma transports dissolved substances around the body: digested food (glucose, amino acids), hormones, antibodies, urea (waste), and carbon dioxide (partly dissolved as hydrogencarbonate ions). Red blood cells (erythrocytes) are packed with haemoglobin and specialised for oxygen transport; they have no nucleus (maximising internal space for haemoglobin) and a biconcave disc shape (maximising surface area for gas exchange).",
            spans: [{ text: "plasma", type: "term", meaning: "The straw-coloured liquid component of blood, which transports dissolved substances (glucose, hormones, urea, CO₂) and blood cells around the body." }],
          },
          { kind: "definition", term: "Haemoglobin", meaning: "The iron-containing red pigment protein inside red blood cells that binds reversibly to oxygen, forming oxyhaemoglobin, for transport around the body." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "White blood cells (leucocytes) are involved in defence against disease and come in two main types: phagocytes, which engulf and digest pathogens directly, and lymphocytes, which produce antibodies — proteins specific to a particular antigen (a marker molecule on a pathogen's surface) that help destroy it or mark it for destruction. Platelets are small cell fragments (not complete cells) that help blood clot at wound sites, forming a mesh of fibrin fibres that traps blood cells, preventing further blood loss and blocking the entry of pathogens.",
            spans: [{ text: "antibodies", type: "term", meaning: "Proteins produced by lymphocytes that bind specifically to antigens on a pathogen's surface, helping to destroy or neutralise it." }],
          },
          { kind: "link", label: "Blood composition and function", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/8-transport-in-humans/8-3-blood/" },
        ],
        checkpoint: { type: "blank", q: "The type of white blood cell that engulfs and digests pathogens directly, rather than producing antibodies, is called a ____.", answer: "phagocyte", hint: "This cell type physically surrounds and digests invading microorganisms" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 6 — GAS EXCHANGE & RESPIRATION                             */
/*  Syllabus strand 5: Breathing mechanics, gas exchange surfaces,    */
/*  and aerobic/anaerobic respiration.                                */
/* ================================================================== */

export const GAS_EXCHANGE_RESPIRATION_SECTIONS: LessonSection[] = [
  {
    heading: "The human breathing system",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Air enters through the nose or mouth, passes down the trachea (windpipe), which splits into two bronchi (one per lung), which further divide into progressively smaller bronchioles, finally ending in millions of tiny air sacs called alveoli, where gas exchange with the blood takes place. The trachea and bronchi are lined with ciliated epithelium and mucus-secreting goblet cells: mucus traps dust and pathogens, and cilia (tiny hair-like structures) beat continuously, sweeping the mucus (and trapped particles) up and away from the lungs toward the throat, to be swallowed or coughed out.",
            spans: [
              { text: "alveoli", type: "term", meaning: "Millions of tiny, thin-walled, moist air sacs in the lungs where gas exchange between air and blood takes place." },
              { text: "cilia", type: "term", meaning: "Tiny hair-like structures on the surface of certain epithelial cells lining the airways, which beat to move mucus (and trapped particles) away from the lungs." },
            ],
          },
          { kind: "definition", term: "Trachea", meaning: "The windpipe — a tube supported by rings of cartilage, carrying air between the throat and the bronchi, kept open by the cartilage even under pressure changes during breathing." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Alveoli are exceptionally well adapted for efficient gas exchange, sharing the same design principles seen in other exchange surfaces throughout biology: an enormous total surface area (hundreds of millions of alveoli per pair of lungs), extremely thin walls just one cell thick (short diffusion distance for both oxygen and carbon dioxide), a rich network of surrounding capillaries (also one cell thick, maintaining a steep concentration gradient by constantly bringing in low-oxygen blood and carrying away oxygenated blood), and a moist inner lining (allowing gases to dissolve before diffusing).",
          },
          { kind: "formula", expression: "Oxygen: alveolus → blood (diffusion) | Carbon dioxide: blood → alveolus (diffusion)", caption: "Gas exchange in the alveoli happens in opposite directions simultaneously" },
        ],
        checkpoint: { type: "choice", q: "Which feature of the alveoli is NOT one of the adaptations that make gas exchange efficient there?", options: ["Enormous total surface area", "Walls just one cell thick", "A rich network of surrounding capillaries", "A thick layer of cartilage in every alveolus wall"], answer: 3 },
      },
    ],
  },
  {
    heading: "Mechanics of breathing",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Breathing (ventilation) is a mechanical process that moves air in and out of the lungs, driven by the diaphragm (a sheet of muscle beneath the lungs) and the intercostal muscles (between the ribs), which together change the volume, and therefore the pressure, inside the chest cavity. During inhalation, the diaphragm contracts and flattens, and the external intercostal muscles contract, pulling the ribcage up and outward; both actions increase the volume of the thorax, decreasing the pressure inside relative to the outside air, so air flows in (from high to low pressure) to equalise it.",
            spans: [{ text: "diaphragm", type: "term", meaning: "A dome-shaped sheet of muscle separating the thorax from the abdomen, which contracts and flattens during inhalation to increase chest volume." }],
          },
          { kind: "definition", term: "Intercostal muscles", meaning: "Muscles located between the ribs; the external set contracts to raise the ribcage during inhalation, the internal set contracts to lower it during forced exhalation." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "During exhalation, the diaphragm relaxes and domes upward again, and the ribcage falls back down and inward as the external intercostal muscles relax — decreasing thorax volume, increasing pressure inside relative to outside, so air is forced out. Normal, quiet exhalation is largely passive (elastic recoil of the lungs and relaxation of muscles), but forced exhalation (as in vigorous exercise) additionally uses the internal intercostal muscles to actively pull the ribcage down further.",
          },
          { kind: "link", label: "Mechanics of breathing — diaphragm and intercostal muscles", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/9-gas-exchange-and-respiration/9-1-breathing/" },
        ],
        checkpoint: { type: "order", q: "Arrange these events in the correct order during inhalation:", items: ["Air flows into lungs", "Thorax volume increases", "Diaphragm contracts and flattens", "Pressure inside thorax decreases"], correctOrder: ["Diaphragm contracts and flattens", "Thorax volume increases", "Pressure inside thorax decreases", "Air flows into lungs"] },
      },
    ],
  },
  {
    heading: "Aerobic and anaerobic respiration",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Respiration is the chemical process, occurring in every living cell, that releases energy from nutrient molecules (usually glucose). Aerobic respiration requires oxygen and releases a relatively large amount of energy per glucose molecule, breaking glucose down completely into carbon dioxide and water. It is the main, everyday energy-releasing process in most cells of most organisms most of the time.",
            spans: [{ text: "aerobic respiration", type: "term", meaning: "The release of energy from glucose using oxygen, producing carbon dioxide and water — the main energy-releasing process in most cells." }],
          },
          { kind: "formula", expression: "Glucose + Oxygen → Carbon dioxide + Water (+ energy)", caption: "Aerobic respiration, word equation" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Anaerobic respiration occurs when oxygen is unavailable or in short supply, and releases considerably less energy per glucose molecule than the aerobic process, because glucose is only partially broken down. In humans (and other animals), anaerobic respiration in muscle cells during vigorous exercise produces lactic acid, which builds up and causes muscle fatigue and cramp; this creates an 'oxygen debt' that must be repaid afterward through continued heavy breathing to break down accumulated lactic acid.",
            spans: [{ text: "anaerobic respiration", type: "term", meaning: "The release of a relatively small amount of energy from glucose without using oxygen; in animal muscle cells, this produces lactic acid." }],
          },
        ],
        checkpoint: { type: "blank", q: "During intense exercise, muscle cells respire without enough oxygen and build up a substance causing fatigue and cramp, called ____ ____.", answer: "lactic acid", hint: "The waste product of anaerobic respiration in animal muscle cells" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "In yeast (a single-celled fungus) and some plant cells, anaerobic respiration instead produces ethanol and carbon dioxide, a process called fermentation, which has been exploited by humans for millennia in brewing (producing ethanol) and baking (using the carbon dioxide produced to make bread rise). Notice that the products differ between organisms — lactic acid in animal muscle versus ethanol and CO₂ in yeast — even though both processes release energy without oxygen.",
            spans: [{ text: "fermentation", type: "term", meaning: "Anaerobic respiration in yeast and some plant cells, producing ethanol and carbon dioxide — exploited commercially in brewing and baking." }],
          },
          { kind: "formula", expression: "Glucose → Ethanol + Carbon dioxide (+ small amount of energy)", caption: "Anaerobic respiration in yeast (fermentation)" },
          { kind: "link", label: "Aerobic vs anaerobic respiration compared", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/9-gas-exchange-and-respiration/9-3-respiration/" },
        ],
        checkpoint: { type: "choice", q: "Why does anaerobic respiration release far less energy per glucose molecule than aerobic respiration?", options: ["It uses a different starting molecule entirely", "Glucose is only partially broken down without oxygen present", "It only occurs in plant cells", "It requires more oxygen than aerobic respiration"], answer: 1 },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 7 — COORDINATION, RESPONSE & DRUGS                         */
/*  Syllabus strand 6: Nervous system, hormones, homeostasis, tropisms*/
/*  and the effects of drugs.                                        */
/* ================================================================== */

export const COORDINATION_RESPONSE_DRUGS_SECTIONS: LessonSection[] = [
  {
    heading: "The nervous system and reflex actions",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "The nervous system allows organisms to detect stimuli (changes in the environment) and coordinate a rapid, short-lived response, using electrical impulses carried along specialised cells called neurones. A typical reflex arc — an automatic, fast, protective response requiring no conscious thought — follows a fixed pathway: a receptor detects the stimulus, a sensory neurone carries the impulse to the central nervous system (brain or spinal cord), a relay neurone (in the spinal cord) connects to a motor neurone, which carries the impulse to an effector (a muscle or gland), which produces the response.",
            spans: [
              { text: "neurone", type: "term", meaning: "A nerve cell, specialised to carry electrical impulses rapidly over long distances, connecting to other neurones or effectors." },
              { text: "reflex arc", type: "term", meaning: "The fixed neural pathway of a reflex action: receptor → sensory neurone → relay neurone (CNS) → motor neurone → effector." },
            ],
          },
          { kind: "definition", term: "Synapse", meaning: "A junction between two neurones, where an electrical impulse triggers the release of a chemical (neurotransmitter) that diffuses across a tiny gap to trigger a new impulse in the next neurone." },
        ],
      },
      {
        blocks: [
          {
            kind: "diagram",
            caption: "The reflex arc pathway",
            nodes: [
              { x: 40, y: 100, label: "Receptor" },
              { x: 150, y: 100, label: "Sensory neurone" },
              { x: 260, y: 100, label: "Relay neurone (CNS)" },
              { x: 370, y: 100, label: "Motor neurone" },
              { x: 260, y: 180, label: "Effector" },
            ],
            edges: [[0, 1], [1, 2], [2, 3], [3, 4]],
          },
          {
            kind: "text",
            body: "Reflex actions are involuntary (they happen automatically, without conscious decision) and much faster than voluntary responses, because the pathway is short and fixed — often bypassing the brain entirely by routing directly through the spinal cord — which is crucial for actions that must happen faster than conscious thought allows, such as pulling a hand away from a hot surface, protecting the body from harm before pain is even consciously registered.",
          },
        ],
        checkpoint: { type: "order", q: "Arrange the reflex arc pathway in the correct order, starting from stimulus detection:", items: ["Motor neurone", "Effector", "Receptor", "Relay neurone (CNS)", "Sensory neurone"], correctOrder: ["Receptor", "Sensory neurone", "Relay neurone (CNS)", "Motor neurone", "Effector"] },
      },
    ],
  },
  {
    heading: "Hormones and homeostasis",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "While the nervous system provides fast, short-lived, localised responses via electrical impulses, the endocrine system uses hormones — chemical messengers, secreted directly into the blood by glands — for generally slower-acting but longer-lasting and more widespread effects. Hormones travel in the bloodstream to target organs, which have specific receptors that recognise and respond to a particular hormone.",
            spans: [{ text: "hormones", type: "term", meaning: "Chemical messenger substances, secreted directly into the blood by glands, which travel to target organs and produce specific, often long-lasting, effects." }],
          },
          { kind: "definition", term: "Homeostasis", meaning: "The maintenance of a constant internal environment within narrow limits, despite external changes — e.g. regulating body temperature, blood glucose, and water content." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Blood glucose regulation is a key homeostasis example: the hormone insulin, secreted by the pancreas, is released when blood glucose concentration rises (e.g. after a meal), and causes cells throughout the body — especially liver and muscle cells — to take up more glucose from the blood and convert it into glycogen for storage, lowering blood glucose back toward normal. This is a classic negative feedback mechanism: a change in a condition triggers a response that counteracts (reverses) that change, keeping the condition stable around a set point.",
            spans: [{ text: "negative feedback", type: "term", meaning: "A control mechanism in which a change from the normal level triggers a response that counteracts and reverses that change, restoring the original level." }],
          },
          { kind: "formula", expression: "Blood glucose rises → insulin released → glucose taken up/stored as glycogen → blood glucose falls", caption: "Negative feedback control of blood glucose" },
        ],
        checkpoint: { type: "blank", q: "The hormone released by the pancreas that lowers blood glucose concentration by promoting glucose uptake and glycogen storage is called ____.", answer: "insulin", hint: "Insufficient production or response to this hormone causes diabetes" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "In diabetes, the body either fails to produce enough insulin (Type 1, usually developing in childhood, requiring insulin injections) or the body's cells become resistant to insulin's effects (Type 2, often linked to lifestyle factors, sometimes manageable through diet and exercise). Untreated, blood glucose concentration can rise dangerously high after meals and fail to be brought back down, since the normal negative feedback control has broken down.",
          },
          { kind: "link", label: "Blood glucose regulation and diabetes", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/10-coordination-and-response/10-2-hormonal-control/" },
        ],
        checkpoint: { type: "choice", q: "What is the fundamental difference between nervous and hormonal (endocrine) coordination?", options: ["Nervous responses are electrical and fast; hormonal responses are chemical and generally slower but longer-lasting", "Hormones only work in plants", "Nervous responses always last longer than hormonal ones", "There is no meaningful difference between them"], answer: 0 },
      },
    ],
  },
  {
    heading: "Tropisms in plants",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Plants also respond to stimuli, though without a nervous system, using growth responses called tropisms — a directional growth response of a plant (or part of a plant) toward or away from a stimulus. Phototropism is growth in response to light: shoots are positively phototropic (grow toward light, maximising light capture for photosynthesis), while roots are generally negatively phototropic. Gravitropism (geotropism) is growth in response to gravity: roots are positively gravitropic (grow downward, anchoring the plant and reaching water/minerals), while shoots are negatively gravitropic (grow upward).",
            spans: [{ text: "tropism", type: "term", meaning: "A directional growth response of a plant toward (positive) or away from (negative) a stimulus such as light or gravity." }],
          },
          { kind: "definition", term: "Auxin", meaning: "A plant hormone that controls growth, particularly cell elongation; it accumulates on the shaded/lower side of a shoot or root, causing unequal growth that bends the plant toward light or against gravity." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "These responses are controlled by the plant hormone auxin, produced in the tip of the shoot (or root) and transported down toward the growing region. When a shoot is illuminated from one side, auxin becomes concentrated on the shaded side of the tip. In shoots, higher auxin concentration promotes greater cell elongation, so the shaded side grows faster than the illuminated side, bending the shoot toward the light. In roots, by contrast, higher auxin concentration actually inhibits elongation, so the lower side (with more auxin, due to gravity) grows slower than the upper side, causing the root to bend downward.",
          },
          { kind: "link", label: "Auxin and tropisms — mechanism explained", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/10-coordination-and-response/10-4-tropic-responses/" },
        ],
        checkpoint: { type: "blank", q: "A shoot grows toward light because auxin accumulates on the shaded side and promotes faster cell ____ there than on the lit side.", answer: "elongation", hint: "Auxin's main growth effect in shoot cells" },
      },
    ],
  },
  {
    heading: "Drugs and their effects",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A drug is any substance taken into the body that modifies or affects chemical reactions in the body — this broad definition covers medicinal drugs (used to treat or prevent disease, such as antibiotics and painkillers) as well as recreational and misused substances. Many drugs, both medicinal and recreational, act at synapses in the nervous system, either enhancing or blocking the normal transmission of nerve impulses.",
            spans: [{ text: "drug", type: "term", meaning: "Any substance taken into the body that alters chemical reactions occurring in the body." }],
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Alcohol is a depressant, slowing down the activity of the central nervous system, which impairs reaction time, judgement, and coordination — the reasoning behind drink-driving laws — and with excessive long-term use, causes serious liver damage (as the liver works to break it down) and can lead to physical dependence. Tobacco smoke contains nicotine, an addictive stimulant that raises heart rate and blood pressure, and tar, a carcinogen (cancer-causing substance) that damages the cilia and cells lining the airways, increasing the risk of lung cancer, bronchitis, and emphysema.",
          },
          { kind: "text", body: "Carbon monoxide, also present in tobacco smoke, binds to haemoglobin far more readily and permanently than oxygen does, reducing the blood's oxygen-carrying capacity — a particular danger during pregnancy, where it can restrict oxygen supply to the developing fetus, contributing to low birth weight." },
          { kind: "link", label: "Effects of alcohol and tobacco on the body", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/10-coordination-and-response/10-5-drugs/" },
        ],
        checkpoint: { type: "choice", q: "Why does carbon monoxide from tobacco smoke reduce the blood's ability to carry oxygen?", options: ["It destroys red blood cells directly", "It binds to haemoglobin more readily than oxygen does, displacing it", "It dissolves haemoglobin in the plasma", "It has no effect on oxygen transport"], answer: 1 },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 8 — REPRODUCTION & INHERITANCE (GENETICS)                  */
/*  Syllabus strand 7: Sexual/asexual reproduction, meiosis vs        */
/*  mitosis, DNA, monohybrid inheritance and variation.                */
/* ================================================================== */

export const REPRODUCTION_INHERITANCE_SECTIONS: LessonSection[] = [
  {
    heading: "Sexual vs. asexual reproduction",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Asexual reproduction produces new individuals from a single parent, with no fusion of gametes (sex cells), and no mixing of genetic information — meaning offspring are genetically identical to the parent (clones) and to each other. It occurs in many plants (e.g. via runners, bulbs), fungi, and some simple animals, and has the advantage of being fast and requiring only one parent, but the disadvantage of producing a population with little genetic variation, making it vulnerable to being wiped out entirely by a single disease or environmental change to which none of the identical individuals are resistant.",
            spans: [{ text: "asexual reproduction", type: "term", meaning: "Reproduction involving only one parent, with no fusion of gametes, producing genetically identical offspring (clones)." }],
          },
          { kind: "definition", term: "Gamete", meaning: "A specialised sex cell (e.g. sperm, egg, or pollen) containing half the normal chromosome number, produced by meiosis, ready to fuse with another gamete at fertilisation." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Sexual reproduction involves the fusion of the nuclei of two gametes (sex cells), one from each of two parents, to form a genetically unique offspring — a mix of genetic information from both parents. This produces genetic variation among offspring (no two, except identical twins, are genetically identical), which is advantageous for a species's long-term survival, since a varied population is more likely to include some individuals able to survive a new disease, predator, or changing environment.",
            spans: [{ text: "sexual reproduction", type: "term", meaning: "Reproduction involving the fusion of gamete nuclei from two parents, producing genetically varied offspring." }],
          },
          { kind: "formula", expression: "Asexual: 1 parent, no gamete fusion, identical offspring | Sexual: 2 parents, gamete fusion, varied offspring", caption: "Core distinction between the two reproductive strategies" },
        ],
        checkpoint: { type: "choice", q: "What is the main long-term evolutionary advantage of sexual reproduction over asexual reproduction?", options: ["It is faster and requires less energy", "It produces genetic variation, improving a population's chance of surviving changing conditions", "It always produces more offspring at once", "It does not require gametes"], answer: 1 },
      },
    ],
  },
  {
    heading: "Mitosis and meiosis",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Cells divide by one of two processes, depending on the purpose. Mitosis produces two daughter cells, each genetically identical to the parent cell and to each other, with the same chromosome number as the parent. It is used for growth, repair of damaged tissue, and asexual reproduction — situations where identical copies are exactly what's needed.",
            spans: [{ text: "mitosis", type: "term", meaning: "Cell division producing two genetically identical daughter cells, each with the same chromosome number as the parent cell — used for growth and repair." }],
          },
          { kind: "definition", term: "Chromosome", meaning: "A thread-like structure of tightly coiled DNA, found in the nucleus, carrying genetic information organised into genes." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Meiosis, by contrast, is a reduction division that produces four daughter cells (gametes), each genetically different from one another and from the parent cell, and each containing half the parent cell's chromosome number. This halving is essential: when two gametes fuse at fertilisation, the full chromosome number is restored in the offspring — without this halving step, chromosome number would double every generation. The genetic differences between the four gametes arise from the shuffling and independent assortment of chromosomes during meiosis, which is also a major source of the variation seen in sexually-reproducing populations.",
            spans: [{ text: "meiosis", type: "term", meaning: "Cell division that produces four genetically different gametes, each with half the parent cell's chromosome number." }],
          },
          { kind: "link", label: "Mitosis vs. meiosis compared", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/16-inheritance/16-1-cell-division/" },
        ],
        checkpoint: { type: "blank", q: "Human body cells have 46 chromosomes. A human gamete, produced by meiosis, contains ____ chromosomes.", answer: "23", hint: "Meiosis halves the chromosome number so fertilisation restores the full number" },
      },
    ],
  },
  {
    heading: "DNA, genes and monohybrid inheritance",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "DNA (deoxyribonucleic acid) is the molecule that carries genetic information in almost all living organisms, structured as a double helix — two strands twisted around each other, held together by pairs of chemical bases. A gene is a length of DNA that codes for a specific protein (and therefore, indirectly, for a specific characteristic); an allele is one particular version of that gene. Most organisms are diploid, meaning their body cells carry two copies of each chromosome (and therefore two alleles for each gene), one inherited from each parent.",
            spans: [
              { text: "gene", type: "term", meaning: "A length of DNA that codes for a specific protein, and therefore a specific inherited characteristic." },
              { text: "allele", type: "term", meaning: "One particular version of a gene; different alleles of the same gene produce different versions of a characteristic." },
            ],
          },
          { kind: "definition", term: "Genotype and phenotype", meaning: "Genotype is an organism's genetic makeup (its alleles); phenotype is the observable physical or biochemical characteristic that results." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "If the two alleles an organism carries for a gene are identical, the organism is homozygous for that gene; if the two alleles differ, it is heterozygous. A dominant allele is one whose characteristic appears in the phenotype whenever it is present, even alongside a different allele (i.e. in the heterozygous state); a recessive allele's characteristic only appears in the phenotype when two copies of it are present (homozygous recessive) — a single dominant allele always masks it.",
            spans: [
              { text: "dominant", type: "term", meaning: "An allele whose characteristic is expressed in the phenotype even when only one copy is present." },
              { text: "recessive", type: "term", meaning: "An allele whose characteristic is only expressed in the phenotype when two copies (homozygous) are present." },
            ],
          },
          {
            kind: "diagram",
            caption: "A monohybrid cross: Bb (brown, heterozygous) × Bb — predicting offspring",
            nodes: [
              { x: 90, y: 60, label: "Parent 1: Bb" },
              { x: 310, y: 60, label: "Parent 2: Bb" },
              { x: 200, y: 160, label: "Offspring: 1 BB : 2 Bb : 1 bb" },
            ],
            edges: [[0, 2], [1, 2]],
          },
        ],
        checkpoint: { type: "choice", q: "In pea plants, T (tall) is dominant and t (short) is recessive. A plant with genotype Tt is:", options: ["Homozygous dominant, and tall", "Heterozygous, and tall", "Homozygous recessive, and short", "Heterozygous, and short"], answer: 1 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "A Punnett square is used to predict the probable genotypes and phenotypes of offspring from a genetic cross, by listing all possible gamete combinations from each parent. Crossing two heterozygous parents (Bb × Bb) for a simple dominant/recessive trait produces offspring in a characteristic 1 BB : 2 Bb : 1 bb genotype ratio, giving a 3:1 ratio of dominant to recessive phenotypes overall — three-quarters of offspring show the dominant characteristic (whether BB or Bb), one-quarter show the recessive characteristic (only bb).",
          },
          { kind: "formula", expression: "Bb × Bb → 1 BB : 2 Bb : 1 bb (genotype) → 3 : 1 dominant : recessive (phenotype)", caption: "The classic monohybrid cross ratio" },
          { kind: "link", label: "Interactive Punnett square practice", url: "https://www.biointeractive.org/classroom-resources/punnett-squares" },
        ],
        checkpoint: { type: "slider", q: "Two heterozygous (Bb) pea plants are crossed. Out of 8 offspring, how many are expected to show the recessive phenotype?", min: 0, max: 8, step: 1, answer: 2, tolerance: 0, unit: "" },
      },
    ],
  },
  {
    heading: "Variation and mutation",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Variation refers to differences between individuals of the same species, arising from two sources: genetic variation (differences in DNA/alleles, arising from sexual reproduction and mutation, and heritable) and environmental variation (differences caused by an organism's surroundings or experiences, such as diet or sun exposure, and generally not heritable). Most real characteristics — like human height — result from a combination of both genetic and environmental influences.",
            spans: [{ text: "variation", type: "term", meaning: "Differences between individuals of the same species, arising from genetic causes, environmental causes, or a combination of both." }],
          },
          { kind: "definition", term: "Mutation", meaning: "A random, spontaneous change to the DNA base sequence, which can create a new allele. Most mutations are harmful or neutral; occasionally one is beneficial." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Mutations are the ultimate source of all new genetic variation — without them, no genuinely new alleles could ever arise, since sexual reproduction and meiosis only shuffle existing alleles into new combinations, rather than creating new ones from scratch. Mutation rate can be increased by exposure to certain mutagens, such as ionising radiation (X-rays, gamma rays, UV light) and certain chemicals, which is why protective measures (like limiting UV/X-ray exposure) matter for reducing mutation-related risks such as cancer.",
          },
          { kind: "link", label: "Variation and mutation — overview", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/17-variation-and-selection/17-1-variation/" },
        ],
        checkpoint: { type: "blank", q: "A random, spontaneous change in a DNA base sequence, which can create an entirely new allele, is called a ____.", answer: "mutation", hint: "The ultimate source of all new genetic variation" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 9 — ECOLOGY & HUMAN INFLUENCE ON THE ENVIRONMENT           */
/*  Syllabus strand 8: Energy flow, food chains/webs, nutrient        */
/*  cycles, and human environmental impact.                          */
/* ================================================================== */

export const ECOLOGY_HUMAN_INFLUENCE_SECTIONS: LessonSection[] = [
  {
    heading: "Food chains, food webs and energy flow",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A food chain shows the transfer of energy from one organism to the next, always beginning with a producer — an organism (almost always a green plant or alga) that makes its own organic nutrients by photosynthesis, converting light energy into chemical energy stored in glucose. Each subsequent organism in the chain is a consumer, obtaining energy by eating the organism before it: primary consumers eat producers, secondary consumers eat primary consumers, and so on.",
            spans: [{ text: "producer", type: "term", meaning: "An organism, almost always photosynthetic, that makes its own organic food from simple inorganic substances, forming the start of every food chain." }],
          },
          { kind: "definition", term: "Trophic level", meaning: "The position an organism occupies in a food chain — producer, primary consumer, secondary consumer, and so on — defined by how it obtains its energy." },
        ],
      },
      {
        blocks: [
          {
            kind: "diagram",
            caption: "A simple food chain",
            nodes: [
              { x: 60, y: 100, label: "Grass (producer)" },
              { x: 190, y: 100, label: "Rabbit (primary consumer)" },
              { x: 330, y: 100, label: "Fox (secondary consumer)" },
            ],
            edges: [[0, 1], [1, 2]],
          },
          {
            kind: "text",
            body: "In reality, most organisms eat (and are eaten by) more than one species, so food chains interconnect into a food web — a more realistic, complex network showing multiple feeding relationships within a community. A food web makes an ecosystem's stability easier to understand: if one species' population crashes, predators may switch to other prey, and other species may fill the gap, providing some resilience that a single isolated food chain could not show.",
            spans: [{ text: "food web", type: "term", meaning: "A network of interconnected food chains within an ecosystem, showing the many feeding relationships between organisms." }],
          },
        ],
        checkpoint: { type: "choice", q: "In a food chain grass → rabbit → fox, what trophic level does the fox occupy?", options: ["Producer", "Primary consumer", "Secondary consumer", "Decomposer"], answer: 2 },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Energy flows through a food chain in one direction only, and a substantial amount is lost at every single stage — typically only around 10% of the energy stored in one trophic level is transferred to the next. Energy is lost through respiration (released as heat to the environment), through movement, and because a large proportion of an organism's biomass (bones, fur, undigested material) is never eaten by the next consumer at all.",
          },
          { kind: "formula", expression: "Energy transferred to next level ≈ 10% of energy available at current level", caption: "The 'ten per cent rule' — an approximate rule of thumb for energy loss between trophic levels" },
        ],
        checkpoint: { type: "slider", q: "A trophic level contains 5000 kJ of energy. Approximately how much energy (in kJ) would you expect to be transferred to the next trophic level, using the 10% rule?", min: 0, max: 1000, step: 50, answer: 500, tolerance: 50, unit: " kJ" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "This substantial, unavoidable energy loss at each stage explains why food chains rarely extend beyond four or five trophic levels — there simply isn't enough energy left to support a further level of consumers after several 90% losses in a row — and why a much greater mass of producers is needed to support a much smaller mass of top predators, a relationship often illustrated as a pyramid of biomass or pyramid of energy, both of which are widest at the producer base and narrow sharply toward the top.",
          },
          { kind: "link", label: "Energy flow through ecosystems", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/18-organisms-and-their-environment/18-2-energy-flow/" },
        ],
        checkpoint: { type: "blank", q: "Pyramids of energy and biomass are always widest at the base, representing the ____ level, because this is where the most energy enters the ecosystem.", answer: "producer", hint: "The trophic level that converts light energy into stored chemical energy" },
      },
    ],
  },
  {
    heading: "The carbon cycle",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "The carbon cycle describes the continuous movement of carbon through the living and non-living parts of the environment. Photosynthesis removes carbon dioxide from the atmosphere, converting it into organic carbon compounds (like glucose) within plants; respiration, occurring in all living organisms, returns carbon dioxide to the atmosphere as those organic compounds are broken down for energy. Carbon also passes along food chains as organisms eat one another, and returns to the atmosphere through decomposition, when decomposers (bacteria and fungi) break down dead organisms and waste material, releasing carbon dioxide.",
            spans: [{ text: "decomposers", type: "term", meaning: "Organisms, mainly bacteria and fungi, that break down dead organic matter and waste, releasing nutrients (including carbon, as CO₂) back into the environment." }],
          },
          { kind: "definition", term: "Combustion", meaning: "The burning of a fuel; when carbon-containing fuels (wood, coal, oil, gas) are burned, stored carbon is released rapidly into the atmosphere as carbon dioxide." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Combustion of fossil fuels — coal, oil, and natural gas, all formed from the remains of long-dead organisms over millions of years — releases carbon that had been locked away and out of circulation for enormous timescales, back into the atmosphere in a matter of moments. Human combustion of fossil fuels at a massive, historically unprecedented scale is the principal reason atmospheric carbon dioxide concentration has risen sharply since the industrial revolution, disrupting the natural balance of the carbon cycle far faster than natural processes can compensate.",
          },
          { kind: "link", label: "The carbon cycle explained", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/19-human-influences-on-ecosystems/19-2-the-carbon-cycle/" },
        ],
        checkpoint: { type: "choice", q: "Which process removes carbon dioxide from the atmosphere and locks it into organic compounds?", options: ["Respiration", "Combustion", "Photosynthesis", "Decomposition"], answer: 2 },
      },
    ],
  },
  {
    heading: "Human impact: pollution and deforestation",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Rapid, ongoing human population growth increases demand for food, land, water, and energy, driving several major forms of environmental impact. Deforestation — the large-scale clearing of forests, often for agriculture, logging, or urban expansion — reduces biodiversity (destroying habitats that countless species depend on), reduces the rate at which carbon dioxide is removed from the atmosphere by photosynthesis (since fewer trees exist to absorb it), and can increase soil erosion, since plant roots that previously held soil in place are removed.",
            spans: [{ text: "deforestation", type: "term", meaning: "The large-scale clearing or removal of forests, typically for agricultural, industrial, or urban use." }],
          },
          { kind: "definition", term: "Biodiversity", meaning: "The variety of different species (and genetic variation within species) present in an ecosystem or on Earth as a whole." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Water pollution occurs when substances such as untreated sewage, agricultural fertiliser run-off, or industrial chemicals enter rivers, lakes, or oceans, harming aquatic organisms directly (through toxicity) or indirectly. Excess fertiliser or sewage entering water causes eutrophication: nutrient levels rise sharply, causing rapid algal growth (an algal bloom) that blocks light from reaching plants below the surface; when the algae die, decomposing bacteria multiply and consume dissolved oxygen in the water at a much faster rate than it can be replaced, causing fish and other aquatic organisms to suffocate and die from oxygen depletion.",
            spans: [{ text: "eutrophication", type: "term", meaning: "The process by which excess nutrients (from sewage or fertiliser) entering water cause algal overgrowth, followed by oxygen depletion as decomposers break down the dead algae, killing aquatic life." }],
          },
        ],
        checkpoint: { type: "order", q: "Arrange the stages of eutrophication in the correct order:", items: ["Fish and aquatic organisms die from lack of oxygen", "Excess nutrients enter the water", "Decomposing bacteria multiply and consume dissolved oxygen", "Algal bloom grows rapidly, blocking light; algae eventually die"], correctOrder: ["Excess nutrients enter the water", "Algal bloom grows rapidly, blocking light; algae eventually die", "Decomposing bacteria multiply and consume dissolved oxygen", "Fish and aquatic organisms die from lack of oxygen"] },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Air pollution from burning fossil fuels releases sulfur dioxide and nitrogen oxides, which dissolve in atmospheric water droplets to form acid rain — precipitation significantly more acidic than normal, which damages tree foliage, lowers soil and lake pH (harming aquatic life and reducing the availability of certain mineral nutrients to plants), and erodes stone buildings and statues over time.",
          },
          { kind: "link", label: "Water and air pollution: causes and effects", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/19-human-influences-on-ecosystems/19-1-pollution/" },
        ],
        checkpoint: { type: "blank", q: "Sulfur dioxide and nitrogen oxides from burning fossil fuels dissolve in atmospheric water to produce ____ ____.", answer: "acid rain", hint: "This precipitation damages forests, lakes, and buildings" },
      },
    ],
  },
  {
    heading: "Conservation",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Conservation refers to the protection and careful management of the environment and its natural resources, aiming to maintain biodiversity and prevent the extinction of species, while still allowing sustainable use of resources by people. Strategies include establishing protected areas (national parks, marine reserves) where habitats and species are legally safeguarded from development or overexploitation, captive breeding programmes for critically endangered species, and controlling or banning practices such as overfishing, illegal logging, and poaching.",
            spans: [{ text: "conservation", type: "term", meaning: "The protection and careful management of ecosystems and natural resources, aiming to maintain biodiversity for the future." }],
          },
          { kind: "definition", term: "Sustainable development", meaning: "Meeting the needs of people today without compromising the ability of future generations to meet their own needs — using resources at a rate they can be replenished or replaced." },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Sustainable resource management balances present-day human needs against long-term ecological health: sustainable fishing practices, for instance, use fishing quotas (legal limits on how much of a species may be caught) and minimum net mesh sizes (allowing young, immature fish to escape and reach breeding age) to ensure fish populations can replenish themselves rather than collapsing under excessive harvesting pressure. Similarly, sustainable forestry replants trees at a rate matching or exceeding the rate at which they are felled, maintaining forest cover and the ecosystem services (carbon storage, habitat, soil protection) it provides.",
          },
          { kind: "link", label: "Conservation and sustainable resource management", url: "https://www.savemyexams.com/igcse/biology/cie/23/revision-notes/19-human-influences-on-ecosystems/19-3-conservation/" },
        ],
        checkpoint: { type: "choice", q: "Which of the following is an example of a sustainable fishing practice?", options: ["Removing all size restrictions on caught fish", "Setting fishing quotas and minimum net mesh sizes so young fish can escape and mature", "Fishing a species until none remain, then moving to a new area", "Banning all forms of fishing permanently everywhere"], answer: 1 },
      },
    ],
  },
];

/* ================================================================== */
/*  ASSEMBLED LESSON LIST — READY TO MERGE INTO LESSONS_BY_SUBJECT    */
/* ================================================================== */

/** Full O-Level Biology lesson list, in recommended teaching order
 * (Classification and Cells first, since later strands — Nutrition,
 * Transport, Gas Exchange, Coordination, Reproduction, Ecology — all
 * build on cell-level and molecular foundations established early).
 * `active: true` is set on the first lesson only, matching the
 * existing pattern in Learnly.tsx where one lesson per subject opens
 * as the "continue here" entry point. */
export const BIOLOGY_LESSONS: Lesson[] = [
  { title: "Characteristics & Classification of Living Organisms", mins: 16, done: false, active: true, sections: CHARACTERISTICS_CLASSIFICATION_SECTIONS },
  { title: "Cells & Movement of Substances", mins: 20, done: false, sections: CELLS_MOVEMENT_SECTIONS },
  { title: "Biological Molecules, Enzymes & Nutrition", mins: 22, done: false, sections: MOLECULES_ENZYMES_NUTRITION_SECTIONS },
  { title: "Transport in Plants", mins: 17, done: false, sections: TRANSPORT_IN_PLANTS_SECTIONS },
  { title: "Transport in Humans", mins: 20, done: false, sections: TRANSPORT_IN_HUMANS_SECTIONS },
  { title: "Gas Exchange & Respiration", mins: 19, done: false, sections: GAS_EXCHANGE_RESPIRATION_SECTIONS },
  { title: "Coordination, Response & Drugs", mins: 22, done: false, sections: COORDINATION_RESPONSE_DRUGS_SECTIONS },
  { title: "Reproduction & Inheritance", mins: 22, done: false, sections: REPRODUCTION_INHERITANCE_SECTIONS },
  { title: "Ecology & Human Influence on the Environment", mins: 20, done: false, sections: ECOLOGY_HUMAN_INFLUENCE_SECTIONS },
  // The existing Learnly.tsx sample lessons "Cell Structure",
  // "Genetics & Heredity" and "Evolution & Natural Selection"
  // (CELL_STRUCTURE_SECTIONS, GENETICS_LESSON_SECTIONS,
  // EVOLUTION_SECTIONS) overlap with this file's Lessons 2 and 8,
  // and with evolutionary content not covered in the core O-Level
  // syllabus above. See BIOLOGY-INTEGRATION.md for recommended
  // handling — evolution content can be kept as bonus/enrichment
  // material appended after the core syllabus if desired.
];
