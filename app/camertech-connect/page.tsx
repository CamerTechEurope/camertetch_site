import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Banniere from "@/components/home/Banniere";
import Compte from "@/components/home/Compte";
import { Pix } from "@/components/home/marks";
import { INVITES } from "@/lib/contenu";
import { JOIN_URL, PARTNER_EMAIL } from "@/lib/home";
import type { Icone } from "@/lib/pixels";

export const metadata: Metadata = {
  title: "CamerTech Connect, 17 avril 2027 à Paris | Camer’Tech Europe",
  description: "La grande rencontre annuelle de la tech camerounaise et africaine en Europe : conférences, exposants et finale du Challenge en direct, à la Maison de la Chimie.",
};

const JOUR: { i: Icone; t: string; x: string }[] = [
  { i: "micro", t: "Des conférences", x: "Des parcours et des expertises, racontés par ceux qui les vivent." },
  { i: "communaute", t: "Des exposants", x: "Entreprises, startups et associations à rencontrer sur leurs stands." },
  { i: "trophee", t: "La finale du Challenge", x: "Les équipes finalistes défendent leur solution en direct sur scène." },
];

export default function Page() {
  return (
    <div className="hx">
      <Banniere motif="cameroun" className="ban-g ban-c" titre="CamerTech Connect revient à Paris." texte={<><b>Samedi 17 avril 2027, Maison de la Chimie.</b> La grande rencontre annuelle de la tech camerounaise et africaine en Europe.</>}
        avant={<Compte />}
        actions={<><a className="b b-y" href={JOIN_URL} target="_blank" rel="noreferrer">Être prévenu des inscriptions</a><a className="b b-o" href={`mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent("Exposer à CamerTech Connect")}`}>Exposer ou soutenir</a></>} />
      <section className="wrap" aria-labelledby="jo-t">
        <h2 id="jo-t">Une journée, trois temps forts</h2>
        <div className="qt qt-3">{JOUR.map((p) => <div key={p.t}><Pix i={p.i} /><h3>{p.t}</h3><p>{p.x}</p></div>)}</div>
        <p className="suite"><Link className="go" href="/challenge">Comprendre le Challenge</Link></p>
      </section>
      <section className="wrap" aria-labelledby="e1-t">
        <div className="e1">
          <div className="e1-x">
            <h2 id="e1-t">La première édition, en vrai</h2>
            <p>Le 28 mars 2026, plus de 300 personnes se sont retrouvées à Paris et en ligne.</p>
            <Link className="go" href="/media#presse">Lire ce qu’en dit la presse</Link>
          </div>
          <video controls preload="none" playsInline poster="/images/connect/04.jpg" aria-label="Images de la première édition de CamerTech Connect"><source src="/images/connect/video.mp4" type="video/mp4" /></video>
        </div>
      </section>
      <section className="wrap" aria-labelledby="iv-t">
        <h2 id="iv-t">Ils ont ouvert la voie</h2>
        <div className="gens">{INVITES.map((g) => <figure key={g.id}><Image src={`/images/portraits/${g.id}.jpg`} alt="" width={480} height={600} sizes="(max-width: 620px) 46vw, 300px" /><figcaption><b>{g.nom}</b>{g.role}</figcaption></figure>)}</div>
      </section>
    </div>
  );
}
