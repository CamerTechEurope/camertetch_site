"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { PARTENAIRES } from "@/lib/contenu";

type P = (typeof PARTENAIRES)[number];

const Un = ({ p, double }: { p: P; double?: boolean }) => {
  const img = <Image src={`/images/partenaires/${p.logo}`} alt={double ? "" : p.nom || "Partenaire"} width={p.w} height={p.h} unoptimized loading="eager" />;
  return <li aria-hidden={double || undefined}>{p.url ? <a href={p.url} target="_blank" rel="noreferrer" tabIndex={double ? -1 : undefined}>{img}</a> : <span>{img}</span>}</li>;
};

/** Logos sur une seule ligne : ils défilent seuls, se font glisser au doigt, et s’arrêtent le temps qu’on les touche. */
export default function Logos({ titre, lien }: { titre: string; lien?: boolean }) {
  const bande = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = bande.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, avant = 0, pos = el.firstElementChild!.scrollWidth / 4, repos = 0, tenu = false, survol = false;
    const fin = new AbortController(), o = { signal: fin.signal, passive: true };
    const tient = () => { tenu = true; }, lache = () => { tenu = false; repos = performance.now() + 1800; };
    el.addEventListener("touchstart", tient, o);
    el.addEventListener("touchend", lache, o);
    el.addEventListener("touchcancel", lache, o);
    el.addEventListener("wheel", () => { repos = performance.now() + 1800; }, o);
    el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") survol = true; }, o);
    el.addEventListener("pointerleave", () => { survol = false; }, o);
    const tour = (t: number) => {
      const dt = Math.min(t - avant, 50); avant = t;
      const serie = el.firstElementChild!.scrollWidth / 4;
      if (tenu || survol || t < repos || el.contains(document.activeElement)) pos = el.scrollLeft;
      else { pos += dt * 0.035; if (pos >= serie * 2) pos -= serie; el.scrollLeft = pos; }
      raf = requestAnimationFrame(tour);
    };
    el.scrollLeft = pos; // une série d’avance, pour pouvoir glisser dans les deux sens
    raf = requestAnimationFrame(tour);
    return () => { cancelAnimationFrame(raf); fin.abort(); };
  }, []);
  return (
    <section className="lgs" aria-labelledby="lgs-t">
      <div className="lgs-t"><h2 id="lgs-t">{titre}</h2>
        {lien && <Link className="go" href="/partenaires">Nous rejoindre</Link>}
      </div>
      <div className="lgs-b" ref={bande}><ul>{[0, 1, 2, 3].flatMap((k) => PARTENAIRES.map((p) => <Un key={`${k}${p.logo}`} p={p} double={k > 0} />))}</ul></div>
    </section>
  );
}
