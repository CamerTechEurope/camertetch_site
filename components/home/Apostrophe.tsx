"use client";
import { useEffect, useRef } from "react";
import { fit, noise, reduced } from "./hooks";

const D = "M0 0H66V66L40 94H18L25 66H0Z", M = 0.6, DUREE = 1250;
const COUL = ["#F6CD12", "#F6CD12", "#FFE27A", "#00B59F", "#C81127", "#F6CD12"];

/** L’apostrophe du logo. À chaque apparition, des carreaux volent et se rangent avant que la forme se fige. Elle se relance toutes les huit secondes environ, et au survol. */
export default function Apostrophe({ className = "" }: { className?: string }) {
  const box = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = box.current!, c = el.querySelector("canvas")!, svg = el.querySelector("svg")!;
    if (reduced()) { svg.style.animation = "none"; return; }
    let raf = 0, joue = false, vue = false, relance: ReturnType<typeof setTimeout>;
    const forme = new Path2D(D);
    const joueur = () => {
      if (joue) return;
      joue = true;
      const { x, w } = fit(c, 2), k = w / (66 * (1 + 2 * M)), ox = 66 * M, oy = 94 * M, q = 66 / 9;
      const cases: { a: number; b: number; n: number; m: number }[] = [];
      for (let b = 0; b < 94; b += q) for (let a = 0; a < 66; a += q) if (x.isPointInPath(forme, (a + q / 2) * (c.width / w), (b + q / 2) * (c.width / w))) cases.push({ a, b, n: noise(a, b), m: noise(b, a) });
      const t0 = performance.now();
      svg.style.animation = "none"; svg.style.opacity = "0";
      const pas = (t: number) => {
        const u = Math.min(1, (t - t0) / DUREE);
        x.clearRect(0, 0, w, c.clientHeight);
        for (const p of cases) {
          const v = Math.min(1, Math.max(0, (u - p.n * 0.42) / 0.5)), e = 1 - (1 - v) ** 3, r = (1 - e) * 58, g = p.m * 6.28 + (1 - e) * 2.4;
          x.globalAlpha = Math.min(1, u * 5);
          x.fillStyle = v < 0.96 ? COUL[Math.floor(p.m * COUL.length)] : "#F6CD12";
          const z = q * (0.5 + 0.5 * e) * (u > 0.94 ? 1.06 : 0.86);
          x.fillRect((ox + p.a + Math.cos(g) * r + (q - z) / 2) * k, (oy + p.b + Math.sin(g) * r + (q - z) / 2) * k, z * k, z * k);
        }
        if (u < 1) raf = requestAnimationFrame(pas);
        else { svg.style.opacity = "1"; x.clearRect(0, 0, w, c.clientHeight); joue = false; clearTimeout(relance); if (vue) relance = setTimeout(joueur, 7000 + Math.random() * 3000); }
      };
      raf = requestAnimationFrame(pas);
    };
    const io = new IntersectionObserver(([e]) => { vue = e.isIntersecting; clearTimeout(relance); if (vue) joueur(); }, { threshold: 0.35 });
    io.observe(el);
    el.addEventListener("pointerenter", joueur);
    return () => { clearTimeout(relance); cancelAnimationFrame(raf); io.disconnect(); el.removeEventListener("pointerenter", joueur); };
  }, []);
  return <span ref={box} className={`apo ${className}`} aria-hidden="true"><svg viewBox="0 0 66 94"><path d={D} fill="#F6CD12" /></svg><canvas /></span>;
}
