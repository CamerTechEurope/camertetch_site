"use client";
import { X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { EVENT_EMAIL, JOIN_URL } from "@/lib/home";
import { MASTERCLASS, type Domaine } from "@/lib/contenu";
import Defile from "./Defile";
import { reduced, useDrag, useFrame } from "./hooks";
import Mosaic from "./Mosaic";

/** Ordre de la ronde : une affiche claire, une affiche sombre, pour que chacune se détache de sa voisine. */
const SOMBRES = ["stephane", "theophane", "brayan", "sidney", "jonathan", "william"];
const CLAIRES = MASTERCLASS.filter((m) => !SOMBRES.includes(m.id)).map((m) => m.id);
const RONDE = SOMBRES.flatMap((s, i) => (CLAIRES[i] ? [CLAIRES[i], s] : [s])).map((id) => MASTERCLASS.findIndex((m) => m.id === id));
const PLACE = MASTERCLASS.map((_, i) => RONDE.indexOf(i));
const N = MASTERCLASS.length;
const DOMAINES = [...new Set(MASTERCLASS.map((m) => m.domaine))];

/** Affiches en ronde et cartes : deux entrées vers la même fiche. */
export default function Masterclass() {
  const box = useRef<HTMLDivElement>(null), dlg = useRef<HTMLDialogElement>(null);
  const ang = useRef(0), but = useRef<number | null>(null), vel = useRef(0), pas = useRef(0.4), rayon = useRef(500), dessine = useRef<((t: number, dt: number) => void) | null>(null);
  const [fiche, setFiche] = useState<number | null>(null), [filtre, setFiltre] = useState<Domaine | null>(null);

  const vers = (i: number) => {
    const T = pas.current * N, d = ((-PLACE[i] * pas.current - ang.current + T / 2) % T + T) % T - T / 2;
    but.current = ang.current + d; vel.current = 0;
    if (reduced()) { ang.current = but.current; but.current = null; dessine.current?.(0, 0); }
  };
  const ouvre = (i: number) => { vers(i); setFiche(i); };
  useEffect(() => { if (fiche !== null && !dlg.current!.open) dlg.current!.showModal(); }, [fiche]);

  useDrag(box, (dx) => { const d = dx / rayon.current; ang.current += d; vel.current = reduced() ? 0 : d; but.current = null; if (reduced()) dessine.current?.(0, 0); });
  // Les affiches tournent autour d’un cylindre : de face au centre, de profil sur les bords.
  useFrame(box, () => {
    const el = box.current!, it = [...el.querySelectorAll<HTMLElement>(".ron-i")];
    return (dessine.current = (_, dt) => {
      const w = el.clientWidth, h = el.clientHeight, petit = w < 640, R = Math.min(w * (petit ? 0.56 : 0.45), 760), hp = Math.min(h * 0.84, w * (petit ? 0.54 : 0.178));
      pas.current = Math.max(hp / R, 3.2 / N); rayon.current = R;
      const T = pas.current * N;
      if (but.current !== null) { ang.current += (but.current - ang.current) * Math.min(1, dt * 0.007); if (Math.abs(but.current - ang.current) < 0.002) but.current = null; }
      else if (!el.dataset.drag) { ang.current += vel.current; vel.current *= 0.93; if (!el.matches(":hover, :focus-within")) ang.current -= dt * 0.00009; }
      el.style.perspective = `${R * 3.6}px`;
      it.forEach((e, i) => {
        let a = (PLACE[i] * pas.current + ang.current) % T; if (a > T / 2) a -= T; if (a < -T / 2) a += T;
        const on = Math.abs(a) < 1.52, z = 1 - Math.cos(a);
        e.style.visibility = on ? "visible" : "hidden";
        if (!on) return;
        const l = hp * Math.min(MASTERCLASS[i].r, 0.96);
        e.style.height = `${hp}px`; e.style.width = `${l}px`; e.style.margin = `${-hp / 2}px 0 0 ${-l / 2}px`; e.style.zIndex = String(100 - Math.round(z * 50));
        e.style.transform = `translate3d(${Math.sin(a) * R}px,${z * hp * 0.2 - h * 0.03}px,${-z * R}px) rotateY(${a}rad)`;
      });
    });
  });

  const f = fiche === null ? null : MASTERCLASS[fiche];
  return (
    <>
      <section className="cie" data-mosaique>
        <Mosaic motif="son" ton="clair" />
        <div className="cie-t">
          <h1 data-calme>Un expert, un&nbsp;thème, <span>vos&nbsp;questions.</span></h1>
          <p data-calme>Chaque mois, un professionnel transmet son métier. En ligne.</p>
          <div className="row"><a className="b cie-b" href="#toutes">Les thèmes</a><a className="b b-y cie-s" href={`mailto:${EVENT_EMAIL}?subject=${encodeURIComponent("Devenir speaker")}`}>Devenir speaker<i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg></i></a></div>
        </div>
        <div className="ron" ref={box} role="group" aria-label="Affiches des masterclass">
          {MASTERCLASS.map((q, i) => (
            <button key={q.id} type="button" className="ron-i" aria-label={`${q.theme}, avec ${q.nom}`} onClick={() => ouvre(i)} onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) vers(i); }}>
              <Image src={`/images/masterclass/${q.id}.jpg`} alt="" width={Math.round(900 * q.r)} height={900} sizes="(max-width: 640px) 44vw, 260px" draggable={false} loading="eager" />
            </button>
          ))}
        </div>
      </section>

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
            <button key={q.id} type="button" className="mc-c" data-trame onClick={() => ouvre(i)}>
              <span className="mc-p"><Image src={`/images/portraits/${q.id === "william" ? "elong" : q.id}.jpg`} alt="" width={480} height={600} sizes="(max-width: 620px) 30vw, 200px" /></span>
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

