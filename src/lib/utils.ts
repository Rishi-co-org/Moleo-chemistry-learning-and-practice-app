export function localDateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = a[i]!;
    a[i] = a[j]!;
    a[j] = tmp;
  }
  return a;
}

export function norm(s: string) {
  return s
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9+\-./^°μπ]+/g, "");
}

export function answersMatch(input: string, answer: string, accepted: string[] = []) {
  const n = norm(input);
  return [answer, ...accepted].some((a) => norm(a) === n);
}

export const UNIT_THEME: Record<
  string,
  { bg: string; press: string; text: string; ring: string; soft: string }
> = {
  "unit-1": {
    bg: "bg-unit-1",
    press: "bg-unit-1-press",
    text: "text-unit-1",
    ring: "ring-unit-1",
    soft: "bg-sky-soft",
  },
  "unit-2": {
    bg: "bg-unit-2",
    press: "bg-unit-2-press",
    text: "text-unit-2",
    ring: "ring-unit-2",
    soft: "bg-[#f3e8ff]",
  },
  "unit-3": {
    bg: "bg-unit-3",
    press: "bg-unit-3-press",
    text: "text-unit-3",
    ring: "ring-unit-3",
    soft: "bg-[#fff4e5]",
  },
  "unit-4": {
    bg: "bg-unit-4",
    press: "bg-unit-4-press",
    text: "text-unit-4",
    ring: "ring-unit-4",
    soft: "bg-heart-soft",
  },
  "unit-5": {
    bg: "bg-unit-5",
    press: "bg-unit-5-press",
    text: "text-unit-5",
    ring: "ring-unit-5",
    soft: "bg-[#d9fff3]",
  },
  "unit-6": {
    bg: "bg-unit-6",
    press: "bg-unit-6-press",
    text: "text-unit-6",
    ring: "ring-unit-6",
    soft: "bg-[#dce8ff]",
  },
  "unit-7": {
    bg: "bg-unit-7",
    press: "bg-unit-7-press",
    text: "text-unit-7",
    ring: "ring-unit-7",
    soft: "bg-[#ffe4f4]",
  },
  "unit-8": {
    bg: "bg-unit-8",
    press: "bg-unit-8-press",
    text: "text-unit-8",
    ring: "ring-unit-8",
    soft: "bg-[#fff6d6]",
  },
  "unit-9": {
    bg: "bg-unit-9",
    press: "bg-unit-9-press",
    text: "text-unit-9",
    ring: "ring-unit-9",
    soft: "bg-duo-soft",
  },
  "unit-10": {
    bg: "bg-unit-10",
    press: "bg-unit-10-press",
    text: "text-unit-10",
    ring: "ring-unit-10",
    soft: "bg-[#ffe3e3]",
  },
};

export const LEAGUE_RIVALS = [
  { name: "Aarav", xp: 380 },
  { name: "Diya", xp: 340 },
  { name: "Kabir", xp: 295 },
  { name: "Meera", xp: 260 },
  { name: "Ishaan", xp: 210 },
  { name: "Ananya", xp: 175 },
  { name: "Vivaan", xp: 140 },
  { name: "Sara", xp: 110 },
  { name: "Reyansh", xp: 80 },
];
