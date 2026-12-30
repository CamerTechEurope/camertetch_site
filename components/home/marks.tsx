import type { CSSProperties } from "react";
import { ICONES, type Icone } from "@/lib/pixels";

/** Symbole du logo : l’arche rouge et verte, l’apostrophe jaune. */
export const Arch = ({ className, light }: { className?: string; light?: boolean }) => (
  <svg className={className} viewBox="0 0 368 389" aria-hidden="true">
    <path d="M82 51C34 64 0 105 0 157V329H82Z" fill={light ? "#fff" : "#00755D"} />
    <path d="M82 0H277C327 0 368 41 368 91V389H211L264 329V147H82Z" fill="#C81127" />
    <path d="M82 329H149L132 389H82Z" fill="#F6CD12" />
  </svg>
);

/** Pictogramme en mosaïque. Au survol de la carte, les carreaux se dispersent puis se remettent en place. */
export function Pix({ i, className = "" }: { i: Icone; className?: string }) {
  const [n, d] = ICONES[i];
  return (
    <svg className={`px ${className}`} viewBox={`0 0 ${n} ${n}`} aria-hidden="true">
      {d.split(" ").flatMap((l, y) => {
        const v = parseInt(l, 36);
        return Array.from({ length: n }, (_, x) => x).filter((x) => (v >> (n - 1 - x)) & 1).map((x) => {
          const s = Math.sin(x * 12.9 + y * 78.2) * 43758.5, r = s - Math.floor(s);
          return <rect key={`${x}-${y}`} x={x + 0.07} y={y + 0.07} width={0.86} height={0.86} style={{ "--a": `${((r * 97) % 1 - 0.5) * n * 0.9}px`, "--b": `${(r - 0.5) * n * 0.9}px`, "--w": `${Math.round(r * 160)}ms` } as CSSProperties} />;
        });
      })}
    </svg>
  );
}
