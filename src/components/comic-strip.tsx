import type { ComicPanel, ComicProp, ComicStrip } from "@/lib/content/comics";
import { ChemText } from "./chem-text";
import { Mascot } from "./mascot";

const TONE_BG: Record<ComicPanel["tone"], string> = {
  sky: "bg-sky-soft/65",
  duo: "bg-duo-soft/60",
  gold: "bg-[#fff8e1]",
  heart: "bg-heart-soft/60",
  canvas: "bg-canvas",
};

export function ComicStripCard({
  strip,
  badge = "Moleo Comic",
}: {
  strip: ComicStrip;
  badge?: string;
}) {
  return (
    <section className="rounded-[20px] border-2 border-ink bg-paper p-3.5 shadow-[0_3px_0_#3c3c3c]">
      <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
        <span className="rounded-full bg-ink px-2.5 py-0.5 text-[10px] font-black tracking-wider text-white uppercase">
          {badge}
        </span>
        <h3 className="text-sm font-black text-ink sm:text-base">{strip.title}</h3>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {strip.panels.map((panel, idx) => (
          <div
            key={idx}
            className={`relative flex flex-col justify-between rounded-[16px] border-2 border-ink p-3 ${TONE_BG[panel.tone]}`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-ink text-[10px] font-black text-white">
                {idx + 1}
              </span>
              {panel.sfx && (
                <span className="-rotate-3 rounded-md border border-ink bg-gold px-1.5 py-0.5 text-[10px] font-black tracking-wide text-ink shadow-[0_1px_0_#3c3c3c]">
                  {panel.sfx}
                </span>
              )}
            </div>

            <div className="relative mt-2 rounded-[12px] border-2 border-ink bg-paper px-2.5 py-2 text-xs leading-snug font-bold text-ink">
              <ChemText text={panel.dialogue} />
              <span
                aria-hidden="true"
                className="absolute -bottom-2 left-6 size-3 rotate-45 border-r-2 border-b-2 border-ink bg-paper"
              />
            </div>

            <div className="mt-3 flex items-end justify-between px-1">
              <Mascot size={54} face={panel.face} />
              <ComicPropSvg prop={panel.prop} />
            </div>

            {panel.caption && (
              <p className="mt-2 rounded-[8px] border border-ink/20 bg-paper/85 px-2 py-1 text-center text-[11px] font-extrabold text-muted">
                {panel.caption}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function ComicPropSvg({ prop }: { prop: ComicProp }) {
  switch (prop) {
    case "flask":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M18 6h12v4h-2v9l10 17a4 4 0 0 1-3.4 6H13.4A4 4 0 0 1 10 36l10-17v-9h-2V6Z" fill="#ddf4ff" stroke="#3c3c3c" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M14 31h20l3 5a2 2 0 0 1-1.7 3H12.7a2 2 0 0 1-1.7-3l3-5Z" fill="#ce82ff" />
          <circle cx="22" cy="27" r="2" fill="#fff" />
          <circle cx="27" cy="24" r="1.5" fill="#fff" />
        </svg>
      );
    case "soda":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <rect x="14" y="12" width="20" height="30" rx="5" fill="#ff4b4b" stroke="#3c3c3c" strokeWidth="2.5" />
          <rect x="14" y="21" width="20" height="8" fill="#ffffff" />
          <circle cx="20" cy="7" r="2.2" fill="#1cb0f6" />
          <circle cx="27" cy="5" r="2.5" fill="#1cb0f6" />
          <circle cx="30" cy="9" r="1.6" fill="#1cb0f6" />
        </svg>
      );
    case "battery":
      return (
        <svg width="48" height="44" viewBox="0 0 48 44" aria-hidden="true">
          <rect x="6" y="12" width="34" height="24" rx="4" fill="#ffc800" stroke="#3c3c3c" strokeWidth="2.5" />
          <rect x="40" y="18" width="4" height="12" rx="1" fill="#3c3c3c" />
          <path d="M25 16l-6 9h5l-2 7 7-10h-5l1-6Z" fill="#ffffff" stroke="#3c3c3c" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case "catalyst":
      return (
        <svg width="48" height="44" viewBox="0 0 48 44" aria-hidden="true">
          <path d="M6 36 Q 24 4 42 36" fill="none" stroke="#ff4b4b" strokeWidth="2.5" strokeDasharray="4 3" />
          <path d="M6 36 Q 24 18 42 36" fill="none" stroke="#58cc02" strokeWidth="3.5" />
          <circle cx="24" cy="27" r="3" fill="#58cc02" />
        </svg>
      );
    case "crystal":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <polygon points="24,5 39,18 32,41 16,41 9,18" fill="#00cd9c" stroke="#3c3c3c" strokeWidth="2.5" strokeLinejoin="round" />
          <polyline points="9,18 24,24 39,18" fill="none" stroke="#3c3c3c" strokeWidth="2" />
          <line x1="24" y1="5" x2="24" y2="41" stroke="#3c3c3c" strokeWidth="2" />
        </svg>
      );
    case "mirror":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M10 24 Q 24 8 38 24 Z" fill="#1cb0f6" stroke="#3c3c3c" strokeWidth="2.5" />
          <line x1="24" y1="24" x2="24" y2="40" stroke="#3c3c3c" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M24 40a4 4 0 0 0 6 0" fill="none" stroke="#3c3c3c" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case "phenol":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <polygon points="22,8 34,15 34,29 22,36 10,29 10,15" fill="#ffe4f4" stroke="#3c3c3c" strokeWidth="2.5" />
          <circle cx="22" cy="22" r="6" fill="none" stroke="#ff86d0" strokeWidth="2" />
          <line x1="34" y1="15" x2="40" y2="11" stroke="#3c3c3c" strokeWidth="2.5" />
          <circle cx="42" cy="10" r="4" fill="#ff4b4b" stroke="#3c3c3c" strokeWidth="1.5" />
        </svg>
      );
    case "carbonyl":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="18" cy="26" r="7" fill="#ffc800" stroke="#3c3c3c" strokeWidth="2" />
          <text x="18" y="29" textAnchor="middle" fontSize="10" fontWeight="900" fill="#3c3c3c">C</text>
          <line x1="23" y1="19" x2="31" y2="11" stroke="#3c3c3c" strokeWidth="2.5" />
          <line x1="26" y1="22" x2="34" y2="14" stroke="#3c3c3c" strokeWidth="2.5" />
          <circle cx="35" cy="11" r="6" fill="#ff4b4b" stroke="#3c3c3c" strokeWidth="2" />
          <text x="35" y="14" textAnchor="middle" fontSize="9" fontWeight="900" fill="#fff">O</text>
        </svg>
      );
    case "brain":
      return (
        <svg width="48" height="46" viewBox="0 0 48 46" aria-hidden="true">
          <path d="M18 34c-6 0-10-4-10-10 0-4 2-7 5-9 0-5 5-9 11-9 6 0 11 4 11 9 3 2 5 5 5 9 0 6-4 10-10 10H18Z" fill="#ff86d0" stroke="#3c3c3c" strokeWidth="2.5" />
          <path d="M24 8v26M16 18c3 2 3 6 0 8M32 18c-3 2-3 6 0 8" fill="none" stroke="#3c3c3c" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "dna":
      return (
        <svg width="46" height="46" viewBox="0 0 48 48" aria-hidden="true">
          <path d="M14 6c0 10 20 12 20 18s-20 8-20 18" fill="none" stroke="#1cb0f6" strokeWidth="3" strokeLinecap="round" />
          <path d="M34 6c0 10-20 12-20 18s20 8 20 18" fill="none" stroke="#58cc02" strokeWidth="3" strokeLinecap="round" />
          <line x1="17" y1="12" x2="31" y2="12" stroke="#3c3c3c" strokeWidth="2" />
          <line x1="17" y1="36" x2="31" y2="36" stroke="#3c3c3c" strokeWidth="2" />
        </svg>
      );
  }
}
