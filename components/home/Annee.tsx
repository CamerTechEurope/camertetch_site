"use client";
import Image from "@/components/home/Photo";
import Link from "next/link";
import { useRef, useState } from "react";
import { ANNEE } from "@/lib/contenu";
import { Pix } from "./marks";

/** L’année en douze carreaux : on choisit un mois, on voit ce qui s’y est passé. */
export default function Annee() {
  const [i, set] = useState(2), tabs = useRef<HTMLDivElement>(null), e = ANNEE[i];
  const go = (n: number) => { const k = (n + 12) % 12; set(k); (tabs.current?.children[k] as HTMLElement)?.focus(); };
  return (
    <div className="ann">
      <div className="ann-t" role="tablist" aria-label="Mois de 2026" ref={tabs} onKeyDown={(k) => { const d = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: 1, ArrowUp: -1 }[k.key]; if (d) { k.preventDefault(); go(i + d); } }}>
        {ANNEE.map((a, n) => <button key={a.m} type="button" role="tab" id={`ann-${n}`} aria-label={a.m} aria-selected={n === i} aria-controls="ann-p" tabIndex={n === i ? 0 : -1} onClick={() => set(n)}><Pix i={a.icone} /><span>{a.m}</span></button>)}
      </div>
      <div className="ann-p" role="tabpanel" id="ann-p" aria-labelledby={`ann-${i}`} key={i}>
        <div className="ann-x"><h3>{e.titre}</h3><p>{e.texte}</p>{e.href && <Link className="go" href={e.href}>En savoir plus</Link>}</div>
        <div className="ann-i">{e.image ? <Image src={`/images/${e.image}.jpg`} alt="" fill sizes="(max-width: 900px) 92vw, 460px" /> : <Pix i={e.icone} />}</div>
      </div>
    </div>
  );
}
