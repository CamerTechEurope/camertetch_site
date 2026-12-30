"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { fit, noise, reduced } from "./hooks";

const PASSAGE = 1200, REPOS = 15000;

/** Un logo qui se compose en carreaux, comme les phrases d’accroche : à l’arrivée à l’écran, puis toutes les quinze secondes. */
export default function Recompose({ src, encre, children }: { src: string; encre?: string; children: ReactNode }) {
  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = box.current!, c = el.querySelector("canvas")!, net = el.firstElementChild as HTMLElement;
    if (reduced()) return;
    let raf = 0, joue = false, vue = false, t: ReturnType<typeof setTimeout>;
    const im = new Image();
    const joueur = () => {
      clearTimeout(t);
      if (joue || !vue || document.hidden || !im.naturalWidth || !c.clientWidth) { if (vue && !joue) t = setTimeout(joueur, 1500); return; }
      const { x, w, h, d } = fit(c, 2), q = Math.max(1.6, h / 26);
      x.drawImage(im, 0, 0, w, h);
      const px = x.getImageData(0, 0, c.width, c.height).data, cases: { a: number; b: number; k: string; n: number; m: number }[] = [];
      for (let b = 0; b < h; b += q) for (let a = 0; a < w; a += q) {
        const o = (Math.min(c.height - 1, Math.floor((b + q / 2) * d)) * c.width + Math.min(c.width - 1, Math.floor((a + q / 2) * d))) * 4;
        if (px[o + 3] > 110) cases.push({ a, b, k: encre ?? `rgb(${px[o]},${px[o + 1]},${px[o + 2]})`, n: noise(a, b), m: noise(b, a) });
      }
      joue = true; net.style.opacity = "0";
      const t0 = performance.now();
      const pas = (now: number) => {
        const u = Math.min(1, (now - t0) / PASSAGE);
        x.clearRect(0, 0, w, h);
        for (const p of cases) {
          const v = Math.min(1, Math.max(0, (u - (p.a / w) * 0.35 - p.n * 0.2) / 0.4));
          if (!v) continue;
          const e = 1 - (1 - v) ** 3, z = q * (0.4 + 0.62 * e);
          x.fillStyle = v > 0.85 ? p.k : p.m > 0.7 ? "#F6CD12" : p.m > 0.45 ? "#00B59F" : p.k;
          x.fillRect(p.a + Math.round((p.m - 0.5) * 16 * (1 - e)) * q, p.b + Math.round((p.n - 0.5) * 12 * (1 - e)) * q, z, z);
        }
        if (u < 1) raf = requestAnimationFrame(pas);
        else { joue = false; net.style.opacity = ""; net.animate([{ opacity: 0.4 }, { opacity: 1 }], 200); x.clearRect(0, 0, w, h); if (vue) t = setTimeout(joueur, REPOS); }
      };
      raf = requestAnimationFrame(pas);
    };
    const io = new IntersectionObserver(([e]) => { vue = e.isIntersecting; clearTimeout(t); if (vue) joueur(); }, { threshold: 0.3 });
    im.onload = () => io.observe(el);
    im.src = src;
    return () => { clearTimeout(t); cancelAnimationFrame(raf); io.disconnect(); net.style.opacity = ""; };
  }, [src, encre]);
  return <span className="rcp" ref={box}>{children}<canvas aria-hidden="true" /></span>;
}
