import type { ChemUnit } from "./types";
import { fill, match, mcq, tap, tf } from "./helpers";

export const unit7: ChemUnit = {
  id: "alcohols",
  number: 7,
  title: "Alcohols, Phenols & Ethers",
  blurb: "OH groups, acidity, and Williamson",
  color: "unit-7",
  examFlags: [
    "Why phenol is more acidic than alcohol (and effect of –NO2 / –CH3 on phenol)",
    "Distinction tests: Lucas, iodoform, and phenol (FeCl3, Br2 water, NaHCO3 vs carboxylic acid)",
    "Williamson ether synthesis — and why it fails for 3° alkyl halides",
  ],
  skills: [
    {
      id: "u7-class",
      title: "Structure & acidity",
      subtitle: "Alcohol vs phenol",
      notes: [
        {
          kind: "qa",
          q: "Alcohol vs phenol vs ether?",
          a: "Alcohol: –OH on aliphatic carbon. Phenol: –OH on a benzene ring. Ether: R–O–R′ (or Ar).",
        },
        {
          kind: "bullets",
          items: [
            "Alcohols: 1°, 2°, 3° by how many carbons sit on the C–OH carbon. Also mono / di / trihydric (one, two, three OH groups).",
            "C–O–H is bent. Oxygen is sp3.",
            "Boiling points are high because of intermolecular hydrogen bonding. Ethers of similar mass boil much lower.",
            "Solubility in water falls as the alkyl chain grows.",
          ],
        },
        {
          kind: "h",
          text: "Acidity order you must write",
        },
        {
          kind: "formula",
          text: "RCOOH > H2CO3 > phenol > water > alcohol > RC≡CH",
        },
        {
          kind: "bullets",
          items: [
            "Phenol is more acidic than ethanol because phenoxide is resonance-stabilised; alkoxide is not.",
            "Electron-withdrawing groups (–NO2) increase phenol's acidity, especially at o/p. Picric acid (2,4,6-trinitrophenol) is very strong.",
            "Electron-donating groups (–CH3, –OCH3) decrease acidity.",
            "cresols are less acidic than phenol; p-nitrophenol is more.",
            "Alcohols are still weakly acidic: they react with Na (H2 evolution) but not with NaOH. Phenol does react with NaOH.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u7-a-q1",
          "Phenol is more acidic than ethanol because",
          [
            "phenol has more hydrogens",
            "phenoxide is resonance-stabilised",
            "ethanol is ionic",
            "phenol is a gas",
          ],
          1,
          "The negative charge on phenoxide is spread over the ring. Ethoxide has no such help.",
        ),
        tf(
          "u7-a-q2",
          "Ethanol reacts with aqueous NaOH to give sodium ethoxide.",
          false,
          "Alcohols are weaker acids than water. You need Na metal (or NaH), not NaOH. Phenol does react with NaOH.",
        ),
        tap(
          "u7-a-q3",
          "The most acidic of these is",
          ["ethanol", "phenol", "p-nitrophenol", "p-cresol"],
          2,
          "–NO2 withdraws electrons, stabilises the anion. p-cresol is less acidic than phenol.",
        ),
        match(
          "u7-a-q4",
          [
            { left: "Phenol + NaOH", right: "sodium phenoxide" },
            { left: "Ethanol + Na", right: "sodium ethoxide + H2" },
            { left: "Alcohol + water", right: "H-bonding, soluble if short" },
            { left: "Ether vs alcohol b.p.", right: "ether much lower" },
          ],
          "The Na vs NaOH distinction is a classic 1-mark trap.",
        ),
        fill(
          "u7-a-q5",
          "2,4,6-Trinitrophenol is commonly called _____ acid.",
          "picric",
          "Very acidic phenol. Also an explosive.",
          ["picric acid", "picric"],
        ),
      ],
    },
    {
      id: "u7-rxn",
      title: "Alcohols & phenols",
      subtitle: "Making them and testing them",
      notes: [
        {
          kind: "h",
          text: "Making alcohols",
        },
        {
          kind: "bullets",
          items: [
            "Alkene + H2O / H+ (Markovnikov) or hydroboration–oxidation (anti-Markovnikov, syn).",
            "CO + H2 (syn gas) → methanol (ZnO/Cr2O3 catalyst, industrial).",
            "Aldehyde / ketone + RMgX then H3O+ (Grignard). Formaldehyde → 1°, other aldehydes → 2°, ketones → 3°.",
            "Reduction: aldehydes → 1° alcohols, ketones → 2°, with LiAlH4, NaBH4 or catalytic H2. Carboxylic acids / esters need LiAlH4.",
          ],
        },
        {
          kind: "h",
          text: "Making phenols",
        },
        {
          kind: "bullets",
          items: [
            "Dow: chlorobenzene + NaOH, 623 K, 300 atm.",
            "Cumene (isopropylbenzene) oxidation — industrial method, acetone as by-product.",
            "Diazonium salt + warm water.",
            "Fuse sodium benzenesulphonate with NaOH, then acidify.",
          ],
        },
        {
          kind: "h",
          text: "Key reactions of alcohols",
        },
        {
          kind: "bullets",
          items: [
            "Lucas test (ZnCl2/conc. HCl): 3° immediate turbidity, 2° in minutes, 1° not at room T.",
            "Dehydration: conc. H2SO4. Ease 3° > 2° > 1°. 443 K ethanol → ethene; 413 K → ethoxyethane.",
            "Oxidation: 1° → aldehyde → acid (PCC stops at aldehyde). 2° → ketone. 3° resist (unless cleaved harshly).",
            "Esterification with RCOOH / H+ (reversible). With RCOCl / anhydride it is cleaner.",
          ],
        },
        {
          kind: "h",
          text: "Key reactions of phenols",
        },
        {
          kind: "bullets",
          items: [
            "FeCl3 → violet complex (test).",
            "Br2 water → 2,4,6-tribromophenol (white ppt) — ring is highly activated.",
            "Kolbe: sodium phenoxide + CO2, 4–7 atm, 390 K → salicylic acid (aspirin precursor).",
            "Reimer–Tiemann: phenol + CHCl3 / NaOH → salicylaldehyde.",
            "Kolbe and Reimer–Tiemann are both o-directing onto the phenoxide ring.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u7-r-q1",
          "Lucas test gives immediate turbidity with",
          ["methanol", "ethanol", "propan-2-ol", "2-methylpropan-2-ol"],
          3,
          "3° alcohol. tert-butyl alcohol is the textbook instant cloud.",
        ),
        tap(
          "u7-r-q2",
          "Industrial phenol + acetone come from oxidation of",
          ["cumene", "toluene", "aniline", "benzene only"],
          0,
          "Cumene process. Remember the by-product acetone.",
        ),
        tf(
          "u7-r-q3",
          "PCC oxidises a primary alcohol only up to the aldehyde.",
          true,
          "PCC is anhydrous. Acidic KMnO4 / K2Cr2O7 would go on to the carboxylic acid.",
        ),
        match(
          "u7-r-q4",
          [
            { left: "Kolbe", right: "CO2 → salicylic acid" },
            { left: "Reimer–Tiemann", right: "CHCl3/NaOH → salicylaldehyde" },
            { left: "FeCl3", right: "violet with phenol" },
            { left: "Br2 water", right: "white ppt, tribromo" },
          ],
          "Phenol tests plus the two named carboxylations.",
        ),
        fill(
          "u7-r-q5",
          "Grignard + formaldehyde, after hydrolysis, gives a _____ alcohol.",
          "primary",
          "Any other aldehyde → secondary. Ketone → tertiary.",
          ["1°", "1", "primary"],
        ),
      ],
    },
    {
      id: "u7-ethers",
      title: "Ethers",
      subtitle: "Williamson and cleavage",
      notes: [
        {
          kind: "qa",
          q: "Williamson synthesis?",
          a: "Alkoxide (or phenoxide) + alkyl halide → ether. SN2. The alkyl halide should be 1° (or methyl). 3° RX gives elimination.",
        },
        {
          kind: "example",
          title: "How to make tert-butyl methyl ether",
          body: "Use tert-butoxide? No — that would eliminate. Use sodium methoxide + tert-butyl bromide? Still elimination. Correct: sodium tert-butoxide + methyl halide (methyl cannot eliminate).",
        },
        {
          kind: "bullets",
          items: [
            "Also: dehydration of alcohols (excess ethanol, 413 K, H2SO4) for symmetric ethers.",
            "Cleavage with hot conc. HI: R–O–R′ → RI + R′OH, then the alcohol can also go to alkyl iodide. If one side is phenyl, you get phenol + alkyl iodide (C6H5–O does not break to iodobenzene easily).",
            "Anisole (methoxybenzene) + HI → phenol + CH3I.",
            "Ethers are common solvents (diethyl ether) — highly flammable.",
            "Anisole undergoes electrophilic substitution at o/p (–OCH3 is activating).",
          ],
        },
      ],
      exercises: [
        mcq(
          "u7-e-q1",
          "Williamson synthesis fails with a 3° alkyl halide because",
          ["SN2 is too fast", "elimination dominates", "ethers are acids", "Na is missing"],
          1,
          "Alkoxides are strong bases. 3° RX prefers E2.",
        ),
        tf(
          "u7-e-q2",
          "Anisole + HI gives iodobenzene and methanol.",
          false,
          "The methyl–oxygen bond breaks: phenol + iodomethane.",
        ),
        fill(
          "u7-e-q3",
          "The SN2 reaction of an alkoxide with an alkyl halide is _____ synthesis.",
          "Williamson",
          "The general laboratory method for ethers, especially unsymmetric ones.",
        ),
        match(
          "u7-e-q4",
          [
            { left: "Symmetric ether", right: "dehydrate 1° alcohol" },
            { left: "Unsymmetric ether", right: "Williamson" },
            { left: "Anisole + HI", right: "PhOH + CH3I" },
            { left: "3° RX + OR−", right: "alkene" },
          ],
          "Choose the alkyl halide carefully in Williamson questions.",
        ),
        tap(
          "u7-e-q5",
          "–OCH3 on benzene is",
          ["meta directing, deactivating", "ortho/para directing, activating", "meta directing, activating", "no effect"],
          1,
          "Like phenol, the lone pairs pump electron density into o/p positions.",
        ),
      ],
    },
  ],
};
