"use client";
import Apostrophe from "./Apostrophe";
import Recompose from "./Recompose";
import Image from "@/components/home/Photo";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { JOIN_URL, NAV } from "@/lib/home";

export default function HomeNav() {
  const [open, setOpen] = useState(false), ici = usePathname();
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    const large = window.matchMedia("(min-width: 1241px)"), ferme = () => setOpen(false);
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
        <Link href="/" className="hn-logo" onClick={() => setOpen(false)} aria-label="Camer’Tech Europe, accueil"><span className="hn-mk"><Recompose src="/brand/logo-nav.svg"><Image src="/brand/logo-nav.svg" alt="" width={214} height={40} unoptimized preload /></Recompose><Apostrophe key={ici} className="hn-apo" /></span></Link>
        <button ref={btn} type="button" className="hn-m" aria-expanded={open} aria-controls="menu" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setOpen(!open)}><i /><i /><i /></button>
        <nav aria-label="Navigation principale" id="menu">
          {NAV.map((n) => <Link key={n.href} href={n.href} aria-current={ici.startsWith(n.href) || (n.href === "/evenements" && ici === "/camertech-connect") ? "page" : undefined} onClick={() => setOpen(false)}>{n.label}</Link>)}
          <a className="b b-y hn-jm" href={JOIN_URL} target="_blank" rel="noreferrer">Rejoindre la communauté</a>
        </nav>
        <a className="b b-d hn-j" href={JOIN_URL} target="_blank" rel="noreferrer">Rejoindre</a>
      </div>
    </header>
  );
}
