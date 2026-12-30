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

/**
 * Pictogramme en mosaïque : la forme est remplie, son contour ressort en clair.
 * Au survol de la carte, les carreaux du contour se dispersent puis se remettent en place.
 */
export function Pix({ i, className = "" }: { i: Icone; className?: string }) {
  const [n, d] = ICONES[i];
  const plein = d.split(" ").map((l) => { const v = parseInt(l, 36); return Array.from({ length: n }, (_, x) => ((v >> (n - 1 - x)) & 1) === 1); });
  // On inonde depuis les bords : ce que l’eau n’atteint pas est l’intérieur de la forme.
  const eau = plein.map((l) => l.map(() => false)), file: [number, number][] = [];
  const va = (x: number, y: number) => { if (x >= 0 && y >= 0 && x < n && y < n && !plein[y][x] && !eau[y][x]) { eau[y][x] = true; file.push([x, y]); } };
  for (let k = 0; k < n; k++) { va(k, 0); va(k, n - 1); va(0, k); va(n - 1, k); }
  while (file.length) { const [x, y] = file.pop()!; va(x + 1, y); va(x - 1, y); va(x, y + 1); va(x, y - 1); }
  let fond = "";
  const traits = [];
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (plein[y][x]) {
      const s = Math.sin(x * 12.9 + y * 78.2) * 43758.5, r = s - Math.floor(s);
      traits.push(<rect key={`${x}-${y}`} x={x + 0.04} y={y + 0.04} width={0.92} height={0.92} style={{ "--a": `${((r * 97) % 1 - 0.5) * n * 0.9}px`, "--b": `${(r - 0.5) * n * 0.9}px`, "--w": `${Math.round(r * 160)}ms` } as CSSProperties} />);
    } else if (!eau[y][x]) fond += `M${x} ${y}h1v1h-1z`;
  }
  return <svg className={`px ${className}`} viewBox={`0 0 ${n} ${n}`} aria-hidden="true"><path d={fond} />{traits}</svg>;
}
