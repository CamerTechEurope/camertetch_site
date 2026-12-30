"use client";
import { useRef } from "react";
import { fit, noise, observe, useFrame } from "./hooks";

/** Mot écrit en carrés. Les carrés se dispersent autour du curseur puis reprennent leur place. */
export default function PixelText({ lines, ink, dust, className }: { lines: readonly string[]; ink: string; dust: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useFrame(ref, (fin) => {
    const c = ref.current!;
    let x!: CanvasRenderingContext2D, w = 0, h = 0, g = 6, mx = -999, my = -999, tick = 0;
    let cells: { x: number; y: number; on: boolean; n: number }[] = [];
    const build = () => {
      ({ x, w, h } = fit(c, 2));
      if (!w || !h) return;
      const cols = 46, rows = Math.round((cols * h) / w);
      g = w / cols;
      const o = document.createElement("canvas");
      o.width = cols; o.height = rows;
      const q = o.getContext("2d", { willReadFrequently: true })!;
      q.textAlign = "center"; q.textBaseline = "middle"; q.fillStyle = "#000";
      const family = getComputedStyle(c).fontFamily;
      let s = Math.floor((rows / lines.length) * 0.92);
      const font = (z: number) => { q.font = `800 ${z}px ${family}`; };
      for (font(s); s > 6 && Math.max(...lines.map((l) => q.measureText(l).width)) > cols - 5; s--) font(s - 1);
      lines.forEach((l, i) => q.fillText(l, cols / 2, rows / 2 + (i - (lines.length - 1) / 2) * s * 1.02 + s * 0.06));
      const d = q.getImageData(0, 0, cols, rows).data;
      cells = [];
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const on = d[(j * cols + i) * 4 + 3] > 120, n = noise(i, j);
        if (on || n > 0.86) cells.push({ x: i * g, y: j * g, on, n });
      }
    };
    build();
    document.fonts?.ready.then(() => { if (!fin.aborted) build(); });
    observe(c, build, fin);
    const host = c.closest("a") ?? c;
    host.addEventListener("pointermove", (e) => { const b = c.getBoundingClientRect(); mx = (e as PointerEvent).clientX - b.left; my = (e as PointerEvent).clientY - b.top; }, { signal: fin });
    host.addEventListener("pointerleave", () => { mx = my = -999; }, { signal: fin });
    return (t) => {
      if (tick++ % 2) return;
      x.clearRect(0, 0, w, h);
      for (const p of cells) {
        const dx = p.x - mx, dy = p.y - my, r = Math.hypot(dx, dy), f = Math.max(0, 1 - r / (w * 0.22));
        const k = p.on ? 1 : 0.35 + 0.65 * Math.abs(Math.sin(t / 1600 + p.n * 40));
        const s = g * 0.86 * (p.on ? 1 - f * 0.45 : k * 0.9);
        x.fillStyle = p.on ? ink : dust;
        x.fillRect(p.x + (dx / (r || 1)) * f * g * 3 + (g - s) / 2, p.y + (dy / (r || 1)) * f * g * 3 + (g - s) / 2, s, s);
      }
    };
  });
  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
