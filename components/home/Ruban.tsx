"use client";
import Image from "@/components/home/Photo";
import { useEffect, useRef, useState } from "react";
import { GROUPES, VISAGES } from "@/lib/contenu";
import { apres } from "@/lib/reseau";
import { reduced, useDrag, useFrame } from "./hooks";

const SUITE = VISAGES.flatMap((v, i) => { const p = { id: v.id, src: `portraits/${v.id}`, nom: v.nom, role: v.role, pos: "50% 30%" }; return i % 3 === 1 && GROUPES[(i - 1) / 3] ? [p, { ...GROUPES[(i - 1) / 3], id: `g${i}` }] : [p]; });

/** Ruban de portraits qui ondule. On le tire, il reprend sa course (idée reprise de Kringle, redessinée). */
export default function Ruban() {
  const box = useRef<HTMLDivElement>(null), off = useRef(0), vel = useRef(0), draw = useRef<((t: number, dt: number) => void) | null>(null), [tout, setTout] = useState(false);
  useEffect(() => apres(() => setTout(true)), []);
  useDrag(box, (dx) => { off.current += dx; vel.current = reduced() ? 0 : dx; if (reduced()) draw.current?.(0, 0); });
  useFrame(box, () => {
    const el = box.current!, it = [...el.querySelectorAll<HTMLElement>(".rub-i")], n = it.length, souris = window.matchMedia("(hover: hover)").matches;
    return (draw.current = (t, dt) => {
      const w = el.clientWidth, h = el.clientHeight, c = it[0].offsetWidth, ht = it[0].offsetHeight, pas = c * 0.93, tour = pas * n, k = (Math.PI * 2) / Math.max(w * 0.9, c * 5), A = Math.max(0, (h - ht) / 2 - 16);
      if (!el.dataset.drag) { off.current += vel.current; vel.current *= 0.94; if (!(souris && el.matches(":hover"))) off.current -= dt * 0.03; }
      it.forEach((e, i) => {
        let x = (i * pas + off.current) % tour;
        if (x < -c * 1.2) x += tour;
        if (x > tour - c * 1.2) x -= tour;
        const u = (x + c / 2) * k + t * 0.00025, y = Math.sin(u) * A, r = Math.cos(u) * A * k * (w < 700 ? 28 : 48);
        e.style.transform = `translate(${x}px,${h / 2 - (ht) / 2 + y}px) rotate(${r}deg)`;
        e.style.zIndex = String(i % 2 ? 2 : 1);
        e.style.visibility = x > w ? "hidden" : "visible";
      });
    });
  });
  return (
    <div className="rub" ref={box}>
      {SUITE.map((v, i) => (
        <figure className="rub-i" key={v.id} style={{ transform: `translate(${(i * 93).toFixed(0)}%,12%)` }}>
          {tout || i < 8 ? <Image src={`/images/${v.src}.jpg`} alt="" width={480} height={600} sizes="(max-width: 700px) 320px, 480px" style={{ objectPosition: v.pos }} draggable={false} loading="eager" /> : <span className="rub-v" />}
          <figcaption><b>{v.nom}</b>{v.role}</figcaption>
        </figure>
      ))}
    </div>
  );
}
