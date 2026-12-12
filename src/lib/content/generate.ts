import { mcq, numeric, tap, tf } from "./helpers";
import type { Exercise } from "./types";

function mulberry(seed: number) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(r: () => number, arr: readonly T[]): T {
  return arr[Math.floor(r() * arr.length)]!;
}

function round(n: number, d: number) {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

type Maker = (r: () => number, n: number) => Exercise | null;

const F = 96500;

function mu(n: number) {
  return round(Math.sqrt(n * (n + 2)), 2);
}

const makers: Record<string, Maker[]> = {
  "u1-conc": [
    (r, n) => {
      const mm = pick(r, [40, 58.5, 62, 98, 142, 180]);
      const g = pick(r, [5, 8, 10, 12, 15, 20, 25, 40]);
      const kg = pick(r, [0.2, 0.25, 0.4, 0.5, 0.8, 1]);
      const m = round(g / mm / kg, 3);
      return numeric(
        `u1-conc-g-m-${n}-${g}-${mm}-${kg}`,
        `${g} g of a solute (molar mass ${mm} g mol⁻¹) is dissolved in ${kg} kg of water. What is the molality?`,
        m,
        `m = (g/M)/kg solvent = (${g}/${mm})/${kg} = ${m} mol kg⁻¹. Molality does not use the volume of the solution.`,
        { tolerance: 0.008, unit: "mol kg⁻¹" },
      );
    },
    (r, n) => {
      const mm = pick(r, [40, 58.5, 63, 98, 106, 180]);
      const g = pick(r, [4, 5, 8, 10, 16, 20]);
      const ml = pick(r, [200, 250, 400, 500, 800]);
      const M = round(g / mm / (ml / 1000), 3);
      return numeric(
        `u1-conc-g-M-${n}-${g}-${mm}-${ml}`,
        `${g} g of solute (M = ${mm} g mol⁻¹) is dissolved to make ${ml} mL of solution. Molarity?`,
        M,
        `n = ${g}/${mm} mol; V = ${ml / 1000} L; molarity = n/V = ${M} mol L⁻¹.`,
        { tolerance: 0.008, unit: "M" },
      );
    },
    (r, n) => {
      const massPct = pick(r, [5, 10, 15, 20, 25]);
      const mm = pick(r, [40, 58.5, 62, 98]);
      const gSolute = massPct;
      const gWater = 100 - massPct;
      const x = round(gSolute / mm / (gSolute / mm + gWater / 18), 3);
      return numeric(
        `u1-conc-g-x-${n}-${massPct}-${mm}`,
        `Mole fraction of solute in a ${massPct}% by mass aqueous solution. Solute M = ${mm} g mol⁻¹. 3 d.p.`,
        x,
        `In 100 g: ${gSolute} g solute = ${round(gSolute / mm, 4)} mol; ${gWater} g water = ${round(gWater / 18, 4)} mol. x = ${x}.`,
        { tolerance: 0.004 },
      );
    },
    (r, n) => {
      const mg = pick(r, [2, 4, 5, 8, 10]);
      const kg = pick(r, [1, 2, 4, 5]);
      const ppm = round((mg / (kg * 1e6)) * 1e6, 2);
      return numeric(
        `u1-conc-g-ppm-${n}-${mg}-${kg}`,
        `${mg} mg of a solute in ${kg} kg of solution. Concentration in ppm?`,
        ppm,
        `ppm = (mass of solute / mass of solution) × 10⁶ = (${mg}×10⁻³ g) / (${kg}×10³ g) × 10⁶ = ${ppm}.`,
        { tolerance: 0.05, unit: "ppm" },
      );
    },
    (r, n) =>
      mcq(
        `u1-conc-g-temp-${n}`,
        pick(r, [
          "Which concentration unit is independent of temperature?",
          "Which of these does NOT drift when you warm the flask?",
        ]),
        ["molarity", "molality", "volume %", "normality"],
        1,
        "Molality uses kilograms of solvent. Mass does not change with T; volume does, so molarity drifts.",
      ),
  ],
  "u1-solubility": [
    (r, n) => {
      const p = pick(r, [0.5, 0.8, 1, 1.2, 2, 2.5]);
      const KH = pick(r, [1.67, 3.3, 5, 10, 16.7, 34.86]);
      const x = round(p / (KH * 1000), 6);
      return numeric(
        `u1-sol-g-x-${n}-${p}-${KH}`,
        `Henry's law: p = ${p} bar, KH = ${KH} kbar. Mole fraction of dissolved gas? Enter as a decimal (e.g. 0.0006).`,
        x,
        `KH = ${KH} kbar = ${KH * 1000} bar. x = p/KH = ${p}/${KH * 1000} = ${x}.`,
        { tolerance: x * 0.04 + 1e-7 },
      );
    },
    (r, n) =>
      tf(
        `u1-sol-g-t-${n}`,
        pick(r, [
          "Solubility of a gas in a liquid rises as temperature rises.",
          "KH of a gas usually falls when the liquid is heated.",
        ]),
        false,
        "Gas dissolution is exothermic. Heat drives the gas out, and KH increases with T so x = p/KH falls.",
      ),
    (r, n) =>
      tap(
        `u1-sol-g-app-${n}`,
        "A sealed soft drink goes flat when opened mainly because",
        [
          "KH suddenly increases",
          "partial pressure of CO2 drops",
          "the drink becomes warmer",
          "CO2 reacts with sugar",
        ],
        1,
        "Bottled under high p(CO2). Open → p falls → x = p/KH falls → fizz.",
      ),
  ],
  "u1-raoult": [
    (r, n) => {
      const p1 = pick(r, [90, 100, 150, 200, 240]);
      const p2 = pick(r, [300, 350, 400, 415, 500]);
      const x2 = pick(r, [0.2, 0.3, 0.4, 0.5, 0.6, 0.7]);
      const p = round(p1 + (p2 - p1) * x2, 1);
      return numeric(
        `u1-rao-g-p-${n}-${p1}-${p2}-${x2}`,
        `Ideal mix: p1° = ${p1} mm Hg, p2° = ${p2} mm Hg, x2 = ${x2}. ptotal?`,
        p,
        `ptotal = p1° + (p2° − p1°) x2 = ${p1} + (${p2}−${p1})×${x2} = ${p} mm Hg.`,
        { tolerance: 0.6, unit: "mm Hg" },
      );
    },
    (r, n) => {
      const p0 = pick(r, [23.8, 31.8, 40, 50]);
      const x1 = pick(r, [0.9, 0.92, 0.95, 0.98]);
      const p = round(x1 * p0, 2);
      return numeric(
        `u1-rao-g-nv-${n}-${p0}-${x1}`,
        `Non-volatile solute, x_solvent = ${x1}, p°_solvent = ${p0} mm Hg. Vapour pressure of the solution?`,
        p,
        `p = x_solvent × p° = ${x1} × ${p0} = ${p} mm Hg. The solute does not evaporate.`,
        { tolerance: 0.05, unit: "mm Hg" },
      );
    },
  ],
  "u1-colligative": [
    (r, n) => {
      const kf = pick(r, [1.86, 5.12, 4.9, 3.9]);
      const m = pick(r, [0.1, 0.2, 0.25, 0.4, 0.5, 1]);
      const dT = round(kf * m, 3);
      const who = kf === 1.86 ? "water (Kf = 1.86 K kg mol⁻¹)" : `a solvent with Kf = ${kf} K kg mol⁻¹`;
      return numeric(
        `u1-col-g-tf-${n}-${kf}-${m}`,
        `Freezing-point depression of ${who} at molality ${m} mol kg⁻¹. Assume i = 1.`,
        dT,
        `ΔTf = Kf · m = ${kf} × ${m} = ${dT} K.`,
        { tolerance: 0.02, unit: "K" },
      );
    },
    (r, n) => {
      const kb = pick(r, [0.52, 2.53, 0.512, 3.63]);
      const m = pick(r, [0.2, 0.25, 0.5, 1, 1.5]);
      const dT = round(kb * m, 3);
      return numeric(
        `u1-col-g-tb-${n}-${kb}-${m}`,
        `Boiling-point elevation: Kb = ${kb} K kg mol⁻¹, m = ${m} mol kg⁻¹, i = 1. ΔTb?`,
        dT,
        `ΔTb = Kb · m = ${kb} × ${m} = ${dT} K.`,
        { tolerance: 0.02, unit: "K" },
      );
    },
    (r, n) => {
      const C = pick(r, [0.1, 0.2, 0.25, 0.5, 1]);
      const T = pick(r, [273, 298, 300, 310]);
      const pi = round(C * 0.0821 * T, 2);
      return numeric(
        `u1-col-g-pi-${n}-${C}-${T}`,
        `Osmotic pressure (atm) of a ${C} M solution of a non-electrolyte at ${T} K. R = 0.0821 L atm K⁻¹ mol⁻¹.`,
        pi,
        `π = CRT = ${C} × 0.0821 × ${T} = ${pi} atm.`,
        { tolerance: 0.08, unit: "atm" },
      );
    },
  ],
  "u1-vant": [
    (r, n) => {
      const alpha = pick(r, [0.2, 0.4, 0.5, 0.6, 0.8, 1]);
      const ions = pick(r, [2, 3, 4]);
      const i = round(1 + (ions - 1) * alpha, 2);
      const salt = ions === 2 ? "NaCl-type (2 ions)" : ions === 3 ? "CaCl2-type (3 ions)" : "AlCl3-type (4 ions)";
      return numeric(
        `u1-vant-g-i-${n}-${alpha}-${ions}`,
        `van't Hoff factor i for a ${salt} electrolyte with degree of dissociation α = ${alpha}.`,
        i,
        `i = 1 + (n − 1)α = 1 + (${ions} − 1)×${alpha} = ${i}.`,
        { tolerance: 0.02 },
      );
    },
    (r, n) => {
      const nAssoc = pick(r, [2, 3]);
      const alpha = pick(r, [0.5, 0.6, 0.8, 1]);
      const i = round(1 + alpha * (1 / nAssoc - 1), 3);
      return numeric(
        `u1-vant-g-as-${n}-${nAssoc}-${alpha}`,
        `A solute associates into ${nAssoc}-mers with α = ${alpha}. van't Hoff factor i?`,
        i,
        `For association, i = 1 + α(1/n − 1) = 1 + ${alpha}(1/${nAssoc} − 1) = ${i}.`,
        { tolerance: 0.01 },
      );
    },
    (r, n) =>
      mcq(
        `u1-vant-g-obs-${n}`,
        "If a solute dissociates (i > 1), the molar mass calculated from a colligative property (ignoring i) is",
        ["higher than true", "lower than true", "unchanged", "infinite"],
        1,
        "Colligative effect is larger than expected, so the formula M = K w / (ΔT W) returns a smaller M. M_obs = M_true / i.",
      ),
  ],
  "u2-nernst": [
    (r, n) => {
      const E0 = pick(r, [0.34, 0.76, 0.8, 1.1, 1.5]);
      const el = pick(r, [1, 2, 3]);
      const Q = pick(r, [0.01, 0.1, 10, 100, 1000]);
      const E = round(E0 - (0.059 / el) * Math.log10(Q), 3);
      return numeric(
        `u2-ner-g-${n}-${E0}-${el}-${Q}`,
        `Nernst at 298 K: E° = ${E0} V, n = ${el}, Q = ${Q}. E = E° − (0.059/n) log Q. Find E in volts.`,
        E,
        `E = ${E0} − (0.059/${el}) log(${Q}) = ${E0} − ${round((0.059 / el) * Math.log10(Q), 4)} = ${E} V.`,
        { tolerance: 0.01, unit: "V" },
      );
    },
    (r, n) => {
      const nEl = pick(r, [1, 2, 3]);
      const E0 = pick(r, [0.34, 0.76, 1.1, 1.51]);
      const dG = round(-nEl * 96500 * E0, 0);
      return numeric(
        `u2-ner-g-dg-${n}-${nEl}-${E0}`,
        `ΔG° (J mol⁻¹) for a cell with n = ${nEl}, E° = ${E0} V. Use F = 96500 C mol⁻¹. Sign matters.`,
        dG,
        `ΔG° = −nFE° = −${nEl} × 96500 × ${E0} = ${dG} J mol⁻¹.`,
        { tolerance: 200, unit: "J mol⁻¹" },
      );
    },
    (r, n) => {
      const nEl = pick(r, [1, 2]);
      const E0 = pick(r, [0.059, 0.118, 0.177, 0.236]);
      const logK = round((nEl * E0) / 0.059, 2);
      return numeric(
        `u2-ner-g-k-${n}-${nEl}-${E0}`,
        `log K at 298 K if n = ${nEl} and E° = ${E0} V. log K = nE° / 0.059.`,
        logK,
        `log K = ${nEl} × ${E0} / 0.059 = ${logK}.`,
        { tolerance: 0.05 },
      );
    },
  ],
  "u2-conduct": [
    (r, n) => {
      const kappa = pick(r, [0.001, 0.002, 0.005, 0.012, 0.02]);
      const C = pick(r, [0.01, 0.02, 0.05, 0.1]);
      const Lm = round((1000 * kappa) / C, 1);
      return numeric(
        `u2-con-g-lm-${n}-${kappa}-${C}`,
        `κ = ${kappa} S cm⁻¹, concentration = ${C} mol L⁻¹. Molar conductivity Λm in S cm² mol⁻¹?`,
        Lm,
        `Λm = 1000 κ / C = 1000 × ${kappa} / ${C} = ${Lm} S cm² mol⁻¹.`,
        { tolerance: 0.8, unit: "S cm² mol⁻¹" },
      );
    },
    (r, n) =>
      tf(
        `u2-con-g-dil-${n}`,
        "Molar conductivity of a strong electrolyte increases with dilution.",
        true,
        "κ falls on dilution but C falls faster, so Λm = κ/C rises and levels off at Λm°.",
      ),
  ],
  "u2-electrolysis": [
    (r, n) => {
      const mm = pick(r, [63.5, 108, 27, 65.4, 58.7]);
      const el = mm === 27 ? 3 : 2;
      const I = pick(r, [1, 2, 2.5, 5]);
      const t = pick(r, [1930, 3860, 965, 193]);
      const m = round((mm * I * t) / (el * F), 3);
      const name = mm === 63.5 ? "Cu" : mm === 108 ? "Ag" : mm === 27 ? "Al" : mm === 65.4 ? "Zn" : "Ni";
      return numeric(
        `u2-el-g-m-${n}-${mm}-${I}-${t}`,
        `Mass of ${name} (M = ${mm} g mol⁻¹, n = ${el}) deposited by ${I} A for ${t} s. F = 96500 C mol⁻¹.`,
        m,
        `m = (M I t)/(n F) = (${mm} × ${I} × ${t})/(${el} × 96500) = ${m} g.`,
        { tolerance: 0.02, unit: "g" },
      );
    },
    (r, n) => {
      const I = pick(r, [1, 2, 5, 10]);
      const tMin = pick(r, [16.08, 32.17, 48.25, 80.4]);
      const t = round(tMin * 60, 0);
      const mol = round((I * t) / F, 4);
      return numeric(
        `u2-el-g-mol-${n}-${I}-${t}`,
        `Moles of electrons passed by ${I} A in ${tMin} min. F = 96500 C mol⁻¹.`,
        mol,
        `Q = It = ${I} × ${t} C; moles of e⁻ = Q/F = ${mol}.`,
        { tolerance: 0.002, unit: "mol" },
      );
    },
  ],
  "u3-rate": [
    (r, n) => {
      const dC = pick(r, [0.02, 0.04, 0.05, 0.1, 0.2]);
      const dt = pick(r, [10, 20, 25, 50, 100]);
      const rate = round(dC / dt, 5);
      return numeric(
        `u3-rate-g-${n}-${dC}-${dt}`,
        `A reactant concentration falls by ${dC} mol L⁻¹ in ${dt} s. Average rate of disappearance?`,
        rate,
        `Average rate = Δ[R]/Δt = ${dC}/${dt} = ${rate} mol L⁻¹ s⁻¹.`,
        { tolerance: rate * 0.02 + 1e-6, unit: "mol L⁻¹ s⁻¹" },
      );
    },
  ],
  "u3-order": [
    (r, n) => {
      const a = pick(r, [1, 2]);
      const b = pick(r, [0, 1, 2]);
      const overall = a + b;
      const labels = ["0", "1", "2", "3", "4"];
      const options = labels.slice(0, 4);
      const idx = Math.min(overall, 3);
      return mcq(
        `u3-ord-g-${n}-${a}-${b}`,
        `Rate = k [A]${a === 1 ? "" : "²"} [B]${b === 0 ? "⁰" : b === 1 ? "" : "²"}. Overall order is`,
        options,
        idx,
        `Order is the sum of exponents: ${a} + ${b} = ${overall}.`,
      );
    },
    (r, n) =>
      tf(
        `u3-ord-g-mol-${n}`,
        "Molecularity can be zero, and can be a fraction.",
        false,
        "Molecularity is the number of molecules that collide in an elementary step — a positive integer. Order is experimental and can be zero or fractional.",
      ),
  ],
  "u3-integrated": [
    (r, n) => {
      const t12 = pick(r, [10, 12, 20, 30, 69.3, 120]);
      const k = round(0.693 / t12, 4);
      return numeric(
        `u3-int-g-k-${n}-${t12}`,
        `First-order reaction, t½ = ${t12} min. Rate constant k in min⁻¹?`,
        k,
        `t½ = 0.693 / k ⇒ k = 0.693 / ${t12} = ${k} min⁻¹.`,
        { tolerance: 0.002, unit: "min⁻¹" },
      );
    },
    (r, n) => {
      const k = pick(r, [0.0693, 0.0231, 0.01155, 0.1386]);
      const t12 = round(0.693 / k, 1);
      return numeric(
        `u3-int-g-t-${n}-${k}`,
        `First-order, k = ${k} min⁻¹. Half-life in minutes?`,
        t12,
        `t½ = 0.693 / k = 0.693 / ${k} = ${t12} min. Independent of starting concentration.`,
        { tolerance: 0.3, unit: "min" },
      );
    },
    (r, n) => {
      const k = pick(r, [0.02, 0.05, 0.1, 0.2]);
      const t = pick(r, [10, 20, 40, 50]);
      const a0 = pick(r, [0.4, 0.5, 0.8, 1]);
      const a = round(a0 - k * t, 3);
      if (a <= 0) return null;
      return numeric(
        `u3-int-g-z-${n}-${k}-${t}-${a0}`,
        `Zero-order: k = ${k} mol L⁻¹ min⁻¹, [A]0 = ${a0} M. [A] after ${t} min?`,
        a,
        `[A] = [A]0 − k t = ${a0} − ${k}×${t} = ${a} M.`,
        { tolerance: 0.01, unit: "M" },
      );
    },
    (r, n) => {
      const halves = pick(r, [1, 2, 3, 4]);
      const left = round(100 / 2 ** halves, 2);
      return numeric(
        `u3-int-g-left-${n}-${halves}`,
        `First-order: after ${halves} half-life${halves === 1 ? "" : "ves"}, what % of reactant remains?`,
        left,
        `(1/2)^${halves} × 100 = ${left} %.`,
        { tolerance: 0.2, unit: "%" },
      );
    },
  ],
  "u3-arrhenius": [
    (r, n) => {
      const t1 = 300;
      const t2 = pick(r, [310, 320, 330]);
      const Ea = pick(r, [50, 54, 60, 72]);
      const ratio = Math.exp(((Ea * 1000) / 8.314) * (1 / t1 - 1 / t2));
      const ans = round(ratio, 2);
      return numeric(
        `u3-arr-g-${n}-${t2}-${Ea}`,
        `k2/k1 if Ea = ${Ea} kJ mol⁻¹, T1 = 300 K, T2 = ${t2} K. R = 8.314 J K⁻¹ mol⁻¹. 2 d.p.`,
        ans,
        `ln(k2/k1) = (Ea/R)(1/T1 − 1/T2). k2/k1 ≈ ${ans}. A 10 K rise near room T often roughly doubles k when Ea ~ 50 kJ.`,
        { tolerance: 0.15 },
      );
    },
    (r, n) =>
      tap(
        `u3-arr-g-cat-${n}`,
        "A catalyst speeds a reaction by",
        [
          "increasing the kinetic energy of every molecule",
          "providing a path with lower Ea",
          "shifting equilibrium to products",
          "increasing ΔG",
        ],
        1,
        "Same reactants and products (ΔG unchanged). A new path with lower activation energy. Both forward and reverse rates rise.",
      ),
  ],
  "u4-tm": [
    (r, n) => {
      const unpaired = pick(r, [1, 2, 3, 4, 5]);
      const ans = mu(unpaired);
      const ion =
        unpaired === 1
          ? "Ti³⁺ (d¹)"
          : unpaired === 2
            ? "V³⁺ (d²)"
            : unpaired === 3
              ? "Cr³⁺ (d³)"
              : unpaired === 4
                ? "Fe²⁺ high-spin (d⁶)"
                : "Mn²⁺ / Fe³⁺ high-spin (d⁵)";
      return numeric(
        `u4-tm-g-mu-${n}-${unpaired}`,
        `Spin-only magnetic moment (BM, 2 d.p.) for ${ion}. μ = √n(n+2), n = unpaired electrons.`,
        ans,
        `n = ${unpaired}, μ = √${unpaired}×${unpaired + 2} = √${unpaired * (unpaired + 2)} = ${ans} BM.`,
        { tolerance: 0.05, unit: "BM" },
      );
    },
  ],
  "u4-props": [
    (r, n) => {
      const unpaired = pick(r, [0, 1, 2, 3, 5]);
      const ans = mu(unpaired);
      return numeric(
        `u4-pr-g-mu-${n}-${unpaired}`,
        `μ (spin-only, BM, 2 d.p.) if there are ${unpaired} unpaired electron${unpaired === 1 ? "" : "s"}.`,
        ans,
        `μ = √n(n+2) = ${ans} BM.${unpaired === 0 ? " Diamagnetic." : ""}`,
        { tolerance: 0.05, unit: "BM" },
      );
    },
  ],
  "u4-kmno4": [
    (r, n) => {
      const mmol = pick(r, [2, 4, 5, 8, 10]);
      const medium = pick(r, ["acid", "neutral"]);
      const nf = medium === "acid" ? 5 : 3;
      const meq = mmol * nf;
      return numeric(
        `u4-km-g-eq-${n}-${mmol}-${nf}`,
        `${mmol} mmol KMnO4 in ${medium} medium. Milliequivalents of KMnO4? (n-factor ${nf})`,
        meq,
        `n-factor of MnO4⁻ is ${nf} (${medium}). meq = ${mmol} × ${nf} = ${meq}.`,
        { tolerance: 0.1 },
      );
    },
  ],
  "u5-cft": [
    (r, n) => {
      const cases = [
        { name: "high-spin Fe³⁺ (d⁵, e.g. [FeF6]³⁻)", n: 5 },
        { name: "low-spin Fe³⁺ (d⁵, e.g. [Fe(CN)6]³⁻)", n: 1 },
        { name: "high-spin Co²⁺ (d⁷ octahedral)", n: 3 },
        { name: "low-spin Co³⁺ (d⁶, e.g. [Co(NH3)6]³⁺)", n: 0 },
        { name: "[NiCl4]²⁻ tetrahedral (d⁸)", n: 2 },
        { name: "[Ni(CN)4]²⁻ square planar (d⁸)", n: 0 },
      ] as const;
      const c = pick(r, cases);
      return numeric(
        `u5-cft-g-n-${n}-${c.n}-${c.name.length}`,
        `Number of unpaired electrons in ${c.name}?`,
        c.n,
        `${c.name} → ${c.n} unpaired. High-spin fills eg before pairing; low-spin pairs in t2g first.`,
        { tolerance: 0 },
      );
    },
    (r, n) => {
      const d = pick(r, [1, 2, 3]);
      const val = round(-0.4 * d, 2);
      return numeric(
        `u5-cft-g-cfse-${n}-${d}`,
        `CFSE in units of Δo (2 d.p., include sign) for octahedral d${d}. t2g = −0.4 Δo each. Ignore pairing energy.`,
        val,
        `d${d} is t2g${d} eg0: ${d} × (−0.4) = ${val} Δo.`,
        { tolerance: 0.03, unit: "Δo" },
      );
    },
  ],
  "u5-names": [
    (r, n) => {
      const rows = [
        { f: "[Co(NH3)6]Cl3", os: 3 },
        { f: "[Ni(CO)4]", os: 0 },
        { f: "K4[Fe(CN)6]", os: 2 },
        { f: "K3[Fe(CN)6]", os: 3 },
        { f: "[Cu(NH3)4]SO4", os: 2 },
        { f: "[PtCl4]²⁻", os: 2 },
        { f: "[Co(NH3)5Cl]Cl2", os: 3 },
        { f: "[Ni(CN)4]²⁻", os: 2 },
      ];
      const row = pick(r, rows);
      return numeric(
        `u5-nm-g-os-${n}-${row.f}`,
        `Oxidation state of the metal in ${row.f}? Sign is positive unless 0.`,
        row.os,
        `Count charges of ligands and counter-ions. Metal OS = ${row.os}.`,
        { tolerance: 0 },
      );
    },
  ],
  "u6-sn": [
    (r, n) =>
      mcq(
        `u6-sn-g-${n}-${Math.floor(r() * 4)}`,
        pick(r, [
          "Which substrate is fastest in SN1?",
          "Carbocation stability (and SN1 rate) is highest for which halide type?",
        ]),
        ["methyl", "1°", "2°", "3°"],
        3,
        "3° carbocations are the most stable. SN1: 3° > 2° > 1° > methyl. SN2 is the reverse.",
      ),
    (r, n) =>
      tf(
        `u6-sn-g-inv-${n}`,
        pick(r, [
          "SN2 proceeds with inversion of configuration at a chiral carbon.",
          "SN1 typically racemises a chiral carbon because the cation is planar.",
        ]),
        true,
        "SN2 = Walden inversion (backside). SN1 = planar carbocation, attack from both faces.",
      ),
  ],
  "u8-acids": [
    (r, n) => {
      const pairs = [
        { q: "Which is the stronger acid: ClCH2COOH or CH3COOH?", a: 0, opts: ["ClCH2COOH", "CH3COOH", "equal", "neither is acidic"] },
        { q: "Which is the stronger acid: FCH2COOH or ClCH2COOH?", a: 0, opts: ["FCH2COOH", "ClCH2COOH", "equal", "CH4"] },
        { q: "Which is the stronger acid: HCOOH or CH3COOH?", a: 0, opts: ["HCOOH", "CH3COOH", "equal", "phenol"] },
        { q: "Which is the stronger acid: CCl3COOH or CH3COOH?", a: 0, opts: ["CCl3COOH", "CH3COOH", "equal", "ethanol"] },
        { q: "Which is the stronger acid: p-nitrobenzoic or benzoic?", a: 0, opts: ["p-nitrobenzoic", "benzoic", "equal", "benzene"] },
        { q: "Which is the stronger acid: phenol or ethanol?", a: 0, opts: ["phenol", "ethanol", "equal", "neither"] },
      ];
      const row = pick(r, pairs);
      return mcq(`u8-ac-g-${n}-${row.q.length}`, row.q, row.opts, row.a, "Electron-withdrawing groups (and resonance in phenoxide/carboxylate) strengthen the acid. +I alkyl groups weaken it.");
    },
  ],
  "u10-dna": [
    (r, n) => {
      const a = pick(r, [20, 22, 28, 30, 31]);
      const t = a;
      const gc = 100 - 2 * a;
      const g = gc / 2;
      return numeric(
        `u10-dna-g-g-${n}-${a}`,
        `A double-stranded DNA has ${a}% adenine. % guanine? (Chargaff: A = T, G = C.)`,
        g,
        `A = T = ${a}%, so A+T = ${2 * a}%. G+C = ${gc}%, G = C = ${g}%.`,
        { tolerance: 0.2, unit: "%" },
      );
    },
    (r, n) => {
      const at = pick(r, [2, 4, 5, 8, 10]);
      const gc = pick(r, [3, 4, 6, 9]);
      const h = 2 * at + 3 * gc;
      return numeric(
        `u10-dna-g-h-${n}-${at}-${gc}`,
        `A short dsDNA stretch has ${at} A–T pairs and ${gc} G–C pairs. Total hydrogen bonds?`,
        h,
        `A–T = 2 H-bonds, G–C = 3. Total = 2×${at} + 3×${gc} = ${h}.`,
        { tolerance: 0 },
      );
    },
  ],
};

export function generateQuestions(skillId: string, count: number, seed: number): Exercise[] {
  const list = makers[skillId];
  if (!list?.length || count <= 0) return [];
  const r = mulberry(seed || 1);
  const out: Exercise[] = [];
  let guard = 0;
  while (out.length < count && guard < count * 12) {
    guard += 1;
    const make = list[out.length % list.length]!;
    const q = make(r, out.length + guard);
    if (q && !out.some((e) => e.id === q.id || e.prompt === q.prompt)) out.push(q);
  }
  return out;
}

export function generateMix(count: number, seed: number): Exercise[] {
  const keys = Object.keys(makers);
  const r = mulberry(seed || 1);
  const out: Exercise[] = [];
  let guard = 0;
  while (out.length < count && guard < count * 10) {
    guard += 1;
    const skill = pick(r, keys);
    const list = makers[skill]!;
    const q = list[Math.floor(r() * list.length)]!(r, out.length + guard);
    if (q && !out.some((e) => e.id === q.id || e.prompt === q.prompt)) out.push(q);
  }
  return out;
}

export function hasGenerator(skillId: string) {
  return Boolean(makers[skillId]?.length);
}
