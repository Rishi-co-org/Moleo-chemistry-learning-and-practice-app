import katex from "katex";
import "katex/contrib/mhchem";
import { Fragment, useMemo } from "react";

const MATH_OR_CHEM_RE = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\\ce\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\})/g;

function looksLikeMath(expr: string): boolean {
  return /[\\^_=+\-*/]|ce\{|frac|log|ln|sqrt|Delta|circ|pi|mu|alpha|kappa|Lambda/.test(expr);
}

export function ChemText({ text, className }: { text: string; className?: string }) {
  const parts = useMemo(() => {
    const out: { kind: "text" | "math"; value: string; display: boolean }[] = [];
    let last = 0;
    MATH_OR_CHEM_RE.lastIndex = 0;
    let m: RegExpExecArray | null;
    while ((m = MATH_OR_CHEM_RE.exec(text)) !== null) {
      if (m.index > last) {
        out.push({ kind: "text", value: text.slice(last, m.index), display: false });
      }
      const raw = m[0];
      if (raw.startsWith("$$") && raw.endsWith("$$")) {
        out.push({ kind: "math", value: raw.slice(2, -2).trim(), display: true });
      } else if (raw.startsWith("$") && raw.endsWith("$")) {
        const inner = raw.slice(1, -1);
        if (looksLikeMath(inner)) {
          out.push({ kind: "math", value: inner.trim(), display: false });
        } else {
          out.push({ kind: "text", value: raw, display: false });
        }
      } else {
        out.push({ kind: "math", value: raw, display: false });
      }
      last = m.index + raw.length;
    }
    if (last < text.length) {
      out.push({ kind: "text", value: text.slice(last), display: false });
    }
    return out;
  }, [text]);

  if (parts.length === 1 && parts[0]?.kind === "text") {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.kind === "text") {
          return <Fragment key={idx}>{part.value}</Fragment>;
        }
        const html = katex.renderToString(part.value, {
          displayMode: part.display,
          throwOnError: false,
          strict: false,
        });
        return (
          <span
            key={idx}
            className={part.display ? "my-1 block overflow-x-auto" : "inline-block align-baseline"}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
}
