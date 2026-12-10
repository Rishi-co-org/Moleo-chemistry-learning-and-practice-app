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

export type McqExercise = {
  id: string;
  type: "mcq";
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type TfExercise = {
  id: string;
  type: "tf";
  prompt: string;
  answer: boolean;
  explanation: string;
};

export type TapExercise = {
  id: string;
  type: "tap";
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};

export type MatchExercise = {
  id: string;
  type: "match";
  prompt?: string;
  pairs: { left: string; right: string }[];
  explanation: string;
};

export type FillExercise = {
  id: string;
  type: "fill";
  prompt: string;
  answer: string;
  accepted?: string[];
  explanation: string;
};

export type OrderExercise = {
  id: string;
  type: "order";
  prompt: string;
  items: string[];
  explanation: string;
};

export type NumericExercise = {
  id: string;
  type: "numeric";
  prompt: string;
  answer: number;
  tolerance?: number;
  unit?: string;
  explanation: string;
};

export type Exercise =
  | McqExercise
  | TfExercise
  | TapExercise
  | MatchExercise
  | FillExercise
  | OrderExercise
  | NumericExercise;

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
