import carte from "./images.json";

const C = carte as Record<string, string[]>, TAILLES = [256, 384, 640, 960, 1600];

/** Adresse de la version préparée la plus proche de la largeur demandée. Un fichier inconnu (SVG) est servi tel quel. */
export default function charge({ src, width }: { src: string; width: number; quality?: number }) {
  const c = C[src];
  return c ? `/opt${src.replace(/\.\w+$/, "")}-${c[0]}-${TAILLES.find((t) => t >= width) ?? 1600}.webp` : src;
}

/** Aperçu flou de quelques octets, déjà présent dans la page. */
export const flou = (src: string) => (C[src]?.[1] ? `data:image/webp;base64,${C[src][1]}` : undefined);
