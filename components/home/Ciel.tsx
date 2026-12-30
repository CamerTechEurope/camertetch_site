"use client";
import { useRef } from "react";
import { fit, noise, observe, useFrame } from "./hooks";

const lisse = (u: number) => u * u * (3 - 2 * u);
const val = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = lisse(x - i), v = lisse(y - j); return (noise(i, j) * (1 - u) + noise(i + 1, j) * u) * (1 - v) + (noise(i, j + 1) * (1 - u) + noise(i + 1, j + 1) * u) * v; };
/** Du vert de la marque au vert menthe électrique, puis au blanc des nuages. */
const TEINTES = ["#00604D", "#00755D", "#008A6C", "#00A07B", "#00B78A", "#0FCB98", "#2FDDA8", "#5FEBBD", "#93F5D3", "#C3FBE7", "#E8FFF7"];

/** Un ciel en carreaux : les nuages dérivent, et s’ouvrent en vert électrique sous le curseur. */
export default function Ciel() {
  const ref = useRef<HTMLCanvasElement>(null);
  useFrame(ref, (fin) => {
    const c = ref.current!, hote = c.parentElement!;
    let x!: CanvasRenderingContext2D, w = 0, h = 0, g = 12, cols = 0, rows = 0, acc = 0, mx = -999, my = -999, feu = new Float32Array(0), calme = new Float32Array(0);
    const build = () => {
      ({ x, w, h } = fit(c)); g = w < 700 ? 9 : 13; cols = Math.ceil(w / g); rows = Math.ceil(h / g); feu = new Float32Array(cols * rows); calme = new Float32Array(cols * rows);
      const b = c.getBoundingClientRect();
      for (const e of hote.querySelectorAll("[data-calme]")) { const r = e.getBoundingClientRect(); for (let j = 0, k = 0; j < rows; j++) for (let i = 0; i < cols; i++, k++) { const d = Math.hypot(Math.max(r.left - b.left - i * g, 0, i * g - r.right + b.left), Math.max(r.top - b.top - j * g, 0, j * g - r.bottom + b.top)); calme[k] = Math.max(calme[k], 1 - Math.min(1, d / 90)); } }
    };
    build(); observe(c, build, fin); document.fonts?.ready.then(() => { if (!fin.aborted) build(); });
    hote.addEventListener("pointermove", (e) => { const b = c.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; }, { passive: true, signal: fin });
    hote.addEventListener("pointerleave", () => { mx = my = -999; }, { signal: fin });
    const seaux: number[][] = TEINTES.map(() => []);
    return (t, dt) => {
      acc += dt; if (dt && acc < 48) return; acc = 0;
      for (const s of seaux) s.length = 0;
      const q = 15, bits: number[] = [];
      for (let j = 0, k = 0; j < rows; j++) for (let i = 0; i < cols; i++, k++) {
        const y = j / rows, X = (i * g) / 13 + t * 0.0022, Y = (j * g) / 13;
        const n = val(X / q, Y / (q * 0.55)) * 0.62 + val(X / 5.5 + 40, Y / 3.4) * 0.38, d = Math.hypot(i * g - mx, j * g - my);
        if (d < 110) feu[k] = Math.max(feu[k], 1 - d / 110);
        const f = (feu[k] *= 0.93), nuage = Math.max(0, n - 0.6 + y * 0.17) * 11 * (1 - calme[k] * 0.94);
        const v = (1 + y * 5.2) * (1 - calme[k] * 0.55) + nuage + (noise(i, j) - 0.5) * 0.9 - f * nuage * 0.8 + f * 2.2 * (noise(i, j + 9) > 0.5 ? 1 : 0);
        seaux[Math.max(0, Math.min(10, Math.round(v)))].push(i, j);
        if (f > 0.3 && noise(i + 5, j) > 0.84) bits.push(i, j);
      }
      seaux.forEach((s, n) => { x.fillStyle = TEINTES[n]; for (let k = 0; k < s.length; k += 2) x.fillRect(s[k] * g, s[k + 1] * g, g + 0.5, g + 0.5); });
      const u = g / 6; x.fillStyle = "#F6CD12";
      for (let k = 0; k < bits.length; k += 2) { const a = bits[k] * g + u * 1.2, b = bits[k + 1] * g + u * 0.5; if (noise(bits[k], bits[k + 1]) > 0.5) x.fillRect(a + u, b, u * 1.4, u * 5); else { x.fillRect(a, b, u * 3.4, u); x.fillRect(a, b + u * 4, u * 3.4, u); x.fillRect(a, b + u, u, u * 3); x.fillRect(a + u * 2.4, b + u, u, u * 3); } }
    };
  });
  return <canvas ref={ref} className="mo" aria-hidden="true" />;
}
