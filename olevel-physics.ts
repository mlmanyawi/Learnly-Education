/* ================================================================== */
/*  LEARNLY — O-LEVEL PHYSICS SYLLABUS CONTENT                        */
/* ================================================================== */
/*
  SOURCE / ALIGNMENT
  -------------------
  This file provides full-syllabus lesson content for the Physics
  subject, aligned to the standard Cambridge O-Level Physics syllabus
  (5054), which is also the structure used by ZIMSEC, WAEC, and most
  Commonwealth "O-Level Physics" programmes:

    1. Motion, forces and energy (Mechanics)
    2. Thermal physics
    3. Waves (incl. light and sound)
    4. Electricity and magnetism
    5. Atomic / nuclear physics

  Nine lessons are provided below, grouping these five syllabus
  strands into full-length, single-topic lessons (the larger strands —
  Mechanics, Electricity — split into two lessons each). Every lesson
  is written as real, self-contained textbook content: definitions,
  worked examples, formulas, and checkpoint questions a learner could
  actually study from — not placeholder text. Each lesson runs well
  over 1000 words of genuine teaching content across its steps.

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
  `PHYSICS_LESSONS: Lesson[]` array ready to replace (or be merged
  into) the `physics:` entry of `LESSONS_BY_SUBJECT` in Learnly.tsx.

  This file keeps the two existing sample lessons already in
  Learnly.tsx — "Newton's Laws" and (conceptually) work/energy —
  by re-sequencing Newton's Laws as this syllabus's Lesson 1 opener
  and building outward from it, so nothing already wired into the UI
  is lost or duplicated.

  See INTEGRATION.md (delivered alongside this file) for the exact
  merge steps — no UI code is run or modified by this file.

  IMPORTANT — GraphBlock note:
  `fn` must be a plain JS function (it is called at render time by the
  existing canvas-graphing code in Learnly.tsx), so it cannot be
  serialized to JSON. That's fine here because this file is TypeScript,
  imported directly as code — not loaded as a JSON data file.
*/

import type { Lesson, LessonSection } from "./Learnly.types";
// NOTE: If your project does not already export these types from a
// shared module, see INTEGRATION.md — you can alternatively delete
// this import line entirely and paste the lesson arrays directly
// into Learnly.tsx below the existing lesson-section constants,
// where `Lesson`, `LessonSection`, etc. are already in scope.

/* ================================================================== */
/*  LESSON 1 — MOTION, SPEED, VELOCITY AND ACCELERATION               */
/*  Syllabus strand 1a: Kinematics — the description of motion.       */
/* ================================================================== */

export const MOTION_SECTIONS: LessonSection[] = [
  {
    heading: "Distance, speed and velocity",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Physics begins with describing how things move before asking why they move. Distance is the total length of the path travelled, measured in metres (m), and it is a scalar quantity — it has size but no direction. Displacement, by contrast, is the straight-line distance from the start point to the finish point, in a stated direction, making it a vector quantity. If you walk 3 m east then 3 m west, your distance travelled is 6 m, but your displacement is 0 m, because you ended up back where you started.",
            spans: [
              { text: "scalar", type: "term", meaning: "A quantity that has magnitude (size) only, with no direction — e.g. distance, speed, mass, energy." },
              { text: "vector", type: "term", meaning: "A quantity that has both magnitude and direction — e.g. displacement, velocity, force, acceleration." },
            ],
          },
          {
            kind: "text",
            body: "Speed tells you how quickly distance is covered, while velocity tells you how quickly displacement changes — velocity is speed in a stated direction. A car's speedometer shows speed, not velocity, because it never tells you which way you are heading. Average speed is calculated from the total distance and total time taken for a journey, even if the speed varied throughout.",
          },
          {
            kind: "formula",
            expression: "average speed = total distance / total time",
            caption: "The most-used equation in kinematics — always check your units match (m and s give m/s)",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Worked example: a cyclist covers 150 m in 30 s along a straight, flat road. Average speed = 150 / 30 = 5 m/s. If instead you're told the cyclist's velocity is 5 m/s due north, you now also know the direction of travel — information the speed alone could never give you.",
          },
          {
            kind: "definition",
            term: "Velocity",
            meaning: "The rate of change of displacement with time; speed in a given direction. Measured in m/s, symbol v.",
          },
          {
            kind: "text",
            body: "Uniform velocity means an object covers equal displacements in equal time intervals, moving in a straight line at constant speed. Most real journeys are not uniform — vehicles speed up, slow down, and change direction — which is exactly why physicists also need acceleration to describe motion fully.",
          },
        ],
        checkpoint: { type: "blank", q: "A runner covers 400 m in 50 s around a track. Calculate the average speed in m/s.", answer: "8", hint: "average speed = distance / time = 400 / 50" },
      },
    ],
  },
  {
    heading: "Acceleration and the equations of motion",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Acceleration",
            meaning: "The rate of change of velocity with time. Measured in m/s², symbol a. Positive a means speeding up in the direction of motion; negative a (deceleration) means slowing down.",
          },
          {
            kind: "formula",
            expression: "a = (v − u) / t",
            caption: "v = final velocity, u = initial velocity, t = time taken. Units: m/s²",
          },
          {
            kind: "text",
            body: "Worked example: a car speeds up from 10 m/s to 25 m/s in 5 s. a = (25 − 10) / 5 = 3 m/s². This means the car's velocity increases by 3 m/s for every second that passes. If a car instead slows from 20 m/s to 0 m/s in 4 s, a = (0 − 20) / 4 = −5 m/s² — the negative sign shows deceleration, a slowing down.",
          },
        ],
        checkpoint: { type: "slider", q: "A cyclist accelerates from 2 m/s to 12 m/s in 5 s. Find the acceleration in m/s².", min: 0, max: 6, step: 0.1, answer: 2, tolerance: 0.1, unit: " m/s²" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "For motion with constant (uniform) acceleration, O-Level Physics uses a small set of standard equations, often called the SUVAT equations after the symbols they use: s (displacement), u (initial velocity), v (final velocity), a (acceleration), t (time).",
          },
          {
            kind: "formula",
            expression: "v = u + at",
            caption: "Final velocity from initial velocity, acceleration and time",
          },
          {
            kind: "formula",
            expression: "s = ut + ½at²",
            caption: "Displacement from initial velocity, acceleration and time",
          },
          {
            kind: "formula",
            expression: "v² = u² + 2as",
            caption: "Useful when time is not known or not needed",
          },
          {
            kind: "text",
            body: "Worked example: a ball starts from rest (u = 0) and accelerates at 4 m/s² for 3 s. Using s = ut + ½at²: s = (0×3) + ½(4)(3²) = 0 + ½(4)(9) = 18 m. Always identify which three quantities you know before choosing which equation to use — this saves time and avoids picking the wrong formula.",
          },
        ],
        checkpoint: { type: "blank", q: "An object starts at rest and accelerates at 2 m/s² for 6 s. Find the distance travelled in m using s = ut + ½at².", answer: "36", hint: "s = 0×6 + ½(2)(6²) = 0 + ½(2)(36) = 36" },
      },
    ],
  },
  {
    heading: "Speed-time and distance-time graphs",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Motion graphs let you read off information visually rather than only through equations. On a distance-time graph, the gradient (slope) at any point gives the speed at that instant — a steeper line means faster motion, a flat horizontal line means the object is stationary, and a curve means the speed is changing.",
            spans: [{ text: "gradient", type: "term", meaning: "The steepness of a line on a graph — rise divided by run — which represents a rate of change." }],
          },
          {
            kind: "graph",
            caption: "Distance-time graph for constant speed: gradient = speed",
            fn: (x) => 4 * x,
            domain: [0, 8],
            color: "signal",
          },
          {
            kind: "text",
            body: "On a speed-time graph, the gradient instead represents acceleration, and — crucially — the area under the graph represents the distance travelled. A horizontal line on a speed-time graph means constant velocity (zero acceleration); a straight sloped line means constant (uniform) acceleration; a curve means the acceleration itself is changing.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Worked example: a speed-time graph shows an object accelerating uniformly from 0 to 20 m/s over 4 s, then travelling at a constant 20 m/s for a further 6 s. The distance travelled is the total area under the graph: the first section is a triangle, area = ½ × base × height = ½ × 4 × 20 = 40 m. The second section is a rectangle, area = base × height = 6 × 20 = 120 m. Total distance = 40 + 120 = 160 m.",
          },
          { kind: "link", label: "Speed-time graphs explained — Physics Classroom", url: "https://www.physicsclassroom.com/class/1DKin/Lesson-4/Determining-the-Slope-on-a-p-t-Graph" },
        ],
        checkpoint: { type: "choice", q: "On a speed-time graph, what does the area under the graph represent?", options: ["Acceleration", "Distance travelled", "Average speed only", "Change in mass"], answer: 1 },
      },
    ],
  },
  {
    heading: "Free fall and acceleration due to gravity",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Near the Earth's surface, any object falling freely — with no other force acting on it besides gravity — accelerates downward at a constant rate, called the acceleration due to gravity, or gravitational field strength, g. Its value is approximately 10 m/s² (more precisely 9.8 m/s²), and remarkably, it is the same for every object regardless of mass: a feather and a hammer, dropped together in a vacuum with no air resistance, hit the ground at exactly the same time.",
            spans: [{ text: "acceleration due to gravity", type: "term", meaning: "The constant acceleration (approximately 10 m/s² near Earth's surface) experienced by any object in free fall, independent of its mass." }],
          },
          {
            kind: "text",
            body: "In everyday conditions, air resistance complicates this idealised picture: a feather falls much more slowly than a hammer in air, not because gravity treats it differently, but because air resistance (which depends heavily on shape and surface area, not mass) has a much larger relative effect on the feather's light weight than on the hammer's.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Worked example: an object is dropped from rest and falls freely (ignoring air resistance) for 2 s. Using v = u + at with u = 0, a = 10 m/s²: v = 0 + (10 × 2) = 20 m/s. Using s = ut + ½at²: s = 0 + ½(10)(2²) = ½(10)(4) = 20 m. So after 2 s of free fall, the object is travelling at 20 m/s and has fallen 20 m.",
          },
          {
            kind: "text",
            body: "This same acceleration applies to any object thrown upward, except now it acts to decelerate the object on the way up (since gravity always points downward) before accelerating it back down again. At the very top of its path, an object thrown vertically upward has an instantaneous velocity of exactly zero, but its acceleration is still g downward, not zero — velocity and acceleration being zero at the same instant is not a requirement, and confusing the two is a very common exam error.",
          },
          { kind: "link", label: "Free fall and projectile motion — Physics Classroom", url: "https://www.physicsclassroom.com/class/1DKin/Lesson-5/Free-Fall-and-the-Acceleration-due-to-Gravity" },
        ],
        checkpoint: { type: "blank", q: "An object is dropped from rest and falls for 3 s (ignore air resistance, g = 10 m/s²). Find its velocity in m/s using v = u + at.", answer: "30", hint: "v = 0 + (10 × 3)" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 2 — FORCES, MASS, WEIGHT AND NEWTON'S LAWS                 */
/*  Syllabus strand 1b: Forces, dynamics and turning effects.         */
/* ================================================================== */

export const FORCES_SECTIONS: LessonSection[] = [
  {
    heading: "Mass, weight and gravity",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Mass and weight are two of the most commonly confused ideas in physics, so it's worth separating them clearly from the start. Mass is the amount of matter in an object, measured in kilograms (kg), and it does not change no matter where the object is in the universe. Weight is the force of gravity acting on that mass, measured in newtons (N), and it does change depending on the strength of gravity at that location.",
            spans: [
              { text: "Mass", type: "term", meaning: "The amount of matter in an object, measured in kilograms. Mass is constant everywhere." },
              { text: "Weight", type: "term", meaning: "The force of gravity acting on an object's mass, measured in newtons. Weight varies with gravitational field strength." },
            ],
          },
          {
            kind: "formula",
            expression: "W = mg",
            caption: "Weight = mass × gravitational field strength (g ≈ 10 N/kg on Earth, or 9.8 N/kg for more precise work)",
          },
          {
            kind: "text",
            body: "Worked example: an astronaut has a mass of 80 kg. On Earth (g = 10 N/kg), their weight is 80 × 10 = 800 N. On the Moon, where g is about 1.6 N/kg, the same astronaut's mass is still 80 kg, but their weight is only 80 × 1.6 = 128 N — over six times lighter, even though nothing about the astronaut's own body has changed.",
          },
        ],
        checkpoint: { type: "blank", q: "A rock has a mass of 5 kg. Find its weight on Earth in N, using g = 10 N/kg.", answer: "50", hint: "W = mg = 5 × 10" },
      },
    ],
  },
  {
    heading: "Newton's three laws of motion",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Newton's First Law (Inertia)",
            meaning: "An object stays at rest, or moving at constant velocity in a straight line, unless a resultant (net) force acts on it.",
          },
          {
            kind: "text",
            body: "This law introduces the idea of a resultant force: when several forces act on an object, only the overall, combined effect matters for changing its motion. If forces are balanced (resultant force = 0 N), the object's velocity stays exactly the same — it either stays still or keeps moving in a straight line at constant speed. This resistance to a change in motion is called inertia, and it increases with mass — a loaded truck is much harder to speed up or slow down than an empty bicycle.",
            spans: [{ text: "resultant force", type: "term", meaning: "The single overall force obtained by combining (adding, considering direction) all the forces acting on an object." }],
          },
        ],
      },
      {
        blocks: [
          { kind: "formula", expression: "F = ma", caption: "Newton's Second Law: resultant force equals mass times acceleration. Units: F in N, m in kg, a in m/s²" },
          {
            kind: "text",
            body: "The Second Law quantifies exactly how a resultant force changes motion: a bigger resultant force produces bigger acceleration on the same mass, and the same force produces smaller acceleration on a bigger mass. Worked example: a resultant force of 12 N acts on a 3 kg trolley. a = F / m = 12 / 3 = 4 m/s². If the trolley's mass were doubled to 6 kg with the same force, acceleration would halve to 2 m/s².",
          },
        ],
        checkpoint: { type: "slider", q: "A resultant force of 20 N acts on a 4 kg object. Find its acceleration in m/s².", min: 0, max: 10, step: 0.5, answer: 5, tolerance: 0.2, unit: " m/s²" },
      },
      {
        blocks: [
          {
            kind: "definition",
            term: "Newton's Third Law",
            meaning: "When object A exerts a force on object B, object B exerts an equal and opposite force on object A. These action-reaction forces always act on two different objects, never on the same one.",
          },
          {
            kind: "diagram",
            caption: "Action-reaction pair: a swimmer pushing off a wall",
            nodes: [
              { x: 90, y: 100, label: "Swimmer pushes wall backward" },
              { x: 310, y: 100, label: "Wall pushes swimmer forward" },
            ],
            edges: [[0, 1]],
          },
          {
            kind: "text",
            body: "A common misconception is that action-reaction pairs cancel out. They never do, because they act on two separate objects — one force acts on the wall, the other acts on the swimmer. What determines the swimmer's own acceleration is only the forces acting on the swimmer, following the Second Law.",
          },
        ],
        checkpoint: { type: "choice", q: "A book rests on a table without moving. What can you conclude about the forces on the book?", options: ["There are no forces acting on it", "The resultant force on it is zero", "Only gravity acts on it", "The reaction force from Newton's Third Law cancels the weight"], answer: 1 },
      },
    ],
  },
  {
    heading: "Friction, terminal velocity and turning effects",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Friction is a force that opposes relative motion between two surfaces in contact, and it always acts to resist movement or attempted movement. Air resistance (drag) is a form of friction that acts on any object moving through air, and it increases as speed increases.",
            spans: [{ text: "Friction", type: "term", meaning: "A force that opposes relative motion between surfaces in contact, always acting against the direction of motion." }],
          },
          {
            kind: "text",
            body: "This growing air resistance explains terminal velocity: a falling object initially accelerates under gravity, but as its speed increases, air resistance increases too, until eventually air resistance equals weight. At that point the resultant force is zero, so acceleration becomes zero, and the object falls at a constant maximum speed — its terminal velocity.",
            spans: [{ text: "terminal velocity", type: "term", meaning: "The maximum, constant speed reached by a falling object when air resistance has grown to equal its weight, making the resultant force zero." }],
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Forces can also cause turning, not just straight-line acceleration. The turning effect of a force about a pivot is called its moment, and it depends on both the size of the force and its perpendicular distance from the pivot.",
          },
          { kind: "formula", expression: "moment = force × perpendicular distance from pivot", caption: "Units: newton-metres (N·m)" },
          {
            kind: "text",
            body: "The principle of moments states that for an object in equilibrium (balanced, not turning), the sum of clockwise moments about a pivot equals the sum of anticlockwise moments. Worked example: a seesaw pivot has a 300 N child sitting 1.5 m from the pivot on one side. For balance, a 450 N adult must sit at a distance d where 450 × d = 300 × 1.5 = 450, giving d = 1 m from the pivot on the other side.",
          },
          { kind: "link", label: "Moments and levers — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/z8bhvcw/revision/1" },
        ],
        checkpoint: { type: "blank", q: "A force of 20 N acts 0.5 m from a pivot. Calculate the moment in N·m.", answer: "10", hint: "moment = force × distance = 20 × 0.5" },
      },
    ],
  },
  {
    heading: "Density and pressure",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Density",
            meaning: "The mass per unit volume of a substance, measured in kg/m³ (or g/cm³). It tells you how tightly packed a substance's mass is.",
          },
          { kind: "formula", expression: "ρ = m / V", caption: "Density = mass / volume (ρ is the Greek letter rho, the standard symbol for density)" },
          {
            kind: "text",
            body: "Worked example: a block has a mass of 540 g and a volume of 200 cm³. Density = 540 / 200 = 2.7 g/cm³ — this happens to be the density of aluminium, and density values like this are exactly how unknown materials can be identified in the lab, since each substance has a broadly consistent, characteristic density.",
          },
        ],
        checkpoint: { type: "blank", q: "An object has mass 100 g and volume 25 cm³. Find its density in g/cm³ using ρ = m/V.", answer: "4", hint: "ρ = 100 / 25" },
      },
      {
        blocks: [
          {
            kind: "definition",
            term: "Pressure",
            meaning: "The force acting per unit area, measured in pascals (Pa), where 1 Pa = 1 N/m².",
          },
          { kind: "formula", expression: "P = F / A", caption: "Pressure = force / area. A larger area spreads the same force out, reducing pressure" },
          {
            kind: "text",
            body: "This relationship explains many everyday designs: a sharp knife cuts more easily than a blunt one because its thin edge concentrates force onto a tiny area, producing very high pressure; snowshoes and tank tracks spread a person's or vehicle's weight over a much larger area than normal shoes or wheels would, reducing pressure so they don't sink into soft snow or ground.",
          },
          {
            kind: "text",
            body: "In fluids (liquids and gases), pressure also increases with depth, because deeper fluid has more fluid above it pressing down under gravity. This is why deep-sea divers experience much greater pressure than swimmers near the surface, and why dam walls are built thicker at the base than at the top — the pressure of the water they must withstand is far greater lower down.",
          },
          { kind: "link", label: "Pressure in fluids and solids — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zpsjq6f/revision/1" },
        ],
        checkpoint: { type: "blank", q: "A force of 40 N acts on an area of 2 m². Calculate the pressure in Pa using P = F/A.", answer: "20", hint: "P = 40 / 2" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 3 — ENERGY, WORK AND POWER                                 */
/*  Syllabus strand 1c: Energy stores, transfers, work and power.     */
/* ================================================================== */

export const ENERGY_WORK_POWER_SECTIONS: LessonSection[] = [
  {
    heading: "Energy stores and conservation",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Energy is the capacity to do work, and it exists in many forms, or stores: kinetic (motion), gravitational potential (height), chemical (food, fuel), elastic potential (stretched or compressed materials), thermal (heat), electrical, and nuclear. The principle of conservation of energy states that energy cannot be created or destroyed, only transferred from one store to another or converted from one form to another.",
            spans: [{ text: "conservation of energy", type: "term", meaning: "The principle that the total energy in a closed system remains constant — energy is only ever transferred or converted, never created or destroyed." }],
          },
          {
            kind: "text",
            body: "In practice, useful energy transfers are never 100% efficient — some energy is always dissipated (usually as heat) to the surroundings due to factors like friction or electrical resistance. This 'wasted' energy is not lost from the universe; it is simply spread out and becomes harder to usefully recover.",
          },
        ],
      },
      {
        blocks: [
          { kind: "formula", expression: "KE = ½mv²", caption: "Kinetic energy: mass in kg, velocity in m/s, KE in joules (J)" },
          { kind: "formula", expression: "GPE = mgh", caption: "Gravitational potential energy: mass in kg, g in N/kg, height in m, GPE in joules (J)" },
          {
            kind: "text",
            body: "Worked example: a 2 kg ball is lifted 5 m above the ground, giving it GPE = mgh = 2 × 10 × 5 = 100 J. If it is then dropped, that 100 J of GPE converts entirely into kinetic energy just before it hits the ground (ignoring air resistance), so ½mv² = 100, giving v² = 100 / (½ × 2) = 100, so v = 10 m/s.",
          },
        ],
        checkpoint: { type: "blank", q: "A 4 kg object moves at 3 m/s. Calculate its kinetic energy in J using KE = ½mv².", answer: "18", hint: "KE = ½ × 4 × 3² = ½ × 4 × 9 = 18" },
      },
    ],
  },
  {
    heading: "Work done and power",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Work done",
            meaning: "The energy transferred when a force moves an object through a distance in the direction of the force. Measured in joules (J).",
          },
          { kind: "formula", expression: "W = Fd", caption: "Work done = force × distance moved in the direction of the force" },
          {
            kind: "text",
            body: "Work is only done in the physics sense when a force causes movement in its own direction — holding a heavy box perfectly still, however tiring, does zero work in physics terms, because there is no resulting distance moved. Worked example: pushing a crate with a force of 50 N over a distance of 4 m does work = 50 × 4 = 200 J, which is transferred to the crate's kinetic energy store (and to heat, via friction).",
          },
        ],
        checkpoint: { type: "blank", q: "A force of 15 N moves an object 6 m in the direction of the force. Calculate the work done in J.", answer: "90", hint: "W = F × d = 15 × 6" },
      },
      {
        blocks: [
          {
            kind: "definition",
            term: "Power",
            meaning: "The rate of doing work, or the rate of energy transfer. Measured in watts (W), where 1 watt = 1 joule per second.",
          },
          { kind: "formula", expression: "P = W / t", caption: "Power = work done / time taken (equivalently, energy transferred / time taken)" },
          {
            kind: "text",
            body: "Worked example: a motor does 3000 J of work in 10 s. Power = 3000 / 10 = 300 W. Two machines can do the same total amount of work, but the more powerful one does it faster — power is about the rate, not the total amount, of energy transfer. A more powerful car engine reaches a given speed more quickly, not necessarily further, than a less powerful one.",
          },
          { kind: "link", label: "Work, energy and power — Khan Academy", url: "https://www.khanacademy.org/science/physics/work-and-energy" },
        ],
        checkpoint: { type: "slider", q: "A crane does 5000 J of work in 25 s. Find its power in W.", min: 0, max: 400, step: 10, answer: 200, tolerance: 5, unit: " W" },
      },
    ],
  },
  {
    heading: "Efficiency of energy transfers",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Efficiency measures how much of the total energy (or power) input to a device is converted into useful output energy (or power), as opposed to being wasted, usually to heat via friction or electrical resistance. No real machine is ever 100% efficient, since some dissipation to the surroundings always occurs.",
          },
          {
            kind: "formula",
            expression: "efficiency = (useful energy output / total energy input) × 100%",
            caption: "Efficiency is a ratio and is always less than 100% for real devices",
          },
          {
            kind: "text",
            body: "Worked example: an electric motor is supplied with 500 J of electrical energy and produces 350 J of useful kinetic energy output (the rest is wasted as heat in the wires and bearings). Efficiency = (350 / 500) × 100% = 70%. Increasing efficiency — for instance through lubrication to reduce friction — reduces wasted energy and running costs, even though it never eliminates waste entirely.",
          },
        ],
        checkpoint: { type: "blank", q: "A device is supplied with 200 J and usefully outputs 150 J. Find its efficiency as a percentage.", answer: "75", hint: "efficiency = (150 / 200) × 100" },
      },
    ],
  },
  {
    heading: "Energy resources and generation",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Energy resources are usually split into non-renewable and renewable categories. Non-renewable resources — fossil fuels (coal, oil, natural gas) and nuclear fuel — exist in limited quantities and will eventually run out; they cannot be replenished on a human timescale. Renewable resources — solar, wind, hydroelectric, tidal, geothermal, and biofuels — are naturally replenished and will not run out, though the rate at which energy can be extracted from them is often limited by weather, location, or scale.",
            spans: [{ text: "non-renewable", type: "term", meaning: "An energy resource that exists in a finite supply and cannot be replaced once used up within a human timescale, e.g. coal, oil, natural gas, and nuclear fuel." }],
          },
          {
            kind: "text",
            body: "Most electricity generation, whether from fossil fuels, nuclear fuel, or biofuels, follows the same basic chain: a fuel is burned (or a nuclear reaction occurs) to release thermal energy, which boils water into high-pressure steam, which turns a turbine, which turns a generator, producing electricity through electromagnetic induction. Wind and hydroelectric power skip the boiler stage entirely, using moving air or falling/flowing water to turn the turbine directly.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Each energy resource carries distinct advantages and drawbacks that O-Level Physics expects you to compare directly, not just list. Fossil fuels are reliable and can supply power on demand, but release carbon dioxide (contributing to climate change) and other pollutants, and will eventually be exhausted. Nuclear power produces very little carbon dioxide and generates enormous amounts of energy from a small amount of fuel, but produces radioactive waste that must be safely stored for long periods, and carries a (rare but serious) risk of accident.",
          },
          {
            kind: "text",
            body: "Renewables such as wind and solar produce no direct emissions during operation and will never run out, but are intermittent — they only generate power when the wind blows or the sun shines — and often require large areas of land or specific geography (coastlines, hillsides, sunny climates) to be effective. Hydroelectric power can supply reliable, on-demand power once built, but damming a river can flood large areas of land and disrupt local ecosystems.",
          },
          { kind: "link", label: "Comparing energy resources — National Grid", url: "https://www.nationalgrid.com/stories/energy-explained" },
        ],
        checkpoint: { type: "choice", q: "Which of these is classified as a non-renewable energy resource?", options: ["Wind", "Solar", "Natural gas", "Hydroelectric"], answer: 2 },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 4 — THERMAL PHYSICS                                        */
/*  Syllabus strand 2: Kinetic theory, thermal properties, transfer.  */
/* ================================================================== */

export const THERMAL_PHYSICS_SECTIONS: LessonSection[] = [
  {
    heading: "Kinetic theory and states of matter",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "The kinetic theory of matter explains the properties of solids, liquids and gases in terms of the motion and arrangement of their particles. In a solid, particles are closely packed in a fixed, regular arrangement, vibrating about fixed positions but not moving from place to place — this gives solids a fixed shape and volume.",
            spans: [{ text: "kinetic theory of matter", type: "term", meaning: "The model explaining that all matter is made of tiny particles in constant motion, with the amount and type of motion determining whether a substance is solid, liquid or gas." }],
          },
          {
            kind: "text",
            body: "In a liquid, particles are still closely packed but are free to move past one another, giving liquids a fixed volume but a shape that changes to fit their container. In a gas, particles are far apart, move rapidly and randomly in all directions, and have effectively no fixed shape or volume — a gas expands to fill whatever container holds it.",
          },
          {
            kind: "text",
            body: "Temperature is a measure of the average kinetic energy of the particles in a substance. Raising the temperature increases how fast particles move (or vibrate), which is exactly why heating a solid can eventually give particles enough energy to break free of their fixed positions and become a liquid (melting), and further heating can free liquid particles from each other entirely to become a gas (boiling/evaporation).",
          },
        ],
        checkpoint: { type: "choice", q: "Which state of matter has particles that are far apart and move rapidly in random directions?", options: ["Solid", "Liquid", "Gas", "Plasma"], answer: 2 },
      },
    ],
  },
  {
    heading: "Thermal expansion and specific heat capacity",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Most substances expand when heated and contract when cooled, because increased particle vibration or movement increases the average spacing between particles. This thermal expansion explains everyday design features: gaps left in railway tracks and bridges to allow for expansion in hot weather, and bimetallic strips (made of two different metals bonded together) used in thermostats, which bend as the metals expand at different rates.",
            spans: [{ text: "thermal expansion", type: "term", meaning: "The increase in size of a substance when its temperature rises, due to particles vibrating or moving over a greater average distance." }],
          },
        ],
      },
      {
        blocks: [
          {
            kind: "definition",
            term: "Specific heat capacity",
            meaning: "The amount of energy needed to raise the temperature of 1 kg of a substance by 1°C. Measured in J/(kg·°C), symbol c.",
          },
          { kind: "formula", expression: "E = mcΔθ", caption: "Energy = mass × specific heat capacity × change in temperature" },
          {
            kind: "text",
            body: "Worked example: how much energy is needed to heat 2 kg of water (c = 4200 J/(kg·°C)) from 20°C to 60°C? Δθ = 60 − 20 = 40°C. E = mcΔθ = 2 × 4200 × 40 = 336,000 J = 336 kJ. Water has an unusually high specific heat capacity, which is why it heats up and cools down slowly — a property that makes it useful as a coolant and explains why coastal climates are milder than inland ones.",
          },
        ],
        checkpoint: { type: "blank", q: "Find the energy (in J) needed to heat 1 kg of water (c = 4200 J/(kg·°C)) from 20°C to 30°C.", answer: "42000", hint: "E = mcΔθ = 1 × 4200 × 10" },
      },
    ],
  },
  {
    heading: "Heat transfer: conduction, convection, radiation",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Conduction",
            meaning: "Heat transfer through a material by vibrating particles passing energy to neighbouring particles, without the particles themselves moving from place to place. Best in solids, especially metals (which also have free electrons to carry energy quickly).",
          },
          {
            kind: "definition",
            term: "Convection",
            meaning: "Heat transfer through a fluid (liquid or gas) by the fluid itself moving — warmer, less dense fluid rises, and cooler, denser fluid sinks to replace it, setting up a convection current.",
          },
          {
            kind: "definition",
            term: "Radiation",
            meaning: "Heat transfer by infrared electromagnetic waves, which requires no medium at all and can even travel through the vacuum of space — this is how heat reaches Earth from the Sun.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "diagram",
            caption: "A convection current forming above a heater",
            nodes: [
              { x: 200, y: 170, label: "Heater warms nearby fluid" },
              { x: 200, y: 90, label: "Warm fluid rises" },
              { x: 320, y: 130, label: "Cool fluid sinks to replace it" },
            ],
            edges: [[0, 1], [1, 2], [2, 0]],
          },
          {
            kind: "text",
            body: "Dark, matte surfaces are good absorbers and good emitters of infrared radiation, while light, shiny surfaces are poor absorbers and poor emitters (they mostly reflect radiation instead). This is why radiators are often painted matte black for efficient heat emission, and why survival blankets are shiny to reflect body heat back rather than emit it away.",
          },
          { kind: "link", label: "Heat transfer explained — Physics Classroom", url: "https://www.physicsclassroom.com/class/thermalP" },
        ],
        checkpoint: { type: "choice", q: "Which method of heat transfer can occur through the vacuum of space?", options: ["Conduction", "Convection", "Radiation", "Evaporation"], answer: 2 },
      },
    ],
  },
  {
    heading: "Gas pressure and the gas laws",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Gas pressure arises from countless rapidly moving gas particles colliding with the walls of their container, each collision exerting a tiny force; the combined effect of billions of these collisions per second produces the measurable pressure of the gas. Anything that increases the frequency or force of these collisions increases pressure.",
            spans: [{ text: "gas pressure", type: "term", meaning: "The force per unit area exerted on the walls of a container by gas particles colliding with them, arising from their constant random motion." }],
          },
          {
            kind: "definition",
            term: "Boyle's Law",
            meaning: "At constant temperature, the pressure of a fixed mass of gas is inversely proportional to its volume: as volume decreases, pressure increases, and vice versa.",
          },
          { kind: "formula", expression: "P₁V₁ = P₂V₂", caption: "Boyle's Law, at constant temperature" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Boyle's Law makes sense from kinetic theory: squeezing a fixed number of gas particles into a smaller volume means they collide with the container walls more frequently (since there's less distance to travel between collisions), which raises the pressure, even though the particles' average speed (and therefore temperature) hasn't changed at all.",
          },
          {
            kind: "text",
            body: "Worked example: a gas occupies 2 m³ at a pressure of 100 kPa. It is compressed at constant temperature to 0.5 m³. Using P₁V₁ = P₂V₂: 100 × 2 = P₂ × 0.5, so P₂ = 200 / 0.5 = 400 kPa. The gas has been compressed to a quarter of its original volume, and its pressure has increased four-fold — an inverse relationship exactly as the law predicts.",
          },
          {
            kind: "text",
            body: "Temperature also affects pressure at constant volume: heating a fixed volume of gas increases the average kinetic energy (and therefore speed) of its particles, so they collide with the container walls more frequently and with greater force, increasing pressure — this is why aerosol cans carry warnings against being heated or incinerated, since rising internal pressure can rupture the container.",
          },
          { kind: "link", label: "Gas laws and kinetic theory — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/z9wjq6f/revision/1" },
        ],
        checkpoint: { type: "blank", q: "A gas at 150 kPa occupies 3 m³. At constant temperature, it expands to 9 m³. Find the new pressure in kPa using P₁V₁ = P₂V₂.", answer: "50", hint: "150 × 3 = P₂ × 9, so P₂ = 450 / 9" },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 5 — WAVES: GENERAL PROPERTIES AND SOUND                    */
/*  Syllabus strand 3a: Wave properties, behaviour, sound.            */
/* ================================================================== */

export const WAVES_SOUND_SECTIONS: LessonSection[] = [
  {
    heading: "Describing waves",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A wave transfers energy from one place to another without transferring matter itself — a floating cork bobs up and down as a water wave passes, but it doesn't travel along with the wave. Waves fall into two broad types: transverse waves, where particles vibrate perpendicular (at right angles) to the direction the wave travels, and longitudinal waves, where particles vibrate parallel to the direction of travel.",
            spans: [
              { text: "transverse waves", type: "term", meaning: "Waves where the vibration of particles is at right angles to the direction of energy transfer — e.g. light, water waves, and all electromagnetic waves." },
              { text: "longitudinal waves", type: "term", meaning: "Waves where the vibration of particles is parallel to the direction of energy transfer — e.g. sound waves, formed of compressions and rarefactions." },
            ],
          },
          {
            kind: "text",
            body: "Every wave can be described using four key quantities: amplitude (the maximum displacement from the undisturbed/rest position), wavelength (the distance from one point on a wave to the identical point on the next cycle, symbol λ), frequency (the number of complete waves passing a point per second, measured in hertz, Hz), and period (the time taken for one complete wave, measured in seconds).",
          },
          {
            kind: "graph",
            caption: "A transverse wave — amplitude is the peak height, wavelength is the distance between peaks",
            fn: (x) => Math.sin(x),
            domain: [0, 12.56],
            color: "signal",
          },
        ],
      },
      {
        blocks: [
          { kind: "formula", expression: "v = fλ", caption: "Wave speed = frequency × wavelength. Units: v in m/s, f in Hz, λ in m" },
          { kind: "formula", expression: "T = 1 / f", caption: "Period = 1 / frequency" },
          {
            kind: "text",
            body: "Worked example: a wave has a frequency of 50 Hz and a wavelength of 4 m. Its speed = fλ = 50 × 4 = 200 m/s. Worked example for period: if frequency = 20 Hz, period T = 1/20 = 0.05 s — meaning 20 complete waves pass a fixed point every second, and each individual wave takes 0.05 s to pass.",
          },
        ],
        checkpoint: { type: "blank", q: "A wave has frequency 25 Hz and wavelength 2 m. Calculate its speed in m/s using v = fλ.", answer: "50", hint: "v = f × λ = 25 × 2" },
      },
    ],
  },
  {
    heading: "Reflection, refraction and diffraction",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Reflection",
            meaning: "A wave bouncing back off a surface. The angle of incidence equals the angle of reflection, both measured from the normal — an imaginary line at right angles to the surface.",
          },
          {
            kind: "definition",
            term: "Refraction",
            meaning: "A wave changing speed and direction as it passes from one medium into another of different density, because its speed changes while its frequency stays the same.",
          },
          {
            kind: "definition",
            term: "Diffraction",
            meaning: "A wave spreading out after passing through a gap or around an obstacle. Diffraction is most noticeable when the gap width is similar to the wavelength.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Refraction happens because wave speed depends on the medium it travels through — light travels slower in glass than in air, for example. As the wave enters the new medium at an angle, one side of the wavefront slows before the other, bending the direction of travel. If a wave enters a slower medium, it bends towards the normal; if it enters a faster medium, it bends away from the normal.",
          },
          { kind: "link", label: "Wave properties and behaviour — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/topics/zt69d2p" },
        ],
        checkpoint: { type: "choice", q: "What happens to a wave's frequency as it refracts from air into glass?", options: ["It increases", "It decreases", "It stays the same", "It becomes zero"], answer: 2 },
      },
    ],
  },
  {
    heading: "Sound waves",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Sound is a longitudinal wave, produced by a vibrating source that creates alternating compressions (regions of higher pressure, where particles are pushed closer together) and rarefactions (regions of lower pressure, where particles spread further apart) in a medium such as air. Because sound needs particles to compress and rarefy, it cannot travel through a vacuum — unlike light and other electromagnetic waves.",
            spans: [{ text: "compressions", type: "term", meaning: "Regions in a longitudinal wave where particles are pushed closer together, creating higher pressure." }],
          },
          {
            kind: "text",
            body: "The pitch of a sound corresponds to its frequency: a higher frequency sounds higher-pitched. The loudness of a sound corresponds to its amplitude: a larger amplitude sounds louder. The human ear typically detects frequencies from about 20 Hz to 20,000 Hz; sound above this range is called ultrasound.",
          },
          {
            kind: "text",
            body: "The speed of sound in air is approximately 340 m/s, much slower than the speed of light (300,000,000 m/s) — this is why you see lightning before you hear thunder, even though both are produced at the same instant. Sound travels faster through solids and liquids than through gases, because particles are more closely packed and can transmit vibrations more quickly.",
          },
        ],
        checkpoint: { type: "blank", q: "Thunder is heard 6 s after lightning is seen. Using speed of sound = 340 m/s, estimate the distance to the storm in m (distance = speed × time).", answer: "2040", hint: "distance = 340 × 6" },
      },
    ],
  },
  {
    heading: "Echoes and ultrasound applications",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "An echo is a reflected sound wave, heard after the original sound because the reflected wave has to travel further — out to a reflecting surface and back — before reaching the listener's ear. Since sound travels at a known, roughly constant speed in a given medium, measuring the time delay of an echo lets you calculate the distance to the reflecting surface.",
            spans: [{ text: "echo", type: "term", meaning: "A reflected sound wave, heard separately from the original sound because it has travelled a longer path to reach the listener." }],
          },
          {
            kind: "formula",
            expression: "distance = (speed × time) / 2",
            caption: "Divide by 2 because the sound travels to the reflector and back — a round trip",
          },
          {
            kind: "text",
            body: "Worked example: a ship sends an ultrasound pulse toward the seabed and detects the echo 0.8 s later. If the speed of sound in water is 1500 m/s, the round-trip distance = 1500 × 0.8 = 1200 m, so the depth of the seabed = 1200 / 2 = 600 m. This exact technique — sonar — is how ships map the seabed and detect obstacles or shoals of fish.",
          },
        ],
        checkpoint: { type: "blank", q: "A sonar pulse travelling at 1500 m/s returns as an echo after 0.4 s. Find the depth in m using distance = (speed × time) / 2.", answer: "300", hint: "(1500 × 0.4) / 2 = 600 / 2" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Ultrasound refers to sound waves with frequencies above 20,000 Hz — beyond the range of human hearing — and it reflects at boundaries between different materials (or tissues), just as audible sound does. This makes it extremely useful in medical imaging: an ultrasound scanner sends pulses into the body and measures the time and strength of reflections at boundaries between different tissue types (such as amniotic fluid and a fetus), building up an image without the ionising radiation risk of X-rays.",
          },
          {
            kind: "text",
            body: "Beyond medical imaging, ultrasound is used industrially to detect cracks and flaws inside metal structures or welds (a crack reflects the pulse differently from solid, uniform metal) and in ultrasonic cleaning, where high-frequency vibrations dislodge dirt from delicate objects like jewellery and surgical instruments without physical scrubbing.",
          },
          { kind: "link", label: "Ultrasound imaging explained — NHS", url: "https://www.nhs.uk/conditions/ultrasound-scan/" },
        ],
        checkpoint: { type: "choice", q: "Why is ultrasound often preferred over X-rays for imaging a developing fetus?", options: ["Ultrasound is cheaper to produce", "Ultrasound avoids the ionising radiation risk of X-rays", "Ultrasound travels faster than X-rays", "X-rays cannot pass through skin at all"], answer: 1 },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 6 — LIGHT AND THE ELECTROMAGNETIC SPECTRUM                 */
/*  Syllabus strand 3b: Light, reflection, refraction, EM spectrum.   */
/* ================================================================== */

export const LIGHT_EM_SPECTRUM_SECTIONS: LessonSection[] = [
  {
    heading: "Reflection and refraction of light",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Light is a transverse electromagnetic wave that travels at 300,000,000 m/s (3 × 10⁸ m/s) in a vacuum — the fastest speed in the universe. The law of reflection states that the angle of incidence equals the angle of reflection, both measured from the normal, a line drawn at right angles to the reflecting surface at the point where the light ray strikes it.",
            spans: [{ text: "normal", type: "term", meaning: "An imaginary line drawn at right angles (90°) to a surface at the point where a ray meets it — angles of incidence and reflection/refraction are always measured from the normal, never from the surface itself." }],
          },
          {
            kind: "text",
            body: "Refraction of light follows the same principle covered for waves generally: light bends towards the normal when entering a denser medium (like glass or water from air), because it slows down, and bends away from the normal when leaving that denser medium back into a less dense one, because it speeds up again.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "definition",
            term: "Refractive index",
            meaning: "A measure of how much a material slows down and bends light, defined as n = sin(angle of incidence) / sin(angle of refraction). A higher refractive index means light bends more and travels slower in that material.",
          },
          {
            kind: "text",
            body: "Total internal reflection occurs when light travelling in a denser medium hits the boundary with a less dense medium at an angle greater than the critical angle — instead of refracting out, all the light reflects back inside the denser medium. This is the principle behind optical fibres, which carry light (and the data it encodes) over long distances by repeated total internal reflection along the fibre's length.",
            spans: [{ text: "critical angle", type: "term", meaning: "The angle of incidence in a denser medium at which the refracted ray grazes exactly along the boundary at 90° — beyond this angle, total internal reflection occurs instead of refraction." }],
          },
          { kind: "link", label: "Total internal reflection and optical fibres — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zgy39j6/revision/1" },
        ],
        checkpoint: { type: "choice", q: "Total internal reflection can only occur when light travels from:", options: ["A less dense medium into a denser one", "A denser medium into a less dense one, beyond the critical angle", "Any medium into a vacuum", "Air into air"], answer: 1 },
      },
    ],
  },
  {
    heading: "Lenses and image formation",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A converging (convex) lens is thicker in the middle than at the edges and bends parallel rays of light inward to meet at a single point, the principal focus, at a distance from the lens called the focal length. A diverging (concave) lens is thinner in the middle and spreads parallel rays outward, as if they all originated from a single point on the same side as the incoming light.",
            spans: [{ text: "principal focus", type: "term", meaning: "The point at which rays parallel to the axis of a lens converge (converging lens) or appear to diverge from (diverging lens) after refraction." }],
          },
          {
            kind: "text",
            body: "Converging lenses are used to correct long-sightedness (hyperopia), where the eye focuses images behind the retina, by adding extra convergence to bring the focus forward onto the retina. Diverging lenses correct short-sightedness (myopia), where the eye focuses images in front of the retina, by spreading rays out slightly before they enter the eye.",
          },
        ],
        checkpoint: { type: "choice", q: "Which type of lens is used to correct short-sightedness (myopia)?", options: ["Converging (convex) lens", "Diverging (concave) lens", "Neither — mirrors are used instead", "Both types equally"], answer: 1 },
      },
    ],
  },
  {
    heading: "The electromagnetic spectrum",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "The electromagnetic (EM) spectrum is a continuous family of transverse waves, all travelling at the speed of light in a vacuum, but differing in wavelength and frequency. In order of increasing frequency (and decreasing wavelength): radio waves, microwaves, infrared, visible light, ultraviolet, X-rays, and gamma rays.",
            spans: [{ text: "electromagnetic spectrum", type: "term", meaning: "The complete range of electromagnetic waves, from long-wavelength radio waves to short-wavelength gamma rays, all travelling at the speed of light in a vacuum." }],
          },
          {
            kind: "diagram",
            caption: "The EM spectrum, arranged by increasing frequency",
            nodes: [
              { x: 40, y: 120, label: "Radio" },
              { x: 100, y: 120, label: "Microwave" },
              { x: 170, y: 120, label: "Infrared" },
              { x: 230, y: 120, label: "Visible" },
              { x: 290, y: 120, label: "Ultraviolet" },
              { x: 350, y: 120, label: "X-ray" },
              { x: 400, y: 120, label: "Gamma" },
            ],
            edges: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6]],
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Each region of the spectrum has characteristic uses tied to its energy and how it interacts with matter. Radio waves carry broadcast signals; microwaves heat food and carry satellite/mobile communications; infrared is used in remote controls, thermal imaging, and cooking; ultraviolet causes sun tans (and, in excess, skin damage and cancer) and is used in sterilisation; X-rays pass through soft tissue but not bone, making them useful for medical imaging; gamma rays, the highest energy and most penetrating, are used in cancer treatment and sterilising medical equipment, and are produced by radioactive decay.",
          },
          {
            kind: "text",
            body: "As frequency increases across the spectrum, so does the energy carried by the waves, and so does their potential to cause harm to living cells — this is why X-rays and gamma rays require careful shielding and dose control, while radio waves are considered essentially harmless at normal exposure levels.",
          },
          { kind: "link", label: "The electromagnetic spectrum — NASA Science", url: "https://science.nasa.gov/ems/01_intro/" },
        ],
        checkpoint: { type: "order", q: "Arrange these EM waves in order of increasing frequency:", items: ["Gamma rays", "Radio waves", "Visible light", "X-rays"], correctOrder: ["Radio waves", "Visible light", "X-rays", "Gamma rays"] },
      },
    ],
  },
  {
    heading: "Dispersion and colour",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "White light, like sunlight, is not a single wavelength but a mixture of all the visible colours combined. When white light passes through a triangular glass prism, each colour refracts by a slightly different amount, because refractive index depends very slightly on wavelength — violet light (shortest visible wavelength) bends the most, red light (longest visible wavelength) bends the least. This splitting of white light into its component colours is called dispersion.",
            spans: [{ text: "dispersion", type: "term", meaning: "The splitting of white light into its component colours (a spectrum) as it passes through a prism, caused by each wavelength refracting by a slightly different amount." }],
          },
          {
            kind: "text",
            body: "The visible spectrum produced by dispersion runs, in order, red, orange, yellow, green, blue, indigo, violet — often remembered by the mnemonic ROYGBIV. A rainbow forms by essentially the same process, but using raindrops instead of a glass prism: sunlight refracts as it enters a raindrop, reflects internally off the back of the drop, and refracts again on its way out, dispersing into the familiar spectrum of colours.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The colour an opaque object appears depends on which wavelengths of light it reflects and which it absorbs. A red object absorbs all colours of white light except red, which it reflects into your eye; a white object reflects all colours roughly equally, while a black object absorbs almost all colours and reflects very little light of any wavelength.",
          },
          {
            kind: "text",
            body: "Coloured filters work by absorption rather than reflection: a red filter only transmits (lets through) red light and absorbs all other colours. This explains why a white object viewed through a red filter appears red (only red light gets through to your eye), while a green object viewed through a red filter appears black — the filter absorbs the green light the object reflects, leaving no light of that colour to pass through at all.",
          },
          { kind: "link", label: "Colour, filters and dispersion — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zpwp34j/revision/1" },
        ],
        checkpoint: { type: "choice", q: "Viewed through a red filter, a green object appears:", options: ["Green", "Red", "Black", "White"], answer: 2 },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 7 — ELECTRICITY: CIRCUITS, CURRENT AND RESISTANCE          */
/*  Syllabus strand 4a: Electrical quantities, circuits, resistance.  */
/* ================================================================== */

export const ELECTRICITY_CIRCUITS_SECTIONS: LessonSection[] = [
  {
    heading: "Current, charge and potential difference",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Electric current",
            meaning: "The rate of flow of electric charge, measured in amperes (A), symbol I. Conventional current flows from positive to negative around a circuit.",
          },
          { kind: "formula", expression: "Q = It", caption: "Charge (coulombs, C) = current (A) × time (s)" },
          {
            kind: "text",
            body: "Worked example: a current of 3 A flows for 20 s. Charge Q = It = 3 × 20 = 60 C. This tells you the total amount of electric charge that has flowed past a point in the circuit during that time.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "definition",
            term: "Potential difference (voltage)",
            meaning: "The energy transferred per unit charge passing between two points in a circuit, measured in volts (V), symbol V. 1 volt = 1 joule per coulomb.",
          },
          {
            kind: "text",
            body: "Potential difference is what drives current around a circuit and what is 'used up' as charge passes through components, transferring electrical energy to other forms (heat in a resistor, light in a bulb, kinetic energy in a motor). A cell or battery provides the potential difference (electromotive force) needed to push charge around a complete circuit.",
          },
        ],
        checkpoint: { type: "blank", q: "A current of 4 A flows for 15 s. Calculate the charge in C using Q = It.", answer: "60", hint: "Q = I × t = 4 × 15" },
      },
    ],
  },
  {
    heading: "Resistance and Ohm's Law",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Resistance",
            meaning: "A measure of how much a component opposes the flow of current, measured in ohms (Ω), symbol R.",
          },
          { kind: "formula", expression: "V = IR", caption: "Ohm's Law: potential difference = current × resistance" },
          {
            kind: "text",
            body: "Worked example: a resistor has a current of 2 A flowing through it with a potential difference of 12 V across it. R = V / I = 12 / 2 = 6 Ω. Ohm's Law lets you find any one of V, I or R given the other two — a component that obeys Ohm's Law (an 'ohmic conductor') has a constant resistance regardless of the current flowing, producing a straight-line graph of current against voltage.",
          },
          {
            kind: "graph",
            caption: "Current vs. voltage for an ohmic (constant-resistance) conductor",
            fn: (x) => x / 6,
            domain: [0, 12],
            color: "gold",
          },
        ],
        checkpoint: { type: "slider", q: "A resistor has V = 9 V and I = 3 A. Find its resistance in Ω using R = V / I.", min: 0, max: 6, step: 0.1, answer: 3, tolerance: 0.1, unit: " Ω" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Resistance in a wire increases with length (a longer wire has more material to resist current) and decreases with increased cross-sectional area (a thicker wire allows current to flow more easily). Resistance also generally increases with temperature for metals, because increased particle vibration makes it harder for charge carriers to pass through — this is why filament lamps, which get very hot, do not obey Ohm's Law at all currents and instead curve on a current-voltage graph.",
          },
          { kind: "link", label: "Ohm's Law and resistance — Khan Academy", url: "https://www.khanacademy.org/science/physics/circuits-topic/circuits-resistance/a/ee-resistivity" },
        ],
        checkpoint: { type: "choice", q: "As a wire's length increases (all else constant), its resistance:", options: ["Decreases", "Increases", "Stays the same", "Becomes zero"], answer: 1 },
      },
    ],
  },
  {
    heading: "Series and parallel circuits",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "In a series circuit, components are connected one after another in a single loop, so the same current flows through every component, while the total potential difference of the source is shared (split) between them. If one component in a series circuit fails or is removed, the whole circuit is broken and current stops flowing everywhere.",
            spans: [{ text: "series circuit", type: "term", meaning: "A circuit where components are connected in a single loop, one after another, sharing the same current throughout." }],
          },
          { kind: "formula", expression: "R_total = R₁ + R₂ + R₃ + ...", caption: "Total resistance in series — always greater than any individual resistor" },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "In a parallel circuit, components are connected across separate branches, so the potential difference across each branch is the same (equal to the source), while the total current from the source splits between the branches according to their resistance. If one branch fails, current can still flow through the other branches — this is why household wiring uses parallel circuits, so one broken appliance doesn't cut power to the whole house.",
            spans: [{ text: "parallel circuit", type: "term", meaning: "A circuit where components are connected across separate branches, sharing the same potential difference but splitting the total current." }],
          },
          {
            kind: "formula",
            expression: "1/R_total = 1/R₁ + 1/R₂ + ...",
            caption: "Total resistance in parallel — always less than the smallest individual resistor",
          },
          { kind: "link", label: "Series and parallel circuits — Physics Classroom", url: "https://www.physicsclassroom.com/class/circuits" },
        ],
        checkpoint: { type: "choice", q: "In a series circuit, if one component fails (breaks the connection), what happens to the rest of the circuit?", options: ["Nothing changes", "Current stops flowing everywhere in the loop", "Only that component loses power, others keep working", "The voltage doubles across the other components"], answer: 1 },
      },
    ],
  },
  {
    heading: "Static electricity",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Static electricity builds up when two insulating materials are rubbed together, transferring electrons from one surface to the other. The material that gains electrons becomes negatively charged (it now has more electrons than protons); the material that loses electrons becomes positively charged (it now has fewer electrons than protons). Crucially, only electrons move in this process — protons stay fixed within atomic nuclei.",
            spans: [{ text: "static electricity", type: "term", meaning: "An imbalance of electric charge on the surface of an insulating material, caused by the transfer of electrons during friction between two surfaces." }],
          },
          {
            kind: "text",
            body: "Like charges (two positives, or two negatives) repel one another; unlike charges (one positive, one negative) attract. This is why a charged balloon, rubbed on hair, can stick to a wall — it induces an opposite charge on the wall's surface, and the resulting attraction holds it in place, even though the wall itself started out electrically neutral.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Static charge can be useful — for example, in electrostatic precipitators, which charge dust and smoke particles in industrial chimneys so they are attracted to and collected on charged plates, reducing air pollution; and in paint spraying, where charged paint droplets spread evenly and are attracted to an oppositely charged target surface, reducing wasted paint.",
          },
          {
            kind: "text",
            body: "Static charge can also be dangerous: when charge builds up faster than it can safely dissipate, a sudden spark can occur as the charge discharges — this is a serious hazard when refuelling aircraft or vehicles near flammable vapours, which is why fuel tankers are often earthed (connected to the ground) with a conductive strap before and during refuelling, providing a safe path for static charge to dissipate harmlessly rather than sparking.",
          },
          { kind: "link", label: "Static electricity explained — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zgv939q/revision/1" },
        ],
        checkpoint: { type: "choice", q: "When two insulators are rubbed together and become charged, what actually moves between them?", options: ["Protons", "Neutrons", "Electrons", "Entire atoms"], answer: 2 },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 8 — ELECTRICAL POWER, ENERGY AND MAGNETISM                 */
/*  Syllabus strand 4b: Electrical power/energy, magnetism, motor     */
/*  effect, and electromagnetic induction.                            */
/* ================================================================== */

export const ELECTRICAL_POWER_MAGNETISM_SECTIONS: LessonSection[] = [
  {
    heading: "Electrical power and the cost of electricity",
    steps: [
      {
        blocks: [
          { kind: "formula", expression: "P = VI", caption: "Electrical power = potential difference × current. Units: P in watts, V in volts, I in amperes" },
          {
            kind: "text",
            body: "Combining P = VI with Ohm's Law (V = IR) gives two other useful forms: P = I²R and P = V²/R, each useful depending on which quantities you know. Worked example: an appliance operates at 230 V and draws a current of 4 A. Power = VI = 230 × 4 = 920 W.",
          },
          {
            kind: "formula",
            expression: "E = Pt",
            caption: "Electrical energy transferred = power × time. If P is in kW and t is in hours, E comes out in kilowatt-hours (kWh) — the unit used on electricity bills",
          },
        ],
        checkpoint: { type: "blank", q: "An appliance runs at 6 A with a potential difference of 20 V. Calculate its power in W using P = VI.", answer: "120", hint: "P = V × I = 20 × 6" },
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Worked example for cost: a 2 kW heater runs for 3 hours. Energy used = Pt = 2 × 3 = 6 kWh. If electricity costs $0.20 per kWh, the cost = 6 × 0.20 = $1.20. This is exactly the calculation behind every home electricity bill, and it's why high-power appliances (kettles, heaters, ovens) contribute far more to a bill than low-power ones (phone chargers, LED bulbs), even if run for the same amount of time.",
          },
        ],
        checkpoint: { type: "slider", q: "A 1.5 kW appliance runs for 4 hours. Find the energy used in kWh (E = Pt).", min: 0, max: 10, step: 0.5, answer: 6, tolerance: 0.2, unit: " kWh" },
      },
    ],
  },
  {
    heading: "Magnetic fields and the motor effect",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "A magnetic field is a region around a magnet (or current-carrying conductor) where a force is exerted on other magnetic materials or moving charges. Field lines run from the north pole to the south pole outside the magnet, and their density shows field strength — closer lines mean a stronger field.",
            spans: [{ text: "magnetic field", type: "term", meaning: "A region of space around a magnet or current-carrying wire where a magnetic force can be detected." }],
          },
          {
            kind: "diagram",
            caption: "Magnetic field lines around a bar magnet, from north to south",
            nodes: [
              { x: 100, y: 100, label: "North pole" },
              { x: 300, y: 100, label: "South pole" },
            ],
            edges: [[0, 1]],
          },
          {
            kind: "text",
            body: "A current-carrying wire also produces its own magnetic field, circling around the wire. When this current-carrying wire is placed within an external magnetic field, the two fields interact, producing a force on the wire — this is the motor effect, and it's the basic principle behind every electric motor.",
            spans: [{ text: "motor effect", type: "term", meaning: "The force experienced by a current-carrying conductor placed within an external magnetic field, caused by the interaction of the two magnetic fields." }],
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The size of the force from the motor effect increases with a larger current, a stronger magnetic field, and a longer length of wire within the field. The direction of the force can be found using Fleming's left-hand rule: with the thumb, first finger, and second finger held at right angles, the First finger points in the Field direction, the seCond finger points in the Current direction, and the thuMb gives the direction of Motion (force).",
            spans: [{ text: "Fleming's left-hand rule", type: "term", meaning: "A method for finding the direction of force on a current-carrying wire in a magnetic field: First finger = Field, seCond finger = Current, thuMb = Motion/force." }],
          },
          { kind: "link", label: "The motor effect and Fleming's left-hand rule — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zgpxsbk/revision/1" },
        ],
        checkpoint: { type: "choice", q: "In an electric motor, what causes the current-carrying coil to experience a force?", options: ["The coil's own weight", "The interaction between the coil's magnetic field and an external magnetic field", "Friction with the motor casing", "Electrostatic repulsion only"], answer: 1 },
      },
    ],
  },
  {
    heading: "Electromagnetic induction and transformers",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Electromagnetic induction",
            meaning: "The generation of a potential difference (and current, in a complete circuit) in a conductor when it experiences a changing magnetic field — for example, when a magnet moves relative to a coil of wire.",
          },
          {
            kind: "text",
            body: "The size of the induced potential difference increases with a faster relative motion between magnet and coil, a stronger magnet, and more turns on the coil. This principle — the reverse of the motor effect — is how generators produce electricity: mechanical movement (from a turbine, dynamo, or turning handle) moves a coil through a magnetic field, inducing a current.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "A transformer uses electromagnetic induction to change the size of an alternating potential difference. It consists of a primary coil and a secondary coil wound around a common iron core; a changing current in the primary coil creates a changing magnetic field in the core, which induces a changing potential difference in the secondary coil.",
          },
          {
            kind: "formula",
            expression: "Vp / Vs = Np / Ns",
            caption: "Transformer equation: primary voltage/secondary voltage = primary turns/secondary turns",
          },
          {
            kind: "text",
            body: "Worked example: a step-down transformer has 1000 turns on the primary coil and 100 on the secondary, with 230 V supplied to the primary. Vs = Vp × (Ns/Np) = 230 × (100/1000) = 23 V. Transformers only work with alternating current (a.c.), because direct current (d.c.) produces a constant, unchanging magnetic field, which cannot induce a new potential difference in the secondary coil.",
          },
          { kind: "link", label: "Transformers explained — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zvcrd2p/revision/1" },
        ],
        checkpoint: { type: "blank", q: "A transformer has 500 primary turns and 50 secondary turns, with 100 V on the primary. Find the secondary voltage in V.", answer: "10", hint: "Vs = Vp × (Ns/Np) = 100 × (50/500)" },
      },
    ],
  },
  {
    heading: "Electromagnets and relays",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "An electromagnet is a coil of wire (a solenoid) wound around a soft iron core, which becomes strongly magnetised only while a current flows through the coil, and loses almost all of its magnetism the instant the current stops. This is the key advantage electromagnets have over permanent magnets: their magnetism can be switched on and off, and its strength can even be varied by changing the current.",
            spans: [{ text: "electromagnet", type: "term", meaning: "A magnet formed by a current-carrying coil wound around a soft iron core, which is only magnetised while current flows through it." }],
          },
          {
            kind: "text",
            body: "Soft iron, rather than steel, is used as the core because soft iron magnetises quickly and easily but also demagnetises quickly once the current is removed — exactly the temporary, controllable magnetism an electromagnet needs. Steel, by contrast, retains its magnetism after the current is removed, which is useful for permanent magnets but unsuitable for a device meant to switch on and off.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "The strength of an electromagnet's field increases with a larger current, more turns of wire on the coil, and the presence of the soft iron core (compared to an air core). Electromagnets have countless practical applications: scrapyard cranes use powerful electromagnets to lift and release large amounts of scrap metal on demand; electric bells use a rapidly switching electromagnet to repeatedly strike a bell; and MRI scanners use extremely strong electromagnets to align the nuclei of atoms inside the human body for medical imaging.",
          },
          {
            kind: "definition",
            term: "Relay",
            meaning: "A switch operated by an electromagnet, allowing a small current in one circuit to safely switch on or off a much larger current in a completely separate circuit.",
          },
          {
            kind: "text",
            body: "In a relay, a small control current energises an electromagnet, which attracts an iron armature (a moveable arm) that closes a separate set of contacts, completing a second, entirely independent circuit — one that may carry a far larger current than the control circuit could safely handle itself. This is exactly how a car's ignition key (a low-current circuit) can safely switch on a starter motor (which needs a very large current) without needing thick, heavy-duty wiring running all the way to the key switch itself.",
          },
          { kind: "link", label: "Electromagnets and relays — BBC Bitesize", url: "https://www.bbc.co.uk/bitesize/guides/zgpxsbk/revision/3" },
        ],
        checkpoint: { type: "choice", q: "Why is soft iron, rather than steel, typically used as the core of an electromagnet?", options: ["Soft iron is cheaper than steel", "Soft iron magnetises and demagnetises easily, giving temporary, controllable magnetism", "Steel cannot conduct electricity", "Soft iron is a better electrical insulator"], answer: 1 },
      },
    ],
  },
];

/* ================================================================== */
/*  LESSON 9 — ATOMIC AND NUCLEAR PHYSICS                             */
/*  Syllabus strand 5: Atomic structure, radioactivity, half-life.    */
/* ================================================================== */

export const ATOMIC_NUCLEAR_SECTIONS: LessonSection[] = [
  {
    heading: "Atomic structure and notation",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "An atom consists of a small, dense, positively charged nucleus (containing protons and neutrons) surrounded by negatively charged electrons occupying the much larger space around it. The proton number (atomic number), Z, is the number of protons in the nucleus and defines which element the atom is. The nucleon number (mass number), A, is the total number of protons and neutrons.",
            spans: [
              { text: "proton number", type: "term", meaning: "The number of protons in an atom's nucleus (symbol Z). This defines the element — every atom of a given element has the same proton number." },
              { text: "nucleon number", type: "term", meaning: "The total number of protons and neutrons in an atom's nucleus (symbol A), also called the mass number." },
            ],
          },
          {
            kind: "diagram",
            caption: "A helium atom: 2 protons, 2 neutrons, 2 electrons",
            nodes: [
              { x: 200, y: 110, label: "Nucleus (2p⁺ + 2n)" },
              { x: 90, y: 60, label: "Electron shell" },
              { x: 310, y: 160, label: "Electron shell" },
            ],
            edges: [[0, 1], [0, 2]],
          },
        ],
      },
      {
        blocks: [
          {
            kind: "definition",
            term: "Isotopes",
            meaning: "Atoms of the same element (same proton number) with different numbers of neutrons, and therefore different nucleon numbers. Isotopes have identical chemical properties but can differ in mass and nuclear stability.",
          },
          {
            kind: "text",
            body: "Worked example: carbon-12 (⁶₁₂C) has 6 protons and 12 − 6 = 6 neutrons. Carbon-14 (⁶₁₄C), an isotope of carbon, also has 6 protons (it must, to still be carbon) but 14 − 6 = 8 neutrons. This extra pair of neutrons makes carbon-14 unstable, which is exactly why it undergoes radioactive decay, unlike the stable carbon-12.",
          },
          { kind: "link", label: "Atomic structure and isotopes — Royal Society of Chemistry", url: "https://edu.rsc.org/resources/isotopes/1745.article" },
        ],
        checkpoint: { type: "blank", q: "An atom has a nucleon number of 23 and a proton number of 11. How many neutrons does it have?", answer: "12", hint: "neutrons = nucleon number − proton number = 23 − 11" },
      },
    ],
  },
  {
    heading: "Radioactive decay: alpha, beta and gamma",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Some nuclei are unstable and spontaneously break down (decay), emitting radiation to become more stable — a process called radioactive decay, which is random (you cannot predict exactly when any one nucleus will decay) and spontaneous (unaffected by external conditions like temperature or pressure). There are three main types of ionising radiation emitted: alpha, beta, and gamma.",
            spans: [{ text: "radioactive decay", type: "term", meaning: "The spontaneous, random breakdown of an unstable nucleus, emitting radiation as it changes to become more stable." }],
          },
          {
            kind: "definition",
            term: "Alpha particle (α)",
            meaning: "Two protons and two neutrons bound together (identical to a helium nucleus). Strongly ionising but weakly penetrating — stopped by a sheet of paper or a few cm of air.",
          },
          {
            kind: "definition",
            term: "Beta particle (β)",
            meaning: "A fast-moving electron emitted from the nucleus when a neutron converts into a proton. Moderately ionising and penetrating — stopped by a few mm of aluminium.",
          },
          {
            kind: "definition",
            term: "Gamma ray (γ)",
            meaning: "A high-frequency electromagnetic wave emitted from the nucleus. Weakly ionising but highly penetrating — requires several cm of lead, or metres of concrete, to significantly reduce it.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "There is a clear trade-off between ionising power and penetrating power across the three types: alpha is the most ionising (it collides with and knocks electrons off many atoms in a short distance) but is stopped easily precisely because it loses its energy so quickly, whereas gamma barely interacts with matter at all per unit distance, so it travels much further before being absorbed.",
          },
          {
            kind: "text",
            body: "When a nucleus emits an alpha particle, its proton number decreases by 2 and its nucleon number decreases by 4 (since it loses 2 protons and 2 neutrons). When a nucleus emits a beta particle, a neutron converts to a proton, so the proton number increases by 1 while the nucleon number stays the same (a neutron is simply replaced by a proton in the count). Gamma emission changes neither proton number nor nucleon number, since no particles leave the nucleus — only energy is released.",
          },
          { kind: "link", label: "Types of radiation compared — World Nuclear Association", url: "https://world-nuclear.org/information-library/safety-and-security/radiation-and-health/nuclear-radiation-and-health-effects" },
        ],
        checkpoint: { type: "choice", q: "Which type of radiation is stopped by a single sheet of paper?", options: ["Alpha", "Beta", "Gamma", "None of these — all pass through paper"], answer: 0 },
      },
    ],
  },
  {
    heading: "Half-life",
    steps: [
      {
        blocks: [
          {
            kind: "definition",
            term: "Half-life",
            meaning: "The time taken for the number of undecayed nuclei in a sample (or its activity/count rate) to fall to half of its original value.",
          },
          {
            kind: "text",
            body: "Because radioactive decay is random for any individual nucleus, half-life is a statistical, average measure that only becomes reliable for large numbers of nuclei — you cannot say when one specific atom will decay, but you can predict, very accurately, how a large sample's overall activity will fall over time.",
          },
          {
            kind: "graph",
            caption: "Exponential decay: activity halves every half-life",
            fn: (x) => 100 * Math.pow(0.5, x),
            domain: [0, 5],
            color: "ember",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Worked example: a sample starts with an activity of 800 counts per minute and has a half-life of 3 hours. After 3 hours (1 half-life): 400 counts/min. After 6 hours (2 half-lives): 200 counts/min. After 9 hours (3 half-lives): 100 counts/min. Notice the activity never actually reaches exactly zero — it just keeps halving indefinitely, which is exactly why 'half-life' rather than 'total decay time' is the useful, measurable quantity in this exponential process.",
          },
          {
            kind: "text",
            body: "Half-lives vary enormously between isotopes — from fractions of a second to billions of years — which is why different isotopes are chosen for different practical uses: short half-life isotopes for medical tracers (so radioactivity doesn't linger in a patient), and long half-life isotopes like carbon-14 for dating ancient organic material.",
          },
          { kind: "link", label: "Half-life explained — Khan Academy", url: "https://www.khanacademy.org/science/ap-chemistry-beta/x2eef969c74e0d802:nuclear-chemistry/x2eef969c74e0d802:half-life/a/half-life-and-radioactive-decay" },
        ],
        checkpoint: { type: "blank", q: "A sample has activity 400 counts/min and a half-life of 2 hours. Find the activity in counts/min after 4 hours (2 half-lives).", answer: "100", hint: "400 → 200 (after 1 half-life) → 100 (after 2 half-lives)" },
      },
    ],
  },
  {
    heading: "Uses and dangers of radioactive sources",
    steps: [
      {
        blocks: [
          {
            kind: "text",
            body: "Radioactive sources are chosen for specific applications based on their type of radiation, penetrating power, and half-life, since these determine both how useful and how safe a source is for a given job. Medical tracers, used to track how substances move through the body or to image specific organs, are typically gamma emitters (so radiation can escape the body to be detected externally) with a short half-life (so radioactivity in the patient's body decays away quickly after the scan).",
          },
          {
            kind: "text",
            body: "Radiotherapy for treating cancer uses gamma radiation (highly penetrating) precisely targeted at tumours to kill cancerous cells, deliberately exploiting radiation's ability to damage living cells — the same property that makes radiation dangerous is here turned to therapeutic use, carefully controlled and aimed. Smoke detectors commonly use a weak alpha source: alpha particles ionise the air inside the detector, allowing a small current to flow; smoke entering the detector absorbs the alpha particles, reducing the current and triggering the alarm.",
          },
        ],
      },
      {
        blocks: [
          {
            kind: "text",
            body: "Thickness gauges in manufacturing (for paper, plastic sheeting, or metal foil) use beta radiation: as material passes between a beta source and detector, thicker material absorbs more radiation, reducing the count rate detected, which can be used to automatically adjust rollers to keep thickness constant. The choice of alpha, beta, or gamma for each application depends on matching penetrating power to the job — alpha for something it cannot escape through (like smoke detector casings, but not thick smoke), beta for measuring moderate thicknesses, and gamma for imaging inside the human body or industrial materials.",
          },
          {
            kind: "text",
            body: "All ionising radiation carries health risks, since ionisation can damage or mutate DNA within living cells, potentially causing cancer or radiation sickness at high doses. Safe handling relies on three main principles: minimising time spent near a source, maximising distance from a source (intensity falls off rapidly with distance), and using appropriate shielding (lead or thick concrete for gamma, aluminium for beta) — combined with never allowing unnecessary or unshielded direct exposure, especially internally through ingestion or inhalation, which is generally far more dangerous than brief external exposure.",
          },
          { kind: "link", label: "Uses and safety of radioactive sources — World Nuclear Association", url: "https://world-nuclear.org/information-library/non-power-nuclear-applications/radioisotopes-research/radioisotopes-in-medicine" },
        ],
        checkpoint: { type: "choice", q: "Which type of radiation source is typically used in medical tracers so radiation can be detected outside the patient's body?", options: ["Alpha", "Beta", "Gamma", "Neutron radiation"], answer: 2 },
      },
    ],
  },
];

/* ================================================================== */
/*  ASSEMBLED LESSON LIST — READY TO MERGE INTO LESSONS_BY_SUBJECT    */
/* ================================================================== */

/** Full O-Level Physics lesson list, in recommended teaching order
 * (Mechanics first, since later strands lean on force/energy ideas
 * developed there). `active: true` is set on the first lesson only,
 * matching the existing pattern in Learnly.tsx where one lesson per
 * subject opens as the "continue here" entry point. */
export const PHYSICS_LESSONS: Lesson[] = [
  { title: "Motion, Speed & Acceleration", mins: 18, done: false, active: true, sections: MOTION_SECTIONS },
  { title: "Forces & Newton's Laws", mins: 20, done: false, sections: FORCES_SECTIONS },
  { title: "Energy, Work & Power", mins: 18, done: false, sections: ENERGY_WORK_POWER_SECTIONS },
  { title: "Thermal Physics", mins: 17, done: false, sections: THERMAL_PHYSICS_SECTIONS },
  { title: "Waves & Sound", mins: 16, done: false, sections: WAVES_SOUND_SECTIONS },
  { title: "Light & The Electromagnetic Spectrum", mins: 18, done: false, sections: LIGHT_EM_SPECTRUM_SECTIONS },
  { title: "Electricity: Circuits & Resistance", mins: 20, done: false, sections: ELECTRICITY_CIRCUITS_SECTIONS },
  { title: "Electrical Power & Magnetism", mins: 20, done: false, sections: ELECTRICAL_POWER_MAGNETISM_SECTIONS },
  { title: "Atomic & Nuclear Physics", mins: 19, done: false, sections: ATOMIC_NUCLEAR_SECTIONS },
  // The existing Learnly.tsx sample lesson "Newton's Laws" (NEWTON_LESSON_SECTIONS)
  // covers a subset of this file's Lesson 2 (Forces & Newton's Laws) and can be
  // retired in favour of FORCES_SECTIONS above to avoid duplicate content —
  // see INTEGRATION.md for the exact merge/replace steps.
];
