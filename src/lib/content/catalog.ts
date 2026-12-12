export type SkillMeta = {
  id: string;
  title: string;
  subtitle: string;
};

export type UnitMeta = {
  id: string;
  number: number;
  title: string;
  blurb: string;
  color: string;
  examFlags: [string, string, string];
  examFlagSkills: [string, string, string];
  skills: SkillMeta[];
};

export const CATALOG: UnitMeta[] = [
  {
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
    examFlagSkills: ["u1-solubility", "u1-colligative", "u1-vant"],
    skills: [
      { id: "u1-types", title: "Types of solutions", subtitle: "What a solution actually is" },
      { id: "u1-conc", title: "Concentration", subtitle: "Seven ways to say how much" },
      { id: "u1-solubility", title: "Solubility & Henry", subtitle: "Like dissolves like, plus gases" },
      { id: "u1-raoult", title: "Raoult's law", subtitle: "Vapour pressure of mixtures" },
      { id: "u1-ideal", title: "Ideal vs non-ideal", subtitle: "Deviations and azeotropes" },
      { id: "u1-colligative", title: "Colligative properties", subtitle: "Four properties, one idea" },
      { id: "u1-vant", title: "Abnormal molar mass", subtitle: "The van't Hoff factor i" },
    ],
  },
  {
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
    examFlagSkills: ["u2-nernst", "u2-conduct", "u2-batteries"],
    skills: [
      { id: "u2-cells", title: "Galvanic cells", subtitle: "Turning chemistry into current" },
      { id: "u2-nernst", title: "Nernst & ΔG", subtitle: "The equation that wins numericals" },
      { id: "u2-conduct", title: "Conductivity", subtitle: "κ, Λm and Kohlrausch" },
      { id: "u2-electrolysis", title: "Electrolysis & Faraday", subtitle: "How much metal plates out" },
      { id: "u2-batteries", title: "Batteries & rust", subtitle: "Dry cells, fuel cells, corrosion" },
    ],
  },
  {
    id: "kinetics",
    number: 3,
    title: "Chemical Kinetics",
    blurb: "How fast, what order, and why collisions matter",
    color: "unit-3",
    examFlags: [
      "Order vs molecularity, and integrated laws for zero and first order (t1/2)",
      "First-order: k = 2.303/t log([A]0/[A]) and t1/2 = 0.693/k",
      "Arrhenius equation and the effect of temperature / catalyst on Ea",
    ],
    examFlagSkills: ["u3-order", "u3-integrated", "u3-arrhenius"],
    skills: [
      { id: "u3-rate", title: "Rate of reaction", subtitle: "Average vs instantaneous" },
      { id: "u3-order", title: "Rate law & order", subtitle: "k, order, molecularity" },
      { id: "u3-integrated", title: "Integrated rate laws", subtitle: "Zero and first order, half-life" },
      { id: "u3-arrhenius", title: "Arrhenius & collisions", subtitle: "Why heat (and catalysts) work" },
    ],
  },
  {
    id: "dfblock",
    number: 4,
    title: "The d- and f-Block",
    blurb: "Transition metals, KMnO4, lanthanoids",
    color: "unit-4",
    examFlags: [
      "General properties of transition metals (variable OS, colour, catalytic, magnetic)",
      "Lanthanoid contraction and its consequences",
      "Preparation/oxidising action of KMnO4 and K2Cr2O7 in acid",
    ],
    examFlagSkills: ["u4-props", "u4-lanth", "u4-kmno4"],
    skills: [
      { id: "u4-tm", title: "Transition metals", subtitle: "Why they are special" },
      { id: "u4-props", title: "Colour, magnets, catalysts", subtitle: "The exam list of properties" },
      { id: "u4-kmno4", title: "K2Cr2O7 & KMnO4", subtitle: "Two orange/purple workhorses" },
      { id: "u4-lanth", title: "Lanthanoids & actinoids", subtitle: "The inner transition story" },
    ],
  },
  {
    id: "coordination",
    number: 5,
    title: "Coordination Compounds",
    blurb: "Werner, names, isomers, VBT and CFT",
    color: "unit-5",
    examFlags: [
      "IUPAC naming of mononuclear complexes (and writing formulas from names)",
      "Ionisation, hydrate, linkage, coordination and optical isomerism",
      "CFT: d-orbital splitting in octahedral fields, Δo vs P, high/low spin, colour",
    ],
    examFlagSkills: ["u5-names", "u5-isomers", "u5-cft"],
    skills: [
      { id: "u5-werner", title: "Werner & vocabulary", subtitle: "Primary vs secondary valence" },
      { id: "u5-names", title: "Nomenclature", subtitle: "How to name a complex" },
      { id: "u5-isomers", title: "Isomerism", subtitle: "Same formula, different arrangement" },
      { id: "u5-cft", title: "VBT & CFT", subtitle: "How the bonds work" },
    ],
  },
  {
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
    examFlagSkills: ["u6-sn", "u6-sn", "u6-poly"],
    skills: [
      { id: "u6-cx", title: "C–X bond & names", subtitle: "Classification and polarity" },
      { id: "u6-sn", title: "SN1 vs SN2", subtitle: "The biggest organic comparison" },
      { id: "u6-poly", title: "Polyhalogen compounds", subtitle: "Useful and dangerous" },
    ],
  },
  {
    id: "alcohols",
    number: 7,
    title: "Alcohols, Phenols & Ethers",
    blurb: "Acidity, tests, Williamson",
    color: "unit-7",
    examFlags: [
      "Why phenol is more acidic than alcohol (and effect of –NO2 / –CH3 on phenol)",
      "Distinction tests: Lucas, iodoform, and phenol (FeCl3, Br2 water, NaHCO3 vs carboxylic acid)",
      "Williamson ether synthesis — and why it fails for 3° alkyl halides",
    ],
    examFlagSkills: ["u7-class", "u7-rxn", "u7-ethers"],
    skills: [
      { id: "u7-class", title: "Structure & acidity", subtitle: "Alcohol vs phenol" },
      { id: "u7-rxn", title: "Alcohols & phenols", subtitle: "Making them and testing them" },
      { id: "u7-ethers", title: "Ethers", subtitle: "Williamson and cleavage" },
    ],
  },
  {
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
    examFlagSkills: ["u8-add", "u8-add", "u8-acids"],
    skills: [
      { id: "u8-carbonyl", title: "The carbonyl group", subtitle: "Names, structure, preparation" },
      { id: "u8-add", title: "Nucleophilic addition", subtitle: "Aldol, Cannizzaro, tests" },
      { id: "u8-acids", title: "Carboxylic acids", subtitle: "Acidity and derivatives" },
    ],
  },
  {
    id: "amines",
    number: 9,
    title: "Amines",
    blurb: "Basicity, Hinsberg, diazonium",
    color: "unit-9",
    examFlags: [
      "Basicity order in gas phase vs aqueous solution (anilines vs aliphatic)",
      "Hinsberg test to distinguish 1°, 2°, 3° amines",
      "Aromatic diazonium salts: Sandmeyer, Gattermann, azo coupling — the gateway to aryl compounds",
    ],
    examFlagSkills: ["u9-basic", "u9-prep", "u9-diazo"],
    skills: [
      { id: "u9-basic", title: "Structure & basicity", subtitle: "Why aniline is a weaker base" },
      { id: "u9-prep", title: "Making & testing amines", subtitle: "Hoffmann, Gabriel, Hinsberg" },
      { id: "u9-diazo", title: "Diazonium salts", subtitle: "The aromatic shortcut" },
    ],
  },
  {
    id: "biomolecules",
    number: 10,
    title: "Biomolecules",
    blurb: "Sugars, proteins, vitamins, DNA",
    color: "unit-10",
    examFlags: [
      "Reducing vs non-reducing sugars; invert sugar; glycogen / starch / cellulose",
      "Amino acids, peptide bond, and protein structure (1° 2° 3° 4°) plus denaturation",
      "DNA vs RNA (sugar, bases, strands, function) and vitamin deficiency diseases",
    ],
    examFlagSkills: ["u10-carbs", "u10-prot", "u10-dna"],
    skills: [
      { id: "u10-carbs", title: "Carbohydrates", subtitle: "Sugars that do chemistry" },
      { id: "u10-prot", title: "Proteins & enzymes", subtitle: "Amino acids to folded chains" },
      { id: "u10-dna", title: "Vitamins & nucleic acids", subtitle: "Deficiencies, DNA vs RNA" },
    ],
  },
];

const skillIndex = new Map<string, { skill: SkillMeta; unit: UnitMeta }>();
for (const unit of CATALOG) {
  for (const skill of unit.skills) skillIndex.set(skill.id, { skill, unit });
}

export function catalogSkill(id: string) {
  return skillIndex.get(id);
}

export function catalogUnit(id: string) {
  return CATALOG.find((u) => u.id === id);
}

export const SKILL_COUNT = CATALOG.reduce((n, u) => n + u.skills.length, 0);

export const LESSON_LEN = 10;
export const DRILL_LEN = 12;
