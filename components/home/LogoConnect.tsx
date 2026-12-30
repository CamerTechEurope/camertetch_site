"use client";
import { useEffect, useRef } from "react";
import { CONNECT, EDITIONS, MOT, POINTS } from "@/lib/logo-connect";

/** Logo de Connect animé : le Cameroun s’assemble point par point, le nom se pose, l’étiquette d’édition se retourne, puis reste fixe. L’ouverture se rejoue toutes les douze secondes et à chaque retour à l’écran. */
export default function LogoConnect({ edition }: { edition: 1 | 2 }) {
  const ref = useRef<SVGSVGElement>(null), e = EDITIONS[edition];
  useEffect(() => {
    const el = ref.current!;
    let t: ReturnType<typeof setInterval>;
    const joue = () => { if (!document.hidden) el.getAnimations({ subtree: true }).forEach((a) => { a.cancel(); a.play(); }); };
    const io = new IntersectionObserver(([v]) => { clearInterval(t); if (v.isIntersecting) { joue(); t = setInterval(joue, 12000); } }, { threshold: 0.4 });
    io.observe(el);
    return () => { clearInterval(t); io.disconnect(); };
  }, []);
  return (
    <svg ref={ref} className="lcn" viewBox="-152 -128 548 270" role="img" aria-label={`Camer’Tech Connect, ${edition === 1 ? "première" : "deuxième"} édition`} data-calme>
      <g className="lcn-p" fill="#E9FBF5">{POINTS.map((d, i) => { const a = i * 2.4; return <path key={i} d={d} style={{ "--x": `${(Math.cos(a) * 46).toFixed(0)}px`, "--y": `${(Math.sin(a) * 46).toFixed(0)}px`, "--w": `${i * 45}ms` } as React.CSSProperties} />; })}</g>
      <g className="lcn-m"><g transform={MOT.t}><path fill="#fff" fillRule="evenodd" transform="translate(0 740)" d={MOT.d} /><path className="lcn-a" fill="#F4CA14" d="M1254 769H1321V836L1296 865H1270L1278 836H1254Z" /></g></g>
      <path className="lcn-c" fill="#fff" d={CONNECT} />
      <g className="lcn-e"><path fill="#C81127" d={e.fond} /><g fill="#fff">{e.texte.map(([t, d]) => <path key={t} transform={t} d={d} />)}</g></g>
    </svg>
  );
}
