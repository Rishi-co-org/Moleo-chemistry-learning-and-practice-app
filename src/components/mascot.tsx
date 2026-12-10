import { cn } from "@/lib/cn";

type Face = "idle" | "cheer" | "sad" | "think" | "wow";

export function Mascot({
  face = "idle",
  size = 120,
  className,
  wiggle = false,
}: {
  face?: Face;
  size?: number;
  className?: string;
  wiggle?: boolean;
}) {
  const mouth =
    face === "cheer"
      ? "M 38 70 Q 50 82 62 70"
      : face === "sad"
        ? "M 38 78 Q 50 70 62 78"
        : face === "wow"
          ? "M 46 70 a 4 6 0 1 0 8 0 a 4 6 0 1 0 -8 0"
          : face === "think"
            ? "M 40 74 Q 50 78 60 72"
            : "M 40 72 Q 50 78 60 72";

  const browY = face === "sad" ? 44 : face === "think" ? 42 : 46;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 110"
      className={cn(wiggle && "moleo-wiggle", className)}
      aria-hidden="true"
    >
      <ellipse cx="50" cy="98" rx="22" ry="6" fill="#d4d4d4" opacity="0.5" />
      <ellipse cx="50" cy="62" rx="32" ry="34" fill="#8d6e4c" />
      <ellipse cx="22" cy="58" rx="10" ry="12" fill="#6f5138" />
      <ellipse cx="78" cy="58" rx="10" ry="12" fill="#6f5138" />
      <ellipse cx="22" cy="58" rx="6" ry="7" fill="#e7b8c8" />
      <ellipse cx="78" cy="58" rx="6" ry="7" fill="#e7b8c8" />
      <ellipse cx="50" cy="66" rx="18" ry="16" fill="#f3cfc0" />
      <circle cx="50" cy="64" r="5.5" fill="#e89aa8" />
      <ellipse cx="50" cy="67" rx="3.2" ry="2.2" fill="#c46b7a" />
      <path d="M18 40 h20 a14 14 0 0 1 14 0 h20" fill="none" stroke="#2b2b2b" strokeWidth="7" strokeLinecap="round" />
      <circle cx="38" cy="48" r="9" fill="#f4f7fb" stroke="#2b2b2b" strokeWidth="3" />
      <circle cx="62" cy="48" r="9" fill="#f4f7fb" stroke="#2b2b2b" strokeWidth="3" />
      <circle cx="38" cy="49" r="3.2" fill="#1a1a1a" />
      <circle cx="62" cy="49" r="3.2" fill="#1a1a1a" />
      <circle cx="39.4" cy="47.6" r="1.1" fill="#fff" />
      <circle cx="63.4" cy="47.6" r="1.1" fill="#fff" />
      <path d={`M 30 ${browY} Q 38 ${browY - (face === "sad" ? 2 : 4)} 44 ${browY}`} fill="none" stroke="#2b2b2b" strokeWidth="2.2" strokeLinecap="round" />
      <path d={`M 56 ${browY} Q 62 ${browY - (face === "sad" ? 2 : 4)} 70 ${browY}`} fill="none" stroke="#2b2b2b" strokeWidth="2.2" strokeLinecap="round" />
      <path d={mouth} fill="none" stroke="#7a3b46" strokeWidth="2.6" strokeLinecap="round" />
      {face === "cheer" && <circle cx="28" cy="68" r="4" fill="#f0a3b0" opacity="0.8" />}
      {face === "cheer" && <circle cx="72" cy="68" r="4" fill="#f0a3b0" opacity="0.8" />}
      <path d="M 42 22 Q 50 8 58 22" fill="#58cc02" stroke="#3d8c00" strokeWidth="1.5" />
      <circle cx="50" cy="14" r="5" fill="#1cb0f6" stroke="#147aa8" strokeWidth="1.2" />
      <path d="M48 12 h4 v6 h-4z" fill="#fff" opacity="0.35" />
    </svg>
  );
}
