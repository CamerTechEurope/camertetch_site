"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { JOIN_URL, NAV } from "@/lib/home";

export default function HomeNav() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.body.style.overflow = open ? "hidden" : "";
    window.addEventListener("keydown", k);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", k); };
  }, [open]);
  return (
    <header className="hx hn" data-open={open}>
      <a className="skip" href="#contenu">Aller au contenu</a>
      <div className="hn-in">
        <Link href="/" className="hn-logo" aria-label="Camer’Tech Europe, accueil"><Image src="/images/logo/logo.png" alt="" width={88} height={52} preload /></Link>
        <nav aria-label="Navigation principale" id="menu">
          {NAV.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</Link>)}
        </nav>
        <a className="b b-d hn-j" href={JOIN_URL} target="_blank" rel="noreferrer">Rejoindre</a>
        <button type="button" className="hn-m" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Fermer" : "Menu"}</button>
      </div>
    </header>
  );
}
