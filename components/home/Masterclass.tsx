"use client";
import { X } from "lucide-react";
import Image from "@/components/home/Photo";
import { useEffect, useRef, useState } from "react";
import { EVENT_EMAIL, JOIN_URL } from "@/lib/home";
import { MASTERCLASS, type Domaine } from "@/lib/contenu";
import ArcBand from "./ArcBand";
import Defile from "./Defile";
import Mosaic from "./Mosaic";

/** Ordre de la ronde : une affiche claire, une affiche sombre, pour que chacune se détache de sa voisine. */
const SOMBRES = ["stephane", "theophane", "brayan", "sidney", "jonathan", "william"];
const CLAIRES = MASTERCLASS.filter((m) => !SOMBRES.includes(m.id)).map((m) => m.id);
const RONDE = SOMBRES.flatMap((s, i) => (CLAIRES[i] ? [CLAIRES[i], s] : [s])).map((id) => MASTERCLASS.findIndex((m) => m.id === id));
const N = MASTERCLASS.length;
const DOMAINES = [...new Set(MASTERCLASS.map((m) => m.domaine))];

/** Affiches en ronde et cartes : deux entrées vers la même fiche. */
export default function Masterclass() {
  const dlg = useRef<HTMLDialogElement>(null);
  const [fiche, setFiche] = useState<number | null>(null), [filtre, setFiltre] = useState<Domaine | null>(null);
  useEffect(() => { if (fiche !== null && !dlg.current!.open) dlg.current!.showModal(); }, [fiche]);
  const affiches = RONDE.map((i) => ({ src: `/images/masterclass/${MASTERCLASS[i].id}.jpg`, nom: `${MASTERCLASS[i].theme}, avec ${MASTERCLASS[i].nom}`, r: MASTERCLASS[i].r, ouvre: () => setFiche(i) }));

  const f = fiche === null ? null : MASTERCLASS[fiche];
  return (
    <>
      <div className="he-1 he-mc">
        <section className="he" data-mosaique>
          <Mosaic motif="ondes" ton="clair" className="he-px" />
          <div className="he-t">
            <h1 data-calme>Nos masterclass, <span>un expert chaque mois.</span></h1>
            <div className="row" data-calme><a className="b b-y" href={`mailto:${EVENT_EMAIL}?subject=${encodeURIComponent("Devenir speaker")}`}>Devenir speaker</a><a className="b b-c" href="#toutes">Les thèmes</a></div>
          </div>
        </section>
        <ArcBand affiches={affiches} />
        <dl className="fi"><div><dt>masterclass en 2026</dt><dd>16</dd></div><div><dt>par mois, au minimum</dt><dd>1</dd></div><div><dt>domaines</dt><dd>{DOMAINES.length}</dd></div></dl>
      </div>

      <section className="wrap" id="toutes" aria-labelledby="mc-t">
        <div className="tete">
          <h2 id="mc-t">Choisissez un thème</h2>
          <div className="puces" role="group" aria-label="Filtrer par domaine">
            <button type="button" aria-pressed={!filtre} onClick={() => setFiltre(null)}>Toutes</button>
            {DOMAINES.map((d) => <button key={d} type="button" aria-pressed={filtre === d} onClick={() => setFiltre(d)}>{d}</button>)}
          </div>
        </div>
        <Defile className="mc" nom="Masterclass, à faire glisser">
          {MASTERCLASS.map((q, i) => (!filtre || q.domaine === filtre) && (
            <button key={q.id} type="button" className="mc-c" data-trame onClick={() => setFiche(i)}>
              <span className="mc-p"><Image src={`/images/portraits/${q.id === "william" ? "elong" : q.id}.jpg`} alt="" width={480} height={600} sizes="(max-width: 620px) 45vw, 260px" /></span>
              <span className="mc-x"><i>{q.quand ?? "En ligne"}</i><strong>{q.theme}</strong><span>{q.nom}</span></span>
            </button>
          ))}
        </Defile>
      </section>

      <dialog ref={dlg} className="fiche" aria-labelledby="fi-t" onClose={() => setFiche(null)} onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }}>
        {f && (
          <div className="fiche-in">
            <Image src={`/images/masterclass/${f.id}.jpg`} alt={`Affiche de la masterclass de ${f.nom}`} width={Math.round(1000 * f.r)} height={1000} sizes="(max-width: 800px) 90vw, 520px" />
            <div>
              <p className="fiche-q">{f.quand ?? "Masterclass en ligne"}</p>
              <h2 id="fi-t">{f.theme}</h2>
              <p>{f.pour}</p>
              <p><b>{f.nom}</b><br />{f.role}</p>
              <div className="row">
                <a className="b b-d" href={JOIN_URL} target="_blank" rel="noreferrer">Être prévenu de la prochaine</a>
                <button type="button" className="b b-l" onClick={() => setFiche((fiche! + 1) % N)}>Suivante</button>
              </div>
            </div>
            <button type="button" className="fiche-f" aria-label="Fermer la fiche" onClick={() => dlg.current!.close()}><X aria-hidden="true" strokeWidth={2.6} /></button>
          </div>
        )}
      </dialog>
    </>
  );
}

