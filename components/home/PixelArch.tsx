"use client";
import { useRef } from "react";
import { fit, noise, useFrame } from "./hooks";

type Cell = { x: number; y: number; r: number; s: number; b: number };

/** L’arche du logo, en anneaux de pixels parcourus d’impulsions. Réagit au curseur. */
export default function PixelArch({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useFrame(ref, () => {
    const c = ref.current!;
    let cells: Cell[] = [], g = 14, x!: CanvasRenderingContext2D, w = 0, h = 0, mx = -999, my = -999;
    const build = () => {
      ({ x, w, h } = fit(c));
      g = w < 700 ? 18 : 30;
      cells = [];
      const cx = w / 2, spring = h * 1.02, n = 3;
      // L’arche s’ouvre autour du texte : aucun pixel derrière les mots.
      const box = c.getBoundingClientRect(), txt = c.parentElement?.querySelector(".he-t")?.getBoundingClientRect();
      const inner = Math.max(txt ? txt.width / 2 + 28 : w * 0.3, 120), tall = txt ? (spring - (txt.top - box.top) + 26) / inner : 1;
      for (let j = 0; j * g < h; j++) for (let i = 0; i * g < w; i++) {
        const px = i * g + g / 2, py = j * g + g / 2, dx = px - cx, dy = (spring - py) / tall;
        if (txt && px > txt.left - box.left - 18 && px < txt.right - box.left + 18 && py > txt.top - box.top - 18 && py < txt.bottom - box.top + 18) continue;
        const d = dy > 0 ? Math.pow(Math.pow(Math.abs(dx), n) + Math.pow(dy, n), 1 / n) : Math.abs(dx);
        const k = (d - inner) / (g * 1.7);
        if (k < 0) continue;
        const r = Math.floor(k);
        if (k - r > 0.62 || noise(i + 5, j + 9) > 0.8) continue;
        const a = dy > 0 ? (Math.PI - Math.atan2(dy, dx)) * d : dx < 0 ? dy : Math.PI * d - dy;
        cells.push({ x: i * g, y: j * g, r, s: a, b: 0.05 + noise(i, j) * 0.13 });
      }
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(c);
    window.addEventListener("pointermove", (e) => { const b = c.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; }, { passive: true });
    let skip = false;
    return (t) => {
      skip = !skip;
      if (skip) return;
      x.clearRect(0, 0, w, h);
      const q = g - 1;
      for (const p of cells) {
        const len = 1800 + noise(p.r, 3) * 1600, v = (0.05 + noise(p.r, 7) * 0.09) * (p.r % 2 ? -1 : 1);
        let u = (p.s * (p.r % 2 ? -1 : 1) - Math.abs(v) * t + noise(p.r, 1) * len) % len;
        if (u < 0) u += len;
        const tail = u < 210 ? 1 - u / 210 : 0;
        const near = Math.max(0, 1 - Math.hypot(p.x - mx, p.y - my) / 150);
        const head = u < g;
        const s = q * (1 + near * 0.12);
        x.globalAlpha = head ? 1 : Math.min(1, p.b + tail * 0.34 + near * 0.4);
        x.fillStyle = head ? "#F6CD12" : tail > 0.02 || near > 0.05 ? "#7DF0D2" : "#BFF5E6";
        x.fillRect(p.x + (g - s) / 2, p.y + (g - s) / 2, s, s);
      }
      x.globalAlpha = 1;
    };
  });
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
