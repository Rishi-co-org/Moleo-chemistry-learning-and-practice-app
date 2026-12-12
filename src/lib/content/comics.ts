export type ComicProp =
  | "flask"
  | "soda"
  | "battery"
  | "catalyst"
  | "crystal"
  | "mirror"
  | "phenol"
  | "carbonyl"
  | "brain"
  | "dna";

export type ComicPanel = {
  caption?: string;
  face: "idle" | "cheer" | "sad" | "think" | "wow";
  prop: ComicProp;
  dialogue: string;
  sfx?: string;
  tone: "sky" | "duo" | "gold" | "heart" | "canvas";
};

export type ComicStrip = {
  id: string;
  unitId: string;
  skillId: string;
  title: string;
  panels: [ComicPanel, ComicPanel, ComicPanel];
};

export const COMICS: ComicStrip[] = [
  {
    id: "comic-u1-types",
    unitId: "solutions",
    skillId: "u1-types",
    title: "Wait — Brass Is a Solution?!",
    panels: [
      {
        tone: "sky",
        face: "think",
        prop: "flask",
        dialogue: "Solutions are only liquids in lab flasks... right?",
        caption: "Moli inspects a brass key.",
      },
      {
        tone: "gold",
        face: "wow",
        prop: "soda",
        sfx: "WHOA!",
        dialogue: "Nope! Air is gas-in-gas, soda is gas-in-liquid, and brass is solid $\\ce{Cu}$ in $\\ce{Zn}$!",
        caption: "Any single uniform phase counts.",
      },
      {
        tone: "duo",
        face: "cheer",
        prop: "flask",
        dialogue: "The major component is the solvent — it picks the final state!",
        caption: "Ready for Question 1!",
      },
    ],
  },
  {
    id: "comic-u2-cells",
    unitId: "electrochemistry",
    skillId: "u2-cells",
    title: "The Electron Tug-of-War",
    panels: [
      {
        tone: "sky",
        face: "think",
        prop: "battery",
        dialogue: "$\\ce{Zn}$ wants to give up electrons, and $\\ce{Cu^2+}$ really wants to grab them!",
        caption: "Two half-cells, separated.",
      },
      {
        tone: "gold",
        face: "wow",
        prop: "battery",
        sfx: "ZAP!",
        dialogue: "Connect a wire + salt bridge, and electrons flow Anode → Cathode ($+1.10\\text{ V}$)!",
        caption: "Chemical energy becomes current.",
      },
      {
        tone: "duo",
        face: "cheer",
        prop: "battery",
        dialogue: "Remember: **LOAN** — Left, Oxidation, Anode, Negative!",
      },
    ],
  },
  {
    id: "comic-u3-arrhenius",
    unitId: "kinetics",
    skillId: "u3-arrhenius",
    title: "The Mountain Shortcut",
    panels: [
      {
        tone: "heart",
        face: "sad",
        prop: "catalyst",
        dialogue: "Ugh, this activation barrier $E_a$ is too tall — molecules keep bouncing back!",
        caption: "Uncatalysed path.",
      },
      {
        tone: "sky",
        face: "wow",
        prop: "catalyst",
        sfx: "ZOOM!",
        dialogue: "A catalyst carves a tunnel at lower $E_a$ without touching $\\Delta G$!",
        caption: "Same start, same finish.",
      },
      {
        tone: "duo",
        face: "cheer",
        prop: "catalyst",
        dialogue: "Lower $E_a$ = exponentially larger $k = A e^{-E_a/RT}$!",
      },
    ],
  },
  {
    id: "comic-u4-kmno4",
    unitId: "dfblock",
    skillId: "u4-kmno4",
    title: "The Purple Chameleon",
    panels: [
      {
        tone: "sky",
        face: "wow",
        prop: "flask",
        dialogue: "In strong acid, purple $\\ce{MnO4^-}$ ($+7$) drops $5$ steps to pale pink $\\ce{Mn^2+}$!",
        sfx: "5e⁻!",
      },
      {
        tone: "gold",
        face: "think",
        prop: "flask",
        dialogue: "Neutral medium? It stops at brown $\\ce{MnO2}$ ($n=3$). Strong alkali? Green $\\ce{MnO4^2-}$ ($n=1$)! ",
      },
      {
        tone: "duo",
        face: "cheer",
        prop: "flask",
        dialogue: "Check the pH first — the $n$-factor decides every titration!",
      },
    ],
  },
  {
    id: "comic-u5-cft",
    unitId: "coordination",
    skillId: "u5-cft",
    title: "Ligands Split the d-Club",
    panels: [
      {
        tone: "canvas",
        face: "idle",
        prop: "crystal",
        dialogue: "Six ligands approach along the axes — $e_g$ orbitals get pushed UP, $t_{2g}$ sink DOWN.",
        caption: "Gap = Δo.",
      },
      {
        tone: "sky",
        face: "wow",
        prop: "crystal",
        sfx: "PAIR!",
        dialogue: "Strong ligands like $\\ce{CN^-}$ make $\\Delta_o > P$, forcing electrons to pair in $t_{2g}$!",
      },
      {
        tone: "duo",
        face: "cheer",
        prop: "crystal",
        dialogue: "Fewer unpaired $e^-$ means lower magnetic moment $\\mu = \\sqrt{n(n+2)}$ BM!",
      },
    ],
  },
  {
    id: "comic-u6-sn",
    unitId: "haloalkanes",
    skillId: "u6-sn",
    title: "The Umbrella Flip (SN2)",
    panels: [
      {
        tone: "sky",
        face: "think",
        prop: "mirror",
        dialogue: "In $\\text{S}_\\text{N}2$, the nucleophile attacks from the **back**, $180^\\circ$ opposite $\\ce{-X}$!",
        caption: "Methyl and 1° halides are wide open.",
      },
      {
        tone: "gold",
        face: "wow",
        prop: "mirror",
        sfx: "FLIP!",
        dialogue: "As $\\ce{X^-}$ leaves, the three bonds snap backwards like an umbrella in wind!",
      },
      {
        tone: "duo",
        face: "cheer",
        prop: "mirror",
        dialogue: "$100\\%$ Walden inversion! Meanwhile bulky $3^\\circ$ prefers a flat $\\text{S}_\\text{N}1$ carbocation.",
      },
    ],
  },
  {
    id: "comic-u7-class",
    unitId: "alcohols",
    skillId: "u7-class",
    title: "Why Phenoxide Wins",
    panels: [
      {
        tone: "canvas",
        face: "sad",
        prop: "phenol",
        dialogue: "In ethanol, $\\ce{C2H5O^-}$ holds the whole negative charge on one oxygen.",
      },
      {
        tone: "sky",
        face: "wow",
        prop: "phenol",
        sfx: "SHARE!",
        dialogue: "In phenoxide ($\\ce{C6H5O^-}$), the benzene ring shares that charge across $o$/$p$ carbons!",
      },
      {
        tone: "duo",
        face: "cheer",
        prop: "phenol",
        dialogue: "Add $-\\text{NO}_2$ to pull even more charge? Phenol gets even more acidic!",
      },
    ],
  },
  {
    id: "comic-u8-add",
    unitId: "carbonyl",
    skillId: "u8-add",
    title: "The α-Hydrogen Gatekeeper",
    panels: [
      {
        tone: "sky",
        face: "think",
        prop: "carbonyl",
        dialogue: "Two aldehydes meet dilute $\\ce{NaOH}$... which reaction happens?",
      },
      {
        tone: "gold",
        face: "wow",
        prop: "carbonyl",
        sfx: "CHECK α-H!",
        dialogue: "Got an $\\alpha$-H (like $\\ce{CH3CHO}$)? **Aldol!** No $\\alpha$-H (like $\\ce{HCHO}$)? **Cannizzaro!**",
      },
      {
        tone: "duo",
        face: "cheer",
        prop: "carbonyl",
        dialogue: "One oxidises to carboxylate, one reduces to alcohol — total disproportionation!",
      },
    ],
  },
  {
    id: "comic-u9-basic",
    unitId: "amines",
    skillId: "u9-basic",
    title: "Moli’s Brain Chemistry",
    panels: [
      {
        tone: "sky",
        face: "wow",
        prop: "brain",
        sfx: "SIGNAL!",
        dialogue: "Dopamine, serotonin, and adrenaline are all **amines** firing inside your brain right now!",
      },
      {
        tone: "gold",
        face: "think",
        prop: "brain",
        dialogue: "Their nitrogen lone pair forms H-bonds with receptors — unless a benzene ring pulls it away (like aniline)!",
      },
      {
        tone: "duo",
        face: "cheer",
        prop: "brain",
        dialogue: "From focus & heart rate to aqueous basicity orders — it's all about that lone pair!",
      },
    ],
  },
  {
    id: "comic-u10-dna",
    unitId: "biomolecules",
    skillId: "u10-dna",
    title: "Chargaff’s Lock & Key",
    panels: [
      {
        tone: "sky",
        face: "think",
        prop: "dna",
        dialogue: "Why doesn't Adenine pair with Guanine inside the DNA double helix?",
      },
      {
        tone: "gold",
        face: "wow",
        prop: "dna",
        sfx: "CLICK!",
        dialogue: "$\\text{A}=\\text{T}$ fits with $2$ H-bonds and $\\text{G}\\equiv\\text{C}$ fits with $3$ — keeping helix width uniform!",
      },
      {
        tone: "duo",
        face: "cheer",
        prop: "dna",
        dialogue: "So if $\\%\\text{A} = 20\\%$, then $\\%\\text{T} = 20\\%$ and $\\%\\text{G} = \\%\\text{C} = 30\\%$!",
      },
    ],
  },
];

const comicBySkill = new Map<string, ComicStrip>();
for (const c of COMICS) comicBySkill.set(c.skillId, c);

export function getComicForSkill(skillId: string): ComicStrip | undefined {
  return comicBySkill.get(skillId);
}
