import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { type LabId, LabView } from "@/components/chem-labs";

export const Route = createFileRoute("/labs")({ component: LabsPage });

const LABS: { id: LabId; label: string; unit: string }[] = [
  { id: "nernst", label: "Nernst Cell", unit: "Unit 2" },
  { id: "raoult", label: "Raoult's Law", unit: "Unit 1" },
  { id: "kinetics", label: "Kinetics", unit: "Unit 3" },
  { id: "cft", label: "CFT Splitting", unit: "Unit 5" },
];

function LabsPage() {
  const [active, setActive] = useState<LabId>("nernst");

  return (
    <AppShell>
      <div className="pt-6 pb-8">
        <Link to="/practice" className="inline-flex items-center gap-1 text-sm font-extrabold text-muted">
          <ArrowLeft className="size-4" /> Practice
        </Link>
        <h1 className="mt-2 text-3xl font-black">Chemistry Labs</h1>
        <p className="mt-1 font-bold text-muted">
          Interactive simulators to test formulas, curves, and electron splitting visually.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {LABS.map((lab) => (
            <button
              key={lab.id}
              type="button"
              onClick={() => setActive(lab.id)}
              className={`rounded-full border-2 px-3.5 py-1.5 text-xs font-extrabold uppercase ${
                active === lab.id
                  ? "border-sky bg-sky text-white"
                  : "border-line bg-paper text-muted hover:bg-canvas"
              }`}
            >
              {lab.unit} · {lab.label}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-[20px] border-2 border-line bg-canvas p-4">
          <LabView lab={active} />
        </div>
      </div>
    </AppShell>
  );
}
