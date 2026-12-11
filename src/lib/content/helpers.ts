import type {
  BalanceExercise,
  CftExercise,
  Exercise,
  FillExercise,
  MatchExercise,
  McqExercise,
  NumericExercise,
  OrderExercise,
  TapExercise,
  TfExercise,
} from "./types";

export function mcq(
  id: string,
  prompt: string,
  options: string[],
  answer: number,
  explanation: string,
): McqExercise {
  return { id, type: "mcq", prompt, options, answer, explanation };
}

export function tf(
  id: string,
  prompt: string,
  answer: boolean,
  explanation: string,
): TfExercise {
  return { id, type: "tf", prompt, answer, explanation };
}

export function tap(
  id: string,
  prompt: string,
  options: string[],
  answer: number,
  explanation: string,
): TapExercise {
  return { id, type: "tap", prompt, options, answer, explanation };
}

export function match(
  id: string,
  pairs: { left: string; right: string }[],
  explanation: string,
  prompt = "Match the pairs",
): MatchExercise {
  return { id, type: "match", prompt, pairs, explanation };
}

export function fill(
  id: string,
  prompt: string,
  answer: string,
  explanation: string,
  accepted?: string[],
): FillExercise {
  return { id, type: "fill", prompt, answer, accepted, explanation };
}

export function order(
  id: string,
  prompt: string,
  items: string[],
  explanation: string,
): OrderExercise {
  return { id, type: "order", prompt, items, explanation };
}

export function numeric(
  id: string,
  prompt: string,
  answer: number,
  explanation: string,
  extra?: { tolerance?: number; unit?: string },
): NumericExercise {
  return { id, type: "numeric", prompt, answer, explanation, ...extra };
}

export function cft(
  id: string,
  prompt: string,
  dCount: number,
  strongField: boolean,
  expectedT2g: number,
  expectedEg: number,
  expectedUnpaired: number,
  explanation: string,
): CftExercise {
  return {
    id,
    type: "cft",
    prompt,
    dCount,
    strongField,
    expectedT2g,
    expectedEg,
    expectedUnpaired,
    explanation,
  };
}

export function balance(
  id: string,
  prompt: string,
  terms: { formula: string; side: "L" | "R" }[],
  coefficients: number[],
  explanation: string,
): BalanceExercise {
  return { id, type: "balance", prompt, terms, coefficients, explanation };
}

export function bank(...groups: Exercise[][]): Exercise[] {
  return groups.flat();
}

export type PackRow =
  | ["mcq", string, string[], number, string]
  | ["tf", string, boolean, string]
  | ["tap", string, string[], number, string]
  | ["fill", string, string, string]
  | ["fill", string, string, string, string[]]
  | ["num", string, number, string]
  | ["num", string, number, string, number]
  | ["num", string, number, string, number, string]
  | ["match", { left: string; right: string }[], string]
  | ["match", { left: string; right: string }[], string, string]
  | ["order", string, string[], string];

export function pack(skill: string, rows: PackRow[]): Exercise[] {
  return rows.map((row, i) => {
    const id = `${skill}-e${i + 1}`;
    switch (row[0]) {
      case "mcq":
        return mcq(id, row[1], row[2], row[3], row[4]);
      case "tf":
        return tf(id, row[1], row[2], row[3]);
      case "tap":
        return tap(id, row[1], row[2], row[3], row[4]);
      case "fill":
        return fill(id, row[1], row[2], row[3], row[4]);
      case "num":
        return numeric(id, row[1], row[2], row[3], {
          tolerance: row[4],
          unit: row[5],
        });
      case "match":
        return match(id, row[1], row[2], row[3]);
      case "order":
        return order(id, row[1], row[2], row[3]);
    }
  });
}
