"use client";
import { useEffect, useRef } from "react";
import { apres, leger, puceGraphique } from "@/lib/reseau";
import type { Porteur } from "./badge3d";
import { reduced } from "./hooks";
import Image from "./Photo";

/**
 * Vrais badges au bout de leur cordon. On les attrape, on les lance, on les fait tourner ; un appui les retourne.
 * Un badge simple s’affiche tout de suite et se balance. La 3D le remplace quand la page est prête ;
 * sur une connexion faible ou sans puce graphique, elle n’est chargée que si l’on touche le badge.
 */
export default function Badges({ porteurs, mode }: { porteurs: Porteur[]; mode?: "cote" | "autour" }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current!, prises = [...el.querySelectorAll(".bds")];
    let fin: (() => void) | undefined, parti = false, lance = false;
    const charge = (voulu: boolean) => {
      if (lance) return;
      lance = true;
      import("./badge3d").then((m) => m.scene(el, porteurs, reduced(), voulu)).then((f) => { if (parti) f(); else { fin = f; el.dataset.pret = "1"; } }).catch(() => { lance = false; });
    };
    const touche = () => charge(true);
    prises.forEach((p) => p.addEventListener("pointerdown", touche));
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); if (puceGraphique()) charge(false); } }, { rootMargin: "300px" });
    const annule = leger() ? () => {} : apres(() => io.observe(el));
    return () => { parti = true; annule(); io.disconnect(); prises.forEach((p) => p.removeEventListener("pointerdown", touche)); fin?.(); };
  }, [porteurs]);
  return (
    <div ref={box} className="bdg" data-mode={mode} role="img" aria-label={porteurs.map((p) => [p.nom, p.role, p.lieu].filter(Boolean).join(", ")).join(" ; ")}>
      {porteurs.slice(0, 2).map((p) => (
        <div className="bds" key={p.numero} aria-hidden="true">
          <i />
          <div><b>{p.photo && <Image src={p.photo} alt="" width={480} height={600} sizes="200px" loading="eager" />}</b><strong>{p.nom}</strong><em>{p.role}</em></div>
        </div>
      ))}
    </div>
  );
}
