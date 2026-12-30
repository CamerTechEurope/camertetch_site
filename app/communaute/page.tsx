import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Banniere from "@/components/home/Banniere";
import Ruban from "@/components/home/Ruban";
import { Pix } from "@/components/home/marks";
import { JOIN_URL, LINKEDIN } from "@/lib/home";
import type { Icone } from "@/lib/pixels";

export const metadata: Metadata = {
  title: "La communauté | Camer’Tech Europe",
  description: "Plus de 2 500 membres, des ambassadeurs dans les villes, des talents mis en lumière : la communauté tech camerounaise et africaine en Europe.",
};

const POUR: { i: Icone; t: string; x: string }[] = [
  { i: "message", t: "Poser vos questions", x: "Études, code, entretiens, démarches : quelqu’un est déjà passé par là." },
  { i: "valise", t: "Trouver une piste", x: "Des offres, des recommandations et des retours sur les entreprises." },
  { i: "coeur", t: "Donner un coup de main", x: "Plus de 20 bénévoles font vivre les événements et les contenus." },
];
const VILLES = [
  { id: "yannick", nom: "Yannick Olinga", ville: "Lyon" },
  { id: "etincelle", nom: "Étincelle", ville: "Rouen" },
];

export default function Page() {
  return (
    <div className="hx">
      <Banniere motif="carte" className="ban-g" titre="Ici, quelqu’un connaît déjà votre chemin." texte="Plus de 2 500 personnes, étudiants, ingénieurs et entrepreneurs, entre l’Europe et l’Afrique."
        actions={<><a className="b b-y" href={JOIN_URL} target="_blank" rel="noreferrer">Rejoindre le groupe</a><a className="b b-o" href="#villes">Trouver ma ville</a></>} />
      <section className="rub-s" aria-label="Des visages de la communauté"><Ruban /></section>
      <section className="wrap" aria-labelledby="po-t">
        <h2 id="po-t">Ce que vous y trouverez</h2>
        <div className="qt qt-3">{POUR.map((p) => <div key={p.t}><Pix i={p.i} /><h3>{p.t}</h3><p>{p.x}</p></div>)}</div>
      </section>
      <section className="wrap" id="villes" aria-labelledby="vi-t">
        <h2 id="vi-t">Un ambassadeur près de chez vous</h2>
        <div className="amb">
          {VILLES.map((v) => <figure key={v.id}><Image src={`/images/portraits/${v.id}.jpg`} alt="" width={480} height={600} sizes="(max-width: 620px) 46vw, 320px" /><figcaption><b>{v.ville}</b>{v.nom}</figcaption></figure>)}
          <div className="amb-v"><Pix i="lieu" /><h3>Et dans votre ville ?</h3><p>Ils sont plus de 11 à relayer la communauté sur le terrain. Il reste des villes à ouvrir.</p><a className="b b-d" href={JOIN_URL} target="_blank" rel="noreferrer">Devenir ambassadeur</a></div>
        </div>
      </section>
      <section className="wrap" aria-labelledby="ta-t">
        <div className="e1 e1-r">
          <div className="e1-x"><h2 id="ta-t">Des talents mis en lumière</h2><p>Avec Inside CamerTech, nous présentons sur LinkedIn des membres, leur parcours et ce qu’ils cherchent.</p><a className="b b-y" href={LINKEDIN} target="_blank" rel="noreferrer">Voir les portraits</a><Link className="go" href="/partenaires">Vous recrutez ?</Link></div>
          <div className="bin"><BinairePhoto /></div>
        </div>
      </section>
    </div>
  );
}

const BinairePhoto = () => <Image src="/images/connect/public.jpg" alt="Des membres de la communauté pendant la première édition de Connect" fill sizes="(max-width: 900px) 92vw, 640px" />;
