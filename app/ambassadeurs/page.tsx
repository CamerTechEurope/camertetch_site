import type { Metadata } from "next";
import { Handjet } from "next/font/google";
import Badges from "@/components/home/Badges";
import Mosaic from "@/components/home/Mosaic";
import { WHATSAPP } from "@/lib/home";

const pixel = Handjet({ subsets: ["latin"], weight: "600", display: "swap" });

export const metadata: Metadata = {
  title: "Les ambassadeurs | Camer’Tech Europe",
  description: "Les ambassadeurs de Camer’Tech Europe font vivre la communauté dans leur ville. Lyon, Rouen, et bientôt la vôtre.",
};

/** Un badge par ambassadeur connu. Le dernier est une place libre. Ajouter une ligne suffit pour en montrer un de plus. */
const EQUIPE = [
  { nom: "Yannick Olinga", role: "Ambassadeur", lieu: "Lyon, France", photo: "/images/portraits/yannick.jpg", numero: "AMB LYO 01" },
  { nom: "Étincelle", role: "Ambassadeur", lieu: "Rouen, France", photo: "/images/portraits/etincelle.jpg", numero: "AMB ROU 01" },
  { nom: "Votre nom", role: "Ambassadeur", lieu: "Votre ville", numero: "AMB 2027" },
];
const VILLES = ["Paris", "Lyon", "Rouen", "Bruxelles", "Berlin", "Marseille", "Londres", "Toulouse", "Genève", "Lille", "Madrid", "Bordeaux", "Luxembourg", "Nantes", "Amsterdam", "Strasbourg", "Milan", "Compiègne", "Lisbonne", "Montpellier", "Munich"];

export default function Page() {
  return (
    <div className="hx">
      <section className="amp" data-mosaique aria-labelledby="amp-t">
        <Mosaic motif="ondes" ton="clair" />
        <div className="amp-h">
          <h1 id="amp-t" data-calme>Un <em>ambassadeur</em> dans votre ville</h1>
          <a className="b b-y" href={WHATSAPP} target="_blank" rel="noreferrer">Devenir ambassadeur</a>
        </div>
        <Badges mode="autour" porteurs={EQUIPE} />
        <div className={`amp-v ${pixel.className}`} aria-label="Villes d’Europe où nous rejoindre">
          {[0, 1].map((k) => <ul key={k} aria-hidden={k === 1}>{VILLES.map((v) => <li key={v}>{v}</li>)}</ul>)}
        </div>
      </section>
    </div>
  );
}
