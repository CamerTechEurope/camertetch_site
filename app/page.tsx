import Image from "next/image";
import Link from "next/link";
import ArcBand from "@/components/home/ArcBand";
import Challenge from "@/components/home/Challenge";
import Countdown from "@/components/home/Countdown";
import PixelArch from "@/components/home/PixelArch";
import PixelText from "@/components/home/PixelText";
import { Apostrophe, Arch } from "@/components/home/marks";
import { INTERVENANTS, JOIN_URL, PARTENAIRES, RENDEZVOUS } from "@/lib/home";

const TONES = { g: ["#ffffff", "#00B59F"], y: ["#004434", "#C9A300"], r: ["#ffffff", "#F0566A"], d: ["#F6CD12", "#00755D"] } as const;

export default function HomePage() {
  return (
    <div className="hx">
      <section className="he">
        <PixelArch className="he-px" />
        <Apostrophe className="he-apo" />
        <div className="he-t">
          <h1>La tech africaine rayonne depuis l&apos;Europe.</h1>
          <p>Camer&apos;Tech Europe réunit les talents tech camerounais et africains : on s&apos;y rencontre, on y apprend, on y construit.</p>
          <div className="row">
            <a className="b b-y" href={JOIN_URL} target="_blank" rel="noreferrer">Rejoindre la communauté</a>
            <Link className="b b-o" href="/evenements">Voir les événements</Link>
          </div>
        </div>
        <ArcBand />
      </section>

      <section className="wrap" aria-labelledby="pl-t">
        <h2 id="pl-t">Par où voulez-vous commencer ?</h2>
        <div className="pl">
          <Link href="/communaute" className="pc pc-g">
            <h3>Rencontrer la communauté</h3>
            <p>Des talents tech dans plusieurs grandes villes d&apos;Europe, prêts à s&apos;entraider.</p>
            <span className="pi pi-f" aria-hidden="true">
              {["edson", "etoundi", "nouyep", "elanga"].map((f) => <Image key={f} src={`/images/faces/${f}.jpg`} alt="" width={96} height={120} />)}
            </span>
            <span className="go">Voir la communauté</span>
          </Link>
          <Link href="/evenements" className="pc pc-y">
            <h3>Participer à un événement</h3>
            <p>Masterclass, débats en direct, rencontres et notre grand rendez-vous annuel.</p>
            <span className="pi pi-d" aria-hidden="true"><b>17</b><i>avril</i></span>
            <span className="go">Voir l&apos;agenda</span>
          </Link>
          <a href="#challenge" className="pc pc-r">
            <h3>Suivre le Challenge</h3>
            <p>48 heures pour passer d&apos;un vrai problème à une solution qui se vend.</p>
            <PixelText className="pi pi-p" lines={["48H"]} ink="#ffffff" dust="#E8465A" />
            <span className="go">Découvrir le Challenge</span>
          </a>
          <Link href="/partenaires" className="pc pc-m">
            <h3>Devenir partenaire</h3>
            <p>Un défi, un lieu, du matériel ou une expertise : chaque apport a sa place.</p>
            <span className="pi pi-a" aria-hidden="true"><Arch /></span>
            <span className="go">Voir les partenariats</span>
          </Link>
        </div>
      </section>

      <section className="wrap" aria-labelledby="cx-t">
        <div className="cx">
          <div className="cx-l">
            <p className="tag">Prochain grand rendez-vous</p>
            <h2 id="cx-t">CamerTech Connect</h2>
            <p className="cx-d">Samedi 17 avril 2027<br />Maison de la Chimie, Paris</p>
            <p>Conférences, exposants et finale du Challenge en direct, sur une même scène.</p>
            <Countdown />
            <div className="row">
              <Link className="b b-y" href="/partenaires">Devenir partenaire</Link>
              <Link className="b b-o" href="/camertech-connect">Revoir la première édition</Link>
            </div>
          </div>
          <div className="cx-r">
            <Image src="/images/connect/public.jpg" alt="Le public de la première édition de CamerTech Connect" fill sizes="(max-width: 900px) 100vw, 55vw" />
            <Apostrophe />
          </div>
        </div>
      </section>

      <div className="wrap"><Challenge /></div>

      <section className="wrap" aria-labelledby="co-t">
        <h2 id="co-t">Une communauté qui répond présent</h2>
        <div className="be">
          {INTERVENANTS.map((p, i) => (
            <figure key={p.img} className={`be-p be-${i}`}>
              <Image src={`/images/faces/${p.img}.jpg`} alt={p.name} width={320} height={400} />
              <figcaption><b>{p.name}</b>{p.role}</figcaption>
            </figure>
          ))}
          <div className="be-n be-a"><b>2 500+</b><span>membres dans la communauté</span></div>
          <div className="be-n be-b"><b>1 700+</b><span>participants cumulés à nos événements</span></div>
          <div className="be-n be-c"><b>300+</b><span>participants à la première édition de Connect, en salle et en ligne</span></div>
          <Link href="/about" className="be-n be-d"><b>Qui sommes-nous ?</b><span className="go">Découvrir l&apos;association</span></Link>
        </div>
      </section>

      <section className="wrap" aria-labelledby="rv-t">
        <h2 id="rv-t">Toute l&apos;année, près de chez vous ou en ligne</h2>
        <div className="rv">
          {RENDEZVOUS.map((r) => (
            <Link key={r.title} href={r.href} className={`rc rc-${r.tone}`}>
              <PixelText lines={r.pixels} ink={TONES[r.tone][0]} dust={TONES[r.tone][1]} />
              <span className="rc-w">{r.when}</span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap pa" aria-labelledby="pa-t">
        <h2 id="pa-t">Ils avancent avec nous</h2>
        <ul>{PARTENAIRES.map((p) => <li key={p}>{p}</li>)}</ul>
      </section>
    </div>
  );
}
