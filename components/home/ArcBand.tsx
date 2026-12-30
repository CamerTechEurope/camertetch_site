"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { FACES } from "@/lib/home";
import { reduced, useDrag, useFrame } from "./hooks";

/**
 * Un vrai anneau de photos vu de l’intérieur : petites et de face au centre, elles grandissent et pivotent
 * jusqu’à devenir des trapèzes sur les bords. Même forme sur tous les écrans, seules les tailles changent.
 */
const PAS = Math.PI / 5, LIMITE = 2.32;

export default function ArcBand() {
  const box = useRef<HTMLDivElement>(null), off = useRef(0), vel = useRef(0), pause = useRef(false), draw = useRef<((t: number, dt: number) => void) | null>(null), rayon = useRef(200);
  const [paused, setPaused] = useState(false);
  useDrag(box, (dx) => { const d = dx / (rayon.current * 1.25); off.current += d; vel.current = reduced() ? 0 : d; if (reduced()) draw.current?.(0, 0); });
  useFrame(box, () => {
    const el = box.current!, items = [...el.querySelectorAll<HTMLElement>(".arc-i")], turn = items.length * PAS, souris = window.matchMedia("(hover: hover)").matches;
    let cle = 0;
    return (draw.current = (_, dt) => {
      const w = el.clientWidth, h = el.clientHeight, R = Math.min(w * (w < 640 ? 0.325 : 0.2), h * (innerHeight < 560 && w >= 640 ? 0.52 : 0.86));
      if (R !== cle) { cle = R; rayon.current = R; el.style.setProperty("--cw", `${R * 0.565}px`); el.style.perspective = `${R * 2.36}px`; }
      if (!el.dataset.drag) {
        off.current += vel.current;
        vel.current *= 0.93;
        if (!pause.current && !(souris && el.matches(":hover"))) off.current -= dt * 0.00011;
      }
      // Écran large et bas : l’anneau n’atteint pas les bords, on s’arrête avant les photos vues de profil.
      const fin = w >= 640 && R < w * 0.17 ? 1.95 : LIMITE;
      items.forEach((it, i) => {
        let a = (i * PAS + off.current) % turn;
        if (a > turn / 2) a -= turn;
        if (a < -turn / 2) a += turn;
        const b = Math.abs(a);
        it.style.visibility = b < fin ? "visible" : "hidden";
        if (b >= fin) return;
        it.style.opacity = String(Math.min(1, (fin - b) / 0.14));
        it.style.transform = `translate3d(${Math.sin(a) * R}px,0,${(1 - Math.cos(a)) * R}px) rotateY(${-a}rad)`;
      });
    });
  });
  const bascule = () => { pause.current = !paused; setPaused(!paused); window.dispatchEvent(new CustomEvent("ct-pause", { detail: !paused })); };
  return (
    <div className="arc" ref={box}>
      <div className="arc-t" aria-hidden="true">
        {FACES.map((f) => (
          <div className="arc-i" key={f}><Image src={`/images/${f}.jpg`} alt="" width={640} height={800} sizes="(max-width: 640px) 45vw, 480px" draggable={false} loading="eager" /></div>
        ))}
      </div>
      <button type="button" className="arc-p" data-on={paused} aria-label={paused ? "Relancer les animations du bandeau et du titre" : "Mettre en pause le bandeau et le titre"} onPointerDown={(e) => e.stopPropagation()} onClick={bascule}>
        <svg viewBox="0 0 12 12" aria-hidden="true"><path d={paused ? "M3 1h2v10H3zM5 2h2v8H5zM7 4h2v4H7z" : "M2 1h3v10H2zM7 1h3v10H7z"} fill="currentColor" /></svg>
      </button>
    </div>
  );
}
