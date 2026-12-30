import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Compte from "@/components/home/Compte";
import Mosaic from "@/components/home/Mosaic";

export const metadata: Metadata = {
  title: "CamerTech Connect, les deux éditions | Camer’Tech Europe",
  description: "La grande rencontre annuelle de la tech camerounaise et africaine en Europe. Deuxième édition le 17 avril 2027 à Paris ; retour sur la première, le 28 mars 2026.",
};

const Va = ({ children }: { children: string }) => <b className="b b-y edi-v">{children}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></b>;

export default function Page() {
  return (
    <div className="hx">
      <section className="edt" aria-labelledby="ct-h"><h1 id="ct-h">Une fois par an, la tech africaine d’Europe se retrouve.</h1></section>
      <section className="edi" aria-label="Choisir une édition">
        <Link href="/camertech-connect/edition-2" className="edi-c edi-2" data-mosaique>
          <Mosaic motif="signal" />
          <Compte />
          <Image src="/brand/connect-2-clair.svg" alt="Camer’Tech Connect, deuxième édition" width={548} height={270} data-calme preload />
          <span className="edi-t" data-calme><strong>17 avril 2027, Paris</strong><span>Conférences, exposants et finale du Challenge en direct.</span></span>
          <Va>Découvrir l’édition 2</Va>
        </Link>
        <Link href="/camertech-connect/edition-1" className="edi-c edi-1">
          <Image className="edi-f" src="/images/connect/04.jpg" alt="" fill sizes="(max-width: 900px) 92vw, 560px" preload />
          <Image src="/brand/connect-1-clair.svg" alt="Camer’Tech Connect, première édition" width={548} height={270} />
          <span className="edi-t"><strong>28 mars 2026, Paris</strong><span>Plus de 300 participants, à Paris et en ligne.</span></span>
          <Va>Revivre l’édition 1</Va>
        </Link>
      </section>
    </div>
  );
}
