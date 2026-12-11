export type NoteBlock =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "bullets"; items: string[] }
  | { kind: "table"; caption?: string; headers: string[]; rows: string[][] }
  | { kind: "qa"; q: string; a: string }
  | { kind: "example"; title: string; body: string }
  | { kind: "formula"; text: string; note?: string }
  | { kind: "exam"; items: string[] }
  | {
      kind: "compare";
      title: string;
      left: { title: string; items: string[] };
      right: { title: string; items: string[] };
    };

export type ExerciseKind = "concept" | "numerical" | "mechanism" | "test";
export type ExerciseTier = 1 | 2 | 3;

type ExerciseMeta = {
  concept?: string;
  tier?: ExerciseTier;
  kind?: ExerciseKind;
};

export type McqExercise = ExerciseMeta & {
  id: string;
  type: "mcq";
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type TfExercise = ExerciseMeta & {
  id: string;
  type: "tf";
  prompt: string;
  answer: boolean;
  explanation: string;
};

export type TapExercise = ExerciseMeta & {
  id: string;
  type: "tap";
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type MatchExercise = ExerciseMeta & {
  id: string;
  type: "match";
  prompt?: string;
  pairs: { left: string; right: string }[];
  explanation: string;
};

export type FillExercise = ExerciseMeta & {
  id: string;
  type: "fill";
  prompt: string;
  answer: string;
  accepted?: string[];
  explanation: string;
};

export type OrderExercise = ExerciseMeta & {
  id: string;
  type: "order";
  prompt: string;
  items: string[];
  explanation: string;
};

export type NumericExercise = ExerciseMeta & {
  id: string;
  type: "numeric";
  prompt: string;
  answer: number;
  tolerance?: number;
  unit?: string;
  explanation: string;
};

export type CftExercise = ExerciseMeta & {
  id: string;
  type: "cft";
  prompt: string;
  dCount: number;
  strongField: boolean;
  expectedT2g: number;
  expectedEg: number;
  expectedUnpaired: number;
  explanation: string;
};

export type BalanceExercise = ExerciseMeta & {
  id: string;
  type: "balance";
  prompt: string;
  terms: { formula: string; side: "L" | "R" }[];
  coefficients: number[];
  explanation: string;
};

export type Exercise =
  | McqExercise
  | TfExercise
  | TapExercise
  | MatchExercise
  | FillExercise
  | OrderExercise
  | NumericExercise
  | CftExercise
  | BalanceExercise;

export type Skill = {
  id: string;
  title: string;
  subtitle: string;
  notes: NoteBlock[];
  exercises: Exercise[];
};

export type ChemUnit = {
  id: string;
  number: number;
  title: string;
  blurb: string;
  color: string;
  examFlags: [string, string, string];
  skills: Skill[];
};
