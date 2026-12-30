import Link from "next/link";
import ArcBand from "@/components/home/ArcBand";
import Accroche from "@/components/home/Accroche";
import Apostrophe from "@/components/home/Apostrophe";
import Logos from "@/components/home/Logos";
import Mosaic from "@/components/home/Mosaic";
import Vitrine from "@/components/home/Vitrine";
import Donnees from "@/components/home/Donnees";
import { ACCROCHES, CONTACT_EMAIL, FIGURES, JOIN_URL, LINKEDIN, TIKTOK } from "@/lib/home";
import { SITE } from "@/lib/seo";

export const metadata = { alternates: { canonical: "/" } };

const FICHE = { "@graph": [
  { "@type": "NGO", "@id": `${SITE}/#association`, name: "Camer’Tech Europe", alternateName: ["CamerTech Europe", "Camertech Europe"], url: SITE, logo: `${SITE}/icon.png`, image: `${SITE}/og/camertech.jpg`, email: CONTACT_EMAIL, description: "Association loi 1901 des talents tech camerounais et africains en Europe.", areaServed: "Europe", address: { "@type": "PostalAddress", postalCode: "77500", addressLocality: "Chelles", addressCountry: "FR" }, sameAs: [LINKEDIN, TIKTOK, "https://www.instagram.com/camertecheurope/"] },
  { "@type": "WebSite", "@id": `${SITE}/#site`, name: "Camer’Tech Europe", url: SITE, inLanguage: "fr", publisher: { "@id": `${SITE}/#association` } },
] };

export default function HomePage() {
  return (
    <div className="hx">
      <Donnees d={FICHE} />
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
      <Logos titre="Nos partenaires" lien />
    </div>
  );
}
