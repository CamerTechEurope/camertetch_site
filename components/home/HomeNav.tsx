"use client";
import Apostrophe from "./Apostrophe";
import Recompose from "./Recompose";
import Image from "@/components/home/Photo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DIRECT, JOIN_URL, MENU } from "@/lib/home";

export default function HomeNav() {
  const [open, setOpen] = useState(false), [plie, setPlie] = useState<string | null>(null), [clos, setClos] = useState(false), ici = usePathname();
  const actif = MENU.find((m) => m.pages.some((h) => ici === h || ici.startsWith(h + "/")))?.label ?? null;
  // Après un choix : tout se referme, y compris le volet encore sous la souris.
  const choisi = () => { setOpen(false); setPlie(null); setClos(true); (document.activeElement as HTMLElement | null)?.blur(); };
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setPlie(null); btn.current?.focus(); } };
    const large = window.matchMedia("(min-width: 1241px)"), ferme = () => { setOpen(false); setPlie(null); };
    const fond = document.querySelectorAll("main, footer");
    fond.forEach((f) => f.setAttribute("inert", ""));
    large.addEventListener("change", ferme);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", k); large.removeEventListener("change", ferme); fond.forEach((f) => f.removeAttribute("inert")); };
  }, [open]);
  return (
    <header className="hx hn" data-open={open}>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <div className="hn-in">
        <Link href="/" className="hn-logo" onClick={choisi} aria-label="Camer’Tech Europe, accueil"><span className="hn-mk"><Recompose src="/brand/logo-nav.svg"><Image src="/brand/logo-nav.svg" alt="" width={214} height={40} unoptimized preload /></Recompose><Apostrophe key={ici} className="hn-apo" /></span></Link>
        <button ref={btn} type="button" className="hn-m" aria-expanded={open} aria-controls="menu" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => { setOpen(!open); setPlie(open ? null : actif); }}><i /><i /><i /></button>
        <nav aria-label="Navigation principale" id="menu">
          <div className="hn-dir">{DIRECT.map((d) => <Link key={d.href} href={d.href} onClick={choisi}>{d.label}</Link>)}</div>
          {MENU.map((m, i) => (
            <div className="hn-g" key={m.label} data-ouvert={plie === m.label} data-clos={clos} onMouseEnter={() => setClos(false)}
              onBlur={(e) => { if (!open && !e.currentTarget.contains(e.relatedTarget)) setPlie(null); }}
              onKeyDown={(e) => { if (!open && e.key === "Escape") { setPlie(null); setClos(true); } }}>
              <Link className="hn-l" href={m.href} aria-current={actif === m.label ? "page" : undefined} onClick={choisi}>{m.label}</Link>
              <button type="button" className="hn-t" aria-expanded={plie === m.label} aria-controls={`volet-${i}`} aria-label={`${m.label} : voir les pages`} data-actif={actif === m.label} onClick={() => { setClos(false); setPlie(plie === m.label ? null : m.label); }}>
                <span>{m.label}</span><svg viewBox="0 0 9 5" aria-hidden="true"><path d="M0 0h1v1h1v1h1v1h1v1h1V3h1V2h1V1h1V0h1v1H8v1H7v1H6v1H5v1H4V4H3V3H2V2H1V1H0z" fill="currentColor" /></svg>
              </button>
              <div className="hn-d" id={`volet-${i}`}><div><ul>
                {m.liens.map((l) => <li key={l.href}>{l.href.startsWith("/") ? <Link href={l.href} className={l.fort ? "fort" : undefined} onClick={choisi}>{l.label}</Link> : <a href={l.href} className={l.fort ? "fort" : undefined} onClick={choisi} {...(l.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>{l.label}</a>}</li>)}
              </ul></div></div>
            </div>
          ))}
          <a className="b b-y hn-jm" href={JOIN_URL} target="_blank" rel="noreferrer">Rejoindre la communauté</a>
        </nav>
        <a className="b b-d hn-j" href={JOIN_URL} target="_blank" rel="noreferrer">Rejoindre</a>
      </div>
    </header>
  );
}
