import type { Metadata } from "next";
import Image from "next/image";
import Challenge from "@/components/home/Challenge";
import Mosaic from "@/components/home/Mosaic";
import { EVENT_EMAIL } from "@/lib/home";

export const metadata: Metadata = {
  title: "Challenge CamerTech, saison 1",
  description: "Un hackathon filmé : 20 talents africains, 72 heures, de vrais défis posés par des entreprises. Finale en direct à CamerTech Connect.",
};

const mail = `mailto:${EVENT_EMAIL}?subject=${encodeURIComponent("Je m’inscris au Challenge CamerTech")}&body=${encodeURIComponent("Prénom et nom :\nVille :\nMon métier ou mes études :\n")}`;
const fleche = <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>;

export default function ChallengePage() {
  return (
    <div className="hx">
      <div className="ouv ouv-ch">
        <section className="ban ch-cadre" data-mosaique>
          <Mosaic motif="binaire" ton="vert" />
          <h1><Image className="ch-logo" data-calme src="/brand/challenge.png" alt="Camer’Tech Challenge, saison 1 : le hackathon, en mars 2027" width={840} height={204} unoptimized preload /></h1>
        </section>
        <div className="ch-act"><a className="b b-y" href={mail}>Je m’inscris au hackathon{fleche}</a></div>
        <dl className="fi">
          <div><dt>talents africains</dt><dd>20</dd></div>
          <div><dt>heures</dt><dd>72</dd></div>
          <div><dt>mars 2027</dt><dd>3 épreuves</dd></div>
        </dl>
      </div>
      <div className="wrap"><Challenge /></div>
      <section className="wrap" aria-labelledby="fin-t">
        <div className="end">
          <h2 id="fin-t">Quel défi leur confier ?</h2>
          <a className="b b-d" href={mail}>Je m’inscris{fleche}</a>
        </div>
      </section>
    </div>
  );
}
