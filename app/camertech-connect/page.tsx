import Image from "@/components/home/Photo";
import Link from "next/link";
import Compte from "@/components/home/Compte";
import LogoConnect from "@/components/home/LogoConnect";
import Mosaic from "@/components/home/Mosaic";
import { fiche } from "@/lib/seo";

export const metadata = fiche("/camertech-connect", "CamerTech Connect, les deux éditions | Camer’Tech Europe", "La grande rencontre annuelle de la tech camerounaise et africaine en Europe. Deuxième édition le 17 avril 2027 à Paris ; retour sur la première, le 28 mars 2026.", "/og/connect.jpg");

export default function Page() {
  return (
    <div className="hx">
      <section className="edt" aria-labelledby="ct-h"><h1 id="ct-h">Notre grand rendez-vous tech</h1></section>
      <section className="edi" aria-label="Choisir une édition">
        <article>
          <Link href="/camertech-connect/edition-2" className="ban ch-cadre" data-mosaique aria-label="Camer’Tech Connect, deuxième édition"><Mosaic motif="signal" /><LogoConnect edition={2} /></Link>
          <div className="inf"><h2>17 avril 2027</h2><p>Maison de la Chimie, Paris</p><Compte /></div>
          <div className="ouv-a"><Link className="b b-y" href="/camertech-connect/edition-2#billetterie">Réserver</Link><Link className="b b-c" href="/camertech-connect/edition-2">Le programme</Link></div>
        </article>
        <article>
          <Link href="/camertech-connect/edition-1" className="ban ch-cadre ban-f" data-trame aria-label="Camer’Tech Connect, première édition"><Image src="/images/connect/04.jpg" alt="" fill sizes="(max-width: 900px) 92vw, 680px" preload /><LogoConnect edition={1} /></Link>
          <div className="inf"><h2>28 mars 2026</h2><p>Plus de 300 participants, à Paris et en ligne</p></div>
          <div className="ouv-a"><Link className="b b-c" href="/camertech-connect/edition-1">Revoir la première édition</Link></div>
        </article>
      </section>
    </div>
  );
}
