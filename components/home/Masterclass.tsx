"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { JOIN_URL } from "@/lib/home";
import { MASTERCLASS, type Domaine } from "@/lib/contenu";
import Accueil from "./Banniere";
import { reduced, useDrag, useFrame } from "./hooks";

const N = MASTERCLASS.length, PAS = (Math.PI * 2) / N;
const DOMAINES = [...new Set(MASTERCLASS.map((m) => m.domaine))];

/** Affiches en ronde et cartes : deux entrées vers la même fiche. */
export default function Masterclass() {
  const box = useRef<HTMLDivElement>(null), dlg = useRef<HTMLDialogElement>(null);
  const ang = useRef(0), but = useRef<number | null>(null), vel = useRef(0), repos = useRef(0), dessine = useRef<((t: number, dt: number) => void) | null>(null);
  const [face, setFace] = useState(0), [fiche, setFiche] = useState<number | null>(null), [filtre, setFiltre] = useState<Domaine | null>(null);

  const vers = (i: number) => {
    const d = ((-i * PAS - ang.current + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
    but.current = ang.current + d; vel.current = 0; repos.current = performance.now() + 6000;
    if (reduced()) { ang.current = but.current; but.current = null; dessine.current?.(0, 0); }
  };
  const ouvre = (i: number) => { vers(i); setFiche(i); };
  useEffect(() => { if (fiche !== null && !dlg.current!.open) dlg.current!.showModal(); }, [fiche]);

  useDrag(box, (dx) => { const d = dx / (box.current!.clientWidth * 0.36); ang.current += d; vel.current = reduced() ? 0 : d; but.current = null; repos.current = performance.now() + 3500; if (reduced()) dessine.current?.(0, 0); });
  useFrame(box, () => {
    const el = box.current!, it = [...el.querySelectorAll<HTMLElement>(".ron-i")];
    let devant = -1;
    return (dessine.current = (t, dt) => {
      const w = el.clientWidth, h = el.clientHeight, rx = Math.min(w * 0.44, 610), ry = Math.min(h * 0.17, 74), hp = Math.min(h * 0.72, w * 0.72);
      if (but.current !== null) { ang.current += (but.current - ang.current) * Math.min(1, dt * 0.007); if (Math.abs(but.current - ang.current) < 0.002) but.current = null; }
      else if (!el.dataset.drag) { ang.current += vel.current; vel.current *= 0.93; if (t > repos.current && !el.matches(":hover, :focus-within")) ang.current -= dt * 0.00011; }
      let best = 0, bz = -2;
      it.forEach((e, i) => {
        const a = i * PAS + ang.current, z = Math.cos(a), s = 0.4 + 0.6 * ((z + 1) / 2) ** 1.7;
        if (z > bz) { bz = z; best = i; }
        e.style.height = `${hp}px`; e.style.width = `${hp * MASTERCLASS[i].r}px`;
        e.style.transform = `translate(-50%,-50%) translate(${Math.sin(a) * rx}px,${z * ry - h * 0.02}px) scale(${s})`;
        e.style.zIndex = String(Math.round((z + 1) * 50));
        e.style.setProperty("--v", String(Math.max(0, 0.62 - (z + 1) * 0.36)));
      });
      if (best !== devant) { devant = best; setFace(best); }
    });
  });

  const m = MASTERCLASS[face], f = fiche === null ? null : MASTERCLASS[fiche];
  return (
    <>
      <Accueil motif="son" className="ban-r" titre="Un expert, un thème, vos questions." texte="En ligne et ouvertes à toute la communauté. Touchez une affiche pour en savoir plus.">
        <div className="ron" ref={box} role="group" aria-label="Affiches des masterclass">
          {MASTERCLASS.map((q, i) => (
            <button key={q.id} type="button" className="ron-i" aria-label={`${q.theme}, avec ${q.nom}`} onClick={() => ouvre(i)} onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) vers(i); }}>
              <Image src={`/images/masterclass/${q.id}.jpg`} alt="" width={Math.round(700 * q.r)} height={700} sizes="(max-width: 700px) 60vw, 380px" draggable={false} loading="eager" />
            </button>
          ))}
        </div>
        <div className="ron-l" data-calme>
          <button type="button" aria-label="Affiche précédente" onClick={() => vers((face + N - 1) % N)}><Fleche g /></button>
          <p><b>{m.nom}</b><span>{m.theme}</span></p>
          <button type="button" aria-label="Affiche suivante" onClick={() => vers((face + 1) % N)}><Fleche /></button>
        </div>
      </Accueil>

      <section className="wrap" aria-labelledby="mc-t">
        <div className="tete">
          <h2 id="mc-t">Toutes les masterclass</h2>
          <div className="puces" role="group" aria-label="Filtrer par domaine">
            <button type="button" aria-pressed={!filtre} onClick={() => setFiltre(null)}>Tout voir</button>
            {DOMAINES.map((d) => <button key={d} type="button" aria-pressed={filtre === d} onClick={() => setFiltre(d)}>{d}</button>)}
          </div>
        </div>
        <div className="mc">
          {MASTERCLASS.map((q, i) => (!filtre || q.domaine === filtre) && (
            <button key={q.id} type="button" className="mc-c" onClick={() => ouvre(i)}>
              <span className="mc-p"><Image src={`/images/portraits/${q.id === "william" ? "elong" : q.id}.jpg`} alt="" width={480} height={600} sizes="(max-width: 620px) 30vw, 200px" /></span>
              <span className="mc-x"><i>{q.quand ?? "Masterclass en ligne"}</i><strong>{q.theme}</strong><span>{q.nom}</span></span>
            </button>
          ))}
        </div>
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
            <button type="button" className="fiche-f" aria-label="Fermer la fiche" onClick={() => dlg.current!.close()}><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1h2v2H1zM3 3h4v4H3zM7 1h2v2H7zM1 7h2v2H1zM7 7h2v2H7z" fill="currentColor" /></svg></button>
          </div>
        )}
      </dialog>
    </>
  );
}

const Fleche = ({ g }: { g?: boolean }) => <svg viewBox="0 0 12 12" aria-hidden="true" style={g ? { transform: "scaleX(-1)" } : undefined}><path d="M1 5h7v2H1zM6 3h2v2H6zM8 5h2v2H8zM6 7h2v2H6zM4 1h2v2H4zM4 9h2v2H4z" fill="currentColor" /></svg>;
