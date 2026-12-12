import { Link } from "@tanstack/react-router";
import { Flag, Play } from "lucide-react";
import type { ChemUnit, NoteBlock, Skill } from "@/lib/content/types";
import { UNIT_THEME } from "@/lib/utils";
import { Button } from "./ui/button";

export function NotesView({ unit, skill }: { unit: ChemUnit; skill: Skill }) {
  const theme = UNIT_THEME[unit.color] ?? UNIT_THEME["unit-1"]!;

  return (
    <article className="pb-10">
      <div className={`${theme.bg} rounded-[20px] border-b-[6px] border-ink/20 p-5 text-white`}>
        <p className="text-xs font-extrabold tracking-[0.18em] uppercase opacity-80">
          Unit {unit.number} · Guidebook
        </p>
        <h1 className="mt-1 text-2xl font-black">{skill.title}</h1>
        <p className="mt-1 text-sm font-bold opacity-90">{skill.subtitle}</p>
      </div>

      <div className="mt-4 rounded-[16px] border-2 border-heart-soft bg-heart-soft/50 p-4">
        <p className="flex items-center gap-2 text-xs font-extrabold tracking-wide text-heart uppercase">
          <Flag className="size-4" /> Unit exam radar
        </p>
        <ul className="mt-2 space-y-1.5">
          {unit.examFlags.map((f) => (
            <li key={f} className="text-sm font-bold text-ink">
              {f}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 space-y-5">
        {skill.notes.map((block, i) => (
          <Block key={i} block={block} />
        ))}
      </div>

      <div className="sticky bottom-20 mt-8 md:bottom-6">
        <Button asChild className="w-full uppercase">
          <Link to="/lesson/$skillId" params={{ skillId: skill.id }}>
            <Play className="size-4" /> Practice this skill
          </Link>
        </Button>
      </div>
    </article>
  );
}

function Block({ block }: { block: NoteBlock }) {
  switch (block.kind) {
    case "h":
      return <h2 className="pt-2 text-xl font-black text-ink">{block.text}</h2>;
    case "p":
      return <p className="text-[16px] leading-relaxed font-semibold text-ink-soft">{block.text}</p>;
    case "bullets":
      return (
        <ul className="space-y-2">
          {block.items.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-[16px] border-2 border-line bg-canvas px-3 py-2.5 text-[15px] leading-snug font-semibold text-ink"
            >
              <span className="mt-1.5 size-2 shrink-0 rounded-full bg-duo" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "formula":
      return (
        <div className="rounded-[16px] border-2 border-sky bg-sky-soft px-4 py-3">
          <p className="font-mono text-[15px] font-bold break-words text-ink">{block.text}</p>
          {block.note && <p className="mt-1 text-sm font-semibold text-muted">{block.note}</p>}
        </div>
      );
    case "qa":
      return (
        <div className="rounded-[16px] border-2 border-line p-4">
          <p className="text-xs font-extrabold tracking-wide text-sky uppercase">Q</p>
          <p className="text-[16px] font-black text-ink">{block.q}</p>
          <p className="mt-2 text-xs font-extrabold tracking-wide text-duo uppercase">A</p>
          <p className="text-[15px] leading-relaxed font-semibold text-ink-soft">{block.a}</p>
        </div>
      );
    case "example":
      return (
        <div className="rounded-[16px] border-2 border-gold bg-[#fff8e1] p-4">
          <p className="text-xs font-extrabold tracking-wide text-streak uppercase">{block.title}</p>
          <p className="mt-1 text-[15px] leading-relaxed font-semibold text-ink">{block.body}</p>
        </div>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-[16px] border-2 border-line">
          {block.caption && (
            <p className="border-b-2 border-line bg-canvas px-3 py-2 text-xs font-extrabold tracking-wide text-muted uppercase">
              {block.caption}
            </p>
          )}
          <table className="w-full min-w-[320px] text-left text-sm">
            <thead>
              <tr className="bg-canvas">
                {block.headers.map((h) => (
                  <th key={h} className="px-3 py-2 font-black text-ink">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, ri) => (
                <tr key={ri} className="border-t border-line">
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-3 py-2 align-top font-semibold text-ink-soft">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "compare":
      return (
        <div>
          <h3 className="mb-2 text-lg font-black">{block.title}</h3>
          <div className="grid gap-3 sm:grid-cols-2">
            <CompareCard title={block.left.title} items={block.left.items} tone="sky" />
            <CompareCard title={block.right.title} items={block.right.items} tone="duo" />
          </div>
        </div>
      );
    case "exam":
      return (
        <ul className="space-y-2">
          {block.items.map((item) => (
            <li key={item} className="rounded-[16px] bg-heart-soft px-3 py-2 font-bold text-ink">
              {item}
            </li>
          ))}
        </ul>
      );
  }
}

function CompareCard({ title, items, tone }: { title: string; items: string[]; tone: "sky" | "duo" }) {
  return (
    <div
      className={
        tone === "sky"
          ? "rounded-[16px] border-2 border-sky bg-sky-soft p-3"
          : "rounded-[16px] border-2 border-duo bg-duo-soft p-3"
      }
    >
      <p className="font-black text-ink">{title}</p>
      <ul className="mt-2 space-y-1.5">
        {items.map((it) => (
          <li key={it} className="text-sm font-semibold text-ink-soft">
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}
