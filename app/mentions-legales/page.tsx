import type { Metadata } from "next";
import Image from "next/image";
import Banniere from "@/components/home/Banniere";
import { CONTACT_EMAIL, EVENT_EMAIL, ODEL_URL, PARTNER_EMAIL } from "@/lib/home";

export const metadata: Metadata = {
  title: "Mentions légales | Camer’Tech Europe",
  description: "Mentions légales de Camertech Europe, association loi 1901, RNA W771023572, siège social à Chelles (77500).",
};

const M = ({ a }: { a: string }) => <a className="go" href={`mailto:${a}`}>{a}</a>;

export default function MentionsLegalesPage() {
  return (
    <div className="hx">
      <Banniere motif="binaire" titre="Mentions légales" texte="Informations prévues par la loi du 21 juin 2004 pour la confiance dans l’économie numérique." />
      <div className="wrap leg">
        <section><h2>Éditeur du site</h2><p>Camertech Europe, association déclarée à but non lucratif (loi du 1er juillet 1901).<br />Numéro RNA : W771023572.<br />Siège social : 77500 Chelles, France.<br />Direction de la publication : le Bureau de l’association.</p></section>
        <section><h2>Publication officielle</h2><p>Association déclarée à la sous-préfecture de Meaux et publiée au Journal officiel des associations et fondations d’entreprise, annonce numéro 2139 du 22 septembre 2026.</p></section>
        <section><h2>Contacts</h2><p>Contact général : <M a={CONTACT_EMAIL} /><br />Partenariats : <M a={PARTNER_EMAIL} /><br />Événements : <M a={EVENT_EMAIL} /></p></section>
        <section><h2>Hébergement</h2><p>Ce site est hébergé sur l’infrastructure de Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis.</p></section>
        <section><h2>Conception du site</h2><p><Image className="odel" src="/images/partenaires/odel.svg" alt="Odel Creativ" width={979} height={440} unoptimized />Site conçu et développé par l’agence digitale Odel Creativ, en collaboration avec l’équipe Camer’Tech Europe.<br /><a className="go" href={ODEL_URL} target="_blank" rel="noreferrer">Consulter le portfolio</a></p></section>
        <section><h2>Propriété intellectuelle</h2><p>L’ensemble des contenus présents sur ce site (textes, visuels, logos, supports) est la propriété de Camertech Europe ou fait l’objet d’une autorisation d’utilisation. Toute reproduction ou représentation sans autorisation préalable est interdite.</p><p>Pictogrammes : Pixelarticons, licence MIT. Contours des cartes : Natural Earth, domaine public.</p></section>
        <section><h2>Données personnelles</h2><p>Les informations éventuellement recueillies par nos échanges par e-mail sont utilisées uniquement dans le cadre des activités de l’association. Conformément au RGPD, vous pouvez demander l’accès, la rectification ou la suppression de vos données en écrivant à <M a={CONTACT_EMAIL} />.</p></section>
      </div>
    </div>
  );
}
