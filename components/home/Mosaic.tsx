"use client";
import { useRef } from "react";
import { CAMEROUN, MONDE, VILLES } from "@/lib/pixels";
import { fit, noise, observe, useFrame } from "./hooks";

export type Motif = "arche" | "ondes" | "son" | "tissage" | "binaire" | "carte" | "cameroun" | "signal";
type Ton = "vert" | "jaune" | "clair" | "rouge";
type Valeur = (i: number, j: number, t: number) => number;
type Cadre = { cols: number; rows: number; g: number; w: number; h: number; box: DOMRect; calme: DOMRect | null };

/** Du plus discret au plus vif. Les trois dernières couleurs n'apparaissent que sous le curseur. */
const TONS: Record<Ton, string[]> = {
  vert: ["rgba(191,245,230,.09)", "rgba(191,245,230,.2)", "rgba(125,240,210,.38)", "rgba(125,240,210,.68)", "#A9F7E2", "#F6CD12", "#FF5C6C"],
  jaune: ["rgba(90,70,0,.09)", "rgba(90,70,0,.17)", "rgba(0,117,93,.35)", "rgba(0,117,93,.65)", "#00755D", "#C81127", "#fff"],
  clair: ["rgba(0,117,93,.07)", "rgba(0,117,93,.15)", "rgba(0,117,93,.32)", "rgba(0,117,93,.6)", "#00755D", "#F6CD12", "#C81127"],
  rouge: ["rgba(255,255,255,.09)", "rgba(255,255,255,.18)", "rgba(255,255,255,.34)", "rgba(255,255,255,.6)", "#fff", "#F6CD12", "#00B59F"],
};

const lire = (b: { w: number; h: number; d: string }) => {
  const l = b.d.split(" ");
  return (x: number, y: number) => x >= 0 && y >= 0 && x < b.w && y < b.h && ((parseInt(l[y][x >> 2], 16) >> (3 - (x & 3))) & 1) === 1;
};

const MOTIFS: Record<Motif, (c: Cadre) => Valeur> = {
  // L’arche du logo, en anneaux parcourus d’impulsions, ouverte autour du texte.
  arche: ({ w, h, g, cols, rows, box, calme }) => {
    const cx = w / 2, sol = h * 1.02, inner = Math.max(calme ? calme.width / 2 + 20 : w * 0.3, 110);
    const tall = calme ? (sol - (calme.top - box.top) + 22) / inner : 1;
    const R = new Int16Array(cols * rows).fill(-1), A = new Float32Array(cols * rows);
    for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
      const dx = i * g + g / 2 - cx, dy = (sol - j * g - g / 2) / tall;
      const d = dy > 0 ? Math.cbrt(Math.abs(dx) ** 3 + dy ** 3) : Math.abs(dx), k = (d - inner) / (g * 3), r = Math.floor(k);
      if (k < 0 || k - r > 0.7) continue;
      R[j * cols + i] = r;
      A[j * cols + i] = dy > 0 ? (Math.PI - Math.atan2(dy, dx)) * d : dx < 0 ? dy : Math.PI * d - dy;
    }
    return (i, j, t) => {
      const r = R[j * cols + i];
      if (r < 0) return 0;
      const s = r % 2 ? -1 : 1, len = 1500 + noise(r, 3) * 1300;
      let u = (A[j * cols + i] * s - (0.07 + noise(r, 7) * 0.1) * t + noise(r, 1) * len) % len;
      if (u < 0) u += len;
      return 0.2 + noise(i, j) * 0.16 + (u < 280 ? (1 - u / 280) * 0.6 : 0);
    };
  },
  ondes: ({ cols, rows }) => (i, j, t) => {
    const d = Math.hypot(i - cols * 0.78, (j - rows * 0.5) * 1.05), v = Math.sin(d * 0.5 - t * 0.0019);
    return v > 0 ? v * v * 0.8 * Math.max(0.2, 1 - d / (cols * 0.62)) : 0;
  },
  // Un égaliseur qui respire comme une voix.
  son: ({ rows }) => (i, j, t) => {
    const a = Math.abs(Math.sin(i * 0.31 + t * 0.0016) * Math.sin(i * 0.083 - t * 0.0011)) * 0.86 + Math.abs(Math.sin(i * 1.7 + t * 0.004)) * 0.1;
    const y = Math.abs(j - rows * 0.52) / (rows * 0.5);
    return y < a ? 0.24 + (1 - y / a) * 0.5 : 0;
  },
  // Losanges et chevrons, comme un tissage, balayés par une lumière.
  tissage: () => (i, j, t) => {
    const a = Math.abs(((i + 12) % 24) - 12), b = Math.abs(((j + 6) % 24) - 12), s = a + b;
    const m = s === 12 || s === 3 || s === 0 ? 1 : s === 6 && (a + 1) % 2 ? 0.75 : s === 16 ? 0.5 : 0;
    return m * (0.24 + 0.56 * Math.max(0, Math.sin((i + j) * 0.055 - t * 0.0011)) ** 3);
  },
  binaire: ({ rows }) => (i, j, t) => {
    const len = rows + 26, p = (t * (0.006 + noise(i, 2) * 0.011) + noise(i, 5) * len) % len, d = p - j;
    return noise(i, 9) < 0.72 && d >= 0 && d < 20 ? 0.8 * (1 - d / 20) + (d < 1 ? 0.2 : 0) : 0;
  },
  // Europe et Afrique, avec des liaisons entre nos villes.
  carte: ({ cols, rows, w }) => {
    const plein = lire(MONDE), k = 104 / rows, ox = w < 900 ? (cols - 92 / k) / 2 : cols - 92 / k - 1;
    const v = VILLES.map(([a, b]) => [a / k + ox, b / k]), routes = [[0, 4], [1, 3], [2, 4], [0, 1], [3, 0]];
    return (i, j, t) => {
      let z = plein(Math.floor((i - ox) * k), Math.floor(j * k)) ? 0.2 + noise(i, j) * 0.16 : 0;
      for (const [n, c] of v.entries()) { const d = Math.hypot(i - c[0], j - c[1]), o = (t / 420 + n * 2) % 9; if (d < 0.9) return 1; if (Math.abs(d - o) < 0.6) z = Math.max(z, 0.8 - o * 0.08); }
      for (const [n, [a, b]] of routes.entries()) {
        const u = (t / 3200 + n * 0.21) % 1.25, x = v[a][0] + (v[b][0] - v[a][0]) * u + Math.sin(u * Math.PI) * (n % 2 ? 7 : -8), y = v[a][1] + (v[b][1] - v[a][1]) * u;
        if (u < 1 && Math.abs(i - x) + Math.abs(j - y) < 1.2) return 1;
      }
      return z;
    };
  },
  cameroun: ({ cols, rows, w }) => {
    const plein = lire(CAMEROUN), k = 44 / (rows - 3), larg = 34 / k, ox = w < 900 ? (cols - larg) / 2 : cols * 0.8 - larg / 2;
    return (i, j, t) => plein(Math.floor((i - ox) * k), Math.floor((j - 1.5) * k)) ? 0.26 + 0.6 * Math.max(0, Math.sin(j * 0.22 + i * 0.07 - t * 0.0016)) ** 4 + noise(i, j) * 0.12 : 0;
  },
  signal: ({ cols }) => (i, j, t) => {
    const s = (noise(j, 3) - 0.5) * 0.012, b = Math.floor((i + t * s + noise(j, 4) * 90) / (2 + Math.floor(noise(j, 6) * 5)));
    return noise(j, 8) > 0.25 && noise(b, j) > 0.66 ? 0.16 + 0.55 * noise(b, j + 40) * (0.35 + (0.65 * i) / cols) : 0;
  },
};

/**
 * La mosaïque de la marque : de petits carreaux qui dessinent un motif, gonflent et s’allument
 * sous le curseur, laissent une traînée et virent par endroits en 0 et en 1. Un clic ou un appui
 * lance une onde. Sans souris, un point de lumière s’y promène seul.
 */
export default function Mosaic({ motif, ton = "vert", className = "mo" }: { motif: Motif; ton?: Ton; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useFrame(ref, (fin) => {
    const c = ref.current!, hote = (c.closest("[data-mosaique]") ?? c.parentElement!) as HTMLElement, pal = TONS[ton];
    let x!: CanvasRenderingContext2D, w = 0, h = 0, g = 14, cols = 0, rows = 0, val: Valeur = () => 0;
    let feu = new Float32Array(0), frein = new Float32Array(0);
    let mx = -999, my = -999, px = -999, py = -999, vu = -1e9, acc = 0;
    let ondes: { x: number; y: number; t: number }[] = [];
    const seaux: number[][] = pal.map(() => []), bits: number[] = [];
    const build = () => {
      ({ x, w, h } = fit(c));
      g = motif === "carte" || motif === "cameroun" ? (w < 700 ? 8 : 10) : w < 700 ? 11 : 14;
      cols = Math.ceil(w / g); rows = Math.ceil(h / g);
      feu = new Float32Array(cols * rows); frein = new Float32Array(cols * rows).fill(1);
      const box = c.getBoundingClientRect(), z = [...hote.querySelectorAll("[data-calme]")].map((e) => e.getBoundingClientRect());
      // Derrière les mots, la mosaïque s’efface presque pour que le texte reste net.
      for (const r of z) for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const a = i * g + g / 2 + box.left, b = j * g + g / 2 + box.top;
        const d = Math.hypot(Math.max(r.left - a, 0, a - r.right), Math.max(r.top - b, 0, b - r.bottom));
        frein[j * cols + i] = Math.min(frein[j * cols + i], 0.14 + Math.min(1, d / 54) * 0.86);
      }
      val = MOTIFS[motif]({ cols, rows, g, w, h, box, calme: z[0] ?? null });
    };
    build();
    observe(c, build, fin);
    document.fonts?.ready.then(() => { if (!fin.aborted) build(); });
    const o = { passive: true, signal: fin } as const;
    hote.addEventListener("pointermove", (e) => { const b = c.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; vu = performance.now(); }, o);
    hote.addEventListener("pointerdown", (e) => { const b = c.getBoundingClientRect(); ondes.push({ x: e.clientX - b.left, y: e.clientY - b.top, t: performance.now() }); ondes = ondes.slice(-3); }, o);
    const chauffe = (cx: number, cy: number, r: number, f: number) => {
      for (let j = Math.max(0, Math.floor((cy - r) / g)); j < Math.min(rows, (cy + r) / g); j++) for (let i = Math.max(0, Math.floor((cx - r) / g)); i < Math.min(cols, (cx + r) / g); i++) {
        const d = Math.hypot(i * g + g / 2 - cx, j * g + g / 2 - cy);
        if (d < r) { const v = (1 - d / r) ** 1.4 * f, k = j * cols + i; if (v > feu[k]) feu[k] = v; }
      }
    };
    return (t, dt) => {
      acc += dt;
      if (dt && acc < 30) return;
      const pas = acc / 33; acc = 0;
      const rayon = Math.min(150, Math.max(80, w * 0.13)), libre = t - vu > 2200;
      if (libre) { mx = w * (0.5 + 0.44 * Math.sin(t * 0.00037)); my = h * (0.5 + 0.4 * Math.sin(t * 0.00053 + 1)); }
      if (px > -900 && !libre) for (let k = 1; k < 4; k++) chauffe(px + ((mx - px) * k) / 4, py + ((my - py) * k) / 4, rayon * 0.8, 0.8);
      chauffe(mx, my, rayon, libre ? 0.62 : 1);
      px = mx; py = my;
      ondes = ondes.filter((q) => t - q.t < 1500);
      for (const q of ondes) {
        const age = Math.max(0, t - q.t), r = age * 0.62, f = 1 - age / 1500;
        for (let k = 0; k < cols * rows; k++) { const d = Math.abs(Math.hypot((k % cols) * g + g / 2 - q.x, Math.floor(k / cols) * g + g / 2 - q.y) - r); if (d < g * 2.2) feu[k] = Math.max(feu[k], f * (1 - d / (g * 2.6))); }
      }
      x.clearRect(0, 0, w, h);
      for (const s of seaux) s.length = 0;
      bits.length = 0;
      const chute = Math.pow(0.93, pas);
      for (let j = 0, k = 0; j < rows; j++) for (let i = 0; i < cols; i++, k++) {
        const chaud = (feu[k] *= chute), v = val(i, j, t), n = noise(i, j), l = Math.min(1, v + chaud * 0.95) * frein[k];
        if (l < 0.02) { if (n > 0.55) seaux[0].push(k, 0.16); continue; }
        const a = chaud * frein[k];
        const s = a > 0.42 && n > 0.93 ? 6 : a > 0.4 && n > 0.62 ? 5 : l > 0.72 ? 4 : l > 0.46 ? 3 : l > 0.24 ? 2 : l > 0.09 ? 1 : 0;
        if ((motif === "binaire" && l > 0.1) || (l > 0.2 && noise(i + 31, j + 17) > 0.86)) bits.push(k, s, noise(i, j + Math.floor(t / 700 + n * 9)) > 0.5 ? 1 : 0);
        else seaux[s].push(k, 0.22 + 0.7 * l);
      }
      seaux.forEach((s, n) => {
        x.fillStyle = pal[n];
        for (let q = 0; q < s.length; q += 2) { const k = s[q], z = g * s[q + 1], m = (g - z) / 2; x.fillRect((k % cols) * g + m, Math.floor(k / cols) * g + m, z, z); }
      });
      // Les 0 et les 1 sont eux aussi dessinés en carreaux.
      const u = g / 6;
      for (let q = 0; q < bits.length; q += 3) {
        const a = (bits[q] % cols) * g + u * 1.2, b = Math.floor(bits[q] / cols) * g + u * 0.5;
        x.fillStyle = pal[bits[q + 1]];
        if (bits[q + 2]) { x.fillRect(a + u, b, u * 1.2, u * 5); x.fillRect(a, b + u, u, u); }
        else { x.fillRect(a, b, u * 3.4, u); x.fillRect(a, b + u * 4, u * 3.4, u); x.fillRect(a, b + u, u, u * 3); x.fillRect(a + u * 2.4, b + u, u, u * 3); }
      }
    };
  }, [motif, ton]);
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
