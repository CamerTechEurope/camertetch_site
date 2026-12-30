import type { Metadata } from "next";
import { Handjet } from "next/font/google";
import Corde from "@/components/home/Corde";
import Mosaic from "@/components/home/Mosaic";
import { JOIN_URL } from "@/lib/home";

const pixel = Handjet({ subsets: ["latin"], weight: "600", display: "swap" });

export const metadata: Metadata = {
  title: "Les ambassadeurs | Camer’Tech Europe",
  description: "Les ambassadeurs de Camer’Tech Europe font vivre la communauté dans leur ville. Lyon, Rouen, et bientôt la vôtre.",
};

/** À compléter : une affiche par ambassadeur. En attendant les autres, les deux affiches reçues se répètent. */
const AFFICHES = [
  { src: "/images/vie/amb-lyon.jpg", alt: "Yannick Olinga, ambassadeur CamerTech à Lyon" },
  { src: "/images/vie/amb-rouen.jpg", alt: "Étincelle, ambassadeur CamerTech à Rouen" },
];
const VILLES = ["Paris", "Lyon", "Rouen", "Bruxelles", "Berlin", "Marseille", "Londres", "Toulouse", "Genève", "Lille", "Madrid", "Bordeaux", "Luxembourg", "Nantes", "Amsterdam", "Strasbourg", "Milan", "Compiègne", "Lisbonne", "Montpellier", "Munich"];

export default function Page() {
  return (
    <div className="hx">
      <section className="amp" data-mosaique aria-labelledby="amp-t">
        <Mosaic motif="ondes" ton="clair" />
        <div className="amp-h">
          <h1 id="amp-t" data-calme>Un <em>ambassadeur</em> dans votre ville</h1>
          <a className="b b-y" href={JOIN_URL} target="_blank" rel="noreferrer">Devenir ambassadeur<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></a>
        </div>
        <Corde affiches={[...Array(8)].map((_, i) => AFFICHES[i % 2])} />
        <div className={`amp-v ${pixel.className}`} aria-label="Villes d’Europe où nous rejoindre">
          {[0, 1].map((k) => <ul key={k} aria-hidden={k === 1}>{VILLES.map((v) => <li key={v}>{v}</li>)}</ul>)}
        </div>
      </section>
    </div>
  );
}
