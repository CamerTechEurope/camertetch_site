import type { Metadata } from "next";
import Image from "next/image";
import Banniere from "@/components/home/Banniere";
import { Pix } from "@/components/home/marks";
import { DEBATS } from "@/lib/contenu";
import { LINKEDIN, TIKTOK } from "@/lib/home";

export const metadata: Metadata = {
  title: "Médias, débats et presse | Camer’Tech Europe",
  description: "Camer’Tech Talk en direct chaque dimanche, débats ouverts, photos des rencontres et articles de presse.",
};

export default function Page() {
  return (
    <div className="hx">
      <Banniere motif="signal" className="ban-r" titre="Des débats sans langue de bois." texte="Camer’Tech Talk, c’est un sujet qui divise, quatre invités et vous, en direct chaque dimanche sur TikTok."
        actions={<><a className="b b-y" href={TIKTOK} target="_blank" rel="noreferrer">Suivre le direct</a><a className="b b-o" href={LINKEDIN} target="_blank" rel="noreferrer">Nos actualités sur LinkedIn</a></>}>
        <div className="fil" tabIndex={0} role="group" aria-label="Affiches des débats, à faire défiler">
          <div className="fil-in">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0Q50 100 100 0" vectorEffect="non-scaling-stroke" /></svg>
            {DEBATS.map((d, i) => {
              const u = (i + 0.5) / DEBATS.length;
              return <figure key={d.image} style={{ "--y": `${(4 * u * (1 - u) * 50).toFixed(1)}px`, "--r": `${[-3, 2, -1.5, 3, -2][i]}deg` } as React.CSSProperties}><Image src={`/images/${d.image}.jpg`} alt="" width={d.w} height={d.h} sizes="420px" draggable={false} /><figcaption><b>{d.titre}</b>{d.genre}</figcaption></figure>;
            })}
          </div>
        </div>
      </Banniere>
      <section className="wrap" id="presse" aria-labelledby="ps-t">
        <div className="pre">
          <Image src="/images/vie/presse.jpg" alt="Une de L’universitaire du 31 mars 2026, consacrée à CamerTech Connect" width={706} height={1000} sizes="(max-width: 900px) 88vw, 420px" />
          <div><Pix i="journal" /><h2 id="ps-t">À la une de L’universitaire</h2><blockquote>« La diaspora camerounaise en première ligne pour bâtir l’avenir numérique africain »</blockquote><p>Hebdomadaire camerounais, numéro 82, 31 mars 2026.</p><a className="b b-d" href="/images/vie/presse.jpg" target="_blank">Agrandir la une</a></div>
        </div>
      </section>
      <section className="wrap" aria-labelledby="al-t">
        <h2 id="al-t">L’album de Connect</h2>
        <div className="mur mur-a">{["04", "02", "06", "03", "public", "intervention"].map((n) => <figure key={n}><Image src={`/images/connect/${n}.jpg`} alt="" fill sizes="(max-width: 900px) 92vw, 640px" /></figure>)}</div>
      </section>
    </div>
  );
}
