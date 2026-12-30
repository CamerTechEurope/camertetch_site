import type { Metadata } from "next";
import Challenge from "@/components/home/Challenge";
import Ouverture from "@/components/home/Ouverture";
import { EVENT_EMAIL } from "@/lib/home";

export const metadata: Metadata = {
  title: "Challenge CamerTech, saison 1",
  description: "Un hackathon filmé : 20 talents africains, 72 heures, de vrais défis posés par des entreprises. Finale en direct à CamerTech Connect.",
};

const mail = `mailto:${EVENT_EMAIL}?subject=${encodeURIComponent("Je m’inscris au Challenge CamerTech")}&body=${encodeURIComponent("Prénom et nom :\nVille :\nMon métier ou mes études :\n")}`;

export default function ChallengePage() {
  return (
    <div className="hx">
      <div className="ouv ouv-ch">
        <section className="ban ch-cadre ch-film">
          <h1><Ouverture /></h1>
        </section>
        <div className="ouv-a"><a className="b b-y" href={mail}>Je m’inscris au hackathon</a></div>
        <dl className="fi">
          <div><dt>talents africains</dt><dd>20</dd></div>
          <div><dt>heures</dt><dd>72</dd></div>
          <div><dt>mars 2027</dt><dd>3 épreuves</dd></div>
        </dl>
      </div>
      <section className="wrap" aria-labelledby="an-t">
        <h2 id="an-t">Le teaser</h2>
        <video className="ann-v" controls playsInline preload="none" poster="/video/challenge-ouverture.jpg" aria-label="Teaser du Challenge CamerTech, saison 1"><source src="/video/challenge-teaser-av1.mp4" type='video/mp4; codecs="av01.0.08M.10"' /><source src="/video/challenge-teaser.mp4" type="video/mp4" /></video>
      </section>
      <div className="wrap"><Challenge /></div>
      <section className="wrap" aria-labelledby="fin-t">
        <div className="end">
          <h2 id="fin-t">Prêt à relever le défi ?</h2>
          <a className="b b-d" href={mail}>Je m’inscris</a>
        </div>
      </section>
    </div>
  );
}
