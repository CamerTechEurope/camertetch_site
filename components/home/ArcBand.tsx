"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { FACES } from "@/lib/home";
import { useDrag, useFrame } from "./hooks";

/** Bandeau courbe : on le fait tourner au doigt ou à la souris, il avance seul sinon. */
export default function ArcBand() {
  const box = useRef<HTMLDivElement>(null), off = useRef(0), vel = useRef(0), pause = useRef(false);
  const [paused, setPaused] = useState(false);
  useDrag(box, (dx) => { off.current += dx; vel.current = dx; });
  useFrame(box, () => {
    const el = box.current!, items = [...el.querySelectorAll<HTMLElement>(".arc-i")], n = items.length;
    return (_, dt) => {
      const w = el.clientWidth, card = items[0].offsetWidth, R = card * 4.1, step = (card * 1.09) / R, turn = step * n;
      if (!el.dataset.drag) {
        off.current += vel.current;
        vel.current *= 0.94;
        if (!pause.current && !el.matches(":hover, :focus-within")) off.current -= dt * 0.022;
      }
      const lim = Math.min(1.15, (w / 2 + card) / R + 0.25);
      items.forEach((it, i) => {
        let a = (i * step + off.current / R) % turn;
        if (a > turn / 2) a -= turn;
        if (a < -turn / 2) a += turn;
        const on = Math.abs(a) < lim;
        it.style.visibility = on ? "visible" : "hidden";
        if (on) it.style.transform = `translate3d(${Math.sin(a) * R}px,0,${(1 - Math.cos(a)) * R}px) rotateY(${-a}rad)`;
      });
    };
  });
  return (
    <div className="arc" ref={box}>
      <div className="arc-t" aria-hidden="true">
        {FACES.map((f, i) => (
          <div className="arc-i" key={f}><Image src={`/images/faces/${f}.jpg`} alt="" width={320} height={400} draggable={false} loading={i < 8 ? "eager" : "lazy"} /></div>
        ))}
      </div>
      <button type="button" className="arc-p" data-on={paused} aria-label={paused ? "Relancer le défilement des photos" : "Mettre en pause le défilement des photos"} onPointerDown={(e) => e.stopPropagation()} onClick={() => { pause.current = !paused; setPaused(!paused); }}>
        {paused ? "Lecture" : "Pause"}
      </button>
    </div>
  );
}
