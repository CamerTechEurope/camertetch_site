"use client";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, type ReactNode } from "react";

/** Rangées que l’on fait glisser de côté, au doigt ou avec les flèches. */
export default function Defile({ className = "", nom, children }: { className?: string; nom: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const va = (s: number) => ref.current!.scrollBy({ left: s * ref.current!.clientWidth * 0.8, behavior: "smooth" });
  return (
    <div className="dfl">
      <div className={className} ref={ref} role="group" aria-label={nom} tabIndex={0}>{children}</div>
      <div className="dfl-b"><button type="button" aria-label="Précédent" onClick={() => va(-1)}><ArrowLeft aria-hidden="true" /></button><button type="button" aria-label="Suivant" onClick={() => va(1)}><ArrowRight aria-hidden="true" /></button></div>
    </div>
  );
}
