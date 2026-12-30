"use client";
import { useEffect, useRef } from "react";
import { apres, leger } from "@/lib/reseau";
import { reduced } from "./hooks";

/** Film d’ouverture du Challenge, sans le son : il joue, s’arrête sur le logo, puis repart douze secondes plus tard ou au retour à l’écran. Sur une connexion faible, seule l’image du logo est affichée. */
export default function Ouverture() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (reduced() || leger()) return;
    let t: ReturnType<typeof setTimeout>, vue = false;
    const joue = () => { clearTimeout(t); v.currentTime = 0; v.play().catch(() => {}); };
    const fin = () => { if (vue) t = setTimeout(joue, 12000); };
    v.addEventListener("ended", fin);
    const io = new IntersectionObserver(([e]) => { vue = e.isIntersecting; clearTimeout(t); if (vue) joue(); else v.pause(); }, { threshold: 0.4 });
    const annule = apres(() => io.observe(v));
    return () => { annule(); clearTimeout(t); io.disconnect(); v.removeEventListener("ended", fin); };
  }, []);
  return <video ref={ref} muted playsInline preload="none" poster="/video/challenge-ouverture.webp" aria-label="Camer’Tech Challenge, saison 1 : le hackathon, en mars 2027"><source media="(max-width: 700px)" src="/video/challenge-ouverture-m.mp4" type="video/mp4" /><source src="/video/challenge-ouverture-av1.mp4" type='video/mp4; codecs="av01.0.08M.10"' /><source src="/video/challenge-ouverture.mp4" type="video/mp4" /></video>;
}
