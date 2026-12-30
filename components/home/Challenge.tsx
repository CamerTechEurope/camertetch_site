"use client";
import { useRef, useState } from "react";
import { ETAPES } from "@/lib/home";

/** Les quatre temps du Challenge, à parcourir au clic ou au clavier. */
export default function Challenge() {
  const [i, set] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const go = (n: number) => { const k = (n + ETAPES.length) % ETAPES.length; set(k); (tabs.current?.children[k] as HTMLElement)?.focus(); };
  const e = ETAPES[i];
  return (
    <section className="ch" aria-labelledby="ch-t">
      <div className="ch-l">
        <h2 id="ch-t">48 heures, trois épreuves, une finale</h2>
        <p>À chaque étape, le jury tranche. Choisissez un moment pour voir ce qui s’y joue.</p>
      </div>
      <div className="ch-r">
        <div className="ch-tabs" role="tablist" aria-label="Les temps du Challenge" ref={tabs} onKeyDown={(k) => { if (k.key === "ArrowRight") go(i + 1); if (k.key === "ArrowLeft") go(i - 1); if (k.key === "Home") { k.preventDefault(); go(0); } if (k.key === "End") { k.preventDefault(); go(ETAPES.length - 1); } }}>
          {ETAPES.map((s, n) => (
            <button key={s.tab} role="tab" type="button" id={`ch-tab-${n}`} aria-controls="ch-pan" aria-selected={n === i} tabIndex={n === i ? 0 : -1} onClick={() => set(n)}>{s.tab}</button>
          ))}
        </div>
        <div className="ch-pan" role="tabpanel" id="ch-pan" aria-labelledby={`ch-tab-${i}`} data-last={i === 3} key={i}>
          <h3>{e.title}</h3>
          <p>{e.text}</p>
        </div>
      </div>
    </section>
  );
}
