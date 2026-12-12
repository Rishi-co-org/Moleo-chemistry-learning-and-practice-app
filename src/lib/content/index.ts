import type { ChemUnit, Exercise, Skill } from "./types";
import { unit1 } from "./unit1";
import { unit2 } from "./unit2";
import { unit3 } from "./unit3";
import { unit4 } from "./unit4";
import { unit5 } from "./unit5";
import { unit6 } from "./unit6";
import { unit7 } from "./unit7";
import { unit8 } from "./unit8";
import { unit9 } from "./unit9";
import { unit10 } from "./unit10";

export const UNITS: ChemUnit[] = [
  unit1,
  unit2,
  unit3,
  unit4,
  unit5,
  unit6,
  unit7,
  unit8,
  unit9,
  unit10,
];

const skillMap = new Map<string, { skill: Skill; unit: ChemUnit }>();
const exerciseMap = new Map<string, { exercise: Exercise; skill: Skill; unit: ChemUnit }>();
const liveMap = new Map<string, { exercise: Exercise; skill: Skill; unit: ChemUnit }>();

for (const unit of UNITS) {
  for (const skill of unit.skills) {
    skillMap.set(skill.id, { skill, unit });
    for (const exercise of skill.exercises) {
      exerciseMap.set(exercise.id, { exercise, skill, unit });
    }
  }
}

export function getSkill(id: string) {
  return skillMap.get(id);
}

export function getExercise(id: string) {
  return liveMap.get(id) ?? exerciseMap.get(id);
}

export function rememberExercise(exercise: Exercise, skill: Skill, unit: ChemUnit) {
  liveMap.set(exercise.id, { exercise, skill, unit });
}

export function allSkills(): Skill[] {
  return UNITS.flatMap((u) => u.skills);
}

export function allExercises(): Exercise[] {
  return allSkills().flatMap((s) => s.exercises);
}

export function unitColorClass(color: string, part: "bg" | "press" = "bg") {
  if (part === "press") return `bg-${color}-press`;
  return `bg-${color}`;
}

export type { ChemUnit, Exercise, Skill } from "./types";
