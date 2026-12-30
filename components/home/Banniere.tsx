import type { ReactNode } from "react";
import Apostrophe from "./Apostrophe";
import Mosaic, { type Motif } from "./Mosaic";

/** Ouverture commune à toutes les pages : la mosaïque derrière, un titre court, et de quoi agir tout de suite. */
export default function Banniere({ motif, titre, texte, actions, avant, children, className = "" }: { motif: Motif; titre: string; texte: ReactNode; actions?: ReactNode; avant?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <section className={`ban ${className}`} data-mosaique>
      <Mosaic motif={motif} />
      <Apostrophe className="ban-apo" />
      <div className="ban-t">
        {avant}
        <h1 data-calme>{titre}</h1>
        <p data-calme>{texte}</p>
        {actions && <div className="row" data-calme>{actions}</div>}
      </div>
      {children}
    </section>
  );
}
