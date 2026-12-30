"use client";
import { useEffect } from "react";
import { fit, noise, reduced } from "./hooks";

/** Toutes les cartes de couleur du site. Les bannières ont leur propre mosaïque. */
const CARTES = "[data-trame],.hx .pc,.hx .end,.hx .bil,.hx .ver>div,.hx .amb-v,.hx .ch,.hx .e1-x,.hx .ann-p,.hx .pre,.hx .app button,.hf-top";

const clair = (el: Element) => { const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g)?.map(Number) ?? [0, 68, 52]; return m[3] === 0 ? false : m[0] * 0.3 + m[1] * 0.59 + m[2] * 0.11 > 135; };

/** Mosaïque au survol : sous le curseur ou le doigt, les carreaux de la carte s’allument, traînent et s’éteignent. Rien ne tourne au repos. */
export default function Trames() {
  useEffect(() => {
    if (reduced()) return;
    const fin = new AbortController(), vives = new WeakMap<HTMLElement, (x: number, y: number, onde: boolean) => void>();
    const monte = (el: HTMLElement) => {
      const c = document.createElement("canvas");
      c.className = "trm"; c.setAttribute("aria-hidden", "true");
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      el.style.isolation = "isolate";
      el.append(c);
      const { x, w, h } = fit(c), g = 13, cols = Math.ceil(w / g), rows = Math.ceil(h / g), feu = new Float32Array(cols * rows);
      const pal = clair(el) ? ["rgba(0,68,52,.10)", "rgba(0,117,93,.24)", "rgba(200,17,39,.5)"] : ["rgba(255,255,255,.10)", "rgba(255,255,255,.22)", "rgba(246,205,18,.75)"];
      let raf = 0, ondes: { x: number; y: number; t: number }[] = [];
      const pas = (t: number) => {
        ondes = ondes.filter((o) => t - o.t < 900);
        let vie = ondes.length > 0;
        x.clearRect(0, 0, w, h);
        for (let j = 0, k = 0; j < rows; j++) for (let i = 0; i < cols; i++, k++) {
          for (const o of ondes) { const d = Math.abs(Math.hypot(i * g - o.x, j * g - o.y) - (t - o.t) * 0.6); if (d < g * 1.6) feu[k] = Math.max(feu[k], 1 - (t - o.t) / 900); }
          const f = (feu[k] *= 0.94);
          if (f < 0.03) continue;
          vie = true;
          const n = noise(i, j), z = g * (0.25 + 0.65 * f), m = (g - z) / 2;
          x.fillStyle = f > 0.45 && n > 0.88 ? pal[2] : f > 0.3 ? pal[1] : pal[0];
          if (n > 0.72 && n < 0.86 && f > 0.25) {
            // Quelques cases passent en 0 ou en 1.
            const u = g / 6, a = i * g + u * 1.2, b = j * g + u * 0.5;
            if (noise(i, j + Math.floor(t / 500)) > 0.5) { x.fillRect(a + u, b, u * 1.2, u * 5); x.fillRect(a, b + u, u, u); }
            else { x.fillRect(a, b, u * 3.4, u); x.fillRect(a, b + u * 4, u * 3.4, u); x.fillRect(a, b + u, u, u * 3); x.fillRect(a + u * 2.4, b + u, u, u * 3); }
          } else x.fillRect(i * g + m, j * g + m, z, z);
        }
        if (vie && c.isConnected) raf = requestAnimationFrame(pas);
        else { raf = 0; c.remove(); vives.delete(el); }
      };
      const touche = (px: number, py: number, onde: boolean) => {
        const b = c.getBoundingClientRect(), mx = px - b.left, my = py - b.top, R = 82;
        if (onde) ondes.push({ x: mx, y: my, t: performance.now() });
        for (let j = Math.max(0, Math.floor((my - R) / g)); j < Math.min(rows, (my + R) / g); j++) for (let i = Math.max(0, Math.floor((mx - R) / g)); i < Math.min(cols, (mx + R) / g); i++) { const d = Math.hypot(i * g + g / 2 - mx, j * g + g / 2 - my); if (d < R) feu[j * cols + i] = Math.max(feu[j * cols + i], 1 - d / R); }
        if (!raf) raf = requestAnimationFrame(pas);
      };
      vives.set(el, touche);
      return touche;
    };
    const va = (e: PointerEvent, onde: boolean) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>(CARTES);
      if (el) (vives.get(el) ?? monte(el))(e.clientX, e.clientY, onde);
    };
    document.addEventListener("pointermove", (e) => va(e, false), { passive: true, signal: fin.signal });
    document.addEventListener("pointerdown", (e) => va(e, true), { passive: true, signal: fin.signal });
    return () => fin.abort();
  }, []);
  return null;
}
