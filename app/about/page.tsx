import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Annee from "@/components/home/Annee";
import Banniere from "@/components/home/Banniere";
import { JOIN_URL } from "@/lib/home";

export const metadata: Metadata = {
  title: "L’association | Camer’Tech Europe",
  description: "Camer’Tech Europe est une association loi 1901 qui relie les talents tech camerounais et africains en Europe. Notre raison d’être et notre année 2026.",
};

const FAIRE = [
  { t: "Relier", x: "Des étudiants, des salariés et des fondateurs qui travaillaient chacun de leur côté.", c: "g" },
  { t: "Transmettre", x: "Des masterclass et des débats où l’expérience des uns fait gagner du temps aux autres.", c: "y" },
  { t: "Bâtir", x: "Un pont entre l’Europe et l’Afrique, par des projets, du mentorat et des défis réels.", c: "r" },
];

export default function Page() {
  return (
    <div className="hx">
      <Banniere motif="arche" className="ban-m" titre="Seuls, on cherche. Ensemble, on ouvre des portes." texte="Camer’Tech Europe est née d’un constat simple : les talents tech camerounais et africains sont partout en Europe, mais ils se connaissent peu. L’association les relie."
        actions={<><a className="b b-y" href={JOIN_URL} target="_blank" rel="noreferrer">Rejoindre l’association</a><a className="b b-o" href="#annee">Voir notre année</a></>} />
      <section className="wrap" aria-labelledby="fa-t">
        <h2 id="fa-t">Trois verbes pour une association</h2>
        <div className="ver">{FAIRE.map((f) => <div key={f.t} className={`pc-${f.c}`}><h3>{f.t}</h3><p>{f.x}</p></div>)}</div>
      </section>
      <section className="wrap" id="annee" aria-labelledby="an-t">
        <h2 id="an-t">2026 en douze carreaux</h2>
        <Annee />
      </section>
      <section className="wrap" aria-labelledby="su-t">
        <div className="e1">
          <div className="e1-x"><h2 id="su-t">Une association, des bénévoles</h2><p>Association loi 1901, déclarée en 2026, siège à Chelles. Plus de 20 bénévoles préparent les rencontres, les contenus et l’accueil des nouveaux membres.</p><Link className="go" href="/mentions-legales">Informations légales</Link></div>
          <div className="bin"><Image src="/images/community/photo-groupe.jpg" alt="Des membres de la communauté réunis" fill sizes="(max-width: 900px) 92vw, 640px" /></div>
        </div>
      </section>
    </div>
  );
}
