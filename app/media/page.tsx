import type { Metadata } from "next";
import Image from "next/image";
import Banniere from "@/components/home/Banniere";
import { LINKEDIN, TIKTOK } from "@/lib/home";

export const metadata: Metadata = {
  title: "Presse et kit images | Camer’Tech Europe",
  description: "Les articles qui parlent de Camer’Tech Europe, nos logos et nos photos à télécharger.",
};

const PRESSE = [
  { src: "/images/media/article-1.jpg", nom: "L’universitaire", date: "31 mars 2026", w: 706, h: 1000 },
  { src: "/images/media/article-2.jpg", nom: "QuotientLife", date: "Sur LinkedIn", w: 706, h: 1000 },
];
const LOGOS = [
  { src: "/brand/logo-horizontal.svg", nom: "Logo horizontal", fond: "" },
  { src: "/brand/logo-horizontal-clair.svg", nom: "Horizontal, fond sombre", fond: "sombre" },
  { src: "/brand/logo-vertical.svg", nom: "Logo vertical", fond: "" },
  { src: "/brand/logo-vertical-clair.svg", nom: "Vertical, fond sombre", fond: "sombre" },
  { src: "/brand/symbole.svg", nom: "Symbole seul", fond: "" },
  { src: "/brand/connect-2.svg", nom: "Connect, 2e édition", fond: "" },
  { src: "/brand/connect-2-clair.svg", nom: "Connect, fond sombre", fond: "sombre" },
  { src: "/brand/challenge.png", nom: "Challenge, saison 1", fond: "sombre" },
];
const PHOTOS = ["04", "02", "06", "03", "public", "intervention"];

export default function Page() {
  return (
    <div className="hx">
      <Banniere titre="Presse et kit images"
        actions={<><a className="b b-y" href="#kit">Télécharger le kit</a><a className="b b-c" href={TIKTOK} target="_blank" rel="noreferrer">Nos directs</a></>} />
      <section className="wrap" id="presse" aria-labelledby="ps-t">
        <h2 id="ps-t">Ils parlent de nous</h2>
        <div className="prs">
          {PRESSE.map((a) => (
            <a key={a.src} href={a.src} target="_blank">
              <Image src={a.src} alt={`Article de ${a.nom} sur CamerTech Connect`} width={a.w} height={a.h} sizes="(max-width: 700px) 70vw, 340px" />
              <b>{a.nom}</b><span>{a.date}</span>
            </a>
          ))}
        </div>
      </section>
      <section className="wrap" id="kit" aria-labelledby="kit-t">
        <h2 id="kit-t">Kit images</h2>
        <h3>Logos</h3>
        <div className="kit">
          {LOGOS.map((l) => (
            <a key={l.src} href={l.src} download>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <i className={l.fond}><img src={l.src} alt="" /></i>
              <span>{l.nom}<b>Télécharger</b></span>
            </a>
          ))}
        </div>
        <h3>Photos</h3>
        <div className="kit kit-p">
          {PHOTOS.map((n) => (
            <a key={n} href={`/images/connect/${n}.jpg`} download>
              <Image src={`/images/connect/${n}.jpg`} alt="Photo de CamerTech Connect" width={1280} height={960} sizes="(max-width: 700px) 45vw, 380px" />
              <span><b>Télécharger</b></span>
            </a>
          ))}
        </div>
        <p className="suite"><a className="go" href={LINKEDIN} target="_blank" rel="noreferrer">Nous suivre sur LinkedIn</a></p>
      </section>
    </div>
  );
}
