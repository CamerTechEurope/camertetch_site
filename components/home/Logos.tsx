"use client";
import Image from "@/components/home/Photo";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { PARTENAIRES } from "@/lib/contenu";

type P = (typeof PARTENAIRES)[number];

/** Un appui montre le logo en couleur. Deux appuis proposent la visite du site, sans jamais y envoyer d’office. */
function Un({ p, double, ouvert, vif, touche }: { p: P; double?: boolean; ouvert: boolean; vif: boolean; touche: (deux: boolean) => void }) {
  const dernier = useRef(0);
  return (
    <li aria-hidden={double || undefined}>
      <button type="button" tabIndex={double ? -1 : undefined} data-vif={vif} data-ouvert={ouvert} aria-label={p.url ? `${p.nom} : proposer la visite du site` : p.nom}
        onClick={(e) => { const deux = e.detail === 0 || e.timeStamp - dernier.current < 450; dernier.current = deux ? 0 : e.timeStamp; touche(deux && !!p.url); }}>
        <Image src={`/images/partenaires/${p.logo}`} alt="" width={p.w} height={p.h} sizes="220px" loading="eager" draggable={false} />
      </button>
      {ouvert && <span className="lgs-v"><a href={p.url} target="_blank" rel="noreferrer">Visiter le site</a></span>}
    </li>
  );
}

/** Logos sur une seule ligne : ils défilent seuls, se font glisser au doigt, et ne s’arrêtent que le temps d’une proposition de visite. */
export default function Logos({ titre, lien }: { titre: string; lien?: boolean }) {
  const bande = useRef<HTMLDivElement>(null), pause = useRef(false);
  const [actif, setActif] = useState<{ k: string; ouvert: boolean } | null>(null);
  // La proposition s’efface toute seule et le défilé reprend.
  useEffect(() => {
    pause.current = !!actif?.ouvert;
    if (!actif) return;
    const t = setTimeout(() => setActif(null), actif.ouvert ? 4500 : 1600);
    return () => clearTimeout(t);
  }, [actif]);
  useEffect(() => {
    const el = bande.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, avant = 0, pos = el.firstElementChild!.scrollWidth / 4, repos = 0, tenu = false;
    const fin = new AbortController(), o = { signal: fin.signal, passive: true };
    const tient = () => { tenu = true; }, lache = () => { tenu = false; repos = performance.now() + 900; };
    el.addEventListener("touchstart", tient, o);
    el.addEventListener("touchend", lache, o);
    el.addEventListener("touchcancel", lache, o);
    el.addEventListener("wheel", () => { repos = performance.now() + 1800; }, o);
    const tour = (t: number) => {
      const dt = Math.min(t - avant, 50); avant = t;
      const serie = el.firstElementChild!.scrollWidth / 4;
      if (tenu || pause.current || t < repos || el.querySelector(":focus-visible")) pos = el.scrollLeft;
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
      <div className="lgs-b" ref={bande}><ul>{[0, 1, 2, 3].flatMap((k) => PARTENAIRES.map((p) => { const c = `${k}${p.logo}`; return <Un key={c} p={p} double={k > 0} vif={actif?.k === c} ouvert={actif?.k === c && actif.ouvert} touche={(deux) => setActif({ k: c, ouvert: deux })} />; }))}</ul></div>
    </section>
  );
}
