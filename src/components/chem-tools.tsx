import { Calculator, Delete, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

const CONSTANTS = [
  { label: "F", val: "96500", hint: "C/mol" },
  { label: "R", val: "8.314", hint: "J/K·mol" },
  { label: "R (atm)", val: "0.0821", hint: "L·atm" },
  { label: "2.303RT/F", val: "0.059", hint: "V @298K" },
  { label: "ln 2", val: "0.693", hint: "t½" },
  { label: "2.303", val: "2.303", hint: "ln→log" },
  { label: "Kf(H₂O)", val: "1.86", hint: "K·kg/mol" },
  { label: "Kb(H₂O)", val: "0.52", hint: "K·kg/mol" },
];

const POTENTIALS = [
  { couple: "Li⁺ / Li", e0: "−3.05 V" },
  { couple: "Zn²⁺ / Zn", e0: "−0.76 V" },
  { couple: "Fe²⁺ / Fe", e0: "−0.44 V" },
  { couple: "2H⁺ / H₂", e0: "0.00 V" },
  { couple: "Cu²⁺ / Cu", e0: "+0.34 V" },
  { couple: "Ag⁺ / Ag", e0: "+0.80 V" },
  { couple: "Cr₂O₇²⁻ / Cr³⁺", e0: "+1.33 V" },
  { couple: "MnO₄⁻ / Mn²⁺", e0: "+1.51 V" },
];

const MOLAR_MASSES = [
  { name: "H₂O", m: "18" },
  { name: "Urea", m: "60" },
  { name: "NaOH", m: "40" },
  { name: "NaCl", m: "58.5" },
  { name: "H₂SO₄", m: "98" },
  { name: "Glucose", m: "180" },
];

// Safe recursive-descent math evaluator (no eval / Function)
function evaluateExpression(raw: string): number | null {
  const src = raw.replace(/\s+/g, "").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-");
  if (!src) return null;
  let pos = 0;

  function peek() {
    return src[pos] ?? "";
  }

  function parseExpr(): number {
    let val = parseTerm();
    while (peek() === "+" || peek() === "-") {
      const op = src[pos++]!;
      const rhs = parseTerm();
      val = op === "+" ? val + rhs : val - rhs;
    }
    return val;
  }

  function parseTerm(): number {
    let val = parsePower();
    while (peek() === "*" || peek() === "/") {
      const op = src[pos++]!;
      const rhs = parsePower();
      val = op === "*" ? val * rhs : val / rhs;
    }
    return val;
  }

  function parsePower(): number {
    const base = parseUnary();
    if (peek() === "^") {
      pos += 1;
      const exp = parsePower();
      return base ** exp;
    }
    return base;
  }

  function parseUnary(): number {
    if (peek() === "-") {
      pos += 1;
      return -parseUnary();
    }
    if (peek() === "+") {
      pos += 1;
      return parseUnary();
    }
    return parsePrimary();
  }

  function parsePrimary(): number {
    if (peek() === "(") {
      pos += 1;
      const val = parseExpr();
      if (peek() !== ")") throw new Error("Unclosed");
      pos += 1;
      return val;
    }
    if (/[a-z]/i.test(peek())) {
      let fn = "";
      while (/[a-z0-9]/i.test(peek())) fn += src[pos++];
      if (peek() !== "(") throw new Error("Expected (");
      pos += 1;
      const arg = parseExpr();
      if (peek() !== ")") throw new Error("Unclosed fn");
      pos += 1;
      if (fn === "log") return Math.log10(arg);
      if (fn === "ln") return Math.log(arg);
      if (fn === "sqrt") return Math.sqrt(arg);
      if (fn === "exp") return Math.exp(arg);
      throw new Error("Unknown fn");
    }
    const start = pos;
    while (/[0-9.]/.test(peek())) pos += 1;
    if (pos === start) throw new Error("Expected number");
    const num = Number(src.slice(start, pos));
    if (!Number.isFinite(num)) throw new Error("NaN");
    return num;
  }

  try {
    const res = parseExpr();
    if (pos !== src.length || !Number.isFinite(res)) return null;
    return Math.round(res * 1e8) / 1e8;
  } catch {
    return null;
  }
}

export function ChemTools({
  open,
  onClose,
  onUseAnswer,
}: {
  open: boolean;
  onClose: () => void;
  onUseAnswer?: (val: string) => void;
}) {
  const [tab, setTab] = useState<"calc" | "ref">("calc");
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState<string>("");

  if (!open) return null;

  function append(token: string) {
    setExpr((e) => `${e}${token}`);
    setResult("");
  }

  function solve() {
    const v = evaluateExpression(expr);
    setResult(v === null ? "Error" : String(v));
  }

  const canPaste = Boolean(onUseAnswer && result && result !== "Error");

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-[24px] border-2 border-line bg-paper p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-xl sm:rounded-[24px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calculator className="size-5 text-sky" />
            <div className="flex rounded-full border-2 border-line bg-canvas p-0.5 text-xs font-extrabold">
              <button
                type="button"
                onClick={() => setTab("calc")}
                className={`rounded-full px-3 py-1 ${
                  tab === "calc" ? "bg-paper text-ink shadow-xs" : "text-muted"
                }`}
              >
                Calculator
              </button>
              <button
                type="button"
                onClick={() => setTab("ref")}
                className={`rounded-full px-3 py-1 ${
                  tab === "ref" ? "bg-paper text-ink shadow-xs" : "text-muted"
                }`}
              >
                Constants & E°
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tools"
            className="flex size-8 items-center justify-center rounded-full text-muted hover:bg-canvas"
          >
            <X className="size-5" />
          </button>
        </div>

        {tab === "calc" ? (
          <div className="mt-3">
            <div className="rounded-[16px] border-2 border-line bg-canvas px-3 py-2.5 text-right">
              <input
                value={expr}
                onChange={(e) => {
                  setExpr(e.target.value);
                  setResult("");
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    solve();
                  }
                }}
                placeholder="e.g. 0.059/2 * log(100)"
                className="w-full bg-transparent text-right font-mono text-sm font-bold text-muted outline-none"
              />
              <p className="mt-1 min-h-7 font-mono text-2xl font-black text-ink tabular-nums">
                {result || "0"}
              </p>
            </div>

            <div className="mt-2 flex flex-wrap gap-1.5">
              {CONSTANTS.map((c) => (
                <button
                  key={c.label}
                  type="button"
                  onClick={() => append(c.val)}
                  className="rounded-full border border-line bg-sky-soft/60 px-2.5 py-1 text-[11px] font-extrabold text-sky hover:bg-sky-soft"
                  title={c.hint}
                >
                  {c.label} = {c.val}
                </button>
              ))}
            </div>

            <div className="mt-3 grid grid-cols-4 gap-1.5 font-mono text-sm font-black">
              {[
                { label: "log(", insert: "log(" },
                { label: "ln(", insert: "ln(" },
                { label: "√(", insert: "sqrt(" },
                { label: "eˣ(", insert: "exp(" },
                { label: "(", insert: "(" },
                { label: ")", insert: ")" },
                { label: "^", insert: "^" },
                { label: "÷", insert: "/" },
                { label: "7", insert: "7" },
                { label: "8", insert: "8" },
                { label: "9", insert: "9" },
                { label: "×", insert: "*" },
                { label: "4", insert: "4" },
                { label: "5", insert: "5" },
                { label: "6", insert: "6" },
                { label: "−", insert: "-" },
                { label: "1", insert: "1" },
                { label: "2", insert: "2" },
                { label: "3", insert: "3" },
                { label: "+", insert: "+" },
                { label: "0", insert: "0" },
                { label: ".", insert: "." },
              ].map((k) => (
                <button
                  key={k.label}
                  type="button"
                  onClick={() => append(k.insert)}
                  className="h-11 rounded-[12px] border-2 border-b-4 border-line bg-paper text-ink hover:bg-canvas active:translate-y-0.5"
                >
                  {k.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setExpr((e) => e.slice(0, -1));
                  setResult("");
                }}
                aria-label="Backspace"
                className="flex h-11 items-center justify-center rounded-[12px] border-2 border-b-4 border-line bg-canvas text-muted"
              >
                <Delete className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setExpr("");
                  setResult("");
                }}
                className="h-11 rounded-[12px] border-2 border-b-4 border-heart/30 bg-heart-soft text-heart"
              >
                CLR
              </button>
            </div>

            <div className="mt-2 flex gap-2">
              <Button type="button" size="md" variant="sky" className="flex-1 uppercase" onClick={solve}>
                Calculate (=)
              </Button>
              {canPaste && (
                <Button
                  type="button"
                  size="md"
                  className="flex-1 uppercase"
                  onClick={() => {
                    onUseAnswer?.(result);
                    onClose();
                  }}
                >
                  Use {result}
                </Button>
              )}
            </div>
          </div>
        ) : (
          <div className="mt-3 max-h-[60vh] space-y-4 overflow-y-auto pr-1 text-sm">
            <div>
              <p className="text-xs font-extrabold tracking-wide text-muted uppercase">
                Standard Reduction Potentials (298 K)
              </p>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                {POTENTIALS.map((p) => (
                  <div
                    key={p.couple}
                    className="flex items-center justify-between rounded-[12px] border border-line bg-canvas px-3 py-1.5 font-bold"
                  >
                    <span>{p.couple}</span>
                    <span className="font-mono text-sky">{p.e0}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-extrabold tracking-wide text-muted uppercase">
                Common Molar Masses (g mol⁻¹)
              </p>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {MOLAR_MASSES.map((m) => (
                  <div
                    key={m.name}
                    className="flex items-center justify-between rounded-[12px] border border-line bg-canvas px-2.5 py-1.5 font-bold"
                  >
                    <span>{m.name}</span>
                    <span className="font-mono text-ink">{m.m}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
