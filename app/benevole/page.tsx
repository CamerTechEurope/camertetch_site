import type { Metadata } from "next";
import Banniere from "@/components/home/Banniere";
import { Pix } from "@/components/home/marks";
import { BENEVOLE_URL } from "@/lib/home";
import type { Icone } from "@/lib/pixels";

export const metadata: Metadata = {
  title: "Devenir bénévole | Camer’Tech Europe",
  description: "Rejoignez les bénévoles de Camer’Tech Europe : événements, communication, technique et partenariats.",
};

const MISSIONS: { i: Icone; t: string; x: string }[] = [
  { i: "calendrier", t: "Événements", x: "Préparer et faire vivre les rencontres." },
  { i: "micro", t: "Communication", x: "Visuels, vidéos, réseaux et directs." },
  { i: "message", t: "Communauté", x: "Accueillir et orienter les nouveaux." },
  { i: "valise", t: "Partenariats", x: "Aller vers les écoles et les entreprises." },
];

export default function Page() {
  return (
    <div className="hx">
      <Banniere motif="tissage" titre="Devenez bénévole." texte="Quelques heures de votre temps font avancer toute la communauté."
        actions={<a className="b b-y" href={BENEVOLE_URL}>Proposer mon aide</a>} />
      <section className="wrap" aria-labelledby="mi-t">
        <h2 id="mi-t">Où vous pouvez aider</h2>
        <div className="qt">{MISSIONS.map((m) => <div key={m.t}><Pix i={m.i} /><h3>{m.t}</h3><p>{m.x}</p></div>)}</div>
      </section>
    </div>
  );
}
