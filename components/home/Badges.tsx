"use client";
import { useEffect, useRef } from "react";
import type { Porteur } from "./badge3d";
import { reduced } from "./hooks";

/**
 * Vrais badges au bout de leur cordon. On les attrape, on les lance, on les fait tourner ; un appui les retourne.
 * La 3D n’est chargée qu’à l’approche de l’écran.
 */
export default function Badges({ porteurs, mode }: { porteurs: Porteur[]; mode?: "cote" | "autour" }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!;
    let fin: (() => void) | undefined, parti = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      import("./badge3d").then((m) => m.scene(el, porteurs, reduced())).then((f) => { if (parti) f(); else { fin = f; el.dataset.pret = "1"; } }).catch(() => { el.dataset.pret = "0"; });
    }, { rootMargin: "300px" });
    io.observe(el);
    return () => { parti = true; io.disconnect(); fin?.(); };
  }, [porteurs]);
  return <div ref={box} className="bdg" data-mode={mode} role="img" aria-label={porteurs.map((p) => [p.nom, p.role, p.lieu].filter(Boolean).join(", ")).join(" ; ")} />;
}
