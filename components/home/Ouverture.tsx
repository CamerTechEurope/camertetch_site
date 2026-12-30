"use client";
import { useEffect, useRef } from "react";
import { reduced } from "./hooks";

/** Film d’ouverture du Challenge, sans le son : il joue, s’arrête sur le logo, puis repart douze secondes plus tard ou au retour à l’écran. */
export default function Ouverture() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (reduced()) return;
    let t: ReturnType<typeof setTimeout>, vue = false;
    const joue = () => { clearTimeout(t); v.currentTime = 0; v.play().catch(() => {}); };
    const fin = () => { if (vue) t = setTimeout(joue, 12000); };
    v.addEventListener("ended", fin);
    const io = new IntersectionObserver(([e]) => { vue = e.isIntersecting; clearTimeout(t); if (vue) joue(); else v.pause(); }, { threshold: 0.4 });
    io.observe(v);
    return () => { clearTimeout(t); io.disconnect(); v.removeEventListener("ended", fin); };
  }, []);
  return <video ref={ref} muted playsInline preload="auto" poster="/video/challenge-ouverture.jpg" aria-label="Camer’Tech Challenge, saison 1 : le hackathon, en mars 2027"><source src="/video/challenge-ouverture-av1.mp4" type='video/mp4; codecs="av01.0.08M.10"' /><source src="/video/challenge-ouverture.mp4" type="video/mp4" /></video>;
}
