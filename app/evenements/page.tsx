import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Apostrophe from "@/components/home/Apostrophe";
import Compte from "@/components/home/Compte";
import Flottants from "@/components/home/Flottants";
import Mosaic from "@/components/home/Mosaic";
import PixelText from "@/components/home/PixelText";
import { EVENT_EMAIL } from "@/lib/home";

export const metadata: Metadata = {
  title: "Événements | Camer’Tech Europe",
  description: "CamerTech Connect le 17 avril 2027 à Paris, masterclass en ligne, débats en direct, Back to School : tous nos rendez-vous.",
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
      <section className="ev" data-mosaique aria-labelledby="ev-t">
        <Mosaic motif="ondes" ton="clair" />
        <Flottants>
          <h1 id="ev-t" data-calme>Se retrouver, en ligne et en <span className="nw">vrai<Apostrophe className="ev-apo" /></span></h1>
          <a className="b b-d" href={`mailto:${EVENT_EMAIL}?subject=${encodeURIComponent("Être invité aux événements")}`}>Être invité<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
        </Flottants>
      </section>

      <section className="evc" aria-label="Nos rendez-vous">
        <Link href="/camertech-connect" className="ec pc-d" data-trame>
          <span className="ec-e">Événement annuel</span><h2>CamerTech Connect</h2><p>17 avril 2027, Paris</p>
          <span className="ec-a ec-b" aria-hidden="true"><b>17</b><i>avril</i><Compte /></span>
        </Link>
        <Link href="/masterclass" className="ec pc-m" data-trame>
          <span className="ec-e">En ligne</span><h2>Les masterclass</h2><p>Un expert, un thème</p>
          <span className="ec-a ec-v" aria-hidden="true">{["jonathan", "marie-ange", "stephane", "andre", "brayan"].map((m) => <Image key={m} src={`/images/masterclass/${m}.jpg`} alt="" width={300} height={365} sizes="180px" />)}</span>
        </Link>
        <Link href="/challenge" className="ec pc-y" data-trame>
          <span className="ec-e">Hackathon, mars 2027</span><h2>Le Challenge</h2><p>Finale en direct à Connect</p>
          <span className="ec-a ec-h" aria-hidden="true"><PixelText lines={["72H"]} ink="#ffffff" dust="#E8465A" /></span>
        </Link>
        <Link href="/media" className="ec pc-r" data-trame>
          <span className="ec-e">Chaque dimanche</span><h2>Camer’Tech Talk</h2><p>En direct sur TikTok</p>
          <span className="ec-a ec-t" aria-hidden="true">{["nvidia", "debat-passeport"].map((m) => <Image key={m} src={`/images/vie/${m}.jpg`} alt="" width={300} height={375} sizes="180px" />)}</span>
        </Link>
        <Link href="/evenements/back-to-school" className="ec pc-g" data-trame>
          <span className="ec-e">À la rentrée</span><h2>Back to School</h2><p>Paris et Lyon</p>
          <span className="ec-a ec-t" aria-hidden="true">{["bts-programme", "bts"].map((m) => <Image key={m} src={`/images/vie/${m}.jpg`} alt="" width={300} height={332} sizes="180px" />)}</span>
        </Link>
      </section>

      <section className="wrap" aria-labelledby="pa-t">
        <h2 id="pa-t">Nos événements de 2026</h2>
        <div className="bande">
          {PASSE.map((p) => <figure key={p.src}><Image src={`/images/${p.src}.jpg`} alt="" width={1280} height={860} sizes="460px" /><figcaption><b>{p.t}</b>{p.q}</figcaption></figure>)}
        </div>
        <p className="suite"><Link className="go" href="/about#annee">Toute l’année 2026</Link></p>
      </section>
    </div>
  );
}
