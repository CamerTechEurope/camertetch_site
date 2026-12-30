import Image from "@/components/home/Photo";
import type { ReactNode } from "react";
import Accroche from "./Accroche";
import Apostrophe from "./Apostrophe";
import Mosaic, { type Motif } from "./Mosaic";

/** Ouverture commune : un cadre vert rectangulaire pour le titre seul ; tout le reste (boutons, chiffres) se pose dessous, sur le fond blanc. */
export default function Banniere({ motif, titre, texte, photo, pos, actions, badge, children }: { badge?: ReactNode; motif?: Motif; titre: string; texte?: ReactNode; photo?: string; pos?: string; actions?: ReactNode; children?: ReactNode }) {
  return (
    <div className={badge ? "ouv ouv-bg" : "ouv"}>
      <section className={photo ? "ban ban-f ban-ph" : "ban"} {...(motif ? { "data-mosaique": true } : { "data-trame": true })}>
        {photo && <Image src={photo} alt="" fill sizes="100vw" preload style={{ objectPosition: pos }} />}
        {motif && <Mosaic motif={motif} ton="vert" />}
        <Apostrophe className="ban-apo" />
        <div data-calme><Accroche phrases={[titre]} /></div>
      </section>
      {badge}
      {texte && <p className="ouv-x">{texte}</p>}
      {actions && <div className="ouv-a">{actions}</div>}
      {children && <div className="ouv-s">{children}</div>}
    </div>
  );
}
