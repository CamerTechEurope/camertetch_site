import Link from "next/link";
import { CONTACT_EMAIL, JOIN_URL, NAV, PARTNER_EMAIL, WHATSAPP } from "@/lib/home";
import Apostrophe from "./Apostrophe";
import Recompose from "./Recompose";

const SOCIAL = [
  ["WhatsApp", WHATSAPP],
  ["LinkedIn", "https://www.linkedin.com/company/camertecheurope/"],
  ["Instagram", "https://www.instagram.com/camertecheurope"],
  ["TikTok", "https://www.tiktok.com/@camertech_europe1"],
];

/** Pied de page : dernier appel, liens utiles, et le nom en fenêtre sur la communauté (idée reprise de Cut Short, licence MIT). */
export default function HomeFooter() {
  return (
    <footer className="hx hf">
      <div className="hf-top">
        <div>
          <h2>Rejoignez Camer’Tech Europe.</h2>
          <a className="b b-y" href={JOIN_URL} target="_blank" rel="noreferrer">Rejoindre la communauté</a>
        </div>
        <div className="hf-c hf-s">
          <h3>Le site</h3>
          {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          <Link href="/ambassadeurs">Ambassadeurs</Link>
          <Link href="/benevole">Devenir bénévole</Link>
        </div>
        <div className="hf-c">
          <h3>Nous suivre</h3>
          {SOCIAL.map(([l, h]) => <a key={l} href={h} target="_blank" rel="noreferrer">{l}</a>)}
        </div>
        <div className="hf-c">
          <h3>Nous écrire</h3>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <a href={`mailto:${PARTNER_EMAIL}`}>{PARTNER_EMAIL}</a>
        </div>
      </div>
      <div className="hf-w" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <Recompose src="/brand/camer.png" encre="#fff"><img src="/brand/camer.png" alt="" width={1252} height={313} loading="lazy" /></Recompose>
        <Apostrophe />
        <Recompose src="/brand/tech.png" encre="#CDEFE2"><span className="hf-t" /></Recompose>
      </div>
      <div className="hf-b"><span>Camer’Tech Europe, association loi 1901</span><Link href="/mentions-legales">Mentions légales</Link></div>
    </footer>
  );
}
