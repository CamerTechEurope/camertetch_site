"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { FACES } from "@/lib/home";
import { reduced, useDrag, useFrame } from "./hooks";

/** Bandeau courbe : on le fait tourner au doigt ou à la souris, il avance seul sinon. Sa taille suit la place disponible. */
export default function ArcBand() {
  const box = useRef<HTMLDivElement>(null), off = useRef(0), vel = useRef(0), pause = useRef(false), draw = useRef<((t: number, dt: number) => void) | null>(null);
  const [paused, setPaused] = useState(false);
  useDrag(box, (dx) => { off.current += dx; vel.current = reduced() ? 0 : dx; if (reduced()) draw.current?.(0, 0); });
  useFrame(box, () => {
    const el = box.current!, items = [...el.querySelectorAll<HTMLElement>(".arc-i")], n = items.length, souris = window.matchMedia("(hover: hover)").matches;
    let cle = "";
    return (draw.current = (_, dt) => {
      // Sur téléphone, les rangées tournent en sens inverse : on se trouve à l’intérieur de l’anneau.
      const w = el.clientWidth, h = el.clientHeight, rangs = w < 640 ? (h > 270 ? 3 : h > 130 ? 2 : 1) : w < 900 && h > 340 ? 2 : 1;
      const card = Math.max(40, rangs > 1 ? Math.min(h / (rangs * 1.76), w * 0.165) : Math.min(h * 0.52, w * 0.19, 196)), R = Math.max(card * 2.9, w * 0.45), k = `${card}|${R}`;
      if (k !== cle) { cle = k; el.style.setProperty("--cw", `${card}px`); el.style.perspective = `${R * (rangs > 1 ? 1.32 : 1.6)}px`; }
      const m = n / rangs, step = Math.max((card * 1.11) / R, 2.7 / m), turn = step * m;
      if (!el.dataset.drag) {
        off.current += vel.current;
        vel.current *= 0.94;
        if (!pause.current && !(souris && el.matches(":hover"))) off.current -= dt * 0.024;
      }
      items.forEach((it, i) => {
        const rang = i % rangs, col = Math.floor(i / rangs);
        let a = (col * step + ((rang % 2 ? -1 : 1) * off.current) / R + rang * step * 0.5) % turn;
        if (a > turn / 2) a -= turn;
        if (a < -turn / 2) a += turn;
        const on = Math.abs(a) < 1.28;
        it.style.visibility = on ? "visible" : "hidden";
        // Les bords s’avancent vers nous : la bande se creuse.
        const z = (1 - Math.cos(a)) * R, y = rangs > 1 ? (rang - (rangs - 1) / 2) * card * 1.36 : h * 0.03 - z * 0.12;
        if (on) it.style.transform = `translate3d(${Math.sin(a) * R}px,${y}px,${z}px) rotateY(${-a}rad)`;
      });
    });
  });
  const bascule = () => { pause.current = !paused; setPaused(!paused); window.dispatchEvent(new CustomEvent("ct-pause", { detail: !paused })); };
  return (
    <div className="arc" ref={box}>
      <div className="arc-t" aria-hidden="true">
        {FACES.map((f) => (
          <div className="arc-i" key={f}><Image src={`/images/${f}.jpg`} alt="" width={320} height={400} sizes="200px" draggable={false} loading="eager" /></div>
        ))}
      </div>
      <button type="button" className="arc-p" data-on={paused} aria-label={paused ? "Relancer les animations du bandeau et du titre" : "Mettre en pause le bandeau et le titre"} onPointerDown={(e) => e.stopPropagation()} onClick={bascule}>
        <svg viewBox="0 0 12 12" aria-hidden="true"><path d={paused ? "M3 1h2v10H3zM5 2h2v8H5zM7 4h2v4H7z" : "M2 1h3v10H2zM7 1h3v10H7z"} fill="currentColor" /></svg>
      </button>
    </div>
  );
}
