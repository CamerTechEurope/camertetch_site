import type { Metadata } from "next";
import Image from "next/image";
import Apports from "@/components/home/Apports";
import Banniere from "@/components/home/Banniere";
import { PARTENAIRES } from "@/lib/contenu";
import { PARTNER_EMAIL } from "@/lib/home";

export const metadata: Metadata = {
  title: "Partenaires | Camer’Tech Europe",
  description: "Recruter, poser un défi, exposer à Connect, transmettre une expertise : construisez un partenariat avec Camer’Tech Europe.",
};

export default function Page() {
  return (
    <div className="hx">
      <Banniere motif="tissage" className="ban-p" titre="Vous avez des défis. Nous avons des talents." texte="Deux rendez-vous à soutenir en 2027 : CamerTech Connect, le 17 avril à Paris, et le Challenge, notre hackathon filmé de 72 heures."
        actions={<><a className="b b-y" href="#apports">Construire un partenariat</a><a className="b b-o" href={`mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent("Dossier de partenariat")}`}>Demander le dossier</a></>}>
        <dl className="cle" data-calme><div><dt>membres dans la communauté</dt><dd>2 500+</dd></div><div><dt>participants cumulés</dt><dd>1 700+</dd></div><div><dt>masterclass en 2026</dt><dd>16</dd></div></dl>
      </Banniere>
      <section className="wrap" id="apports" aria-labelledby="ap-t">
        <h2 id="ap-t">Qu’aimeriez-vous faire avec nous ?</h2>
        <Apports />
      </section>
      <section className="wrap" aria-labelledby="qu-t">
        <h2 id="qu-t">Ils nous accompagnent</h2>
        <ul className="logos">
          {PARTENAIRES.map((p) => {
            const c = <><span><Image src={`/images/partenaires/${p.logo}`} alt="" width={p.w} height={p.h} unoptimized /></span>{p.nom}</>;
            return <li key={p.logo}>{p.url ? <a href={p.url} target="_blank" rel="noreferrer">{c}</a> : <div>{c}</div>}</li>;
          })}
        </ul>
      </section>
    </div>
  );
}
