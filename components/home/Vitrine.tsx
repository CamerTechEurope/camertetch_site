"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { VITRINE, type Carte, type Photo } from "@/lib/vitrine";
import Compte, { jour } from "./Compte";
import { composer } from "./composer";
import { fit, noise, reduced } from "./hooks";
import { Pix } from "./marks";
import PixelText from "./PixelText";

const DUREE = 7000, VOILE = 760;
const COULEURS = { g: "#00755D", y: "#F6CD12", r: "#C81127", m: "#CFE7DE", d: "#004434" };
const rien = () => () => {};
const auj = () => jour(new Date());

/** Vitrine : le titre et les cartes changent ensemble. Connect et le hackathon reviennent à chaque tour. */
export default function Vitrine() {
  const jourJ = useSyncExternalStore(rien, auj, () => 0);
  const S = VITRINE.filter((s) => !s.jusqua || jour(new Date(s.jusqua)) >= jourJ);
  const ordre = S.slice(2).flatMap((_, k) => [0, 1, k + 2]);
  const [vu, setVu] = useState(0), [rang, setRang] = useState(0), [stop, setStop] = useState(false), [survol, setSurvol] = useState(false), [visible, setVisible] = useState(false);
  const zone = useRef<HTMLElement>(null), titre = useRef<HTMLHeadingElement>(null), bento = useRef<HTMLDivElement>(null), avant = useRef(0);
  const cible = (ordre[rang % ordre.length] ?? 0) % S.length;

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(zone.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (stop || survol || !visible || reduced()) return;
    const t = setTimeout(() => setRang((r) => r + 1), DUREE);
    return () => clearTimeout(t);
  }, [rang, stop, survol, visible]);

  // Les carreaux couvrent les cartes, le contenu change dessous, puis ils s’effacent.
  useEffect(() => {
    if (cible === avant.current) return;
    avant.current = cible;
    if (reduced()) { const f = requestAnimationFrame(() => setVu(cible)); return () => cancelAnimationFrame(f); }
    const c = bento.current!.querySelector<HTMLCanvasElement>(":scope > canvas")!, { x, w, h } = fit(c), b = c.getBoundingClientRect();
    const g = w < 500 ? 13 : 18, tons = [COULEURS.y, COULEURS.g, COULEURS.r, COULEURS.d, COULEURS.m, COULEURS.g];
    const T = [...bento.current!.querySelectorAll<HTMLElement>(".vi-c")].map((e, i) => { const q = e.getBoundingClientRect(); return { x: q.left - b.left, y: q.top - b.top, w: q.width, h: q.height, c: tons[(i + cible) % 6], r: (i * 0.37) % 1 }; });
    let raf = 0, change = false;
    const t0 = performance.now();
    const pas = (t: number) => {
      const u = (t - t0) / VOILE;
      if (u >= 0.5 && !change) { change = true; setVu(cible); }
      x.clearRect(0, 0, w, h);
      if (u >= 1) return;
      for (const q of T) {
        x.save(); x.beginPath(); x.roundRect(q.x, q.y, q.w, q.h, 22); x.clip(); x.fillStyle = q.c;
        for (let j = 0; j * g < q.h; j++) for (let i = 0; i * g < q.w; i++) {
          const n = noise(i + q.r * 50, j) * 0.6 + ((i * g) / q.w) * 0.25 + q.r * 0.15;
          const on = u < 0.5 ? Math.min(1, Math.max(0, (u * 2 - n * 0.75) / 0.25)) : Math.min(1, Math.max(0, 1 - ((u - 0.5) * 2 - n * 0.75) / 0.25));
          if (on) { const z = g * (0.3 + 0.7 * on) + (on === 1 ? 0.6 : 0); x.fillRect(q.x + i * g + (g - z) / 2, q.y + j * g + (g - z) / 2, z, z); }
        }
        x.restore();
      }
      raf = requestAnimationFrame(pas);
    };
    raf = requestAnimationFrame(pas);
    return () => { cancelAnimationFrame(raf); if (!change) setVu(cible); x.clearRect(0, 0, w, h); };
  }, [cible]);

  useEffect(() => composer(titre.current!, "#06231B", ["#F6CD12", "#00B59F"]), [cible]);

  const s = S[vu] ?? S[0], a = S[cible], va = (n: number) => { setRang(n < 2 ? n : (n - 2) * 3 + 2); };
  return (
    <section className="wrap vi" ref={zone} aria-labelledby="vi-h" onPointerEnter={(e) => { if (e.pointerType === "mouse") setSurvol(true); }} onPointerLeave={() => setSurvol(false)} onFocus={(e) => { if ((e.target as HTMLElement).matches(":focus-visible")) setSurvol(true); }} onBlur={() => setSurvol(false)}>
      <h2 className="vh" id="vi-h">À la une</h2>
      <div className="vi-t">
        <div className="vi-o" role="group" aria-label="Choisir ce qui est mis en avant">
          {S.map((q, n) => <button key={q.onglet} type="button" aria-pressed={n === cible} onClick={() => { va(n); setStop(true); }}>{q.onglet}{n === cible && <i key={rang} data-court={!stop && !survol && visible} aria-hidden="true" />}</button>)}
        </div>
        <h3 className="acc" ref={titre}>
          {S.map((q, n) => <span key={q.onglet} className="acc-l" data-on={n === cible} aria-hidden={n !== cible}>{q.titre.split(" ").map((m, k) => <span key={k}>{m} </span>)}</span>)}
          <canvas aria-hidden="true" />
        </h3>
        <p key={cible}>{a.ligne}</p>
        <div className="vi-b">
          <Link className="b b-d vi-l" href={a.href}>{a.lien}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></Link>
          <button type="button" className="vi-p" aria-label={stop ? "Relancer le défilé" : "Arrêter le défilé"} onClick={() => setStop(!stop)}><svg viewBox="0 0 12 12" aria-hidden="true"><path d={stop ? "M3 1.5v9l7-4.5z" : "M3 1.5h2v9H3zM7 1.5h2v9H7z"} fill="currentColor" /></svg></button>
        </div>
      </div>
      <div className="vi-g" ref={bento}>
        <Vue p={s.photos[0]} c="a" /><Bloc k={s.cartes[0]} c="b" /><Vue p={s.photos[2]} c="c" />
        <Bloc k={s.cartes[1]} c="d" /><Vue p={s.photos[1]} c="e" /><Bloc k={s.cartes[2]} c="f" />
        <canvas aria-hidden="true" />
      </div>
    </section>
  );
}

const Vue = ({ p, c }: { p: Photo; c: string }) => (
  <figure className={`vi-c vi-${c}`}>
    <Image key={p.src} src={p.src.startsWith("../") ? `${p.src.slice(2)}.jpg` : `/images/${p.src}.jpg`} alt="" fill sizes="(max-width: 900px) 46vw, 280px" style={{ objectPosition: p.pos ?? "50% 25%", ...(p.entier && { objectFit: "contain", objectPosition: "50% 50%", background: "#00755D" }) }} />
    {p.nom && <figcaption><b>{p.nom}</b>{p.role}</figcaption>}
  </figure>
);

const Bloc = ({ k, c }: { k: Carte; c: string }) => (
  <div className={`vi-c vi-${c} pc-${k.ton}`} data-trame>
    {k.icone && <Pix i={k.icone} />}
    {k.pixels && <PixelText key={k.pixels} className="vi-px" lines={[k.pixels]} ink="#ffffff" dust="#E8465A" />}
    {k.gros && <strong>{k.gros}</strong>}
    <span>{k.texte}</span>
    {k.compte && <Compte />}
  </div>
);
