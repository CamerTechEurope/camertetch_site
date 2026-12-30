import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Banniere from "@/components/home/Banniere";
import Compte from "@/components/home/Compte";
import { Pix } from "@/components/home/marks";
import { FORMATS } from "@/lib/contenu";
import { JOIN_URL } from "@/lib/home";

export const metadata: Metadata = {
  title: "Événements | Camer’Tech Europe",
  description: "CamerTech Connect le 17 avril 2027 à Paris, masterclass en ligne, débats en direct, Back to School : tous nos rendez-vous.",
};

const PASSE = [
  { src: "connect/02", t: "Connect, première édition", q: "Mars 2026, Paris" },
  { src: "vie/bts-groupe", t: "Back to School", q: "Octobre 2026, Lyon" },
  { src: "vie/vivatech", t: "VivaTech", q: "Juin 2026, Paris" },
  { src: "vie/afterwork-groupe", t: "Afterwork", q: "Région parisienne" },
  { src: "vie/match", t: "Match N’damba 2.0", q: "Mars 2026" },
  { src: "connect/06", t: "Remise des attestations", q: "Mars 2026, Paris" },
];

export default function Page() {
  return (
    <div className="hx">
      <Banniere motif="ondes" className="ban-g" titre="Se retrouver, en ligne et en vrai." texte="Une grande rencontre à Paris, des masterclass toute l’année, un débat en direct chaque dimanche."
        actions={<><a className="b b-y" href={JOIN_URL} target="_blank" rel="noreferrer">Recevoir les invitations</a><a className="b b-o" href="#formats">Voir les formats</a></>}>
        <Link href="/camertech-connect" className="bil">
          <span className="bil-h"><b>17</b><span>avril<br />2027</span></span>
          <strong>CamerTech Connect</strong>
          <span>Maison de la Chimie, Paris</span>
          <Compte />
          <span className="go">Découvrir Connect</span>
        </Link>
      </Banniere>

      <section className="wrap" id="formats" aria-labelledby="fo-t">
        <h2 id="fo-t">Choisissez votre rendez-vous</h2>
        <div className="pl">
          {FORMATS.map((f) => (
            <Link key={f.titre} href={f.href} className={`pc pc-${f.ton}`}>
              <h3>{f.titre}</h3><p><b>{f.quand}</b><br />{f.texte}</p>
              <span className="pi"><Pix i={f.icone} /></span>
              <span className="go">{f.lien}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap" aria-labelledby="pa-t">
        <h2 id="pa-t">Cette année, on y était</h2>
        <div className="mur mur-a">
          {PASSE.map((p) => <figure key={p.src}><Image src={`/images/${p.src}.jpg`} alt="" fill sizes="(max-width: 900px) 92vw, 640px" /><figcaption><b>{p.t}</b>{p.q}</figcaption></figure>)}
        </div>
        <p className="suite"><Link className="go" href="/about#annee">Revoir toute l’année 2026, mois par mois</Link></p>
      </section>
    </div>
  );
}
