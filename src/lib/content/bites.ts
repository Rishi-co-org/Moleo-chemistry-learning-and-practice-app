export type BiteCategory =
  | "human-body"
  | "medicine"
  | "everyday"
  | "industry"
  | "environment";

export type ChemBite = {
  id: string;
  skillId: string;
  unitId: string;
  category: BiteCategory;
  title: string;
  hook: string;
  body: string;
};

export const BITES: ChemBite[] = [
  // Unit 1: Solutions
  {
    id: "bite-u1-types",
    skillId: "u1-types",
    unitId: "solutions",
    category: "everyday",
    title: "Brass, Air & Blood Are All Solutions",
    hook: "Why isn't a solution always a liquid?",
    body: "Air is a gas-in-gas solution, brass is solid copper dissolved in solid zinc, and dental amalgam is liquid mercury in silver. Whenever two components mix into a single uniform phase, you have a solution.",
  },
  {
    id: "bite-u1-conc",
    skillId: "u1-conc",
    unitId: "solutions",
    category: "medicine",
    title: "1 ppm Fluoride: Toothpaste vs. Poison",
    hook: "How much fluoride separates healthy enamel from toxicity?",
    body: "Drinking water at $1\\text{ ppm}$ $\\ce{F-}$ prevents tooth decay, $1.5\\text{ ppm}$ causes mottled teeth, and higher doses of $\\ce{NaF}$ act as rat poison. Concentration units decide whether a chemical heals or harms.",
  },
  {
    id: "bite-u1-solubility",
    skillId: "u1-solubility",
    unitId: "solutions",
    category: "human-body",
    title: "Scuba 'Bends' & Mountain Anoxia",
    hook: "Why do deep-sea divers use helium in their tanks?",
    body: "Under high pressure underwater, Henry's law ($p = K_H x$) forces more $\\ce{N2}$ into blood. Rising too fast drops $p$ and forms painful $\\ce{N2}$ bubbles (the bends), so tanks dilute air with less-soluble $\\ce{He}$.",
  },
  {
    id: "bite-u1-raoult",
    skillId: "u1-raoult",
    unitId: "solutions",
    category: "industry",
    title: "Fractional Distillation of Crude Oil",
    hook: "How do refineries turn black crude into petrol and jet fuel?",
    body: "Volatile fractions have higher $p^\\circ$, so by Raoult's law the vapour above a boiling mixture is always richer in the lower-boiling component. Distillation columns repeat this enrichment dozens of times.",
  },
  {
    id: "bite-u1-ideal",
    skillId: "u1-ideal",
    unitId: "solutions",
    category: "industry",
    title: "Why Ethanol Stops at 95.6% by Distillation",
    hook: "Why can't simple boiling give 100% pure ethanol?",
    body: "Ethanol + water shows positive deviation from Raoult's law and forms a minimum-boiling azeotrope at $95.6\\%$ ethanol. At that exact ratio, liquid and vapour have identical composition so boiling cannot separate them further.",
  },
  {
    id: "bite-u1-colligative",
    skillId: "u1-colligative",
    unitId: "solutions",
    category: "medicine",
    title: "Why IV Drips Are 0.9% Salt",
    hook: "What happens if hospital IV fluid were pure water?",
    body: "Normal saline ($0.9\\%$ w/v $\\ce{NaCl}$) is isotonic with blood plasma ($\\pi \\approx 7.6\\text{ atm}$). Pure water would rush into red blood cells by osmosis and burst them; salty hypertonic water would shrivel them.",
  },
  {
    id: "bite-u1-vant",
    skillId: "u1-vant",
    unitId: "solutions",
    category: "everyday",
    title: "Salting Icy Roads in Winter",
    hook: "Why does $\\ce{CaCl2}$ melt ice faster than table salt?",
    body: "Freezing-point depression scales with particle count $i$: $\\ce{NaCl}$ splits into $2$ ions ($i \\approx 2$), whereas $\\ce{CaCl2}$ splits into $3$ ions ($i \\approx 3$), dropping water's freezing point even further per mole.",
  },

  // Unit 2: Electrochemistry
  {
    id: "bite-u2-cells",
    skillId: "u2-cells",
    unitId: "electrochemistry",
    category: "human-body",
    title: "The Accidental Foil-on-Filling Zap",
    hook: "Why does biting aluminium foil hurt near a metal tooth filling?",
    body: "Saliva acts as an electrolyte between aluminium foil (low $E^\\circ$) and a silver/mercury dental filling (higher $E^\\circ$). Your mouth briefly becomes a miniature galvanic cell that zaps the tooth nerve.",
  },
  {
    id: "bite-u2-nernst",
    skillId: "u2-nernst",
    unitId: "electrochemistry",
    category: "human-body",
    title: "Your Neurons Run on the Nernst Equation",
    hook: "How does your brain fire an electrical signal without copper wires?",
    body: "Every nerve cell maintains different $\\ce{K+}$ and $\\ce{Na+}$ concentrations across its membrane. The resting potential ($\\approx -70\\text{ mV}$) comes straight from the Nernst equation balancing concentration vs. charge.",
  },
  {
    id: "bite-u2-conduct",
    skillId: "u2-conduct",
    unitId: "electrochemistry",
    category: "environment",
    title: "Checking Water Purity in Seconds",
    hook: "How do TDS meters measure drinking water quality instantly?",
    body: "Pure $\\ce{H2O}$ has tiny ionic conductivity $\\kappa$. Dissolved salts add mobile ions, raising $\\kappa$ proportionally — so pocket water testers simply measure electrical conductance between two tiny electrodes.",
  },
  {
    id: "bite-u2-electrolysis",
    skillId: "u2-electrolysis",
    unitId: "electrochemistry",
    category: "industry",
    title: "Why Aluminium Used to Cost More Than Gold",
    hook: "How did electrolysis turn a luxury metal into soda cans?",
    body: "Napoleon III served VIP guests on aluminium plates while others got gold. Once the Hall–Héroult electrolytic process refined molten $\\ce{Al2O3}$ using Faraday's laws ($Q = nF$), aluminium became everyday metal.",
  },
  {
    id: "bite-u2-batteries",
    skillId: "u2-batteries",
    unitId: "electrochemistry",
    category: "industry",
    title: "Apollo Fuel Cells Made Electricity & Drinking Water",
    hook: "How did astronauts get water in orbit without carrying tanks of it?",
    body: "Apollo spacecraft ran $\\ce{H2-O2}$ fuel cells: $\\ce{2H2 + O2 -> 2H2O}$. The electrochemical reaction powered onboard electronics while its pure $\\ce{H2O}$ exhaust became the crew's drinking water.",
  },

  // Unit 3: Chemical Kinetics
  {
    id: "bite-u3-rate",
    skillId: "u3-rate",
    unitId: "kinetics",
    category: "everyday",
    title: "Glow Sticks Fade Slow in the Freezer",
    hook: "Why can you 'pause' a glow stick overnight in your freezer?",
    body: "Chemiluminescence rate drops steeply as temperature falls. Chilling a snapped glow stick slows the dye-oxidation rate so it glows dimmer but lasts until the next evening.",
  },
  {
    id: "bite-u3-order",
    skillId: "u3-order",
    unitId: "kinetics",
    category: "human-body",
    title: "Alcohol Metabolism Is Zero-Order",
    hook: "Why does your body clear alcohol at a steady hourly rate?",
    body: "Once liver alcohol dehydrogenase enzymes are saturated, adding more ethanol doesn't speed up clearance — just like $\\ce{HI}$ on saturated gold, the reaction runs at constant zero-order rate.",
  },
  {
    id: "bite-u3-integrated",
    skillId: "u3-integrated",
    unitId: "kinetics",
    category: "environment",
    title: "Carbon-14 Dating Ancient Artifacts",
    hook: "How do archaeologists date wood or bones thousands of years old?",
    body: "Radioactive decay of $\\ce{^{14}C}$ is strictly first-order with a constant half-life $t_{1/2} = 5730\\text{ years}$, independent of starting mass — letting scientists solve age directly from $k = \\frac{2.303}{t}\\log\\frac{N_0}{N}$.",
  },
  {
    id: "bite-u3-arrhenius",
    skillId: "u3-arrhenius",
    unitId: "kinetics",
    category: "environment",
    title: "Catalytic Converters in Car Exhausts",
    hook: "How do cars clean poisonous $\\ce{CO}$ in milliseconds?",
    body: "A honeycomb coated with $\\ce{Pt}$, $\\ce{Pd}$, and $\\ce{Rh}$ provides an alternate reaction path with much lower $E_a$, rapidly oxidising $\\ce{CO}$ to $\\ce{CO2}$ without changing $\\Delta G$.",
  },

  // Unit 4: d- and f-Block
  {
    id: "bite-u4-tm",
    skillId: "u4-tm",
    unitId: "dfblock",
    category: "human-body",
    title: "Iron, Zinc & Copper in Your Bloodstream",
    hook: "Why do transition metals power almost every enzyme?",
    body: "Variable oxidation states let $\\ce{Fe^{2+}/Fe^{3+}}$ in haemoglobin and cytochromes shuttle electrons cleanly, while $d^{10}$ $\\ce{Zn^{2+}}$ stabilises protein folds without redox side-reactions.",
  },
  {
    id: "bite-u4-props",
    skillId: "u4-props",
    unitId: "dfblock",
    category: "everyday",
    title: "Why Rubies Are Red & Emeralds Are Green",
    hook: "What gives gemstones their vivid colours?",
    body: "Pure $\\ce{Al2O3}$ is colourless, but trace $\\ce{Cr^{3+}}$ ($d^3$) ions inside the crystal absorb green-violet light via $d\\text{–}d$ transitions, making rubies glow deep red.",
  },
  {
    id: "bite-u4-kmno4",
    skillId: "u4-kmno4",
    unitId: "dfblock",
    category: "medicine",
    title: "Potassium Permanganate as a Field Antiseptic",
    hook: "Why does dilute $\\ce{KMnO4}$ disinfect wounds and well water?",
    body: "The intense purple $\\ce{MnO4-}$ ion is a powerful oxidant that breaks bacterial cell membranes and oxidises organic contaminants into harmless brown $\\ce{MnO2}$.",
  },
  {
    id: "bite-u4-lanth",
    skillId: "u4-lanth",
    unitId: "dfblock",
    category: "industry",
    title: "Rare-Earth Magnets in Headphones & EVs",
    hook: "Why are phone speakers tiny yet loud?",
    body: "Neodymium ($\ce{Nd}$, $4f$) magnets pack extreme unpaired-$f$-electron magnetism into millimetres, powering smartphone vibration motors, earbuds, and electric-vehicle drivetrains.",
  },

  // Unit 5: Coordination Compounds
  {
    id: "bite-u5-werner",
    skillId: "u5-werner",
    unitId: "coordination",
    category: "human-body",
    title: "Chlorophyll & Haemoglobin Are Coordination Complexes",
    hook: "What connects green leaves to red blood?",
    body: "Both use a porphyrin ring acting as a tetradentate ligand: chlorophyll coordinates $\\ce{Mg^{2+}}$ to capture sunlight, while haemoglobin coordinates $\\ce{Fe^{2+}}$ to carry $\\ce{O2}$.",
  },
  {
    id: "bite-u5-names",
    skillId: "u5-names",
    unitId: "coordination",
    category: "medicine",
    title: "EDTA Chelation Saves Lead-Poisoning Patients",
    hook: "How do doctors pull toxic heavy metals out of blood?",
    body: "Hexadentate $\\text{EDTA}^{4-}$ wraps around $\\ce{Pb^{2+}}$ like a six-clawed crab (chelate effect), forming a water-soluble complex the kidneys flush out safely.",
  },
  {
    id: "bite-u5-isomers",
    skillId: "u5-isomers",
    unitId: "coordination",
    category: "medicine",
    title: "Cisplatin Cures Cancer; Transplatin Doesn't",
    hook: "Why does swapping two ligands turn a drug useless?",
    body: "Only *cis*-$\\ce{[Pt(NH3)2Cl2]}$ has adjacent $\\ce{Cl-}$ ligands spaced to cross-link neighbouring guanine bases on cancer DNA, halting tumour division. *Trans* geometry cannot bridge them.",
  },
  {
    id: "bite-u5-cft",
    skillId: "u5-cft",
    unitId: "coordination",
    category: "human-body",
    title: "Why Carbon Monoxide Starves Blood of Oxygen",
    hook: "How does ligand field strength explain $\\ce{CO}$ poisoning?",
    body: "$\\ce{CO}$ sits at the very top of the spectrochemical series (huge $\\Delta_o$), binding haemoglobin's $\\ce{Fe^{2+}}$ over $200\\times$ tighter than $\\ce{O2}$ and locking oxygen out.",
  },

  // Unit 6: Haloalkanes & Haloarenes
  {
    id: "bite-u6-cx",
    skillId: "u6-cx",
    unitId: "haloalkanes",
    category: "medicine",
    title: "Thyroxine Needs Iodine on a Benzene Ring",
    hook: "Why is table salt iodised across India?",
    body: "Thyroxine, the thyroid hormone controlling metabolism, is an iodinated aryl compound. Without dietary $\\ce{I-}$, the thyroid swells into a goitre.",
  },
  {
    id: "bite-u6-sn",
    skillId: "u6-sn",
    unitId: "haloalkanes",
    category: "medicine",
    title: "Why Handedness ($\text{S}_\text{N}2$ Inversion) Matters in Drugs",
    hook: "Can mirror-image molecules taste or heal differently?",
    body: "Biological receptors are chiral. Because $\\text{S}_\\text{N}2$ flips 3D configuration like an inverted umbrella while $\\text{S}_\\text{N}1$ scrambles it, chemists control mechanism carefully when building medicines.",
  },
  {
    id: "bite-u6-poly",
    skillId: "u6-poly",
    unitId: "haloalkanes",
    category: "environment",
    title: "Why Dark Brown Bottles Store Chloroform",
    hook: "Why did old anaesthetic $\\ce{CHCl3}$ have to be kept away from light?",
    body: "Air + sunlight oxidise $\\ce{CHCl3}$ into deadly phosgene gas ($\\ce{COCl2}$). Meanwhile, chlorine radicals from Freons ($\ce{CF2Cl2}$) triggered the Antarctic ozone hole.",
  },

  // Unit 7: Alcohols, Phenols & Ethers
  {
    id: "bite-u7-class",
    skillId: "u7-class",
    unitId: "alcohols",
    category: "medicine",
    title: "From Willow Bark Phenols to Aspirin",
    hook: "How did a phenol derivative become the world's most famous pill?",
    body: "Willow bark's salicylic acid contains an acidic phenolic $-\\text{OH}$ that irritated stomachs. Acetylating that $-\\text{OH}$ group created gentler aspirin.",
  },
  {
    id: "bite-u7-rxn",
    skillId: "u7-rxn",
    unitId: "alcohols",
    category: "everyday",
    title: "Dettol's Active Ingredient Is a Chlorinated Phenol",
    hook: "What gives antiseptic liquids their hospital smell?",
    body: "Chloroxylenol is a substituted phenol whose weakly acidic $-\\text{OH}$ disrupts bacterial proteins — a direct descendant of Lister's carbolic acid (phenol) spray.",
  },
  {
    id: "bite-u7-ethers",
    skillId: "u7-ethers",
    unitId: "alcohols",
    category: "medicine",
    title: "Diethyl Ether Launched Painless Surgery",
    hook: "Why did 1846 surgeons celebrate a sweet-smelling ether?",
    body: "Low-polarity $\\ce{C2H5-O-C2H5}$ evaporates quickly and crosses fatty nerve membranes effortlessly, becoming the first widely used general anaesthetic.",
  },

  // Unit 8: Aldehydes, Ketones & Carboxylic Acids
  {
    id: "bite-u8-carbonyl",
    skillId: "u8-carbonyl",
    unitId: "carbonyl",
    category: "everyday",
    title: "Vanilla, Cinnamon & Almonds Are Carbonyls",
    hook: "What makes vanilla and cinnamon smell unmistakable?",
    body: "Vanillin, cinnamaldehyde, and benzaldehyde all owe their signature aromas to the polar $\\ce{C=O}$ aldehyde group conjugated to a benzene ring.",
  },
  {
    id: "bite-u8-add",
    skillId: "u8-add",
    unitId: "carbonyl",
    category: "everyday",
    title: "Silver Mirrors & Breathalyser Tests",
    hook: "How does Tollens' reagent make real mirrors?",
    body: "Mildly oxidising an aldehyde with $\\ce{[Ag(NH3)2]+}$ reduces $\\ce{Ag+}$ straight to shiny metallic silver on glass — the same redox chemistry behind classic mirror-making.",
  },
  {
    id: "bite-u8-acids",
    skillId: "u8-acids",
    unitId: "carbonyl",
    category: "human-body",
    title: "Ant Bites, Vinegar & Sore Muscles",
    hook: "Why do red ant stings burn immediately?",
    body: "Ants inject formic acid ($\\ce{HCOOH}$), vinegar is dilute acetic acid ($\\ce{CH3COOH}$), and sprinting builds up lactic acid — all sharing the $-\\text{COOH}$ group.",
  },

  // Unit 9: Amines
  {
    id: "bite-u9-basic",
    skillId: "u9-basic",
    unitId: "amines",
    category: "human-body",
    title: "Mood, Focus & Adrenaline Are Amines",
    hook: "Why does a tiny molecule regulate mood and heart rate?",
    body: "Neurotransmitters like dopamine, serotonin, and adrenaline (epinephrine) are amines. Their nitrogen lone pair lets them hydrogen-bond with brain receptors to regulate mood, focus, motor skills, and heart rate.",
  },
  {
    id: "bite-u9-prep",
    skillId: "u9-prep",
    unitId: "amines",
    category: "everyday",
    title: "Why Lemon Juice Removes Fishy Odours",
    hook: "How does simple acid-base chemistry fix kitchen smells?",
    body: "Fishy smells come from volatile amines like trimethylamine. Squeezing acidic lemon juice protonates the amine into a non-volatile, odourless ammonium salt.",
  },
  {
    id: "bite-u9-diazo",
    skillId: "u9-diazo",
    unitId: "amines",
    category: "industry",
    title: "Azo Coupling Paints Clothes & Food Indicators",
    hook: "Where do bright orange and yellow textile dyes come from?",
    body: "Coupling ice-cold diazonium salts ($\ce{ArN2+Cl-}$) with phenols or anilines creates an extended $\\ce{-N=N-}$ conjugated system that absorbs visible light as vivid azo dyes.",
  },

  // Unit 10: Biomolecules
  {
    id: "bite-u10-carbs",
    skillId: "u10-carbs",
    unitId: "biomolecules",
    category: "human-body",
    title: "Why Humans Digest Starch but Not Wood",
    hook: "Both starch and cellulose are pure glucose — why can't we eat grass?",
    body: "Starch uses $\\alpha$-glycosidic links that human amylase enzymes snip into fuel; cellulose uses $\\beta$-links forming rigid chains that pass through as dietary fibre.",
  },
  {
    id: "bite-u10-prot",
    skillId: "u10-prot",
    unitId: "biomolecules",
    category: "everyday",
    title: "Why Egg Whites Turn Solid When Fried",
    hook: "What actually happens inside a boiling egg?",
    body: "Heat disrupts weak hydrogen bonds and disulfide links, denaturing coiled $3^\\circ$ albumin proteins into tangled $1^\\circ$ chains that lock water into an opaque solid gel.",
  },
  {
    id: "bite-u10-dna",
    skillId: "u10-dna",
    unitId: "biomolecules",
    category: "human-body",
    title: "Two vs. Three H-Bonds Guard Your Genome",
    hook: "Why does DNA unzip cleanly when copying cells?",
    body: "A–T pairs share $2$ hydrogen bonds while G–C pairs share $3$. Hydrogen bonds are strong enough to stabilise $3$ billion base pairs, yet weak enough for enzymes to unzip and copy.",
  },
];

const biteBySkill = new Map<string, ChemBite>();
for (const b of BITES) biteBySkill.set(b.skillId, b);

export function getBiteForSkill(skillId: string): ChemBite | undefined {
  return biteBySkill.get(skillId);
}

export function getDailyBite(dateKey: string): ChemBite {
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return BITES[hash % BITES.length]!;
}
