import { useMemo, useState } from "react";

export type LabId = "raoult" | "nernst" | "kinetics" | "cft";

export function labForSkill(skillId: string): LabId | null {
  if (skillId === "u1-raoult" || skillId === "u1-ideal") return "raoult";
  if (skillId === "u2-cells" || skillId === "u2-nernst") return "nernst";
  if (skillId === "u3-rate" || skillId === "u3-integrated") return "kinetics";
  if (skillId === "u5-cft") return "cft";
  return null;
}

export function SkillLab({ skillId }: { skillId: string }) {
  const lab = labForSkill(skillId);
  if (!lab) return null;
  return (
    <section className="mt-6 rounded-[20px] border-2 border-sky bg-sky-soft/25 p-4">
      <p className="text-xs font-extrabold tracking-wide text-sky uppercase">Interactive Lab</p>
      <div className="mt-2">
        <LabView lab={lab} />
      </div>
    </section>
  );
}

export function LabView({ lab }: { lab: LabId }) {
  switch (lab) {
    case "raoult":
      return <RaoultLab />;
    case "nernst":
      return <NernstLab />;
    case "kinetics":
      return <KineticsLab />;
    case "cft":
      return <CftLab />;
  }
}

function RaoultLab() {
  const [p1, setP1] = useState(120);
  const [p2, setP2] = useState(360);
  const [mode, setMode] = useState<"ideal" | "pos" | "neg">("ideal");
  const [x2, setX2] = useState(0.4);

  const curve = useMemo(() => {
    const dev = mode === "ideal" ? 0 : mode === "pos" ? 0.55 : -0.45;
    const pts1: string[] = [];
    const pts2: string[] = [];
    const ptsTot: string[] = [];
    const maxP = Math.max(p1, p2) * 1.28;

    for (let step = 0; step <= 20; step++) {
      const x = step / 20;
      const x1 = 1 - x;
      const factor = 1 + dev * x * x1 * 4;
      const vp1 = p1 * x1 * factor;
      const vp2 = p2 * x * factor;
      const tot = vp1 + vp2;
      const px = 20 + x * 260;
      const y1 = 140 - (vp1 / maxP) * 120;
      const y2 = 140 - (vp2 / maxP) * 120;
      const yt = 140 - (tot / maxP) * 120;
      pts1.push(`${px},${y1.toFixed(1)}`);
      pts2.push(`${px},${y2.toFixed(1)}`);
      ptsTot.push(`${px},${yt.toFixed(1)}`);
    }
    const factorNow = 1 + dev * x2 * (1 - x2) * 4;
    const vp1Now = Math.round(p1 * (1 - x2) * factorNow);
    const vp2Now = Math.round(p2 * x2 * factorNow);
    const totNow = vp1Now + vp2Now;
    return { pts1, pts2, ptsTot, maxP, vp1Now, vp2Now, totNow };
  }, [mode, p1, p2, x2]);

  const cursorX = 20 + x2 * 260;

  return (
    <div>
      <h3 className="text-lg font-black text-ink">Raoult’s Law & Deviations</h3>
      <p className="text-xs font-bold text-muted">
        Slide mole fraction x₂ or switch deviation type to inspect partial & total vapour pressure.
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {(
          [
            { id: "ideal", label: "Ideal" },
            { id: "pos", label: "+ Deviation (min azeotrope)" },
            { id: "neg", label: "− Deviation (max azeotrope)" },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`rounded-full border-2 px-3 py-1 text-xs font-extrabold ${
              mode === m.id
                ? "border-sky bg-sky text-white"
                : "border-line bg-paper text-muted"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 300 160" className="mt-3 w-full rounded-[16px] border-2 border-line bg-paper">
        <line x1="20" y1="140" x2="280" y2="140" stroke="#e5e5e5" strokeWidth="2" />
        <line x1="20" y1="20" x2="20" y2="140" stroke="#e5e5e5" strokeWidth="2" />
        <polyline fill="none" stroke="#1cb0f6" strokeWidth="2.5" strokeDasharray="4 3" points={curve.pts1.join(" ")} />
        <polyline fill="none" stroke="#ff9600" strokeWidth="2.5" strokeDasharray="4 3" points={curve.pts2.join(" ")} />
        <polyline fill="none" stroke="#58cc02" strokeWidth="3.5" points={curve.ptsTot.join(" ")} />
        <line x1={cursorX} y1="18" x2={cursorX} y2="140" stroke="#3c3c3c" strokeWidth="1.5" strokeDasharray="2 2" />
        <text x="20" y="154" fontSize="10" fontWeight="700" fill="#777">x₂ = 0</text>
        <text x="248" y="154" fontSize="10" fontWeight="700" fill="#777">x₂ = 1</text>
      </svg>

      <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs font-extrabold">
        <div className="rounded-[12px] border border-line bg-paper p-2 text-sky">
          p₁ = {curve.vp1Now} mmHg
        </div>
        <div className="rounded-[12px] border border-line bg-paper p-2 text-streak">
          p₂ = {curve.vp2Now} mmHg
        </div>
        <div className="rounded-[12px] border border-duo bg-duo-soft p-2 text-duo-press">
          Ptotal = {curve.totNow} mmHg
        </div>
      </div>

      <div className="mt-3 grid gap-2 text-xs font-bold text-muted sm:grid-cols-3">
        <label className="flex flex-col gap-1">
          <span>x₂ = {x2.toFixed(2)}</span>
          <input type="range" min="0" max="1" step="0.05" value={x2} onChange={(e) => setX2(Number(e.target.value))} />
        </label>
        <label className="flex flex-col gap-1">
          <span>p₁° = {p1} mmHg</span>
          <input type="range" min="60" max="300" step="20" value={p1} onChange={(e) => setP1(Number(e.target.value))} />
        </label>
        <label className="flex flex-col gap-1">
          <span>p₂° = {p2} mmHg</span>
          <input type="range" min="160" max="540" step="20" value={p2} onChange={(e) => setP2(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}

const ELECTRODES = [
  { id: "zn", metal: "Zn", ion: "Zn²⁺", e0: -0.76, n: 2, color: "#78909c" },
  { id: "fe", metal: "Fe", ion: "Fe²⁺", e0: -0.44, n: 2, color: "#8d6e63" },
  { id: "cu", metal: "Cu", ion: "Cu²⁺", e0: 0.34, n: 2, color: "#e07a3f" },
  { id: "ag", metal: "Ag", ion: "Ag⁺", e0: 0.8, n: 1, color: "#cfd8dc" },
] as const;

const CONCS = [0.001, 0.01, 0.1, 1, 2];

function NernstLab() {
  const [anodeIdx, setAnodeIdx] = useState(0); // Zn
  const [cathodeIdx, setCathodeIdx] = useState(2); // Cu
  const [cAnode, setCAnode] = useState(1);
  const [cCathode, setCCathode] = useState(1);

  const anode = ELECTRODES[anodeIdx]!;
  const cathode = ELECTRODES[cathodeIdx]!;
  const n = anode.n === cathode.n ? anode.n : 2;
  const e0Cell = cathode.e0 - anode.e0;

  // Reaction: Anode(s) + Cathode_ion^n+ -> Anode_ion^n+ + Cathode(s)
  const aPow = anode.n === 1 && n === 2 ? cAnode * cAnode : cAnode;
  const cPow = cathode.n === 1 && n === 2 ? cCathode * cCathode : cCathode;
  const q = aPow / cPow;
  const eCell = e0Cell - (0.059 / n) * Math.log10(q);
  const dG = -n * 96.5 * eCell; // kJ/mol

  return (
    <div>
      <h3 className="text-lg font-black text-ink">Galvanic Cell & Nernst Simulator</h3>
      <p className="text-xs font-bold text-muted">
        Pick anode & cathode half-cells and vary concentrations at 298 K.
      </p>

      <svg viewBox="0 0 300 135" className="mt-3 w-full rounded-[16px] border-2 border-line bg-paper">
        {/* Beakers */}
        <rect x="26" y="55" width="76" height="65" rx="8" fill="#ddf4ff" stroke="#1cb0f6" strokeWidth="2" />
        <rect x="198" y="55" width="76" height="65" rx="8" fill="#ddf4ff" stroke="#1cb0f6" strokeWidth="2" />
        {/* Salt bridge */}
        <path d="M 82 72 V 38 H 218 V 72" fill="none" stroke="#afafaf" strokeWidth="10" strokeLinecap="round" />
        <path d="M 82 72 V 38 H 218 V 72" fill="none" stroke="#f7f7f7" strokeWidth="5" strokeLinecap="round" />
        {/* Electrodes */}
        <rect x="44" y="34" width="16" height="68" rx="3" fill={anode.color} stroke="#3c3c3c" strokeWidth="1.5" />
        <rect x="240" y="34" width="16" height="68" rx="3" fill={cathode.color} stroke="#3c3c3c" strokeWidth="1.5" />
        {/* Wire & Voltmeter */}
        <path d="M 52 34 V 16 H 248 V 34" fill="none" stroke="#3c3c3c" strokeWidth="2" />
        <circle cx="150" cy="16" r="14" fill="#ffffff" stroke="#3c3c3c" strokeWidth="2" />
        <text x="150" y="20" textAnchor="middle" fontSize="9" fontWeight="900" fill={eCell > 0 ? "#58a700" : "#ff4b4b"}>
          {eCell.toFixed(2)}V
        </text>
        <text x="64" y="112" textAnchor="middle" fontSize="10" fontWeight="800" fill="#3c3c3c">
          {anode.metal} ({cAnode}M)
        </text>
        <text x="236" y="112" textAnchor="middle" fontSize="10" fontWeight="800" fill="#3c3c3c">
          {cathode.metal} ({cCathode}M)
        </text>
        {eCell > 0 && (
          <text x="102" y="12" fontSize="9" fontWeight="900" fill="#ff9600">
            e⁻ →
          </text>
        )}
      </svg>

      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="rounded-[12px] border border-line bg-paper p-2">
          <p className="font-extrabold text-muted uppercase">Anode (Oxidation)</p>
          <select
            value={anodeIdx}
            onChange={(e) => setAnodeIdx(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-line bg-canvas p-1.5 font-bold"
          >
            {ELECTRODES.map((el, i) => (
              <option key={el.id} value={i}>
                {el.metal} | {el.ion} ({el.e0 >= 0 ? `+${el.e0}` : el.e0}V)
              </option>
            ))}
          </select>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {CONCS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCAnode(c)}
                className={`rounded-md px-1.5 py-0.5 font-bold ${
                  cAnode === c ? "bg-sky text-white" : "bg-canvas text-muted"
                }`}
              >
                {c}M
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-[12px] border border-line bg-paper p-2">
          <p className="font-extrabold text-muted uppercase">Cathode (Reduction)</p>
          <select
            value={cathodeIdx}
            onChange={(e) => setCathodeIdx(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-line bg-canvas p-1.5 font-bold"
          >
            {ELECTRODES.map((el, i) => (
              <option key={el.id} value={i}>
                {el.ion} | {el.metal} ({el.e0 >= 0 ? `+${el.e0}` : el.e0}V)
              </option>
            ))}
          </select>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {CONCS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCCathode(c)}
                className={`rounded-md px-1.5 py-0.5 font-bold ${
                  cCathode === c ? "bg-sky text-white" : "bg-canvas text-muted"
                }`}
              >
                {c}M
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-3 gap-2 text-center text-xs font-extrabold">
        <div className="rounded-[12px] border border-line bg-paper p-2">
          E°cell = {e0Cell.toFixed(2)} V
        </div>
        <div className="rounded-[12px] border border-line bg-paper p-2">
          Q = {q < 0.01 ? q.toExponential(1) : q.toFixed(2)}
        </div>
        <div
          className={`rounded-[12px] border p-2 ${
            eCell > 0
              ? "border-duo bg-duo-soft text-duo-press"
              : "border-heart bg-heart-soft text-heart"
          }`}
        >
          ΔG = {dG.toFixed(1)} kJ
        </div>
      </div>
    </div>
  );
}

function KineticsLab() {
  const [order, setOrder] = useState<0 | 1 | 2>(1);
  const [a0, setA0] = useState(1.0);
  const [k, setK] = useState(0.1);

  const tHalf =
    order === 0 ? a0 / (2 * k) : order === 1 ? 0.693 / k : 1 / (k * a0);

  const points = useMemo(() => {
    const tMax = Math.max(10, Math.min(60, tHalf * 3.2));
    const pts: string[] = [];
    for (let s = 0; s <= 24; s++) {
      const t = (s / 24) * tMax;
      const a =
        order === 0
          ? Math.max(0, a0 - k * t)
          : order === 1
            ? a0 * Math.exp(-k * t)
            : a0 / (1 + k * a0 * t);
      const px = 20 + (s / 24) * 260;
      const py = 130 - (a / 2.0) * 105;
      pts.push(`${px.toFixed(1)},${py.toFixed(1)}`);
    }
    const halfX = 20 + Math.min(1, tHalf / tMax) * 260;
    const halfY = 130 - ((a0 / 2) / 2.0) * 105;
    return { pts, halfX, halfY, tMax };
  }, [a0, k, order, tHalf]);

  return (
    <div>
      <h3 className="text-lg font-black text-ink">Reaction Order & Half-Life Plotter</h3>
      <p className="text-xs font-bold text-muted">
        Compare concentration [A] vs time t and see how t½ depends on [A]₀.
      </p>

      <div className="mt-3 flex gap-2">
        {([0, 1, 2] as const).map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => setOrder(o)}
            className={`rounded-full border-2 px-3 py-1 text-xs font-extrabold ${
              order === o ? "border-sky bg-sky text-white" : "border-line bg-paper text-muted"
            }`}
          >
            {o === 0 ? "Zero order" : o === 1 ? "First order" : "Second order"}
          </button>
        ))}
      </div>

      <svg viewBox="0 0 300 150" className="mt-3 w-full rounded-[16px] border-2 border-line bg-paper">
        <line x1="20" y1="130" x2="280" y2="130" stroke="#e5e5e5" strokeWidth="2" />
        <line x1="20" y1="20" x2="20" y2="130" stroke="#e5e5e5" strokeWidth="2" />
        <polyline fill="none" stroke="#ff9600" strokeWidth="3.5" points={points.pts.join(" ")} />
        <circle cx={points.halfX} cy={points.halfY} r="4.5" fill="#1cb0f6" />
        <text x="26" y="144" fontSize="10" fontWeight="700" fill="#777">t = 0</text>
        <text x="240" y="144" fontSize="10" fontWeight="700" fill="#777">t = {points.tMax.toFixed(0)}m</text>
      </svg>

      <div className="mt-2 grid grid-cols-2 gap-2 text-center text-xs font-extrabold">
        <div className="rounded-[12px] border border-line bg-paper p-2">
          t½ = {tHalf.toFixed(2)} min
        </div>
        <div className="rounded-[12px] border border-sky bg-sky-soft p-2 text-sky">
          {order === 0 ? "t½ ∝ [A]₀" : order === 1 ? "t½ independent of [A]₀" : "t½ ∝ 1/[A]₀"}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 text-xs font-bold text-muted">
        <label className="flex flex-col gap-1">
          <span>[A]₀ = {a0.toFixed(2)} M</span>
          <input type="range" min="0.4" max="2" step="0.2" value={a0} onChange={(e) => setA0(Number(e.target.value))} />
        </label>
        <label className="flex flex-col gap-1">
          <span>k = {k.toFixed(2)}</span>
          <input type="range" min="0.04" max="0.3" step="0.02" value={k} onChange={(e) => setK(Number(e.target.value))} />
        </label>
      </div>
    </div>
  );
}

export function computeCftGround(dCount: number, strongField: boolean) {
  let rem = dCount;
  const t2gUp = Math.min(3, rem);
  rem -= t2gUp;
  let egUp = 0;
  let t2gDown = 0;
  let egDown = 0;

  if (strongField) {
    t2gDown = Math.min(3, rem);
    rem -= t2gDown;
    egUp = Math.min(2, rem);
    rem -= egUp;
    egDown = Math.min(2, rem);
  } else {
    egUp = Math.min(2, rem);
    rem -= egUp;
    t2gDown = Math.min(3, rem);
    rem -= t2gDown;
    egDown = Math.min(2, rem);
  }

  const t2g = t2gUp + t2gDown;
  const eg = egUp + egDown;
  const unpaired = (t2gUp - t2gDown) + (egUp - egDown);
  const cfse = Math.round((-0.4 * t2g + 0.6 * eg) * 100) / 100;
  const mu = Math.round(Math.sqrt(unpaired * (unpaired + 2)) * 100) / 100;
  return { t2gUp, t2gDown, egUp, egDown, t2g, eg, unpaired, cfse, mu };
}

function CftLab() {
  const [dCount, setDCount] = useState(5);
  const [strong, setStrong] = useState(false);
  const state = computeCftGround(dCount, strong);

  return (
    <div>
      <h3 className="text-lg font-black text-ink">Octahedral Crystal Field Splitting</h3>
      <p className="text-xs font-bold text-muted">
        Choose d-electron count and ligand strength to inspect t₂g / e_g filling, CFSE, and μ.
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1 rounded-full border-2 border-line bg-paper px-2 py-1 text-xs font-black">
          <button
            type="button"
            onClick={() => setDCount((d) => Math.max(1, d - 1))}
            className="size-6 rounded-full bg-canvas hover:bg-line"
          >
            −
          </button>
          <span className="px-2">d{dCount}</span>
          <button
            type="button"
            onClick={() => setDCount((d) => Math.min(9, d + 1))}
            className="size-6 rounded-full bg-canvas hover:bg-line"
          >
            +
          </button>
        </div>

        <button
          type="button"
          onClick={() => setStrong(false)}
          className={`rounded-full border-2 px-3 py-1 text-xs font-extrabold ${
            !strong ? "border-sky bg-sky text-white" : "border-line bg-paper text-muted"
          }`}
        >
          Weak field (high spin)
        </button>
        <button
          type="button"
          onClick={() => setStrong(true)}
          className={`rounded-full border-2 px-3 py-1 text-xs font-extrabold ${
            strong ? "border-sky bg-sky text-white" : "border-line bg-paper text-muted"
          }`}
        >
          Strong field (low spin)
        </button>
      </div>

      <div className="mt-3 rounded-[16px] border-2 border-line bg-paper p-4">
        <div className="flex flex-col items-center">
          <p className="text-[11px] font-extrabold text-muted uppercase">e_g (+0.6 Δ₀)</p>
          <div className="mt-1 flex gap-2">
            {[0, 1].map((idx) => (
              <OrbitalBox
                key={idx}
                up={idx < state.egUp}
                down={idx < state.egDown}
              />
            ))}
          </div>
          <div className="my-2 w-40 border-t border-dashed border-line" />
          <div className="flex gap-2">
            {[0, 1, 2].map((idx) => (
              <OrbitalBox
                key={idx}
                up={idx < state.t2gUp}
                down={idx < state.t2gDown}
              />
            ))}
          </div>
          <p className="mt-1 text-[11px] font-extrabold text-muted uppercase">t₂g (−0.4 Δ₀)</p>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-3 gap-2 text-center text-xs font-extrabold">
        <div className="rounded-[12px] border border-line bg-paper p-2">
          t₂g^{state.t2g} e_g^{state.eg}
        </div>
        <div className="rounded-[12px] border border-line bg-paper p-2">
          CFSE = {state.cfse} Δ₀
        </div>
        <div className="rounded-[12px] border border-duo bg-duo-soft p-2 text-duo-press">
          n={state.unpaired} · μ={state.mu} BM
        </div>
      </div>
    </div>
  );
}

function OrbitalBox({ up, down }: { up: boolean; down: boolean }) {
  return (
    <div className="flex h-11 w-11 items-center justify-center gap-0.5 rounded-[10px] border-2 border-line bg-canvas text-lg font-black text-ink">
      <span className={up ? "text-sky" : "text-transparent"}>↑</span>
      <span className={down ? "text-duo-press" : "text-transparent"}>↓</span>
    </div>
  );
}
