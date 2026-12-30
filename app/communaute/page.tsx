import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Banniere from "@/components/home/Banniere";
import Ruban from "@/components/home/Ruban";
import { Pix } from "@/components/home/marks";
import { JOIN_URL, LINKEDIN } from "@/lib/home";
import type { Icone } from "@/lib/pixels";

export const metadata: Metadata = {
  title: "La communauté | Camer’Tech Europe",
  description: "Plus de 2 500 membres, des ambassadeurs dans les villes, des talents mis en lumière : la communauté tech camerounaise et africaine en Europe.",
};

const POUR: { i: Icone; t: string; x: string }[] = [
  { i: "message", t: "Poser vos questions", x: "Études, code, entretiens, démarches." },
  { i: "valise", t: "Trouver une piste", x: "Offres, recommandations, retours." },
  { i: "coeur", t: "Donner un coup de main", x: "Plus de 20 bénévoles déjà." },
];
export default function Page() {
  return (
    <div className="hx">
      <Banniere motif="carte" className="ouv-c" titre="Ici, quelqu’un connaît déjà votre chemin." texte="Plus de 2 500 membres, entre l’Europe et l’Afrique."
        actions={<><a className="b b-y" href={JOIN_URL} target="_blank" rel="noreferrer">Rejoindre</a><Link className="b b-o" href="/ambassadeurs">Ma ville</Link></>} />
      <section className="rub-s" aria-label="Des visages de la communauté"><Ruban /></section>
      <section className="wrap" aria-labelledby="po-t">
        <h2 id="po-t">Ce que vous y trouverez</h2>
        <div className="qt qt-3">{POUR.map((p) => <div key={p.t}><Pix i={p.i} /><h3>{p.t}</h3><p>{p.x}</p></div>)}</div>
        <p className="suite"><Link className="b b-d" href="/benevole">Devenir bénévole</Link></p>
      </section>
      <section className="wrap" aria-labelledby="vi-t">
        <Link className="amb-l pc-y" data-trame href="/ambassadeurs">
          <span><h2 id="vi-t">Un ambassadeur près de chez vous</h2><b className="b b-d">Voir les ambassadeurs</b></span>
          <span className="amb-i" aria-hidden="true"><Image src="/images/vie/amb-rouen.jpg" alt="" width={450} height={477} sizes="260px" /><Image src="/images/vie/amb-lyon.jpg" alt="" width={450} height={477} sizes="260px" /></span>
        </Link>
      </section>
      <section className="wrap" aria-labelledby="ta-t">
        <div className="end"><h2 id="ta-t">Des talents mis en lumière sur LinkedIn</h2><a className="b b-d" href={LINKEDIN} target="_blank" rel="noreferrer">Voir les portraits</a></div>
      </section>
    </div>
  );
}
