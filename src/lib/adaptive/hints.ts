import type { Exercise } from "@/lib/content/types";
import { classifyExercise, conceptLabel } from "./classify";

export type ExerciseHints = {
  stage1: string;
  stage2: string;
  eliminatedIndices?: number[];
  revealedPrefix?: string;
  revealedPair?: { left: string; right: string };
  revealedFirstOrder?: string;
};

const CONCEPT_CLUES: Record<string, string> = {
  "henry-law":
    "Henry's law: $p = K_H \\cdot x$. Gas dissolution is exothermic, so $K_H$ rises and solubility falls as $T$ increases.",
  "molality-molarity":
    "$m = \\frac{n_{\\text{solute}}}{\\text{kg solvent}}$ (temperature-independent); $M = \\frac{n_{\\text{solute}}}{V(\\text{L})}$; $\\text{ppm} = \\frac{m_{\\text{solute}}}{m_{\\text{solution}}} \\times 10^6$.",
  "raoult-law":
    "Raoult's law: $p_{\\text{total}} = p_1^\\circ + (p_2^\\circ - p_1^\\circ)x_2$, and for a non-volatile solute $p = x_{\\text{solvent}} p^\\circ$.",
  "ideal-azeotropes":
    "Positive deviation ($\\Delta H_{\\text{mix}} > 0$) forms minimum-boiling azeotropes; negative deviation ($\\Delta H_{\\text{mix}} < 0$) forms maximum-boiling azeotropes.",
  colligative:
    "Colligative formulas: $\\Delta T_b = i K_b m$, $\\Delta T_f = i K_f m$, $\\pi = i C R T$ ($R = 0.0821\\text{ L atm K}^{-1}\\text{ mol}^{-1}$).",
  "vant-hoff":
    "van't Hoff factor: $i = 1 + (n - 1)\\alpha$ for dissociation, $i = 1 + \\alpha(\\frac{1}{n} - 1)$ for association; $M_{\\text{obs}} = M_{\\text{true}} / i$.",
  "galvanic-cells":
    "Anode = oxidation (left in cell notation); Cathode = reduction (right). $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$.",
  "nernst-298k":
    "At $298\\text{ K}$: $E = E^\\circ - \\frac{0.059}{n}\\log Q$, $\\Delta G^\\circ = -nFE^\\circ$, and $\\log K = \\frac{nE^\\circ}{0.059}$.",
  conductivity:
    "$\\Lambda_m = \\frac{1000\\kappa}{C}$. On dilution $\\kappa$ falls while $\\Lambda_m$ rises; Kohlrausch: $\\Lambda_m^\\circ = \\nu_+\\lambda_+^\\circ + \\nu_-\\lambda_-^\\circ$.",
  "faraday-electrolysis":
    "Faraday's law: $Q = It$, $n_{e^-} = Q/F$, and mass deposited $m = \\frac{M I t}{n F}$ ($F = 96500\\text{ C mol}^{-1}$).",
  "batteries-corrosion":
    "Primary cells are non-rechargeable; fuel cells convert $\\ce{H2 + O2}$ directly; rusting is electrochemical oxidation of $\\ce{Fe}$ to $\\ce{Fe2O3\\cdot xH2O}$.",
  "reaction-rate":
    "Average rate $= -\\frac{1}{a}\\frac{\\Delta[A]}{\\Delta t} = +\\frac{1}{c}\\frac{\\Delta[C]}{\\Delta t}$ (always positive).",
  "rate-law-order":
    "Order = sum of experimental exponents in the rate law (can be $0$ or fractional). Molecularity is for elementary steps only (positive integer).",
  "integrated-half-life":
    "Zero order: $[A] = [A]_0 - kt$, $t_{1/2} = \\frac{[A]_0}{2k}$. First order: $k = \\frac{2.303}{t}\\log\\frac{[A]_0}{[A]}$, $t_{1/2} = \\frac{0.693}{k}$.",
  arrhenius:
    "Arrhenius: $k = A e^{-E_a/RT}$, $\\ln\\frac{k_2}{k_1} = \\frac{E_a}{R}(\\frac{1}{T_1} - \\frac{1}{T_2})$. Catalysts lower $E_a$ without changing $\\Delta G$.",
  "transition-metals":
    "Exceptions: $\\text{Cr} = 3d^5 4s^1$, $\\text{Cu} = 3d^{10} 4s^1$. $\\text{Zn, Cd, Hg}$ are $d^{10}$ in atom and ion so not IUPAC transition metals.",
  "magnetic-colour":
    "Spin-only moment $\\mu = \\sqrt{n(n+2)}\\text{ BM}$ ($n$ = unpaired $e^-$). $d^0$ and $d^{10}$ ions are diamagnetic and colourless.",
  "kmno4-k2cr2o7":
    "In acid, $\\ce{MnO4^- -> Mn^2+}$ ($n$-factor $= 5$) and $\\ce{Cr2O7^2- -> 2Cr^3+}$ ($n$-factor $= 6$). In neutral/faint alkali, $\\ce{MnO4^- -> MnO2}$ ($n = 3$).",
  lanthanoids:
    "Lanthanoid contraction stems from poor shielding by $4f$ electrons, making $4d$ and $5d$ series radii very similar.",
  "werner-theory":
    "Primary valence = oxidation state (ionisable, outside brackets). Secondary valence = coordination number (non-ionisable, inside brackets).",
  "complex-nomenclature":
    "Name cation before anion; ligands alphabetically (with di/tri/bis/tris) before metal; anionic complexes end in '-ate' with Roman oxidation state.",
  isomerism:
    "Linkage = ambidentate ligand ($\\ce{NO2^-}, \\ce{SCN^-}$); ionisation = counter-ion swap; hydrate = water inside vs outside sphere; optical = chiral (cis-$[M(aa)_2X_2]$).",
  "cft-splitting":
    "Octahedral splitting: $t_{2g} = -0.4\\Delta_o$, $e_g = +0.6\\Delta_o$. Strong-field ligands ($\\ce{CN^-}, \\ce{CO}, \\ce{NH3}$) pair in $t_{2g}$; weak-field ($\\ce{F^-}, \\ce{Cl^-}, \\ce{H2O}$) stay high-spin.",
  "cx-bond":
    "Allylic/benzylic have $sp^3$ C next to C=C / ring; vinylic/aryl have $sp^2$ C–X (partial double bond, low $\\text{S}_\\text{N}$ reactivity).",
  "sn1-vs-sn2":
    "$\\text{S}_\\text{N}1$: $3^\\circ > 2^\\circ > 1^\\circ$, planar carbocation, racemisation, polar protic. $\\text{S}_\\text{N}2$: methyl $> 1^\\circ > 2^\\circ > 3^\\circ$, backside inversion, polar aprotic.",
  polyhalogen:
    "$\ce{CHCl3}$ oxidises in air/light to toxic phosgene ($\\ce{COCl2}$); $\\ce{CHI3}$ is yellow antiseptic; CFCs (Freons) deplete ozone.",
  "alcohol-phenol-acidity":
    "Phenol is more acidic than alcohols because phenoxide is resonance-stabilised. $-\\text{NO}_2$ boosts acidity; $-\\text{CH}_3$ weakens it.",
  "alcohol-phenol-tests":
    "Lucas test ($\\ce{HCl + ZnCl2}$): $3^\\circ$ immediate turbidity, $2^\\circ$ ~5 min, $1^\\circ$ none at room T. Neutral $\\ce{FeCl3}$ gives violet colour with phenol.",
  "williamson-ether":
    "Williamson synthesis ($\\ce{R-ONa + R'-X}$) is $\\text{S}_\\text{N}2$: use a $1^\\circ$ alkyl halide and $3^\\circ$ alkoxide (a $3^\\circ$ halide undergoes elimination).",
  "carbonyl-prep":
    "Rosenmund ($\\ce{H2/Pd-BaSO4}$) reduces acyl chlorides to aldehydes; Stephen ($\\ce{SnCl2/HCl}$) reduces nitriles to aldehydes.",
  "aldol-cannizzaro":
    "Aldol requires $\\alpha$-H; Cannizzaro occurs with NO $\\alpha$-H. Tollens & Fehling oxidise aldehydes (not ketones; aromatic aldehydes fail Fehling).",
  "acid-strength":
    "Electron-withdrawing groups ($-I$: $\\text{F} > \\text{Cl} > \\text{Br} > \\text{I}$, $-\\text{NO}_2$) stabilise $\\ce{RCOO^-}$ and strengthen acidity; alkyl groups ($+I$) weaken it.",
  "amine-basicity":
    "Gas phase: $3^\\circ > 2^\\circ > 1^\\circ > \\ce{NH3}$. Aqueous: $2^\\circ > 1^\\circ > 3^\\circ$ (methyl) or $2^\\circ > 3^\\circ > 1^\\circ$ (ethyl). Aniline is weaker due to lone-pair delocalisation.",
  "amine-tests":
    "Hinsberg ($\\ce{C6H5SO2Cl}$): $1^\\circ$ gives alkali-soluble sulfonamide; $2^\\circ$ gives insoluble; $3^\\circ$ doesn't react. Carbylamine is for $1^\\circ$ amines only.",
  "diazonium-salts":
    "$\\ce{ArNH2 + NaNO2 + HCl}$ at $0\\text{–}5^\\circ\\text{C} \\to \\ce{ArN2+Cl-}$. Sandmeyer uses $\\ce{CuX/HX}$; $\\ce{H3PO2}$ replaces $-\\text{N2+}$ with $-\\text{H}$.",
  carbohydrates:
    "Sucrose is non-reducing (both anomeric carbons locked); glucose/maltose/lactose are reducing. Starch = amylose + amylopectin; cellulose is $\\beta$-linked.",
  proteins:
    "Peptide bond is $-\\text{CONH}-$. Denaturation breaks $2^\\circ/3^\\circ/4^\\circ$ structure while $1^\\circ$ sequence remains intact.",
  "dna-vitamins":
    "Chargaff: $A = T$ ($2$ H-bonds), $G = C$ ($3$ H-bonds). DNA has deoxyribose + T; RNA has ribose + U. Vit C = scurvy, D = rickets, A = night blindness.",
};

function numericStepClue(exercise: Extract<Exercise, { type: "numeric" }>): string {
  const unitHint = exercise.unit ? `Expected unit: ${exercise.unit}. ` : "";
  const eqIdx = exercise.explanation.indexOf("=");
  if (eqIdx > 0 && eqIdx < 50) {
    const formulaPart = exercise.explanation.slice(0, eqIdx).trim();
    if (formulaPart.length >= 3) {
      return `${unitHint}Start with: ${formulaPart} = …`;
    }
  }
  const abs = Math.abs(exercise.answer);
  if (abs === 0) return `${unitHint}The answer is zero.`;
  const mag = abs >= 100 ? "100+" : abs >= 1 ? "between 1 and 100" : "less than 1 (decimal)";
  return `${unitHint}Magnitude check: answer is ${exercise.answer < 0 ? "negative" : mag}.`;
}

export function getExerciseHints(exercise: Exercise, skillId?: string): ExerciseHints {
  const profile = classifyExercise(exercise, skillId);
  const stage1 =
    CONCEPT_CLUES[profile.concept] ??
    `Focus on ${conceptLabel(profile.concept)} and read every unit/condition carefully.`;

  switch (exercise.type) {
    case "mcq":
    case "tap": {
      const wrongIndices = exercise.options
        .map((_, idx) => idx)
        .filter((idx) => idx !== exercise.answer);
      const eliminatedIndices = wrongIndices.slice(0, Math.max(0, exercise.options.length - 2));
      return {
        stage1,
        stage2:
          eliminatedIndices.length > 0
            ? `Eliminated ${eliminatedIndices.length} distractor option${eliminatedIndices.length === 1 ? "" : "s"}.`
            : "Compare the remaining options carefully.",
        eliminatedIndices,
      };
    }
    case "fill": {
      const clean = exercise.answer.trim();
      const first = clean.slice(0, 1);
      return {
        stage1,
        stage2: `Starts with "${first}" (${clean.length} characters).`,
        revealedPrefix: `${first}${" _".repeat(Math.max(0, Math.min(10, clean.length - 1)))}`,
      };
    }
    case "numeric":
      return {
        stage1,
        stage2: numericStepClue(exercise),
      };
    case "order": {
      const first = exercise.items[0] ?? "";
      return {
        stage1,
        stage2: `First item in the sequence is "${first}".`,
        revealedFirstOrder: first,
      };
    }
    case "match": {
      const pair = exercise.pairs[0];
      return {
        stage1,
        stage2: pair
          ? `Confirmed pair: "${pair.left}" → "${pair.right}".`
          : "Look for definitions or units that uniquely identify one pair first.",
        revealedPair: pair,
      };
    }
    case "tf":
      return {
        stage1,
        stage2:
          "Watch out for absolute words like 'always', 'never', or 'only', and check the sign/trend direction.",
      };
    case "cft":
      return {
        stage1,
        stage2: exercise.strongField
          ? `Strong field ($\\Delta_o > P$): pair up to 6 electrons in $t_{2g}$ before filling $e_g$.`
          : `Weak field ($\\Delta_o < P$): place 1 electron in each $t_{2g}$ and $e_g$ orbital before pairing.`,
      };
    case "balance":
      return {
        stage1,
        stage2: `First coefficient is ${exercise.coefficients[0] ?? 1}. Match both atom counts and total ionic charge on each side.`,
      };
  }
}
