import Link from "next/link";
import ArcBand from "@/components/home/ArcBand";
import Accroche from "@/components/home/Accroche";
import Apostrophe from "@/components/home/Apostrophe";
import Logos from "@/components/home/Logos";
import Mosaic from "@/components/home/Mosaic";
import Vitrine from "@/components/home/Vitrine";
import { ACCROCHES, FIGURES, JOIN_URL } from "@/lib/home";

export default function HomePage() {
  return (
    <div className="hx">
      <div className="he-1">
      <section className="he" data-mosaique>
        <Mosaic motif="arche" className="he-px" />
        <Apostrophe className="he-apo" />
        <div className="he-t">
          <div data-calme><Accroche phrases={ACCROCHES} /></div>
          <p data-calme>L’association des talents tech camerounais et africains en Europe.</p>
          <div className="row" data-calme>
            <a className="b b-y" href={JOIN_URL} target="_blank" rel="noreferrer">Rejoindre<span className="lg">&nbsp;la communauté</span></a>
            <Link className="b b-o" href="/evenements">Nos événements</Link>
          </div>
        </div>
      </section>
        <ArcBand />
        <dl className="fi">
          {FIGURES.map((f) => <div key={f.n}><dt>{f.l}</dt><dd>{f.n}</dd></div>)}
        </dl>
      </div>

      <Vitrine />
      <Logos lignes={1} titre="Nos partenaires" lien />
    </div>
  );
}
