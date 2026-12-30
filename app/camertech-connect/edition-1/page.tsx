import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { INVITES } from "@/lib/contenu";

export const metadata: Metadata = {
  title: "CamerTech Connect, première édition : 28 mars 2026 | Camer’Tech Europe",
  description: "Retour sur la première édition de CamerTech Connect, le 28 mars 2026 à Paris : plus de 300 participants, six invités, la vidéo et les photos.",
};

const CHIFFRES = [["300+", "participants"], ["100+", "à Paris"], ["200+", "en ligne"]];

export default function Page() {
  return (
    <div className="hx">
      <section className="cx1">
        <Image src="/images/connect/04.jpg" alt="La communauté réunie à la fin de la première édition" fill sizes="100vw" preload />
        <div>
          <h1><Image src="/brand/connect-1-clair.svg" alt="Camer’Tech Connect, première édition" width={548} height={270} preload /></h1>
          <p>« La diaspora camerounaise dans la tech : opportunités, parcours et impact »</p>
          <p><b>28 mars 2026, Paris</b></p>
        </div>
      </section>
      <dl className="fi cx1-f">{CHIFFRES.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}</dl>
      <section className="wrap" aria-labelledby="iv-t">
        <h2 id="iv-t">Ils ont ouvert la voie</h2>
        <div className="gens">{INVITES.map((g) => <figure key={g.id}><Image src={`/images/portraits/${g.id}.jpg`} alt="" width={480} height={600} sizes="(max-width: 620px) 40vw, 300px" /><figcaption><b>{g.nom}</b>{g.role}</figcaption></figure>)}</div>
      </section>
      <section className="wrap" aria-labelledby="vd-t">
        <div className="e1">
          <div className="e1-x"><h2 id="vd-t">La journée en vidéo</h2><Link className="go" href="/media#presse">Ce qu’en dit la presse</Link></div>
          <video controls preload="none" playsInline poster="/images/connect/02.jpg" aria-label="Images de la première édition de CamerTech Connect"><source src="/images/connect/video.mp4" type="video/mp4" /></video>
        </div>
      </section>
      <section className="wrap" aria-labelledby="al-t">
        <h2 id="al-t">L’album</h2>
        <div className="bande">{["06", "03", "02", "public", "intervention"].map((n) => <figure key={n}><Image src={`/images/connect/${n}.jpg`} alt="" width={1280} height={960} sizes="460px" /></figure>)}</div>
        <p className="suite"><Link className="b b-d" href="/camertech-connect/edition-2">Voir la deuxième édition</Link></p>
      </section>
    </div>
  );
}
