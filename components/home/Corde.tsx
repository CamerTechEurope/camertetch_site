"use client";
import Image from "next/image";
import { useRef } from "react";
import { reduced, useDrag, useFrame } from "./hooks";

/** Affiches pincées sur une corde. Elles suivent sa courbe, avancent doucement et se tirent au doigt. */
export default function Corde({ affiches }: { affiches: { src: string; alt: string }[] }) {
  const box = useRef<HTMLDivElement>(null), off = useRef(0), vel = useRef(0), dessine = useRef<((t: number, dt: number) => void) | null>(null);
  useDrag(box, (dx) => { off.current += dx; vel.current = reduced() ? 0 : dx; if (reduced()) dessine.current?.(0, 0); });
  useFrame(box, () => {
    const el = box.current!, it = [...el.querySelectorAll<HTMLElement>("figure")], fil = el.querySelector("path")!;
    let cle = "";
    return (dessine.current = (t, dt) => {
      const w = el.clientWidth, h = el.clientHeight, creux = Math.min(w * (w < 640 ? 0.16 : 0.1), h * 0.2), l = Math.min((h - creux - 46) / 1.13, w * (w < 640 ? 0.74 : 0.2)), pas = l * 1.24, tour = pas * it.length;
      if (cle !== `${w}|${h}`) { cle = `${w}|${h}`; el.style.setProperty("--l", `${l}px`); fil.setAttribute("d", `M0 14Q${w / 2} ${14 + creux * 2} ${w} 14`); }
      if (!el.dataset.drag) { off.current += vel.current; vel.current *= 0.94; if (!el.matches(":hover")) off.current -= dt * 0.022; }
      it.forEach((e, i) => {
        let x = (i * pas + off.current) % tour; if (x < 0) x += tour; x += w / 2 - tour / 2;
        const u = x / w, y = 14 + 4 * u * (1 - u) * creux, r = Math.atan((4 * creux * (1 - 2 * u)) / w) + Math.sin(t / 900 + i * 2) * 0.012;
        e.style.visibility = x > -l * 1.2 && x < w + l * 1.2 ? "visible" : "hidden";
        e.style.transform = `translate(${x - l / 2}px,${y}px) rotate(${r}rad)`;
      });
    });
  });
  return (
    <div className="crd" ref={box}>
      <svg aria-hidden="true"><path /></svg>
      {affiches.map((a, i) => <figure key={i} aria-hidden={i > 1}><i /><Image src={a.src} alt={i > 1 ? "" : a.alt} width={900} height={955} sizes="(max-width: 640px) 52vw, 300px" draggable={false} loading="eager" /></figure>)}
    </div>
  );
}
