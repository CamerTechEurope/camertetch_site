"use client";
import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ANNONCES, CONNECT_DAY, type Annonce } from "@/lib/home";
import { Apostrophe } from "./marks";

const none = () => () => {};
/** Numéro du jour, à l’heure de Paris. */
const jour = (d: Date) => Date.parse(new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(d)) / 864e5;
const today = () => jour(new Date());

/** À la une : une annonce en grand, deux à côté. Les annonces périmées disparaissent d’elles-mêmes. */
export default function Annonces() {
  const day = useSyncExternalStore(none, today, () => 0);
  const list = ANNONCES.filter((a) => !a.jusqua || jour(new Date(a.jusqua)) >= day).slice(0, 3);
  const left = day ? jour(new Date(CONNECT_DAY)) - day : -1;
  return (
    <section className="wrap" aria-labelledby="an-t">
      <h2 id="an-t">À la une</h2>
      <div className="an">{list.map((a, i) => <Carte key={a.titre} a={a} une={i === 0} left={a.jusqua === CONNECT_DAY ? left : -1} />)}</div>
    </section>
  );
}

function Carte({ a, une, left }: { a: Annonce; une: boolean; left: number }) {
  const body = (
    <>
      {une && a.image && <span className="an-ph"><Image src={a.image} alt={a.alt ?? ""} fill sizes="(max-width: 900px) 100vw, 66vw" quality={75} /></span>}
      {une && <Apostrophe />}
      {une && left >= 0 && <span className="cx-j">{left === 0 ? "Aujourd’hui" : left === 1 ? "Demain" : <>Dans <b>{left}</b> jours</>}</span>}
      <span className="an-x">
        <span className="an-w">{a.quand}</span>
        <h3>{a.titre}</h3>
        <span>{a.texte}</span>
        <span className="go">{a.lien}</span>
      </span>
    </>
  );
  const c = une ? "an-1" : undefined;
  return a.href.startsWith("/") ? <Link href={a.href} className={c}>{body}</Link> : <a href={a.href} className={c} target="_blank" rel="noreferrer">{body}</a>;
}
