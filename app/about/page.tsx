import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Annee from "@/components/home/Annee";
import Apostrophe from "@/components/home/Apostrophe";
import Carte from "@/components/home/Carte";
import Mosaic from "@/components/home/Mosaic";
import { JOIN_URL } from "@/lib/home";

export const metadata: Metadata = {
  title: "L’association | Camer’Tech Europe",
  description: "Camer’Tech Europe est une association loi 1901 qui relie les talents tech camerounais et africains en Europe. Notre raison d’être et notre année 2026.",
};

const FAIRE = [
  { t: "Relier", x: "Étudiants, salariés, fondateurs.", c: "g" },
  { t: "Transmettre", x: "L’expérience des uns fait gagner du temps aux autres.", c: "y" },
  { t: "Bâtir", x: "Un pont entre l’Europe et l’Afrique.", c: "r" },
];

export default function Page() {
  return (
    <div className="hx">
      <section className="pnt" data-mosaique>
        <Mosaic motif="tissage" />
        <div className="pnt-t">
          <h1 data-calme>Un pont entre l’Afrique et&nbsp;<span className="nw">l’Europe<Apostrophe className="ev-apo" /></span></h1>
          <div className="row" data-calme><a className="b b-y" href={JOIN_URL} target="_blank" rel="noreferrer">Rejoindre</a><a className="b b-o" href="#annee">Voir notre année</a></div>
        </div>
        <Carte />
      </section>
      <dl className="fi wrap">
        {[{ n: "2 500+", l: "membres" }, { n: "1 700+", l: "participants cumulés" }, { n: "16", l: "masterclass en 2026" }, { n: "20+", l: "bénévoles" }].map((f) => <div key={f.l}><dt>{f.l}</dt><dd>{f.n}</dd></div>)}
      </dl>
      <section className="wrap" aria-labelledby="fa-t">
        <h2 id="fa-t">Nos objectifs</h2>
        <div className="ver">{FAIRE.map((f) => <div key={f.t} className={`pc-${f.c}`}><h3>{f.t}</h3><p>{f.x}</p></div>)}</div>
      </section>
      <section className="wrap" id="annee" aria-labelledby="an-t">
        <h2 id="an-t">Notre année 2026</h2>
        <Annee />
      </section>
      <section className="wrap" aria-labelledby="su-t">
        <div className="e1">
          <div className="e1-x"><h2 id="su-t">Une association, des bénévoles</h2><p>Association loi 1901, plus de 20 bénévoles.</p><div className="row"><Link className="b b-y" href="/benevole">Devenir bénévole<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></Link></div><Link className="go" href="/mentions-legales">Informations légales</Link></div>
          <div className="bin"><Image src="/images/community/photo-groupe.jpg" alt="Des membres de la communauté réunis" fill sizes="(max-width: 900px) 92vw, 640px" /></div>
        </div>
      </section>
    </div>
  );
}
