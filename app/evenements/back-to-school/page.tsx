import type { Metadata } from "next";
import Image from "next/image";
import Banniere from "@/components/home/Banniere";
import { Pix } from "@/components/home/marks";
import { JOIN_URL } from "@/lib/home";
import type { Icone } from "@/lib/pixels";

export const metadata: Metadata = {
  title: "Back to School, l’accueil des nouveaux arrivants | Camer’Tech Europe",
  description: "Chaque rentrée, Camer’Tech Europe accueille les étudiants et jeunes professionnels qui arrivent en France. Retour sur l’édition 2026 à Paris et Lyon.",
};

const PROG: { i: Icone; t: string; x: string }[] = [
  { i: "terre", t: "Une balade", x: "Découvrir la ville à pied et faire connaissance." },
  { i: "ampoule", t: "Des bons plans", x: "Logement, démarches, transports : les conseils de ceux qui sont passés par là." },
  { i: "communaute", t: "Des rencontres", x: "Étudiants, consultants et ingénieurs répondent à vos questions." },
  { i: "trophee", t: "Un bowling", x: "Pour finir la journée ensemble." },
];

export default function Page() {
  return (
    <div className="hx">
      <Banniere motif="tissage" className="ban-g" titre="Nouveau en France ? Vous n’êtes pas seul." texte="Chaque rentrée, Back to School réunit les nouveaux arrivants et ceux qui connaissent déjà le chemin. La dernière édition a eu lieu le 24 octobre 2026, à Paris et à Lyon."
        actions={<a className="b b-y" href={JOIN_URL} target="_blank" rel="noreferrer">Trouver de l’aide dès maintenant</a>}>
        <div className="pile"><Image src="/images/vie/bts.jpg" alt="Affiche de Back to School 2026" width={812} height={900} sizes="360px" preload /><Image src="/images/vie/bts-programme.jpg" alt="Programme de Back to School 2026" width={812} height={900} sizes="360px" /></div>
      </Banniere>
      <section className="wrap" aria-labelledby="pr-t">
        <h2 id="pr-t">Une journée pour prendre ses marques</h2>
        <div className="qt">{PROG.map((p) => <div key={p.t}><Pix i={p.i} /><h3>{p.t}</h3><p>{p.x}</p></div>)}</div>
      </section>
      <section className="wrap" aria-labelledby="ph-t">
        <h2 id="ph-t">L’édition 2026 à Lyon</h2>
        <div className="mur mur-2">
          <figure><Image src="/images/vie/bts-groupe.jpg" alt="Les participants de Back to School réunis à Lyon" fill sizes="(max-width: 900px) 92vw, 860px" /></figure>
          <figure><Image src="/images/vie/bts-salon.jpg" alt="Discussion entre participants autour d’une table" fill sizes="(max-width: 900px) 92vw, 420px" /></figure>
        </div>
      </section>
    </div>
  );
}
