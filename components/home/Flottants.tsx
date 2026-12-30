"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import type { Icone } from "@/lib/pixels";
import { reduced } from "./hooks";
import { Pix } from "./marks";

const OBJETS: { i: Icone; x: number; y: number; r: number; p: number; ton: string }[] = [
  { i: "calendrier", x: 11, y: 20, r: -14, p: 26, ton: "g" }, { i: "micro", x: 21, y: 66, r: 10, p: -18, ton: "r" },
  { i: "trophee", x: 87, y: 24, r: 12, p: 22, ton: "d" }, { i: "sac", x: 78, y: 70, r: -9, p: -28, ton: "y" },
];

/** Objets en mosaïque qui flottent autour du titre et s’écartent un peu quand la souris bouge. */
export default function Flottants({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced()) return;
    const el = box.current!, fin = new AbortController();
    el.addEventListener("pointermove", (e) => { const b = el.getBoundingClientRect(); el.style.setProperty("--mx", String((e.clientX - b.left) / b.width - 0.5)); el.style.setProperty("--my", String((e.clientY - b.top) / b.height - 0.5)); }, { passive: true, signal: fin.signal });
    return () => fin.abort();
  }, []);
  return (
    <div className="flo" ref={box}>
      {OBJETS.map((o, n) => <span key={o.i} className={`flo-o flo-${o.ton}`} aria-hidden="true" style={{ left: `${o.x}%`, top: `${o.y}%`, "--ro": `${o.r}deg`, "--p": `${o.p}px`, "--dl": `${-n * 1.7}s` } as CSSProperties}><Pix i={o.i} /></span>)}
      {children}
    </div>
  );
}
