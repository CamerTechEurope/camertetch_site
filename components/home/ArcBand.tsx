"use client";
import Image from "next/image";
import { useRef } from "react";
import { FACES } from "@/lib/home";
import { reduced, useDrag, useFrame } from "./hooks";

/**
 * Un vrai anneau de photos vu de l’intérieur : petites et de face au centre, elles grandissent et pivotent
 * jusqu’à devenir des trapèzes sur les bords. Même forme sur tous les écrans, seules les tailles changent.
 */
const PAS = Math.PI / 5, LIMITE = 2.32;

export default function ArcBand({ affiches }: { affiches?: { src: string; nom: string; r: number; ouvre: () => void }[] }) {
  const box = useRef<HTMLDivElement>(null), off = useRef(0), vel = useRef(0), draw = useRef<((t: number, dt: number) => void) | null>(null), rayon = useRef(200);
  useDrag(box, (dx) => { const d = dx / (rayon.current * 1.25); off.current += d; vel.current = reduced() ? 0 : d; if (reduced()) draw.current?.(0, 0); });
  useFrame(box, () => {
    const el = box.current!, items = [...el.querySelectorAll<HTMLElement>(".arc-i")], turn = items.length * PAS, souris = window.matchMedia("(hover: hover)").matches;
    let cle = 0;
    return (draw.current = (_, dt) => {
      const w = el.clientWidth, h = el.clientHeight, R = Math.min(w * (w < 640 ? (affiches ? 0.4 : 0.325) : innerHeight > innerWidth ? 0.25 : 0.2), h * (innerHeight < 560 && w >= 640 ? 0.52 : 0.86));
      if (R !== cle) { cle = R; rayon.current = R; el.style.setProperty("--cw", `${R * 0.565}px`); el.style.perspective = `${R * 2.36}px`; }
      if (!el.dataset.drag) {
        off.current += vel.current;
        vel.current *= 0.93;
        if (!(souris && el.matches(":hover"))) off.current -= dt * 0.00011;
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
  return (
    <div className={affiches ? "arc arc-af" : "arc"} ref={box}>
      <div className="arc-t" aria-hidden="true">
        {affiches
          ? affiches.map((a) => (
              <button type="button" tabIndex={-1} className="arc-i" key={a.src} title={a.nom} style={{ "--r": a.r } as React.CSSProperties} onClick={a.ouvre}><Image src={a.src} alt="" width={640} height={800} sizes="(max-width: 640px) 45vw, 480px" draggable={false} loading="eager" /></button>
            ))
          : FACES.map((f) => (
              <div className="arc-i" key={f}><Image src={`/images/${f}.jpg`} alt="" width={640} height={800} sizes="(max-width: 640px) 45vw, 480px" draggable={false} loading="eager" /></div>
            ))}
      </div>
    </div>
  );
}
