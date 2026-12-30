import Image from "next/image";
import Link from "next/link";
import Annonces from "@/components/home/Annonces";
import ArcBand from "@/components/home/ArcBand";
import Accroche from "@/components/home/Accroche";
import Apostrophe from "@/components/home/Apostrophe";
import Mosaic from "@/components/home/Mosaic";
import PixelText from "@/components/home/PixelText";
import { Arch } from "@/components/home/marks";
import { ACCROCHES, FIGURES, JOIN_URL } from "@/lib/home";

export default function HomePage() {
  return (
    <div className="hx">
      <section className="he he-1" data-mosaique>
        <Mosaic motif="arche" className="he-px" />
        <Apostrophe className="he-apo" />
        <div className="he-t">
          <div data-calme><Accroche phrases={ACCROCHES} /></div>
          <p data-calme>Camer’Tech Europe est l’association des talents tech camerounais et africains en Europe.</p>
          <div className="row" data-calme>
            <a className="b b-y" href={JOIN_URL} target="_blank" rel="noreferrer">Rejoindre<span className="lg">&nbsp;la communauté</span></a>
            <Link className="b b-o" href="/evenements">Voir les événements</Link>
          </div>
        </div>
        <ArcBand />
        <dl className="fi" data-calme>
          {FIGURES.map((f) => <div key={f.n}><dt>{f.l}</dt><dd>{f.n}</dd></div>)}
        </dl>
      </section>

      <section className="wrap" aria-labelledby="pl-t">
        <h2 id="pl-t">Par où voulez-vous commencer ?</h2>
        <div className="pl">
          <Link href="/communaute" className="pc pc-g">
            <h3>Rencontrer la communauté</h3>
            <p>Étudiants, ingénieurs et entrepreneurs, dans plusieurs grandes villes d’Europe.</p>
            <span className="pi pi-f" aria-hidden="true">
              {["edson", "etoundi", "yepmo", "elanga"].map((f) => <Image key={f} src={`/images/faces/${f}.jpg`} alt="" width={96} height={120} />)}
            </span>
            <span className="go">Voir la communauté</span>
          </Link>
          <Link href="/evenements" className="pc pc-y">
            <h3>Participer à un événement</h3>
            <p>Masterclass, débats en direct, rencontres et notre grand rendez-vous annuel.</p>
            <span className="pi pi-d" aria-hidden="true"><b>17</b><i>avril</i></span>
            <span className="go">Voir les événements</span>
          </Link>
          <Link href="/challenge" className="pc pc-r">
            <h3>Suivre le Challenge</h3>
            <p>Un hackathon filmé : 72 heures pour partir d’un vrai problème et tester une solution.</p>
            <PixelText className="pi pi-p" lines={["72H"]} ink="#ffffff" dust="#E8465A" />
            <span className="go">Découvrir le Challenge</span>
          </Link>
          <Link href="/partenaires" className="pc pc-m">
            <h3>Devenir partenaire</h3>
            <p>Un défi, un lieu, du matériel ou une expertise : chaque apport a sa place.</p>
            <span className="pi pi-a" aria-hidden="true"><Arch /></span>
            <span className="go">Voir les partenariats</span>
          </Link>
        </div>
      </section>

      <Annonces />
    </div>
  );
}
