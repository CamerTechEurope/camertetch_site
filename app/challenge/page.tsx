import type { Metadata } from "next";
import Image from "next/image";
import Challenge from "@/components/home/Challenge";
import Banniere from "@/components/home/Banniere";
import { Pix } from "@/components/home/marks";
import { JOIN_URL, PARTNER_EMAIL, PLACES } from "@/lib/home";

export const metadata: Metadata = {
  title: "Challenge CamerTech, saison 1",
  description: "Un hackathon filmé : 20 talents africains, 72 heures, de vrais défis posés par des entreprises. Finale en direct à CamerTech Connect.",
};

const mail = `mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent("Challenge CamerTech : proposer un défi")}`;

export default function ChallengePage() {
  return (
    <div className="hx">
      <Banniere vert motif="binaire" className="ouv-ch" titre="Sous contrainte, l’Afrique invente." texte="Le hackathon filmé de Camer’Tech Europe, en mars 2027."
        avant={<Image className="ch-logo" data-calme src="/brand/challenge.png" alt="Camer’Tech Challenge, saison 1" width={840} height={204} unoptimized preload />}
        actions={<><a className="b b-y" href={mail}>Proposer un défi</a><a className="b b-o" href={JOIN_URL} target="_blank" rel="noreferrer">Suivre la saison</a></>}>
        <dl className="fi">
          <div><dt>talents africains</dt><dd>20</dd></div>
          <div><dt>heures</dt><dd>72</dd></div>
          <div><dt>épreuves, une finale</dt><dd>3</dd></div>
        </dl>
      </Banniere>
      <div className="wrap"><Challenge /></div>
      <section className="wrap" aria-labelledby="qp-t">
        <h2 id="qp-t">Vous apportez…</h2>
        <div className="pl">
          {PLACES.map((p) => <div key={p.title} className={`pc pc-${p.tone}`}><h3>{p.title}</h3><p>{p.gain}</p><span className="pi"><Pix i={p.icone} /></span></div>)}
        </div>
      </section>
      <section className="wrap" aria-labelledby="fin-t">
        <div className="end">
          <h2 id="fin-t">Quel défi leur confier ?</h2>
          <a className="b b-d" href={mail}>Proposer un défi</a>
        </div>
      </section>
    </div>
  );
}
