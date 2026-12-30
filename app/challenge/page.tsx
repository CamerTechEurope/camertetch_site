import type { Metadata } from "next";
import Image from "next/image";
import Challenge from "@/components/home/Challenge";
import Apostrophe from "@/components/home/Apostrophe";
import Mosaic from "@/components/home/Mosaic";
import { JOIN_URL, PARTNER_EMAIL, PLACES } from "@/lib/home";

export const metadata: Metadata = {
  title: "Challenge CamerTech, saison 1",
  description: "Un hackathon filmé : 20 talents africains, 72 heures, de vrais défis posés par des entreprises. Finale en direct à CamerTech Connect.",
};

const mail = `mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent("Challenge CamerTech : proposer un défi")}`;

export default function ChallengePage() {
  return (
    <div className="hx">
      <section className="he he-s" data-mosaique>
        <Mosaic motif="binaire" className="he-px" />
        <Apostrophe className="he-apo" />
        <div className="he-t">
          <Image className="he-logo" src="/brand/challenge.jpg" alt="Camer’Tech Challenge, saison 1" width={960} height={503} preload />
          <h1 data-calme>Sous contrainte, l’Afrique invente.</h1>
          <p data-calme>Un hackathon filmé, avec peu de moyens et de vrais défis posés par des entreprises.</p>
          <div className="row" data-calme>
            <a className="b b-y" href={mail}>Proposer un défi</a>
            <a className="b b-o" href={JOIN_URL} target="_blank" rel="noreferrer">Suivre la saison avec nous</a>
          </div>
          <dl className="he-f" data-calme>
            <div><dt>talents africains</dt><dd>20</dd></div>
            <div><dt>heures de création</dt><dd>72</dd></div>
            <div><dt>épreuves, une finale</dt><dd>3</dd></div>
          </dl>
        </div>
      </section>
      <div className="wrap"><Challenge /></div>
      <section className="wrap" aria-labelledby="qp-t">
        <h2 id="qp-t">Quelle est votre place ?</h2>
        <div className="pl">
          {PLACES.map((p) => <div key={p.title} className={`pc pc-s pc-${p.tone}`}><h3>{p.title}</h3><p>{p.text}</p><b>Votre gain : {p.gain.charAt(0).toLowerCase() + p.gain.slice(1)}</b></div>)}
        </div>
      </section>
      <section className="wrap" aria-labelledby="fin-t">
        <div className="end">
          <div><h2 id="fin-t">Quel défi voulez-vous leur confier ?</h2><p>Un premier échange suffit. Nous préparons le défi avec vous.</p></div>
          <a className="b b-d" href={mail}>Proposer un défi</a>
        </div>
      </section>
    </div>
  );
}
