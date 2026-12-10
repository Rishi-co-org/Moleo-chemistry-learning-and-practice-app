import type { ChemUnit } from "./types";
import { fill, match, mcq, tap, tf } from "./helpers";

export const unit8: ChemUnit = {
  id: "carbonyl",
  number: 8,
  title: "Aldehydes, Ketones & Acids",
  blurb: "The carbonyl group, aldol, Cannizzaro, acidity",
  color: "unit-8",
  examFlags: [
    "Nucleophilic addition: aldol (has α-H) vs Cannizzaro (no α-H) — when each happens",
    "Distinction tests: Tollens, Fehling, iodoform, 2,4-DNP",
    "Acidity of carboxylic acids and the effect of substituents (I, Cl, NO2, alkyl)",
  ],
  skills: [
    {
      id: "u8-carbonyl",
      title: "The carbonyl group",
      subtitle: "Names, structure, preparation",
      notes: [
        {
          kind: "qa",
          q: "Aldehyde vs ketone vs acid?",
          a: "Aldehyde: RCHO (carbonyl attached to H and R). Ketone: RCOR′. Carboxylic acid: RCOOH (carbonyl attached to OH).",
        },
        {
          kind: "bullets",
          items: [
            "Carbon of C=O is sp2, planar, electrophilic. Oxygen is nucleophilic / basic.",
            "IUPAC: aldehydes -al, ketones -one, acids -oic acid. Benzaldehyde, acetophenone, benzoic acid keep common names too.",
            "Polar C=O → higher b.p. than hydrocarbons, but no H-bond between aldehyde/ketone molecules so they boil lower than alcohols of similar mass. Acids dimerise by two H-bonds and boil even higher.",
          ],
        },
        {
          kind: "h",
          text: "Preparation",
        },
        {
          kind: "bullets",
          items: [
            "1° alcohol + PCC → aldehyde. 2° alcohol + PCC / K2Cr2O7 → ketone.",
            "Ozonolysis of alkenes. Hydration of alkynes (Hg2+/H+): ethyne → acetaldehyde; other alkynes → ketones.",
            "Rosenmund: acid chloride + H2 / Pd–BaSO4 → aldehyde (poisoned catalyst stops at RCHO).",
            "Stephen: RCN + SnCl2/HCl then H3O+ → aldehyde.",
            "Etard: toluene + CrO2Cl2 → benzaldehyde.",
            "Gatterman–Koch: benzene + CO + HCl / AlCl3, CuCl → benzaldehyde.",
            "Friedel–Crafts acylation → aromatic ketones.",
            "From carboxylic acids: (RCOO)2Ca heat → ketone; HCOOH + RCOOH → aldehyde.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u8-c-q1",
          "Rosenmund reduction of an acid chloride gives",
          ["alcohol", "alkane", "aldehyde", "acid"],
          2,
          "Pd/BaSO4 is poisoned so it stops at RCHO instead of going to RCH2OH.",
        ),
        tf(
          "u8-c-q2",
          "Aldehydes have higher boiling points than alcohols of similar molecular mass.",
          false,
          "Alcohols hydrogen-bond. Aldehydes do not (no H on oxygen).",
        ),
        tap(
          "u8-c-q3",
          "PCC on ethanol gives",
          ["ethanoic acid", "ethene", "ethanal", "ethoxyethane"],
          2,
          "PCC stops at the aldehyde. Strong aqueous oxidants would give acetic acid.",
        ),
        match(
          "u8-c-q4",
          [
            { left: "Rosenmund", right: "RCOCl → RCHO" },
            { left: "Etard", right: "toluene → PhCHO" },
            { left: "Stephen", right: "RCN → RCHO" },
            { left: "Friedel–Crafts acylation", right: "ArCOR" },
          ],
          "Four named preparations. Write reagents beside each.",
        ),
        fill(
          "u8-c-q5",
          "The carbon of a carbonyl group is _____ hybridised.",
          "sp2",
          "Planar, 120°. That open face is why nucleophiles can add.",
          ["sp^2", "sp2"],
        ),
      ],
    },
    {
      id: "u8-add",
      title: "Nucleophilic addition",
      subtitle: "Aldol, Cannizzaro, tests",
      notes: [
        {
          kind: "p",
          text: "The signature reaction of aldehydes and ketones is nucleophilic addition to C=O. Aldehydes are more reactive than ketones (less crowding, less electron-donating alkyl).",
        },
        {
          kind: "table",
          headers: ["Reagent", "Product"],
          rows: [
            ["HCN", "cyanohydrin"],
            ["NaHSO3", "bisulphite addition compound (useful to purify)"],
            ["RMgX then H3O+", "alcohol (1°/2°/3° as before)"],
            ["alcohol / dry HCl", "acetal (aldehyde) or ketal"],
            ["NH2OH, NH2NH2, PhNHNH2, 2,4-DNP", "oxime, hydrazone, phenylhydrazone, DNP (orange/yellow ppt — test)"],
            ["NH3 / derivatives (Schiff, etc.)", "imines / addition–elimination"],
          ],
        },
        {
          kind: "h",
          text: "Reduction and oxidation",
        },
        {
          kind: "bullets",
          items: [
            "Clemmensen (Zn–Hg / conc. HCl) or Wolff–Kishner (NH2NH2 / KOH, heat) → CH2 (carbonyl to methylene).",
            "Tollens: [Ag(NH3)2]+ → silver mirror. Aldehydes yes, ketones no (except α-hydroxy ketones).",
            "Fehling (aliphatic aldehydes): red Cu2O ppt. Benzaldehyde does not do Fehling.",
            "Aldehydes oxidise easily to acids. Ketones resist mild oxidation.",
          ],
        },
        {
          kind: "compare",
          title: "The two big named reactions",
          left: {
            title: "Aldol condensation",
            items: [
              "Needs an α-hydrogen",
              "Dilute NaOH / Ba(OH)2",
              "β-hydroxy aldehyde/ketone, then often dehydrates to α,β-unsaturated carbonyl",
              "Ethanal, propanone — yes",
            ],
          },
          right: {
            title: "Cannizzaro",
            items: [
              "No α-hydrogen",
              "Conc. NaOH",
              "One molecule oxidised to salt of acid, one reduced to alcohol",
              "HCHO, PhCHO — yes",
            ],
          },
        },
        {
          kind: "bullets",
          items: [
            "Iodoform: CH3CHO, CH3COR (methyl ketones) and alcohols that oxidise to them.",
            "Crossed aldol is messy unless one partner has no α-H (formaldehyde, benzaldehyde).",
          ],
        },
      ],
      exercises: [
        mcq(
          "u8-a-q1",
          "Cannizzaro reaction is given by",
          ["acetaldehyde", "acetone", "benzaldehyde", "butan-2-one"],
          2,
          "No α-hydrogen. HCHO and PhCHO are the usual examples.",
        ),
        tf(
          "u8-a-q2",
          "Ketones generally give a silver mirror with Tollens' reagent.",
          false,
          "Tollens is the aldehyde test. Ketones do not (ordinary ones).",
        ),
        tap(
          "u8-a-q3",
          "2,4-DNP test is for",
          ["only acids", "aldehydes and ketones", "only alcohols", "only phenols"],
          1,
          "Orange/yellow ppt of 2,4-dinitrophenylhydrazone. Does not tell aldehyde from ketone.",
        ),
        match(
          "u8-a-q4",
          [
            { left: "Tollens", right: "silver mirror" },
            { left: "Fehling", right: "red Cu2O" },
            { left: "Aldol", right: "needs α-H" },
            { left: "Clemmensen", right: "C=O → CH2" },
          ],
          "Write the observation AND the functional group it proves.",
        ),
        fill(
          "u8-a-q5",
          "Aldehydes are generally _____ reactive than ketones toward nucleophiles.",
          "more",
          "Less steric hindrance and the extra alkyl on a ketone donates electrons, softening the C=O.",
        ),
        mcq(
          "u8-a-q6",
          "Benzaldehyde does not reduce Fehling's solution but does reduce Tollens. This is typical of",
          ["aliphatic aldehydes", "aromatic aldehydes", "ketones", "acids"],
          1,
          "A standard distinction: aromatic aldehydes — Tollens yes, Fehling no.",
        ),
      ],
    },
    {
      id: "u8-acids",
      title: "Carboxylic acids",
      subtitle: "Acidity and derivatives",
      notes: [
        {
          kind: "p",
          text: "Carboxylic acids are stronger acids than phenols because the carboxylate anion is resonance-stabilised over two equivalent oxygens.",
        },
        {
          kind: "bullets",
          items: [
            "Electron-withdrawing groups increase acidity (Cl, F, NO2). Closer and more of them = stronger. Cl3CCOOH >> ClCH2COOH > CH3COOH.",
            "Alkyl groups decrease acidity slightly (inductive donation). HCOOH is stronger than CH3COOH.",
            "Benzoic acid is a bit stronger than acetic. o-substituted benzoic acids are often stronger (ortho effect).",
          ],
        },
        {
          kind: "h",
          text: "Preparation",
        },
        {
          kind: "bullets",
          items: [
            "Oxidation of 1° alcohols / aldehydes / alkyl benzenes (side chain → COOH, KMnO4).",
            "RMgX + CO2 then H3O+.",
            "Hydrolysis of nitriles, esters, amides, acid chlorides.",
          ],
        },
        {
          kind: "h",
          text: "Reactions",
        },
        {
          kind: "bullets",
          items: [
            "NaHCO3 test: acids give CO2 briskly. Phenol does not (too weak). This separates them.",
            "With alcohols / H+ → esters (Fischer). With PCl5 / SOCl2 → acid chlorides. With NH3 heat → amides.",
            "HVZ: α-halogenation of aliphatic acids with Cl2/P.",
            "Decarboxylation: sodium salt + soda lime → RH. Kolbe electrolysis of RCOONa → R–R.",
            "Reduction with LiAlH4 → 1° alcohol.",
          ],
        },
      ],
      exercises: [
        mcq(
          "u8-ac-q1",
          "The strongest acid is",
          ["CH3COOH", "ClCH2COOH", "Cl2CHCOOH", "Cl3CCOOH"],
          3,
          "Three chlorines pull hardest on the O–H electron pair.",
        ),
        tf(
          "u8-ac-q2",
          "Phenol gives brisk effervescence with NaHCO3.",
          false,
          "Only carboxylic acids (stronger than H2CO3) do. Phenol is weaker than carbonic acid.",
        ),
        fill(
          "u8-ac-q3",
          "RMgX + CO2 followed by dilute acid gives a _____.",
          "carboxylic acid",
          "Grignard plus carbon dioxide is a one-carbon homologation to RCOOH.",
          ["carboxylic acid", "acid", "RCOOH"],
        ),
        match(
          "u8-ac-q4",
          [
            { left: "NaHCO3 test", right: "CO2 from acids only" },
            { left: "HVZ", right: "α-halogenation" },
            { left: "Soda lime", right: "decarboxylation" },
            { left: "LiAlH4 on RCOOH", right: "RCH2OH" },
          ],
          "Tests plus one named halogenation plus reduction.",
        ),
        tap(
          "u8-ac-q5",
          "Formic acid is stronger than acetic acid because the methyl group is",
          ["electron withdrawing", "electron donating", "a leaving group", "conjugated"],
          1,
          "+I of CH3 makes acetate less stable than formate, so acetic is weaker.",
        ),
      ],
    },
  ],
};
