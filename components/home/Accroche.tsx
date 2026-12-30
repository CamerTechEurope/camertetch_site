"use client";
import { useEffect, useRef, useState } from "react";
import { composer } from "./composer";
import { reduced } from "./hooks";

const LONG = 9000, COURT = 5200;

/**
 * Titre qui se défait en carreaux et se recompose sur une autre phrase.
 * La première phrase revient une fois sur deux et reste plus longtemps ; c’est elle que lisent les lecteurs d’écran.
 */
export default function Accroche({ phrases }: { phrases: readonly string[] }) {
  const box = useRef<HTMLHeadingElement>(null);
  const [i, setI] = useState(0), [tic, setTic] = useState(0), [stop, setStop] = useState(false);
  const tour = useRef(0);

  // Ordre : 0, 1, 0, 2, 0, 3…
  useEffect(() => {
    if (stop || reduced() || phrases.length < 2) return;
    const id = setTimeout(() => {
      if (document.hidden) { setI((v) => v); return; }
      if (i) return setI(0);
      tour.current = (tour.current % (phrases.length - 1)) + 1;
      setI(tour.current);
    }, i ? COURT : LONG);
    return () => clearTimeout(id);
  }, [i, stop, phrases.length]);

  // Reprise au retour sur l’onglet, pause demandée par le bouton du bandeau.
  useEffect(() => {
    const fin = new AbortController();
    window.addEventListener("ct-pause", (e) => setStop((e as CustomEvent<boolean>).detail), { signal: fin.signal });
    return () => fin.abort();
  }, []);

  // Une seule phrase : elle se recompose à chaque retour à l’écran, puis de temps en temps.
  useEffect(() => {
    if (phrases.length > 1 || reduced()) return;
    let t: ReturnType<typeof setInterval>;
    const io = new IntersectionObserver(([e]) => { clearInterval(t); if (e.isIntersecting) { setTic((v) => v + 1); t = setInterval(() => { if (!document.hidden) setTic((v) => v + 1); }, 13000); } }, { threshold: 0.5 });
    io.observe(box.current!);
    return () => { clearInterval(t); io.disconnect(); };
  }, [phrases.length]);

  useEffect(() => composer(box.current!, "#fff", ["#F6CD12", "#7DF0D2"]), [i, tic]);

  return (
    <h1 className="acc" ref={box}>
      <span className="vh">{phrases[0]}</span>
      {phrases.map((p, n) => <span key={p} className="acc-l" data-on={n === i} aria-hidden="true">{p.split(" ").map((m, k) => <span key={k}>{m} </span>)}</span>)}
      <canvas aria-hidden="true" />
    </h1>
  );
}
