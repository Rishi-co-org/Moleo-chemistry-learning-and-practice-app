import type { ChemUnit } from "./types";
import { fill, match, mcq, numeric, order, tap, tf } from "./helpers";

export const unit2: ChemUnit = {
  id: "electrochemistry",
  number: 2,
  title: "Electrochemistry",
  blurb: "Cells, Nernst, conductivity, batteries and rust",
  color: "unit-2",
  examFlags: [
    "Nernst equation at 298 K: E = E° − (0.059/n) log Q, plus ΔG° = −nFE°",
    "Kohlrausch's law and Λm of weak electrolytes",
    "Corrosion as an electrochemical process and its prevention",
  ],
  skills: [
    {
      id: "u2-cells",
      title: "Galvanic cells",
      subtitle: "Turning chemistry into current",
      notes: [
        {
          kind: "qa",
          q: "What is electrochemistry?",
          a: "The study of producing electricity from spontaneous redox reactions, and of using electricity to force non-spontaneous reactions.",
        },
        {
          kind: "compare",
          title: "Two kinds of cell",
          left: {
            title: "Galvanic / voltaic",
            items: [
              "Spontaneous redox (ΔG < 0)",
              "Chemical energy → electrical",
              "Anode is negative, cathode positive",
              "Example: Daniell cell",
            ],
          },
          right: {
            title: "Electrolytic",
            items: [
              "Non-spontaneous (needs a battery)",
              "Electrical energy → chemical",
              "Anode is positive, cathode negative",
              "Example: electrolysis of molten NaCl",
            ],
          },
        },
        {
          kind: "bullets",
          items: [
            "Oxidation always at the anode. Reduction always at the cathode. (AN OX, RED CAT.)",
            "Daniell cell: Zn | Zn2+ || Cu2+ | Cu. Zinc dissolves (anode), copper plates out (cathode).",
            "Electrons travel in the external wire from anode to cathode. Ions travel in the salt bridge to keep charge balance.",
            "Salt bridge also stops the two solutions mixing.",
            "E°cell = E°cathode − E°anode (both written as reduction potentials).",
            "A metal with more negative E° is a stronger reducing agent (Zn vs Cu).",
          ],
        },
        {
          kind: "formula",
          text: "Cell notation: anode | anodic electrolyte || cathodic electrolyte | cathode",
        },
      ],
      exercises: [
        mcq(
          "u2-c-q1",
          "In a galvanic cell, oxidation occurs at the",
          ["cathode", "salt bridge", "anode", "voltmeter"],
          2,
          "Anode = oxidation in every electrochemical cell.",
        ),
        tf(
          "u2-c-q2",
          "In an electrolytic cell the anode is negative.",
          false,
          "Electrolytic: anode is positive (attached to the + terminal of the battery). Galvanic: anode is negative.",
        ),
        tap(
          "u2-c-q3",
          "In the Daniell cell the anode metal is",
          ["copper", "zinc", "platinum", "silver"],
          1,
          "Zn → Zn2+ + 2e−. Copper ions are reduced at the copper cathode.",
        ),
        match(
          "u2-c-q4",
          [
            { left: "Anode", right: "oxidation" },
            { left: "Cathode", right: "reduction" },
            { left: "Galvanic", right: "spontaneous" },
            { left: "Electrolytic", right: "non-spontaneous" },
          ],
          "Four words that must be automatic.",
        ),
        fill(
          "u2-c-q5",
          "The extra tube that maintains electrical neutrality and stops solutions mixing is the _____ bridge.",
          "salt",
          "Usually KCl or KNO3 in agar/gelatin.",
        ),
        order(
          "u2-c-q6",
          "Trace electron flow in a Daniell cell",
          ["Zn is oxidised", "electrons travel in the wire", "Cu2+ is reduced at Cu", "salt bridge balances charge"],
          "Oxidation starts the electrons; the salt bridge is the ionic return path.",
        ),
      ],
    },
    {
      id: "u2-nernst",
      title: "Nernst & ΔG",
      subtitle: "The equation that wins numericals",
      notes: [
        {
          kind: "formula",
          text: "$E = E^\\circ - \\frac{RT}{nF} \\ln Q$",
        },
        {
          kind: "formula",
          text: "At $298\\text{ K}$: $E = E^\\circ - \\frac{0.059}{n} \\log Q$",
          note: "n = moles of electrons in the balanced cell reaction. Q is the reaction quotient with solids = 1.",
        },
        {
          kind: "example",
          title: "Daniell cell",
          body: "Zn + Cu2+ → Zn2+ + Cu, n = 2. E = E° − (0.059/2) log ([Zn2+]/[Cu2+]). If concentrations are 1 M, log 1 = 0, so E = E°.",
        },
        {
          kind: "formula",
          text: "$\\Delta G^\\circ = -n F E^\\circ_{\\text{cell}}$",
          note: "F = 96500 C mol⁻¹. If E° > 0, ΔG° < 0, reaction is spontaneous.",
        },
        {
          kind: "formula",
          text: "$\\log K = \\frac{n E^\\circ}{0.059} \\quad (298\\text{ K})$",
          note: "Huge K when E° is even a few tenths of a volt — the cell reaction goes almost to completion.",
        },
        {
          kind: "bullets",
          items: [
            "Standard hydrogen electrode (SHE): Pt, H2 (1 bar) | H+ (1 M). Assigned E° = 0.00 V.",
            "All other standard potentials are measured against SHE.",
            "E°cell = E°red (cathode) − E°red (anode).",
          ],
        },
      ],
      exercises: [
        mcq(
          "u2-n-q1",
          "Nernst equation at 298 K is",
          [
            "E = E° − (0.059/n) log Q",
            "E = E° + n log Q",
            "E = (0.059/n) − E°",
            "E = −nF log Q",
          ],
          0,
          "Memorise this form. Use log10, not ln, when you see 0.059.",
        ),
        tf(
          "u2-n-q2",
          "If E°cell is positive, ΔG° is negative.",
          true,
          "ΔG° = −nFE°. Positive cell potential means a spontaneous cell reaction under standard conditions.",
        ),
        fill(
          "u2-n-q3",
          "The electrode assigned a standard potential of exactly 0.00 V is the standard _____ electrode.",
          "hydrogen",
          "SHE. Platinum black, 1 M H+, H2 at 1 bar.",
          ["hydrogen electrode", "SHE", "hydrogen"],
        ),
        numeric(
          "u2-n-q4",
          "For n = 2 and E° = 0.34 V, log K = nE°/0.059. Compute log K to 1 d.p. (NCERT-style 11.5).",
          11.5,
          "log K = 2 × 0.34 / 0.059 ≈ 11.53. K is about 3 × 10^11 — huge.",
          { tolerance: 0.2 },
        ),
        match(
          "u2-n-q5",
          [
            { left: "ΔG°", right: "−n F E°" },
            { left: "E (298 K)", right: "E° − (0.059/n) log Q" },
            { left: "log K", right: "n E° / 0.059" },
            { left: "SHE", right: "0.00 V" },
          ],
          "These four lines are the backbone of Unit 2 numericals.",
        ),
        mcq(
          "u2-n-q6",
          "In Q for Zn + Cu2+ → Zn2+ + Cu, the copper metal term is",
          ["[Cu]", "p(Cu)", "1", "[Cu]/[Zn]"],
          2,
          "Pure solids (and pure liquids) are taken as 1 in Q.",
        ),
      ],
    },
    {
      id: "u2-conduct",
      title: "Conductivity",
      subtitle: "κ, Λm and Kohlrausch",
      notes: [
        {
          kind: "qa",
          q: "Resistivity vs conductivity?",
          a: "Resistivity ρ is resistance of a 1 m cube. Conductivity κ = 1/ρ. SI unit of κ is S m⁻¹ (siemens per metre).",
        },
        {
          kind: "formula",
          text: "G = 1/R = κ (A / ℓ)     cell constant = ℓ / A",
        },
        {
          kind: "qa",
          q: "Molar conductivity Λm?",
          a: "Conductivity of a solution containing 1 mole of electrolyte, placed between electrodes 1 m apart. Λm = κ / c. With κ in S cm⁻¹ and c in mol L⁻¹: Λm = (κ × 1000) / M  (unit S cm² mol⁻¹).",
        },
        {
          kind: "compare",
          title: "What dilution does",
          left: {
            title: "κ (conductivity)",
            items: [
              "Falls on dilution",
              "Fewer ions per unit volume",
              "Both strong and weak electrolytes",
            ],
          },
          right: {
            title: "Λm (molar conductivity)",
            items: [
              "Rises on dilution",
              "Strong: ions move freer (less interionic drag)",
              "Weak: degree of dissociation α rises sharply",
            ],
          },
        },
        {
          kind: "formula",
          text: "Kohlrausch:  Λm° = ν+ λ+° + ν− λ−°",
          note: "Molar conductivity at infinite dilution is the sum of independent ionic contributions.",
        },
        {
          kind: "bullets",
          items: [
            "Uses of Kohlrausch: Λm° of weak electrolytes (e.g. Λm°(CH3COOH) = λ°(H+) + λ°(CH3COO−) from HCl, NaCl, CH3COONa).",
            "Degree of dissociation α = Λm / Λm°.",
            "Ka = c α² / (1 − α) for a weak acid.",
            "Strong electrolytes: Λm = Λm° − A √c  (Debye–Hückel–Onsager).",
          ],
        },
      ],
      exercises: [
        mcq(
          "u2-k-q1",
          "Molar conductivity Λm equals",
          ["κ × c", "κ / c", "c / κ", "1 / κ"],
          1,
          "Λm = κ / c. In common lab units Λm = 1000 κ / M.",
        ),
        tf(
          "u2-k-q2",
          "Conductivity κ of an electrolyte solution increases on dilution.",
          false,
          "κ falls because there are fewer ions per unit volume. Λm rises.",
        ),
        fill(
          "u2-k-q3",
          "The law that Λm° is the sum of ionic conductivities is _____ law.",
          "Kohlrausch",
          "Kohlrausch's law of independent migration of ions.",
          ["Kohlrausch's", "kohlrausch"],
        ),
        match(
          "u2-k-q4",
          [
            { left: "κ", right: "S m⁻¹" },
            { left: "Λm", right: "S cm² mol⁻¹" },
            { left: "α (weak)", right: "Λm / Λm°" },
            { left: "cell constant", right: "ℓ / A" },
          ],
          "Units are easy 1-mark questions.",
        ),
        mcq(
          "u2-k-q5",
          "Λm of a weak electrolyte rises sharply on dilution mainly because",
          [
            "temperature falls",
            "degree of dissociation increases",
            "the salt bridge leaks",
            "κ increases",
          ],
          1,
          "More molecules split into ions, so each mole conducts better.",
        ),
        tap(
          "u2-k-q6",
          "To get Λm° of acetic acid you combine Λm° of",
          ["only HCl", "HCl, NaCl and CH3COONa", "only NaOH", "KCl and water"],
          1,
          "Λ°(HAc) = Λ°(HCl) + Λ°(NaAc) − Λ°(NaCl).",
        ),
      ],
    },
    {
      id: "u2-electrolysis",
      title: "Electrolysis & Faraday",
      subtitle: "How much metal plates out",
      notes: [
        {
          kind: "qa",
          q: "Faraday's first law?",
          a: "Mass deposited is proportional to charge passed: m = Z Q = Z I t.",
        },
        {
          kind: "qa",
          q: "Faraday's second law?",
          a: "For the same charge, masses of different substances are in the ratio of their chemical equivalents.",
        },
        {
          kind: "formula",
          text: "m = (M / n F) I t",
          note: "M = molar mass, n = electrons in the half-reaction, F = 96500 C mol⁻¹, I in amperes, t in seconds.",
        },
        {
          kind: "bullets",
          items: [
            "1 F = 1 mol of electrons = 96500 C. It deposits 1 gram-equivalent.",
            "Products depend on the species that is easiest to oxidise / reduce, including water.",
            "Aqueous NaCl: cathode often gives H2, not Na, because water is easier to reduce.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u2-f-q1",
          "Charge of one mole of electrons is",
          ["1 C", "96500 C", "6.022 × 10²³ C", "8.31 C"],
          1,
          "1 Faraday. F = 96500 C mol⁻¹.",
        ),
        tf(
          "u2-f-q2",
          "Mass deposited is proportional to current × time.",
          true,
          "Q = I t, and m ∝ Q (Faraday I).",
        ),
        fill(
          "u2-f-q3",
          "m = (M I t) / (n _____ )",
          "F",
          "F is Faraday's constant. n is the number of electrons.",
          ["96500", "Faraday", "F"],
        ),
        numeric(
          "u2-f-q4",
          "Electrons (in F) needed to produce 1 mol Al from Al3+.",
          3,
          "Al3+ + 3e− → Al, so 3 F per mole of aluminium.",
          { tolerance: 0 },
        ),
        match(
          "u2-f-q5",
          [
            { left: "Faraday I", right: "m ∝ Q" },
            { left: "Faraday II", right: "m ∝ equivalent mass" },
            { left: "1 F", right: "96500 C" },
            { left: "Q", right: "I t" },
          ],
          "Write both laws in one sentence each on the paper.",
        ),
      ],
    },
    {
      id: "u2-batteries",
      title: "Batteries & rust",
      subtitle: "Dry cells, fuel cells, corrosion",
      notes: [
        {
          kind: "table",
          headers: ["Device", "Kind", "Net idea"],
          rows: [
            ["Dry cell (Leclanché)", "primary (not rechargeable)", "Zn anode, MnO2 cathode, NH4Cl paste"],
            ["Mercury cell", "primary", "constant 1.35 V; Zn–Hg / HgO; hearing aids"],
            ["Lead storage", "secondary", "Pb + PbO2 + 2H2SO4 ⇌ 2PbSO4 + 2H2O; 2 V per cell"],
            ["Ni–Cd", "secondary", "rechargeable, longer life than lead, more expensive"],
            ["H2–O2 fuel cell", "fuel cell", "2H2 + O2 → 2H2O; ~70% efficient; drinking water as by-product in space"],
          ],
        },
        {
          kind: "qa",
          q: "Primary vs secondary vs fuel cell?",
          a: "Primary: used once. Secondary: rechargeable. Fuel cell: reactants are supplied continuously, so it never 'goes flat' as long as fuel flows.",
        },
        { kind: "h", text: "Corrosion" },
        {
          kind: "p",
          text: "Rusting of iron is a galvanic process. Water + O2 + a bit of acid or salt, and iron becomes the anode.",
        },
        {
          kind: "formula",
          text: "Anode: $\\ce{Fe -> Fe^2+ + 2e-}$ · Cathode: $\\ce{O2 + 4H+ + 4e- -> 2H2O}$",
        },
        {
          kind: "bullets",
          items: [
            "Fe2+ is further oxidised to Fe3+ and forms hydrated ferric oxide, Fe2O3·xH2O — rust.",
            "Prevention: paint, grease, alloying (stainless steel), galvanisation (Zn coat), cathodic protection (Mg or Zn sacrificial anode on pipelines and ships).",
            "Tinning is worse than galvanising if scratched: Sn is less active, so Fe becomes the anode and rusts faster.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u2-b-q1",
          "A fuel cell differs from a battery because",
          [
            "it has no electrodes",
            "reactants are supplied continuously",
            "it is always primary",
            "ΔG is positive",
          ],
          1,
          "Fuel and oxidant are fed in; the cell does not store them inside.",
        ),
        tap(
          "u2-b-q2",
          "Rusting of iron is essentially a",
          ["nuclear process", "photochemical process", "electrochemical process", "sublimation"],
          2,
          "Local anodes and cathodes form on the metal surface.",
        ),
        tf(
          "u2-b-q3",
          "A lead storage battery can be recharged.",
          true,
          "Secondary cell. Charging reverses PbSO4 back to Pb and PbO2.",
        ),
        match(
          "u2-b-q4",
          [
            { left: "Galvanisation", right: "zinc coating" },
            { left: "Sacrificial anode", right: "Mg or Zn block" },
            { left: "Primary cell", right: "dry cell" },
            { left: "Fuel cell product", right: "water" },
          ],
          "H2–O2 fuel cells on spacecraft even supply drinking water.",
        ),
        fill(
          "u2-b-q5",
          "Coating iron with zinc is called _____.",
          "galvanisation",
          "Even if scratched, Zn oxidises first (more negative E°) and protects Fe.",
          ["galvanization", "galvanising", "galvanizing"],
        ),
        mcq(
          "u2-b-q6",
          "During discharge of a lead storage battery the electrolyte H2SO4",
          ["gets more concentrated", "is used up / density falls", "turns into NaOH", "is inert"],
          1,
          "H2SO4 is a reactant. Density of the acid is how you check the charge.",
        ),
      ],
    },
  ],
};
