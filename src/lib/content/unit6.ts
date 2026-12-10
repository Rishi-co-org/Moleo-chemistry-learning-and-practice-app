import type { ChemUnit } from "./types";
import { fill, match, mcq, order, tap, tf } from "./helpers";

export const unit6: ChemUnit = {
  id: "haloalkanes",
  number: 6,
  title: "Haloalkanes & Haloarenes",
  blurb: "C–X bonds, SN1 vs SN2, and polyhalogen compounds",
  color: "unit-6",
  examFlags: [
    "SN1 vs SN2: substrate, nucleophile, solvent, stereochemistry (inversion vs racemisation)",
    "Reactivity of haloarenes (why they resist SN) and benzene-ring directing effects",
    "Polyhalogen compounds: chloroform, iodoform, freons, DDT — uses and environmental harm",
  ],
  skills: [
    {
      id: "u6-cx",
      title: "C–X bond & names",
      subtitle: "Classification and polarity",
      notes: [
        {
          kind: "qa",
          q: "Haloalkane vs haloarene?",
          a: "Haloalkane: halogen on sp3 carbon of an alkyl group. Haloarene: halogen on sp2 carbon of an aryl ring.",
        },
        {
          kind: "bullets",
          items: [
            "Classify by number of halogens (mono, di, tri) or by the carbon holding X: 1°, 2°, 3°.",
            "C–X is polar (X more electronegative). Bond length: C–I > C–Br > C–Cl > C–F. Bond enthalpy is the reverse: C–F strongest.",
            "IUPAC: halogen as a prefix (chloro, bromo). Number the chain to give the lowest set of locants.",
            "Aryl and vinyl halides have C–X with partial double-bond character (lone pair of X conjugates with π bond) so they are less reactive toward nucleophilic substitution.",
          ],
        },
        {
          kind: "h",
          text: "Preparation (haloalkanes)",
        },
        {
          kind: "bullets",
          items: [
            "RH + Cl2 / hv → RCl (free radical, mixture).",
            "ROH + SOCl2 / PCl5 / PCl3 / HX. Lucas reagent (ZnCl2 + conc. HCl) classifies 1°/2°/3° alcohols by speed of turbidity.",
            "Alkene + HX (Markovnikov; anti-Markovnikov with HBr / peroxides — Kharasch).",
            "Finkelstein: RCl/RBr + NaI in acetone → RI (precipitates NaCl/NaBr).",
            "Swarts: RCl + AgF / Hg2F2 / SbF3 → RF.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u6-c-q1",
          "The longest C–X bond is",
          ["C–F", "C–Cl", "C–Br", "C–I"],
          3,
          "Iodine is the largest halogen, so C–I is longest and weakest.",
        ),
        tf(
          "u6-c-q2",
          "Chlorobenzene undergoes nucleophilic substitution as easily as chloroethane.",
          false,
          "Partial double-bond character + sp2 carbon + hindered backside attack. Haloarenes are sluggish.",
        ),
        fill(
          "u6-c-q3",
          "RCl + NaI (acetone) → RI is the _____ reaction.",
          "Finkelstein",
          "Acetone is the trick: NaCl/NaBr fall out, pulling equilibrium to the right.",
        ),
        match(
          "u6-c-q4",
          [
            { left: "Swarts", right: "makes alkyl fluorides" },
            { left: "Finkelstein", right: "makes alkyl iodides" },
            { left: "Kharasch", right: "HBr / peroxide" },
            { left: "Lucas", right: "classifies alcohols" },
          ],
          "Named reactions are cheap marks if you keep the reagents straight.",
        ),
        tap(
          "u6-c-q5",
          "Halogen in chlorobenzene is attached to",
          ["sp carbon", "sp2 carbon", "sp3 carbon", "an ion"],
          1,
          "Aryl carbon is sp2. That is half the reason it is unreactive.",
        ),
      ],
    },
    {
      id: "u6-sn",
      title: "SN1 vs SN2",
      subtitle: "The biggest organic comparison",
      notes: [
        {
          kind: "compare",
          title: "Nucleophilic substitution",
          left: {
            title: "SN2",
            items: [
              "One step, pentacoordinate TS",
              "rate = k [RX][Nu]",
              "Backside attack → inversion (Walden)",
              "Loves 1° (and methyl); hates 3°",
              "Polar aprotic solvent (acetone, DMSO)",
              "Strong nucleophile helps",
            ],
          },
          right: {
            title: "SN1",
            items: [
              "Two steps, carbocation intermediate",
              "rate = k [RX]",
              "Planar C+ → racemisation (often with some inversion)",
              "Loves 3° (and allylic/benzylic); hates 1°",
              "Polar protic solvent (water, alcohol)",
              "Nucleophile strength less important",
            ],
          },
        },
        {
          kind: "bullets",
          items: [
            "Leaving group: I− > Br− > Cl− > F− (weaker base, better leaving group).",
            "Aryl/vinyl: neither SN1 nor SN2 under usual conditions.",
            "Allylic and benzylic do both, because the carbocation (SN1) is resonance-stabilised and the carbon is still open for SN2.",
          ],
        },
        {
          kind: "h",
          text: "Elimination (β-elimination)",
        },
        {
          kind: "bullets",
          items: [
            "Alcoholic KOH: elimination (Saytzeff alkene). Aqueous KOH: substitution.",
            "E2 is concerted, anti periplanar. E1 goes via carbocation (competes with SN1).",
            "Bulky base + 3° RX → elimination wins.",
          ],
        },
        {
          kind: "h",
          text: "Haloarenes — electrophilic substitution",
        },
        {
          kind: "bullets",
          items: [
            "X is deactivating (–I) but ortho/para directing (lone pair resonance).",
            "Nitration, halogenation, sulphonation go o/p.",
            "Wurtz–Fittig: aryl halide + alkyl halide + Na / dry ether.",
            "Fittig: two aryl halides + Na.",
            "Chlorobenzene + aq. NaOH, 623 K, 300 atm → phenol (Dow process).",
          ],
        },
      ],
      exercises: [
        mcq(
          "u6-s-q1",
          "SN2 at a chiral carbon gives",
          ["racemisation", "retention", "inversion of configuration", "no reaction"],
          2,
          "Backside attack. Walden inversion.",
        ),
        tf(
          "u6-s-q2",
          "A 3° alkyl halide prefers SN2.",
          false,
          "Steric hindrance blocks backside attack. 3° goes SN1 (or E1/E2).",
        ),
        match(
          "u6-s-q3",
          [
            { left: "SN2 solvent", right: "polar aprotic" },
            { left: "SN1 solvent", right: "polar protic" },
            { left: "Best substrate SN2", right: "methyl / 1°" },
            { left: "Best substrate SN1", right: "3°" },
          ],
          "If you remember only one table from Unit 6, make it this one.",
        ),
        tap(
          "u6-s-q4",
          "Alcoholic KOH on an alkyl halide mainly gives",
          ["alcohol", "alkene", "ether", "alkane"],
          1,
          "Alcoholic = elimination. Aqueous = substitution (alcohol).",
        ),
        fill(
          "u6-s-q5",
          "The halogen in chlorobenzene is ortho/para directing but _____.",
          "deactivating",
          "–I deactivates the ring; resonance still puts extra density at o/p.",
          ["deactivating", "a deactivator"],
        ),
        order(
          "u6-s-q6",
          "SN1 steps in order",
          ["leaving group leaves", "carbocation forms", "nucleophile attacks", "product (often racemic)"],
          "Rate-determining step is carbocation formation, so rate = k [RX].",
        ),
      ],
    },
    {
      id: "u6-poly",
      title: "Polyhalogen compounds",
      subtitle: "Useful and dangerous",
      notes: [
        {
          kind: "table",
          headers: ["Compound", "Use / fact", "Watch-out"],
          rows: [
            ["CH2Cl2", "paint remover, solvent", "toxic on inhalation"],
            ["CHCl3", "solvent; once an anaesthetic", "oxidises in air/light to poisonous phosgene COCl2 — store in dark with 1% ethanol"],
            ["CHI3 (iodoform)", "antiseptic (due to free iodine)", "yellow ppt: iodoform test for CH3CO– or CH3CH(OH)–"],
            ["CCl4", "fire extinguisher, dry-cleaning (old)", "liver poison; makes phosgene in fire; ozone issues"],
            ["Freons (CFCs)", "old refrigerants and aerosols", "destroy stratospheric ozone"],
            ["DDT", "once a miracle insecticide", "persists, biomagnifies, banned in many countries"],
            ["p-dichlorobenzene", "mothballs, deodorant", "—"],
          ],
        },
        {
          kind: "example",
          title: "Iodoform test",
          body: "Compounds with CH3CO– or CH3CH(OH)– give a yellow CHI3 ppt with I2/NaOH. Ethanol, acetaldehyde, acetone, butan-2-ol — yes. Methanol, propan-1-ol — no.",
        },
      ],
      exercises: [
        mcq(
          "u6-p-q1",
          "Chloroform is stored in dark bottles with a little ethanol to prevent formation of",
          ["DDT", "phosgene", "freon", "iodoform"],
          1,
          "CHCl3 + ½ O2 → COCl2 + HCl. Ethanol converts phosgene to harmless diethyl carbonate.",
        ),
        tap(
          "u6-p-q2",
          "Which class of compounds is blamed for ozone depletion?",
          ["DDT", "CFCs / freons", "CHI3", "CH2Cl2"],
          1,
          "UV splits C–Cl, Cl radicals catalyse ozone destruction.",
        ),
        tf(
          "u6-p-q3",
          "Methanol gives the iodoform test.",
          false,
          "No CH3CH(OH)– or CH3CO– group.",
        ),
        match(
          "u6-p-q4",
          [
            { left: "DDT", right: "persistent insecticide" },
            { left: "CHI3", right: "antiseptic / yellow ppt" },
            { left: "CCl4", right: "old fire extinguisher" },
            { left: "Freon", right: "refrigerant CFC" },
          ],
          "Uses + environmental damage is a 3-mark package.",
        ),
        fill(
          "u6-p-q5",
          "The yellow precipitate in the iodoform test is _____.",
          "CHI3",
          "Iodoform. Characteristic smell as well.",
          ["iodoform", "CHI3"],
        ),
      ],
    },
  ],
};
