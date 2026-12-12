import type { ChemUnit } from "./types";
import { fill, match, mcq, numeric, order, tap, tf } from "./helpers";

export const unit1: ChemUnit = {
  id: "solutions",
  number: 1,
  title: "Solutions",
  blurb: "Mixes, concentrations, vapour pressure and colligative properties",
  color: "unit-1",
  examFlags: [
    "Henry's law (p = KH x) plus soda, scuba bends and anoxia applications",
    "Colligative formulas for molar mass: ΔTb = Kb m, ΔTf = Kf m, π = CRT",
    "van't Hoff factor i for dissociation/association and abnormal molar mass",
  ],
  skills: [
    {
      id: "u1-types",
      title: "Types of solutions",
      subtitle: "What a solution actually is",
      notes: [
        {
          kind: "p",
          text: "Almost nothing you meet in real life is a pure substance. Brass, sea water, air, blood — all are mixtures. A solution is the special case where the mixture is uniform all the way through.",
        },
        { kind: "h", text: "Definitions" },
        {
          kind: "qa",
          q: "What is a solution?",
          a: "A homogeneous mixture of two or more components. Composition and properties are the same in every part of the sample.",
        },
        {
          kind: "qa",
          q: "Solvent vs solute?",
          a: "Solvent is the component present in the largest amount; it decides the physical state of the solution (solid / liquid / gas). Everything else is a solute.",
        },
        {
          kind: "qa",
          q: "What is a binary solution?",
          a: "A solution with exactly two components. NCERT Class 12 mostly treats binary solutions.",
        },
        {
          kind: "table",
          caption: "Nine types of binary solutions",
          headers: ["Type", "Solute", "Solvent", "Everyday example"],
          rows: [
            ["Gaseous", "Gas", "Gas", "O2 + N2 (air)"],
            ["Gaseous", "Liquid", "Gas", "Chloroform vapour in N2"],
            ["Gaseous", "Solid", "Gas", "Camphor in N2"],
            ["Liquid", "Gas", "Liquid", "O2 in water (aquatic life)"],
            ["Liquid", "Liquid", "Liquid", "Ethanol in water"],
            ["Liquid", "Solid", "Liquid", "Glucose in water"],
            ["Solid", "Gas", "Solid", "H2 in palladium"],
            ["Solid", "Liquid", "Solid", "Na amalgam (Hg in Na)"],
            ["Solid", "Solid", "Solid", "Cu in Au (alloys)"],
          ],
        },
        {
          kind: "example",
          title: "Why composition matters",
          body: "1 ppm fluoride in water protects teeth. 1.5 ppm mottles teeth. High fluoride is a poison (NaF is rat poison). Same solute, wildly different outcomes — concentration is not a side detail.",
        },
        {
          kind: "bullets",
          items: [
            "Homogeneous = one phase, no visible boundary.",
            "This unit is almost entirely about liquid solutions.",
            "IV fluids are salt solutions matched to blood plasma so cells neither shrink nor burst.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u1-types-q1",
          "A solution is best described as a",
          ["heterogeneous mixture", "homogeneous mixture", "pure compound", "suspension"],
          1,
          "By definition, a solution is a homogeneous mixture — uniform composition and properties throughout.",
        ),
        tf(
          "u1-types-q2",
          "The solvent is always a liquid.",
          false,
          "Solvent is whichever component is present in the largest amount. It can be solid, liquid or gas. Alloys are solid solutions.",
        ),
        tap(
          "u1-types-q3",
          "Oxygen dissolved in water is which type of solution?",
          ["gas in gas", "gas in liquid", "liquid in liquid", "solid in liquid"],
          1,
          "O2 (gas solute) in H2O (liquid solvent). This dissolved oxygen keeps fish alive.",
        ),
        match(
          "u1-types-q4",
          [
            { left: "Brass", right: "solid in solid" },
            { left: "Air", right: "gas in gas" },
            { left: "Amalgam", right: "liquid in solid" },
            { left: "Glucose water", right: "solid in liquid" },
          ],
          "Alloys are solid–solid. Air is gas–gas. Sodium amalgam is mercury (liquid) in sodium (solid).",
        ),
        mcq(
          "u1-types-q5",
          "In a binary solution the physical state of the solution is decided by the",
          ["solute", "temperature only", "solvent", "pressure only"],
          2,
          "Solvent determines the physical state in which the solution exists.",
        ),
        fill(
          "u1-types-q6",
          "A mixture whose composition is uniform throughout is called a _____ mixture.",
          "homogeneous",
          "Homogeneous = same throughout. Heterogeneous = you can see different parts.",
          ["homogenous"],
        ),
      ],
    },
    {
      id: "u1-conc",
      title: "Concentration",
      subtitle: "Seven ways to say how much",
      notes: [
        {
          kind: "p",
          text: "Saying a solution is 'dilute' or 'concentrated' is too vague for an exam (and for a hospital). You need a number.",
        },
        { kind: "h", text: "The seven units" },
        {
          kind: "table",
          caption: "How concentration is written",
          headers: ["Unit", "Meaning", "Depends on T?"],
          rows: [
            ["Mass % (w/w)", "mass of component / total mass × 100", "No"],
            ["Volume % (v/v)", "volume of component / total volume × 100", "Yes (volumes change)"],
            ["Mass/volume % (w/v)", "grams of solute in 100 mL solution", "Yes"],
            ["ppm", "parts of component / total parts × 10^6", "No (if mass/mass)"],
            ["Mole fraction x", "moles of component / total moles", "No"],
            ["Molarity M", "moles of solute / litres of solution", "Yes"],
            ["Molality m", "moles of solute / kg of solvent", "No"],
          ],
        },
        {
          kind: "formula",
          text: "$x_A = \\frac{n_A}{n_A + n_B} \\quad \\text{and} \\quad x_A + x_B = 1$",
          note: "Mole fractions in a mixture always add up to 1.",
        },
        {
          kind: "formula",
          text: "$M = \\frac{\\text{moles of solute}}{\\text{volume of solution (L)}}$",
        },
        {
          kind: "formula",
          text: "$m = \\frac{\\text{moles of solute}}{\\text{mass of solvent (kg)}}$",
        },
        {
          kind: "qa",
          q: "Why does molarity change with temperature but molality does not?",
          a: "Molarity uses volume. Liquids expand on heating, so M drops. Molality uses mass of solvent, and mass does not change with temperature.",
        },
        {
          kind: "example",
          title: "Worked: mole fraction of 20% glycol",
          body: "Take 100 g solution → 20 g C2H6O2 (M = 62) and 80 g water (M = 18). n(glycol) = 20/62 = 0.322 mol. n(water) = 80/18 = 4.444 mol. x(glycol) = 0.322/4.766 = 0.068. x(water) = 0.932.",
        },
        {
          kind: "example",
          title: "Worked: molarity",
          body: "5 g NaOH in 450 mL. n = 5/40 = 0.125 mol. M = 0.125 / 0.450 = 0.278 mol L⁻¹.",
        },
        {
          kind: "example",
          title: "Worked: molality",
          body: "2.5 g CH3COOH (M = 60) in 75 g benzene. n = 2.5/60 = 0.0417 mol. m = 0.0417 / 0.075 = 0.556 mol kg⁻¹.",
        },
        {
          kind: "bullets",
          items: [
            "10% glucose by mass = 10 g glucose + 90 g water.",
            "10% ethanol (v/v) = 10 mL ethanol, diluted to 100 mL total solution — not 10 mL + 100 mL.",
            "ppm is for traces: 5.8 ppm O2 in sea water, pollutants in μg mL⁻¹.",
            "Mass %, ppm, mole fraction and molality are temperature-independent.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u1-conc-q1",
          "Which concentration unit does NOT change with temperature?",
          ["molarity", "molality", "volume %", "normality of a volumetric flask"],
          1,
          "Molality uses mass of solvent, which is independent of temperature.",
        ),
        numeric(
          "u1-conc-q2",
          "Mole fraction of ethylene glycol in a 20% by mass aqueous solution. Report to 3 decimal places. (M glycol = 62)",
          0.068,
          "100 g solution: 20 g glycol = 0.322 mol; 80 g water = 4.444 mol; x = 0.322/4.766 = 0.068.",
          { tolerance: 0.003 },
        ),
        numeric(
          "u1-conc-q3",
          "Molarity of 5 g NaOH in 450 mL solution. (M = 40). Answer in mol L⁻¹, 3 d.p.",
          0.278,
          "n = 5/40 = 0.125 mol; V = 0.450 L; M = 0.278 mol L⁻¹.",
          { tolerance: 0.005, unit: "M" },
        ),
        tf(
          "u1-conc-q4",
          "In a binary solution, mole fraction of A plus mole fraction of B is always 1.",
          true,
          "x1 + x2 + … + xi = 1 by definition.",
        ),
        fill(
          "u1-conc-q5",
          "Number of moles of solute per kilogram of solvent is called _____.",
          "molality",
          "Molality (m), unit mol kg⁻¹. Do not confuse with molarity (M).",
          ["molal concentration", "molal"],
        ),
        match(
          "u1-conc-q6",
          [
            { left: "Molarity", right: "mol L⁻¹ of solution" },
            { left: "Molality", right: "mol kg⁻¹ of solvent" },
            { left: "ppm", right: "parts per 10^6" },
            { left: "Mass %", right: "g per 100 g solution" },
          ],
          "Lock these four. Mixing them up is the most common 1-mark trap.",
        ),
      ],
    },
    {
      id: "u1-solubility",
      title: "Solubility & Henry",
      subtitle: "Like dissolves like, plus gases",
      notes: [
        {
          kind: "qa",
          q: "What is solubility?",
          a: "The maximum amount of a substance that can dissolve in a given amount of solvent at a stated temperature (and pressure, for gases).",
        },
        {
          kind: "qa",
          q: "Saturated vs unsaturated?",
          a: "Saturated: dynamic equilibrium — dissolution rate = crystallisation rate; no more solute dissolves. Unsaturated: more solute can still dissolve.",
        },
        { kind: "h", text: "Solid in a liquid" },
        {
          kind: "bullets",
          items: [
            "Like dissolves like: polar in polar (NaCl in water), non-polar in non-polar (naphthalene in benzene).",
            "If dissolution is endothermic (ΔsolH > 0), solubility rises with temperature (Le Chatelier).",
            "If exothermic (ΔsolH < 0), solubility falls with temperature.",
            "Pressure barely affects solids in liquids — they are almost incompressible.",
          ],
        },
        { kind: "h", text: "Henry's law (gases in liquids)" },
        {
          kind: "p",
          text: "Squeeze more gas above the liquid and more gas dissolves. Henry wrote this as a straight line.",
        },
        {
          kind: "formula",
          text: "$p = K_H \\cdot x$",
          note: "p = partial pressure of the gas; x = mole fraction of gas in solution; KH = Henry's law constant.",
        },
        {
          kind: "bullets",
          items: [
            "Larger KH ⇒ smaller solubility (x = p/KH).",
            "KH rises with temperature, so gases become less soluble when the liquid is hotter. Fish prefer cold water.",
            "Dissolving a gas is like condensation — heat is released (exothermic), so heating drives gas out.",
          ],
        },
        {
          kind: "table",
          caption: "KH for gases in water (remember the trend, not every number)",
          headers: ["Gas", "T / K", "KH / kbar"],
          rows: [
            ["He", "293", "144.97"],
            ["N2", "293", "76.48"],
            ["O2", "293", "34.86"],
            ["CO2", "298", "1.67"],
            ["Formaldehyde", "298", "1.83 × 10⁻⁵"],
          ],
        },
        { kind: "h", text: "Applications — these are exam favourites" },
        {
          kind: "bullets",
          items: [
            "Soft drinks: bottle sealed under high CO2 pressure so more CO2 dissolves. Open it → pressure drops → fizz.",
            "Scuba / bends: high pressure dissolves extra N2 in blood. Rapid ascent → N2 bubbles block capillaries. Tanks are diluted with helium (11.7% He, 56.2% N2, 32.1% O2).",
            "Anoxia at high altitude: lower p(O2) → less O2 in blood → weakness and confusion.",
          ],
        },
        {
          kind: "example",
          title: "Worked: N2 in water at 293 K",
          body: "p = 0.987 bar, KH = 76.48 kbar = 76480 bar. x = 0.987/76480 = 1.29 × 10⁻⁵. 1 L water ≈ 55.5 mol, so n(N2) ≈ 1.29e-5 × 55.5 = 7.16 × 10⁻⁴ mol = 0.716 mmol.",
        },
        {
          kind: "qa",
          q: "Raoult's law as a special case of Henry's law?",
          a: "Both say partial pressure ∝ mole fraction. In Henry, the constant is KH. In Raoult, the constant is the pure-liquid vapour pressure p°i. When KH = p°i, Henry becomes Raoult.",
        },
      ],
      exercises: [
        mcq(
          "u1-sol-q1",
          "Henry's law is usually written as",
          ["p = KH / x", "p = KH · x", "x = KH · p", "p = x / KH"],
          1,
          "p = KH x. High KH means the gas hates being in the liquid (low solubility).",
        ),
        tf(
          "u1-sol-q2",
          "Solubility of gases in water increases as temperature increases.",
          false,
          "Opposite. Dissolution of a gas is exothermic, so heating drives the gas out. KH also increases with T.",
        ),
        tap(
          "u1-sol-q3",
          "Scuba divers get 'bends' mainly because of bubbles of",
          ["oxygen", "helium", "nitrogen", "carbon dioxide"],
          2,
          "Dissolved N2 comes out of blood as pressure falls. Helium is added to tanks to reduce this.",
        ),
        mcq(
          "u1-sol-q4",
          "A gas with a larger Henry's law constant KH at the same T and p is",
          ["more soluble", "less soluble", "ideal", "non-volatile"],
          1,
          "x = p/KH, so large KH ⇒ small x.",
        ),
        fill(
          "u1-sol-q5",
          "Low blood oxygen at high altitude, causing weakness and confusion, is called _____.",
          "anoxia",
          "Partial pressure of O2 is lower, so less O2 dissolves in blood (Henry).",
        ),
        numeric(
          "u1-sol-q6",
          "x(N2) if p = 0.987 bar and KH = 76480 bar. Give in scientific form rounded as 1.29e-5 → type 0.0000129 or 1.29e-5 as 0.000013 if needed. Enter 1.29e-5 as 0.0000129.",
          0.0000129,
          "x = p/KH = 0.987/76480 = 1.29 × 10⁻⁵.",
          { tolerance: 0.0000005 },
        ),
      ],
    },
    {
      id: "u1-raoult",
      title: "Raoult's law",
      subtitle: "Vapour pressure of mixtures",
      notes: [
        {
          kind: "qa",
          q: "State Raoult's law for volatile liquids.",
          a: "The partial vapour pressure of each component equals its mole fraction in the liquid times the vapour pressure of the pure component at the same temperature: p1 = x1 p1°.",
        },
        {
          kind: "formula",
          text: "p1 = x1 p1°     p2 = x2 p2°     ptotal = p1 + p2",
        },
        {
          kind: "formula",
          text: "ptotal = p1° + (p2° − p1°) x2",
          note: "Total pressure is a straight line against mole fraction for an ideal solution.",
        },
        {
          kind: "bullets",
          items: [
            "Vapour mole fractions: y1 = p1 / ptotal, y2 = p2 / ptotal (Dalton).",
            "The vapour is always richer in the more volatile component (the one with larger p°).",
            "For a non-volatile solute, only the solvent evaporates, so p1 = x1 p1° and the vapour pressure falls.",
          ],
        },
        {
          kind: "example",
          title: "CHCl3 + CH2Cl2 at 298 K",
          body: "p°(CHCl3) = 200 mm Hg, p°(CH2Cl2) = 415 mm Hg. Mix 25.5 g CHCl3 (0.213 mol) + 40 g CH2Cl2 (0.47 mol). x(CH2Cl2) = 0.688. ptotal = 200 + (415−200)×0.688 = 347.9 mm Hg. y(CH2Cl2) = 0.82 — vapour is richer in CH2Cl2, the more volatile liquid.",
        },
        {
          kind: "p",
          text: "A non-volatile solute occupies part of the surface, so fewer solvent molecules escape. Vapour pressure drops. 1 mol sucrose in 1 kg water lowers p almost the same as 1 mol urea — it is the number of particles that matters, not their identity. That idea becomes colligative properties.",
        },
      ],
      exercises: [
        mcq(
          "u1-rao-q1",
          "Raoult's law for a volatile component is",
          ["p = KH x", "p = x p°", "p = p° / x", "p = nRT/V"],
          1,
          "p_i = x_i p_i°. Henry uses KH instead of p°.",
        ),
        tf(
          "u1-rao-q2",
          "At equilibrium the vapour phase is richer in the more volatile component.",
          true,
          "Larger p° means a larger share of the vapour. In the CHCl3/CH2Cl2 example, y(CH2Cl2) = 0.82 while x = 0.688.",
        ),
        fill(
          "u1-rao-q3",
          "For a non-volatile solute, vapour pressure of the solution comes only from the _____.",
          "solvent",
          "The solute does not evaporate, so p_solution = x_solvent × p°_solvent.",
        ),
        numeric(
          "u1-rao-q4",
          "ptotal (mm Hg) for x2 = 0.688, p1° = 200, p2° = 415. Round to 1 d.p. as in NCERT (347.9).",
          347.9,
          "ptotal = 200 + (415−200)×0.688 = 347.9 mm Hg.",
          { tolerance: 0.5, unit: "mm Hg" },
        ),
        match(
          "u1-rao-q5",
          [
            { left: "p1", right: "x1 p1°" },
            { left: "y1", right: "p1 / ptotal" },
            { left: "ptotal (ideal)", right: "x1 p1° + x2 p2°" },
            { left: "Henry", right: "p = KH x" },
          ],
          "Raoult is the 'pure liquid' version of Henry.",
        ),
        mcq(
          "u1-rao-q6",
          "Adding a non-volatile solute to a solvent",
          [
            "raises vapour pressure",
            "lowers vapour pressure",
            "does not change vapour pressure",
            "always causes precipitation",
          ],
          1,
          "Solute particles take up surface sites; fewer solvent molecules escape.",
        ),
      ],
    },
    {
      id: "u1-ideal",
      title: "Ideal vs non-ideal",
      subtitle: "Deviations and azeotropes",
      notes: [
        {
          kind: "qa",
          q: "What is an ideal solution?",
          a: "One that obeys Raoult's law over the entire concentration range. Also ΔmixH = 0 and ΔmixV = 0.",
        },
        {
          kind: "bullets",
          items: [
            "Molecular picture: A–A, B–B and A–B attractions are almost equal.",
            "Nearly ideal pairs: n-hexane + n-heptane, benzene + toluene, bromoethane + chloroethane.",
          ],
        },
        {
          kind: "compare",
          title: "Positive vs negative deviation",
          left: {
            title: "Positive deviation",
            items: [
              "A–B weaker than A–A and B–B",
              "Molecules escape more easily → p higher than Raoult",
              "ΔmixH > 0, ΔmixV > 0",
              "Examples: ethanol + acetone; CS2 + acetone",
              "Can form a minimum-boiling azeotrope",
            ],
          },
          right: {
            title: "Negative deviation",
            items: [
              "A–B stronger than A–A and B–B",
              "Molecules held back → p lower than Raoult",
              "ΔmixH < 0, ΔmixV < 0",
              "Examples: phenol + aniline; CHCl3 + acetone (H-bond)",
              "Can form a maximum-boiling azeotrope",
            ],
          },
        },
        {
          kind: "qa",
          q: "What is an azeotrope?",
          a: "A binary mixture that has the same composition in liquid and vapour, so it boils at a constant temperature. Fractional distillation cannot separate it.",
        },
        {
          kind: "table",
          headers: ["Kind", "Caused by", "Famous example"],
          rows: [
            ["Minimum-boiling", "large +ve deviation", "ethanol–water ~95% ethanol by volume"],
            ["Maximum-boiling", "large −ve deviation", "HNO3–water, 68% HNO3, b.p. 393.5 K"],
          ],
        },
      ],
      exercises: [
        mcq(
          "u1-id-q1",
          "For an ideal solution",
          ["ΔmixH ≠ 0", "ΔmixV = 0 and ΔmixH = 0", "Raoult's law fails", "A–B forces are much stronger"],
          1,
          "Ideal: obeys Raoult, zero enthalpy of mixing, zero volume of mixing.",
        ),
        tap(
          "u1-id-q2",
          "Ethanol + acetone shows",
          ["ideal behaviour", "positive deviation", "negative deviation", "azeotrope with maximum b.p. only"],
          1,
          "Acetone breaks ethanol's hydrogen bonds, A–B is weaker, vapour pressure is higher than Raoult predicts.",
        ),
        tf(
          "u1-id-q3",
          "An azeotrope can be separated into pure components by fractional distillation.",
          false,
          "Liquid and vapour have the same composition, so distillation does not change it.",
        ),
        match(
          "u1-id-q4",
          [
            { left: "Benzene + toluene", right: "nearly ideal" },
            { left: "CHCl3 + acetone", right: "negative deviation" },
            { left: "Ethanol + water (95%)", right: "min-boiling azeotrope" },
            { left: "HNO3 + water (68%)", right: "max-boiling azeotrope" },
          ],
          "Memorise one example of each class. That is a standard 2-mark.",
        ),
        fill(
          "u1-id-q5",
          "Solutions that show large positive deviation from Raoult's law form _____ boiling azeotropes.",
          "minimum",
          "Positive deviation → higher vapour pressure → lower boiling point → minimum-boiling azeotrope.",
          ["min", "minimum-boiling", "min boiling"],
        ),
        mcq(
          "u1-id-q6",
          "Chloroform and acetone form a negative deviation because",
          [
            "they do not mix",
            "they form a hydrogen bond",
            "acetone is non-polar",
            "CHCl3 is ionic",
          ],
          1,
          "The H of CHCl3 hydrogen-bonds to the carbonyl oxygen of acetone, so A–B is stronger.",
        ),
      ],
    },
    {
      id: "u1-colligative",
      title: "Colligative properties",
      subtitle: "Four properties, one idea",
      notes: [
        {
          kind: "qa",
          q: "What are colligative properties?",
          a: "Properties that depend on the number of solute particles relative to the total number of particles, not on the identity of the solute. (Latin: co = together, ligare = to bind.)",
        },
        {
          kind: "bullets",
          items: [
            "Relative lowering of vapour pressure",
            "Elevation of boiling point",
            "Depression of freezing point",
            "Osmotic pressure",
          ],
        },
        { kind: "h", text: "1. Relative lowering of vapour pressure" },
        {
          kind: "formula",
          text: "(p1° − p1) / p1° = x2     and for dilute solutions     = (w2 M1) / (M2 w1)",
        },
        {
          kind: "example",
          title: "Molar mass from vapour pressure",
          body: "p° benzene = 0.850 bar, p = 0.845 bar, 0.5 g solute in 39 g benzene (M1 = 78). Relative lowering = 0.005/0.850 = w2 M1 / (M2 w1) ⇒ M2 = 170 g mol⁻¹.",
        },
        { kind: "h", text: "2. Elevation of boiling point" },
        {
          kind: "p",
          text: "A liquid boils when its vapour pressure equals atmospheric pressure. Lower p means you must heat further to reach 1 atm. So the solution boils higher.",
        },
        {
          kind: "formula",
          text: "$\\Delta T_b = K_b \\cdot m \\qquad M_2 = \\frac{1000 \\cdot w_2 \\cdot K_b}{\\Delta T_b \\cdot w_1}$",
          note: "Kb = ebullioscopic constant, unit K kg mol⁻¹. For water Kb = 0.52.",
        },
        { kind: "h", text: "3. Depression of freezing point" },
        {
          kind: "p",
          text: "Freezing point is where liquid and solid solvent have the same vapour pressure. A solution's p meets that of solid solvent at a lower T.",
        },
        {
          kind: "formula",
          text: "$\\Delta T_f = K_f \\cdot m \\qquad M_2 = \\frac{1000 \\cdot w_2 \\cdot K_f}{\\Delta T_f \\cdot w_1}$",
          note: "Kf = cryoscopic constant. Water Kf = 1.86 K kg mol⁻¹. Antifreeze is just this equation in a car radiator.",
        },
        {
          kind: "table",
          caption: "Kb and Kf you should recognise",
          headers: ["Solvent", "Kb", "Kf"],
          rows: [
            ["Water", "0.52", "1.86"],
            ["Benzene", "2.53", "5.12"],
            ["Cyclohexane", "2.79", "20.00"],
            ["Camphor (not in table but used)", "—", "~40 (very sensitive)"],
          ],
        },
        { kind: "h", text: "4. Osmotic pressure" },
        {
          kind: "qa",
          q: "What is osmosis?",
          a: "Flow of solvent through a semipermeable membrane from pure solvent (or dilute solution) toward concentrated solution.",
        },
        {
          kind: "qa",
          q: "What is osmotic pressure π?",
          a: "The extra pressure you must apply on the solution side to just stop osmosis.",
        },
        {
          kind: "formula",
          text: "$\\pi = C R T = \\frac{n_2}{V} R T \\qquad M_2 = \\frac{w_2 R T}{\\pi V}$",
          note: "Best method for molar masses of proteins and polymers — large π even when dilute, and you work at room temperature.",
        },
        {
          kind: "table",
          headers: ["Word", "Meaning", "Blood-cell fate"],
          rows: [
            ["Isotonic", "same π", "no net flow; 0.9% NaCl is normal saline"],
            ["Hypertonic", "higher π outside", "cells shrink (water out)"],
            ["Hypotonic", "lower π outside", "cells swell / burst (water in)"],
          ],
        },
        {
          kind: "bullets",
          items: [
            "Reverse osmosis: pressure > π on the solution side, solvent is squeezed out. Desalination of sea water uses cellulose acetate membranes.",
            "Pickles shrivel, wilted flowers revive, edema from salty food, plant roots taking water — all osmosis.",
            "Meat salting / fruit sugaring kill bacteria by osmotic dehydration.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u1-col-q1",
          "Colligative properties depend on",
          [
            "nature of the solute only",
            "number of solute particles",
            "colour of the solution",
            "charge of the solvent",
          ],
          1,
          "Number of particles, not their chemical identity (for non-volatile, non-electrolyte solutes).",
        ),
        numeric(
          "u1-col-q2",
          "ΔTb for 0.1 mol glucose in 1 kg water. Kb(water) = 0.52 K kg mol⁻¹.",
          0.052,
          "ΔTb = Kb m = 0.52 × 0.1 = 0.052 K. Boiling point becomes 373.202 K.",
          { tolerance: 0.001, unit: "K" },
        ),
        numeric(
          "u1-col-q3",
          "Molar mass if 1.00 g solute in 50 g benzene gives ΔTf = 0.40 K. Kf = 5.12 K kg mol⁻¹.",
          256,
          "M2 = (Kf w2 1000) / (ΔTf w1) = (5.12 × 1 × 1000) / (0.40 × 50) = 256 g mol⁻¹.",
          { tolerance: 2, unit: "g mol⁻¹" },
        ),
        match(
          "u1-col-q4",
          [
            { left: "ΔTb", right: "Kb m" },
            { left: "ΔTf", right: "Kf m" },
            { left: "π", right: "C R T" },
            { left: "(p°−p)/p°", right: "x2" },
          ],
          "Four formulas. Write them on the exam paper before you start numericals.",
        ),
        tap(
          "u1-col-q5",
          "0.9% (w/v) NaCl relative to blood is",
          ["hypertonic", "hypotonic", "isotonic", "saturated"],
          2,
          "Normal saline. Same osmotic pressure as blood plasma, safe to inject.",
        ),
        tf(
          "u1-col-q6",
          "Reverse osmosis is used in desalination of sea water.",
          true,
          "Pressure larger than π forces pure water through a cellulose acetate membrane.",
        ),
        fill(
          "u1-col-q7",
          "The extra pressure that just stops osmosis is called _____ pressure.",
          "osmotic",
          "Symbol π. π = CRT for dilute solutions.",
        ),
      ],
    },
    {
      id: "u1-vant",
      title: "Abnormal molar mass",
      subtitle: "The van't Hoff factor i",
      notes: [
        {
          kind: "p",
          text: "Colligative formulas assume one particle stays one particle. Electrolytes split. Some organics stick together. The measured molar mass then looks 'wrong'.",
        },
        {
          kind: "qa",
          q: "What is abnormal molar mass?",
          a: "The molar mass you calculate from a colligative property when association or dissociation is happening. Dissociation → molar mass looks too small. Association → molar mass looks too big.",
        },
        {
          kind: "formula",
          text: "i = (normal molar mass) / (abnormal molar mass)",
        },
        {
          kind: "formula",
          text: "i = (observed colligative property) / (calculated colligative property)",
        },
        {
          kind: "formula",
          text: "i = (moles of particles after) / (moles of particles before)",
        },
        {
          kind: "bullets",
          items: [
            "Dissociation: i > 1. KCl fully split → i ≈ 2. K2SO4 → i ≈ 3.",
            "Association: i < 1. Acetic acid dimers in benzene → i ≈ 0.5.",
            "i is closer to the integer at infinite dilution (ions interfere less).",
          ],
        },
        {
          kind: "table",
          caption: "Experimental i (Table 1.4)",
          headers: ["Salt", "0.1 m", "0.01 m", "0.001 m", "complete"],
          rows: [
            ["NaCl", "1.87", "1.94", "1.97", "2"],
            ["KCl", "1.85", "1.94", "1.98", "2"],
            ["MgSO4", "1.21", "1.53", "1.82", "2"],
            ["K2SO4", "2.32", "2.70", "2.84", "3"],
          ],
        },
        { kind: "h", text: "Modified colligative equations" },
        {
          kind: "formula",
          text: "ΔTb = i Kb m     ΔTf = i Kf m     π = i C R T     (p°−p)/p° = i (n2/n1)",
        },
        {
          kind: "qa",
          q: "Degree of dissociation α from i?",
          a: "If one formula unit gives ν particles, i = 1 + (ν − 1)α, so α = (i − 1)/(ν − 1). For KCl, ν = 2, α = i − 1.",
        },
        {
          kind: "qa",
          q: "Degree of association α (dimer)?",
          a: "2A ⇌ A2. If x is the degree of association, particles left = 1 − x/2, so i = 1 − x/2 and x = 2(1 − i).",
        },
        {
          kind: "example",
          title: "Benzoic acid dimer in benzene",
          body: "2 g in 25 g benzene, ΔTf = 1.62 K, Kf = 4.9. Observed M2 = 241.98 (normal is 122). i = 122/242 ≈ 0.50. Almost fully dimerised. x = 2(1 − 0.5) = 1 → about 100% association.",
        },
      ],
      exercises: [
        mcq(
          "u1-i-q1",
          "For complete dissociation of K2SO4, van't Hoff factor i is",
          ["1", "2", "3", "4"],
          2,
          "K2SO4 → 2K+ + SO4^2−, three particles, i = 3.",
        ),
        tf(
          "u1-i-q2",
          "Association of solute particles makes the experimental molar mass higher than the true value.",
          true,
          "Fewer particles → smaller colligative effect → you think the molar mass is larger. i < 1.",
        ),
        fill(
          "u1-i-q3",
          "The factor i introduced to account for association or dissociation is the _____ factor.",
          "van't Hoff",
          "van't Hoff factor, 1880. Write it in every colligative equation when ions or dimers are involved.",
          ["vant hoff", "van't hoff", "vant Hoff"],
        ),
        numeric(
          "u1-i-q4",
          "If KCl is fully dissociated, by what factor does ΔTb exceed that of a non-electrolyte of the same molality?",
          2,
          "i = 2, so ΔTb = 2 Kb m. One mole of KCl in 1 kg water raises b.p. by 1.04 K, not 0.52 K.",
          { tolerance: 0 },
        ),
        match(
          "u1-i-q5",
          [
            { left: "NaCl dilute", right: "i → 2" },
            { left: "Acetic acid in benzene", right: "i → 0.5" },
            { left: "K2SO4 dilute", right: "i → 3" },
            { left: "Glucose in water", right: "i = 1" },
          ],
          "Glucose does not dissociate or associate in water, so i = 1.",
        ),
        mcq(
          "u1-i-q6",
          "For the dimerisation 2A ⇌ A2 with degree of association x, i equals",
          ["1 + x", "1 − x", "1 − x/2", "x/2"],
          2,
          "Particles remaining = 1 − x + x/2 = 1 − x/2.",
        ),
      ],
    },
  ],
};
