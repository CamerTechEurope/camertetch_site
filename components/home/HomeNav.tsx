"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { JOIN_URL, NAV } from "@/lib/home";

export default function HomeNav() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    const large = window.matchMedia("(min-width: 1081px)"), ferme = () => setOpen(false);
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
        <Link href="/" className="hn-logo" onClick={() => setOpen(false)} aria-label="Camer’Tech Europe, accueil"><Image src="/images/logo/logo.png" alt="" width={88} height={52} preload /></Link>
        <button ref={btn} type="button" className="hn-m" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Fermer" : "Menu"}</button>
        <nav aria-label="Navigation principale" id="menu">
          {NAV.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>)}
        </nav>
        <a className="b b-d hn-j" href={JOIN_URL} target="_blank" rel="noreferrer">Rejoindre</a>
      </div>
    </header>
  );
}
