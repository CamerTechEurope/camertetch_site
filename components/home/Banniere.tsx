import type { ReactNode } from "react";
import Apostrophe from "./Apostrophe";
import Mosaic, { type Motif } from "./Mosaic";

/**
 * Ouverture commune : un bloc vert court pour le titre, puis la scène (photos, affiches, chiffres) sur fond blanc.
 * `plein` cale l’ensemble sur la hauteur du premier écran.
 */
export default function Banniere({ motif, titre, texte, actions, avant, children, className = "", plein }: { motif: Motif; titre: string; texte?: ReactNode; actions?: ReactNode; avant?: ReactNode; children?: ReactNode; className?: string; plein?: boolean }) {
  return (
    <div className={`ouv ${plein ? "ouv-p" : ""} ${className}`}>
      <section className="ban" data-mosaique>
        <Mosaic motif={motif} />
        <Apostrophe className="ban-apo" />
        <div className="ban-t">
          {avant}
          <h1 data-calme>{titre}</h1>
          {texte && <p data-calme>{texte}</p>}
          {actions && <div className="row" data-calme>{actions}</div>}
        </div>
      </section>
      {children && <div className="ouv-s">{children}</div>}
    </div>
  );
}
