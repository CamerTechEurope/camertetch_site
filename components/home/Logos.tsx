"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { PARTENAIRES } from "@/lib/contenu";

type P = (typeof PARTENAIRES)[number];

const Un = ({ p, double }: { p: P; double?: boolean }) => {
  const img = <Image src={`/images/partenaires/${p.logo}`} alt={double ? "" : p.nom || "Partenaire"} width={p.w} height={p.h} unoptimized loading="eager" />;
  return <li aria-hidden={double || undefined}>{p.url ? <a href={p.url} target="_blank" rel="noreferrer" tabIndex={double ? -1 : undefined}>{img}</a> : <span>{img}</span>}</li>;
};

/** Logos en défilé : une ou deux lignes, en sens inverse. Arrêt au survol ou au bouton. */
export default function Logos({ lignes = 2, titre, lien }: { lignes?: 1 | 2; titre: string; lien?: boolean }) {
  const [stop, setStop] = useState(false), m = Math.ceil(PARTENAIRES.length / lignes);
  return (
    <section className="lgs" data-stop={stop} aria-labelledby="lgs-t">
      <div className="lgs-t"><h2 id="lgs-t">{titre}</h2>
        <button type="button" aria-label={stop ? "Relancer le défilé des logos" : "Arrêter le défilé des logos"} onClick={() => setStop(!stop)}><svg viewBox="0 0 12 12" aria-hidden="true"><path d={stop ? "M3 1.5v9l7-4.5z" : "M3 1.5h2v9H3zM7 1.5h2v9H7z"} fill="currentColor" /></svg></button>
        {lien && <Link className="go" href="/partenaires">Nous rejoindre</Link>}
      </div>
      {Array.from({ length: lignes }, (_, l) => {
        const g = PARTENAIRES.slice(l * m, (l + 1) * m);
        return <ul key={l}>{[0, 1, 2, 3].flatMap((k) => g.map((p) => <Un key={`${k}${p.logo}`} p={p} double={k > 0} />))}</ul>;
      })}
    </section>
  );
}
