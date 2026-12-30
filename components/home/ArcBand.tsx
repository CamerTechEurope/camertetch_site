"use client";
import Image from "@/components/home/Photo";
import { useEffect, useRef, useState } from "react";
import { FACES } from "@/lib/home";
import { apres } from "@/lib/reseau";
import { reduced, useDrag, useFrame } from "./hooks";

/**
 * Un vrai anneau de photos vu de l’intérieur : petites et de face au centre, elles grandissent et pivotent
 * jusqu’à devenir des trapèzes sur les bords. Le regard est placé dans l’anneau : il n’y a donc jamais de vide, les photos entrent et sortent par les bords, coupées net.
 */
const PAS = Math.PI / 5, LIMITE = 2.4;

/** Place de départ, écrite dans la page elle-même : l’anneau est déjà formé avant que le code n’arrive. */
const depart = (i: number, n: number): React.CSSProperties => {
  const a = (i > n / 2 ? i - n : i) * PAS;
  return Math.abs(a) < LIMITE ? { transform: `translate3d(calc(var(--R)*${Math.sin(a).toFixed(4)}),0,calc(var(--R)*${(1 - Math.cos(a)).toFixed(4)})) rotateY(${(-a).toFixed(4)}rad)` } : { visibility: "hidden" };
};
/** Seules les photos visibles au départ se chargent tout de suite. */
const devant = (i: number, n: number) => Math.min(i, n - i) * PAS < LIMITE;

export default function ArcBand({ affiches }: { affiches?: { src: string; nom: string; r: number; ouvre: () => void }[] }) {
  const box = useRef<HTMLDivElement>(null), off = useRef(0), vel = useRef(0), draw = useRef<((t: number, dt: number) => void) | null>(null), rayon = useRef(200), [tout, setTout] = useState(false);
  useEffect(() => apres(() => setTout(true)), []);
  useDrag(box, (dx) => { const d = dx / (rayon.current * 1.25); off.current += d; vel.current = reduced() ? 0 : d; if (reduced()) draw.current?.(0, 0); });
  useFrame(box, () => {
    const el = box.current!.firstElementChild as HTMLElement, items = [...el.querySelectorAll<HTMLElement>(".arc-i")], turn = items.length * PAS, souris = window.matchMedia("(hover: hover)").matches;
    let cle = 0;
    return (draw.current = (_, dt) => {
      const w = el.clientWidth, h = el.clientHeight, R = Math.min(w * (w < 640 ? (affiches ? 0.4 : 0.325) : innerHeight > innerWidth ? 0.25 : 0.2), h * (innerHeight < 560 && w >= 640 ? 0.52 : 0.86));
      if (R !== cle) { cle = R; rayon.current = R; el.style.setProperty("--cw", `${R * 0.565}px`); el.style.perspective = `${R * 1.92}px`; }
      if (!box.current!.dataset.drag) {
        off.current += vel.current;
        vel.current *= 0.93;
        if (!(souris && el.matches(":hover"))) off.current -= dt * 0.00011;
      }
      items.forEach((it, i) => {
        let a = (i * PAS + off.current) % turn;
        if (a > turn / 2) a -= turn;
        if (a < -turn / 2) a += turn;
        const b = Math.abs(a);
        it.style.visibility = b < LIMITE ? "visible" : "hidden";
        if (b >= LIMITE) return;
        it.style.transform = `translate3d(${Math.sin(a) * R}px,0,${(1 - Math.cos(a)) * R}px) rotateY(${-a}rad)`;
      });
    });
  });
  return (
    <div className={affiches ? "arc arc-af" : "arc"} ref={box}>
      <div className="arc-s">
      <div className="arc-t" aria-hidden="true">
        {affiches
          ? affiches.map((a, i) => (
              <button type="button" tabIndex={-1} className="arc-i" key={a.src} title={a.nom} style={{ "--r": a.r, ...depart(i, affiches.length) } as React.CSSProperties} onClick={a.ouvre}>{(tout || devant(i, affiches.length)) && <Image src={a.src} alt="" width={640} height={800} sizes="(max-width: 640px) 32vw, 330px" draggable={false} loading="eager" fetchPriority={devant(i, affiches.length) ? "high" : "low"} />}</button>
            ))
          : FACES.map((f, i) => (
              <div className="arc-i" key={f} style={depart(i, FACES.length)}>{(tout || devant(i, FACES.length)) && <Image src={`/images/${f}.jpg`} alt="" width={640} height={800} sizes="(max-width: 640px) 32vw, 330px" draggable={false} loading="eager" fetchPriority={devant(i, FACES.length) ? "high" : "low"} />}</div>
            ))}
      </div>
      </div>
    </div>
  );
}
