import type { Exercise, ExerciseKind, ExerciseTier } from "@/lib/content/types";

export type ExerciseProfile = {
  concept: string;
  tier: ExerciseTier;
  kind: ExerciseKind;
};

const CONCEPT_LABELS: Record<string, string> = {
  "henry-law": "Henry's law & gas solubility",
  "molality-molarity": "Concentration (m, M, x, ppm)",
  "raoult-law": "Raoult's law & vapour pressure",
  "ideal-azeotropes": "Ideal solutions & azeotropes",
  colligative: "Colligative properties",
  "vant-hoff": "van't Hoff factor & abnormal M",
  "galvanic-cells": "Galvanic cells & EMF",
  "nernst-298k": "Nernst equation & ΔG°",
  conductivity: "Conductivity & Kohlrausch's law",
  "faraday-electrolysis": "Electrolysis & Faraday's laws",
  "batteries-corrosion": "Batteries & corrosion",
  "reaction-rate": "Reaction rate & stoichiometry",
  "rate-law-order": "Rate law, order & molecularity",
  "integrated-half-life": "Integrated rate laws & t½",
  arrhenius: "Arrhenius equation & catalysts",
  "transition-metals": "Transition metal configs & states",
  "magnetic-colour": "Magnetic moment & d–d colour",
  "kmno4-k2cr2o7": "KMnO4 & K2Cr2O7 reactions",
  lanthanoids: "Lanthanoid contraction & f-block",
  "werner-theory": "Werner's theory & ligands",
  "complex-nomenclature": "Complex IUPAC names & OS",
  isomerism: "Coordination isomerism",
  "cft-splitting": "VBT, CFT & crystal field spin",
  "cx-bond": "C–X bond & classification",
  "sn1-vs-sn2": "SN1 vs SN2 & haloarenes",
  polyhalogen: "Polyhalogen compounds",
  "alcohol-phenol-acidity": "Alcohol & phenol acidity",
  "alcohol-phenol-tests": "Alcohol & phenol reactions/tests",
  "williamson-ether": "Williamson ether synthesis",
  "carbonyl-prep": "Carbonyl structure & prep",
  "aldol-cannizzaro": "Aldol, Cannizzaro & carbonyl tests",
  "acid-strength": "Carboxylic acid strength",
  "amine-basicity": "Amine structure & basicity",
  "amine-tests": "Amine prep & Hinsberg test",
  "diazonium-salts": "Diazonium salts & Sandmeyer",
  carbohydrates: "Carbohydrates & reducing sugars",
  proteins: "Amino acids, proteins & enzymes",
  "dna-vitamins": "DNA, RNA & vitamins",
};

export function conceptLabel(concept: string): string {
  return CONCEPT_LABELS[concept] ?? concept.replace(/-/g, " ");
}

export function inferSkillFromId(exerciseId: string): string {
  const parts = exerciseId.split("-");
  if (parts.length < 2) return exerciseId;
  const prefix = `${parts[0]}-${parts[1]}`;
  const MAP: Record<string, string> = {
    "u1-types": "u1-types",
    "u1-conc": "u1-conc",
    "u1-sol": "u1-solubility",
    "u1-rao": "u1-raoult",
    "u1-id": "u1-ideal",
    "u1-col": "u1-colligative",
    "u1-vant": "u1-vant",
    "u2-cel": "u2-cells",
    "u2-ner": "u2-nernst",
    "u2-con": "u2-conduct",
    "u2-el": "u2-electrolysis",
    "u2-bat": "u2-batteries",
    "u3-rate": "u3-rate",
    "u3-ord": "u3-order",
    "u3-int": "u3-integrated",
    "u3-arr": "u3-arrhenius",
    "u4-tm": "u4-tm",
    "u4-pr": "u4-props",
    "u4-km": "u4-kmno4",
    "u4-la": "u4-lanth",
    "u5-wer": "u5-werner",
    "u5-nm": "u5-names",
    "u5-iso": "u5-isomers",
    "u5-cft": "u5-cft",
    "u6-cx": "u6-cx",
    "u6-sn": "u6-sn",
    "u6-po": "u6-poly",
    "u7-cl": "u7-class",
    "u7-rx": "u7-rxn",
    "u7-et": "u7-ethers",
    "u8-ca": "u8-carbonyl",
    "u8-ad": "u8-add",
    "u8-ac": "u8-acids",
    "u9-ba": "u9-basic",
    "u9-pr": "u9-prep",
    "u9-di": "u9-diazo",
    "u10-ca": "u10-carbs",
    "u10-pr": "u10-prot",
    "u10-dn": "u10-dna",
  };
  if (MAP[prefix]) return MAP[prefix]!;
  for (const [k, v] of Object.entries(MAP)) {
    if (exerciseId.startsWith(k)) return v;
  }
  return prefix;
}

const SKILL_DEFAULT_CONCEPT: Record<string, string> = {
  "u1-types": "molality-molarity",
  "u1-conc": "molality-molarity",
  "u1-solubility": "henry-law",
  "u1-raoult": "raoult-law",
  "u1-ideal": "ideal-azeotropes",
  "u1-colligative": "colligative",
  "u1-vant": "vant-hoff",
  "u2-cells": "galvanic-cells",
  "u2-nernst": "nernst-298k",
  "u2-conduct": "conductivity",
  "u2-electrolysis": "faraday-electrolysis",
  "u2-batteries": "batteries-corrosion",
  "u3-rate": "reaction-rate",
  "u3-order": "rate-law-order",
  "u3-integrated": "integrated-half-life",
  "u3-arrhenius": "arrhenius",
  "u4-tm": "transition-metals",
  "u4-props": "magnetic-colour",
  "u4-kmno4": "kmno4-k2cr2o7",
  "u4-lanth": "lanthanoids",
  "u5-werner": "werner-theory",
  "u5-names": "complex-nomenclature",
  "u5-isomers": "isomerism",
  "u5-cft": "cft-splitting",
  "u6-cx": "cx-bond",
  "u6-sn": "sn1-vs-sn2",
  "u6-poly": "polyhalogen",
  "u7-class": "alcohol-phenol-acidity",
  "u7-rxn": "alcohol-phenol-tests",
  "u7-ethers": "williamson-ether",
  "u8-carbonyl": "carbonyl-prep",
  "u8-add": "aldol-cannizzaro",
  "u8-acids": "acid-strength",
  "u9-basic": "amine-basicity",
  "u9-prep": "amine-tests",
  "u9-diazo": "diazonium-salts",
  "u10-carbs": "carbohydrates",
  "u10-prot": "proteins",
  "u10-dna": "dna-vitamins",
};

export function classifyExercise(exercise: Exercise, skillId?: string): ExerciseProfile {
  const sid = skillId && skillId !== "mix" && skillId !== "review" && skillId !== "srs"
    ? skillId
    : inferSkillFromId(exercise.id);

  const prompt = (exercise.prompt ?? "").toLowerCase();

  let kind: ExerciseKind = exercise.kind ?? "concept";
  if (!exercise.kind) {
    if (exercise.type === "numeric") kind = "numerical";
    else if (exercise.type === "cft" || exercise.type === "balance") kind = "mechanism";
    else if (/\b(test|tollens|fehling|lucas|hinsberg|iodoform|2,4-dnp|fecl3|br2 water)\b/i.test(prompt)) {
      kind = "test";
    } else if (
      exercise.type === "order" ||
      /\b(sn1|sn2|aldol|cannizzaro|williamson|sandmeyer|carbocation|inversion|racemis|mechanism)\b/i.test(
        prompt,
      )
    ) {
      kind = "mechanism";
    }
  }

  let tier: ExerciseTier = exercise.tier ?? 2;
  if (!exercise.tier) {
    if (exercise.type === "tf" || exercise.type === "tap") {
      tier = 1;
    } else if (exercise.type === "cft" || exercise.type === "balance") {
      tier = 3;
    } else if (exercise.type === "numeric") {
      const hardNum =
        /nernst|δg|Δg|arrhenius|k2\/k1|cfse|van't hoff|associat|mass|mole fraction|faraday/i.test(
          prompt,
        );
      tier = hardNum ? 3 : 2;
    } else if (exercise.type === "order" || exercise.type === "fill") {
      tier = 2;
    } else {
      tier = prompt.length > 95 ? 3 : 1;
    }
  }

  const concept = exercise.concept ?? SKILL_DEFAULT_CONCEPT[sid] ?? sid;
  return { concept, tier, kind };
}
