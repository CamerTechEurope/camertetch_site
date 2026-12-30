import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Apostrophe from "@/components/home/Apostrophe";
import Compte from "@/components/home/Compte";
import Mosaic from "@/components/home/Mosaic";
import { Pix } from "@/components/home/marks";
import { BILLET_URL, NJANGGO_URL, PARTNER_EMAIL } from "@/lib/home";
import type { Icone } from "@/lib/pixels";

export const metadata: Metadata = {
  title: "CamerTech Connect, deuxième édition : 17 avril 2027 à Paris | Camer’Tech Europe",
  description: "Conférences, exposants et finale du Challenge en direct, le samedi 17 avril 2027 à la Maison de la Chimie, à Paris.",
};

const JOUR: { i: Icone; t: string; x: string; c: string }[] = [
  { i: "micro", t: "Conférences et tables rondes", x: "Des parcours racontés par ceux qui les vivent.", c: "g" },
  { i: "communaute", t: "Exposants et startups", x: "Entreprises, projets et associations à rencontrer.", c: "y" },
  { i: "trophee", t: "Finale du Challenge", x: "Les équipes du hackathon, en direct sur scène.", c: "r" },
];
const PLAN = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Maison de la Chimie, 28 bis rue Saint-Dominique, 75007 Paris")}`;

export default function Page() {
  return (
    <div className="hx">
      <section className="cx2" data-mosaique>
        <Mosaic motif="cameroun" />
        <Apostrophe className="ban-apo" />
        <div className="cx2-t">
          <Compte />
          <h1 data-calme><Image src="/brand/connect-2-clair.svg" alt="Camer’Tech Connect, deuxième édition" width={548} height={270} preload /></h1>
          <p data-calme><b>Samedi 17 avril 2027</b><br />Maison de la Chimie, Paris</p>
          <div className="row" data-calme><a className="b b-y" href="#billetterie">Billetterie</a><a className="b b-o" href={`mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent("Exposer à CamerTech Connect")}`}>Exposer</a></div>
        </div>
      </section>
      <section className="wrap" id="billetterie" aria-labelledby="bi-t">
        <div className="end bil-t">
          <h2 id="bi-t">Billetterie</h2>
          <p>Samedi 17 avril 2027, Maison de la Chimie, Paris.</p>
          <a className="b b-d" href={BILLET_URL}>Réserver mon billet</a>
          <a className="go" href={NJANGGO_URL} target="_blank" rel="noreferrer">Billetterie avec notre partenaire Njanggo</a>
        </div>
      </section>
      <section className="wrap" aria-labelledby="jo-t">
        <h2 id="jo-t">Une journée, trois temps forts</h2>
        <div className="tps">{JOUR.map((p) => <div key={p.t} className={`pc-${p.c}`} data-trame><Pix i={p.i} /><h3>{p.t}</h3><p>{p.x}</p></div>)}</div>
        <p className="suite"><Link className="go" href="/challenge">Comprendre le Challenge</Link></p>
      </section>
      <section className="wrap" aria-labelledby="li-t">
        <div className="end">
          <h2 id="li-t">Maison de la Chimie</h2>
          <p>28 bis rue Saint-Dominique, 75007 Paris. Métro Invalides.</p>
          <a className="b b-d" href={PLAN} target="_blank" rel="noreferrer">Itinéraire</a>
        </div>
        <p className="suite"><Link className="go" href="/camertech-connect/edition-1">Revivre la première édition</Link></p>
      </section>
    </div>
  );
}
