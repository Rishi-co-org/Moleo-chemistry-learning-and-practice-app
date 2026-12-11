import type { ChemUnit } from "./types";
import { balance, fill, match, mcq, tap, tf } from "./helpers";

export const unit9: ChemUnit = {
  id: "amines",
  number: 9,
  title: "Amines",
  blurb: "Basicity, Hinsberg, and diazonium salts",
  color: "unit-9",
  examFlags: [
    "Basicity order in gas phase vs aqueous solution (anilines vs aliphatic)",
    "Hinsberg test to distinguish 1°, 2°, 3° amines",
    "Aromatic diazonium salts: Sandmeyer, Gattermann, azo coupling — the gateway to aryl compounds",
  ],
  skills: [
    {
      id: "u9-basic",
      title: "Structure & basicity",
      subtitle: "Why aniline is a weaker base",
      notes: [
        {
          kind: "qa",
          q: "What is an amine?",
          a: "Ammonia with one, two or three hydrogens replaced by alkyl/aryl groups. 1° RNH2, 2° R2NH, 3° R3N. Nitrogen is sp3, pyramidal, with a lone pair.",
        },
        {
          kind: "bullets",
          items: [
            "The lone pair makes amines basic and nucleophilic.",
            "Aliphatic amines are stronger bases than NH3 (alkyl +I).",
            "Aqueous pKb (or pKa of conjugate acid) order is not simply 3° > 2° > 1°. In water, 2° is often strongest (e.g. Me2NH > MeNH2 > Me3N > NH3) because of a balance of +I, solvation and steric hindrance to H-bonding.",
            "Aniline is a much weaker base: the lone pair is delocalised into the ring, so it is less available for a proton.",
            "Electron-withdrawing groups on the ring make aniline even weaker (p-nitroaniline). Electron-donating groups make it a bit stronger (p-toluidine).",
            "In gas phase, the inductive order 3° > 2° > 1° > NH3 is clean — no solvation.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u9-b-q1",
          "Aniline is a weaker base than ethylamine mainly because",
          [
            "it has a benzene smell",
            "the lone pair is delocalised into the ring",
            "it is 3°",
            "it has no lone pair",
          ],
          1,
          "Resonance. The lone pair is busy with the ring, not with a proton.",
        ),
        tf(
          "u9-b-q2",
          "In aqueous solution, trimethylamine is always a stronger base than dimethylamine.",
          false,
          "Solvation of the ammonium ion matters. For methyl amines, 2° is strongest in water.",
        ),
        tap(
          "u9-b-q3",
          "The weakest base among these is",
          ["CH3NH2", "NH3", "C6H5NH2", "(CH3)2NH"],
          2,
          "Aniline. Aromatic amine, delocalised lone pair.",
        ),
        match(
          "u9-b-q4",
          [
            { left: "1° amine", right: "RNH2" },
            { left: "2° amine", right: "R2NH" },
            { left: "3° amine", right: "R3N" },
            { left: "Aniline weaker", right: "lone pair on ring" },
          ],
          "Classification plus the one big basicity reason.",
        ),
        fill(
          "u9-b-q5",
          "p-Nitroaniline is a _____ base than aniline.",
          "weaker",
          "–NO2 withdraws the lone pair even more.",
        ),
      ],
    },
    {
      id: "u9-prep",
      title: "Making & testing amines",
      subtitle: "Hoffmann, Gabriel, Hinsberg",
      notes: [
        {
          kind: "bullets",
          items: [
            "Ammonolysis of RX: mixture of 1°, 2°, 3° and quaternary salt. Not clean.",
            "Reduction: RNO2 / Sn + HCl (or catalytic H2) → RNH2. RCN → RCH2NH2 (LiAlH4 or catalytic). Amides + LiAlH4 → amines.",
            "Hoffmann bromamide: RCONH2 + Br2 / NaOH → RNH2 with one less carbon. The rearrangement step is the point.",
            "Gabriel phthalimide: potassium phthalimide + 1° RX, then hydrazine or acid hydrolysis → pure 1° amine. Fails for aryl halides (no SN2 on the ring) and is poor for 3° RX.",
          ],
        },
        {
          kind: "h",
          text: "Hinsberg test (benzenesulphonyl chloride, then alkali)",
        },
        {
          kind: "table",
          headers: ["Amine", "Product", "In alkali"],
          rows: [
            ["1°", "RNHSO2Ph (still has H, acidic)", "Dissolves (salt)"],
            ["2°", "R2NSO2Ph (no H)", "Insoluble solid, no salt"],
            ["3°", "no reaction with Hinsberg", "Stays insoluble; recovered unchanged (soluble in HCl though)"],
          ],
        },
        {
          kind: "bullets",
          items: [
            "Carbylamine test: 1° amine + CHCl3 / KOH → isocyanide, horrible smell. 2° and 3° do not. Works for aliphatic and aromatic 1°.",
            "Azo dye test: aniline → diazonium → couple with phenol/naphthol → orange-red dye. Confirms aromatic 1° amine.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u9-p-q1",
          "Hoffmann bromamide conversion of RCONH2 gives an amine with",
          ["one more carbon", "the same number of carbons", "one less carbon", "no nitrogen"],
          2,
          "The R group migrates from C to N and CO2 leaves. Carbon count drops by one.",
        ),
        tap(
          "u9-p-q2",
          "Gabriel phthalimide is used to prepare",
          ["pure 1° aliphatic amines", "3° amines", "anilines directly from PhCl", "amides"],
          0,
          "Aryl halides do not do SN2, so aniline is not made this way.",
        ),
        tf(
          "u9-p-q3",
          "A 2° amine gives a soluble product in the Hinsberg test after adding alkali.",
          false,
          "The sulphonamide of a 2° amine has no acidic H, so it does not dissolve in alkali.",
        ),
        match(
          "u9-p-q4",
          [
            { left: "1° + Hinsberg + alkali", right: "soluble" },
            { left: "2° + Hinsberg + alkali", right: "insoluble sulphonamide" },
            { left: "3° + Hinsberg", right: "no reaction" },
            { left: "1° + CHCl3/KOH", right: "isocyanide smell" },
          ],
          "Hinsberg plus carbylamine covers distinction questions.",
        ),
        fill(
          "u9-p-q5",
          "The carbylamine test is given by _____ amines.",
          "primary",
          "Both aliphatic and aromatic 1°. The product is an isocyanide.",
          ["1°", "1", "primary"],
        ),
      ],
    },
    {
      id: "u9-diazo",
      title: "Diazonium salts",
      subtitle: "The aromatic shortcut",
      notes: [
        {
          kind: "qa",
          q: "How do you make a diazonium salt?",
          a: "Aromatic 1° amine + NaNO2 / HCl at 0–5 °C → ArN2+ Cl−. Keep it ice-cold; it decomposes if warm. Aliphatic diazonium salts are too unstable to use.",
        },
        {
          kind: "table",
          headers: ["Reaction", "Reagent", "Product"],
          rows: [
            ["Sandmeyer", "CuCl / CuBr / CuCN", "ArCl / ArBr / ArCN"],
            ["Gattermann", "Cu powder + HX", "ArCl / ArBr"],
            ["Iodobenzene", "KI", "ArI"],
            ["Fluorobenzene (Balz–Schiemann)", "HBF4 then heat", "ArF"],
            ["Phenol", "warm H2O", "ArOH"],
            ["Benzene", "H3PO2", "ArH (deamination)"],
            ["Azo dye", "PhOH or ArNH2, alkaline", "Ar–N=N–Ar′ (coloured)"],
          ],
        },
        {
          kind: "p",
          text: "This is how you put Cl, Br, CN, I, F, OH, H onto a benzene ring at a precise position — the amino group was the director first, then you swap it.",
        },
      ],
      exercises: [
        mcq(
          "u9-d-q1",
          "Diazotisation of aniline is carried out at",
          ["100 °C", "room temperature", "0–5 °C", "200 °C"],
          2,
          "The salt decomposes if it warms up.",
        ),
        tf(
          "u9-d-q2",
          "Sandmeyer reaction uses cuprous salts to replace –N2+ by Cl, Br or CN.",
          true,
          "CuCl, CuBr, CuCN. Gattermann uses copper powder instead.",
        ),
        fill(
          "u9-d-q3",
          "Azo dyes are formed by _____ of diazonium salts with phenols or aromatic amines.",
          "coupling",
          "Electrophilic aromatic substitution by ArN2+ at p-position, alkaline medium for phenols.",
          ["azo coupling", "coupling"],
        ),
        match(
          "u9-d-q4",
          [
            { left: "CuCN", right: "ArCN" },
            { left: "KI", right: "ArI" },
            { left: "HBF4 / heat", right: "ArF" },
            { left: "H3PO2", right: "ArH" },
          ],
          "Four replacements. These are the 'write the product' questions.",
        ),
        tap(
          "u9-d-q5",
          "Aliphatic diazonium salts are",
          ["stable at room T", "highly unstable", "used in azo dyes", "solids sold in bottles"],
          1,
          "Only aromatic diazonium, resonance-stabilised, are synthetically useful — and even those need ice.",
        ),
        balance(
          "u9-d-q6",
          "Balance the diazotisation of aniline at $0\\text{–}5^\\circ\\text{C}$:",
          [
            { formula: "C6H5NH2", side: "L" },
            { formula: "NaNO2", side: "L" },
            { formula: "HCl", side: "L" },
            { formula: "C6H5N2Cl", side: "R" },
            { formula: "NaCl", side: "R" },
            { formula: "H2O", side: "R" },
          ],
          [1, 1, 2, 1, 1, 2],
          "$\\ce{C6H5NH2 + NaNO2 + 2HCl -> C6H5N2+Cl- + NaCl + 2H2O}$. Two HCl are needed: one makes $\\ce{HNO2}$ and one protonates/forms the salt.",
        ),
      ],
    },
  ],
};
