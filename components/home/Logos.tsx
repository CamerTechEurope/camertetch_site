"use client";
import Image from "next/image";
import Link from "next/link";
import { PARTENAIRES } from "@/lib/contenu";

type P = (typeof PARTENAIRES)[number];

const Un = ({ p, double }: { p: P; double?: boolean }) => {
  const img = <Image src={`/images/partenaires/${p.logo}`} alt={double ? "" : p.nom || "Partenaire"} width={p.w} height={p.h} unoptimized loading="eager" />;
  return <li aria-hidden={double || undefined}>{p.url ? <a href={p.url} target="_blank" rel="noreferrer" tabIndex={double ? -1 : undefined}>{img}</a> : <span>{img}</span>}</li>;
};

/** Logos en défilé sur une seule ligne. Il s’arrête au survol, pour pouvoir cliquer. */
export default function Logos({ titre, lien }: { titre: string; lien?: boolean }) {
  return (
    <section className="lgs" aria-labelledby="lgs-t">
      <div className="lgs-t"><h2 id="lgs-t">{titre}</h2>
        {lien && <Link className="go" href="/partenaires">Nous rejoindre</Link>}
      </div>
      <ul>{[0, 1, 2, 3].flatMap((k) => PARTENAIRES.map((p) => <Un key={`${k}${p.logo}`} p={p} double={k > 0} />))}</ul>
    </section>
  );
}
