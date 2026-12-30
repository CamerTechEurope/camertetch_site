import { CONNECT, EDITIONS, MOT, POINTS } from "@/lib/logo-connect";

/** Logo de Connect animé : le Cameroun s’assemble point par point, le nom se pose, l’étiquette d’édition se retourne, puis tout recommence. */
export default function LogoConnect({ edition }: { edition: 1 | 2 }) {
  const e = EDITIONS[edition];
  return (
    <svg className="lcn" viewBox="-152 -128 548 270" role="img" aria-label={`Camer’Tech Connect, ${edition === 1 ? "première" : "deuxième"} édition`} data-calme>
      <g className="lcn-p" fill="#E9FBF5">{POINTS.map((d, i) => { const a = i * 2.4; return <path key={i} d={d} style={{ "--x": `${(Math.cos(a) * 46).toFixed(0)}px`, "--y": `${(Math.sin(a) * 46).toFixed(0)}px`, "--w": `${i * 45}ms` } as React.CSSProperties} />; })}</g>
      <g className="lcn-m"><g transform={MOT.t}><path fill="#fff" fillRule="evenodd" transform="translate(0 740)" d={MOT.d} /><path className="lcn-a" fill="#F4CA14" d="M1254 769H1321V836L1296 865H1270L1278 836H1254Z" /></g></g>
      <path className="lcn-c" fill="#fff" d={CONNECT} />
      <g className="lcn-e"><path fill="#C81127" d={e.fond} /><g fill="#fff">{e.texte.map(([t, d]) => <path key={t} transform={t} d={d} />)}</g></g>
    </svg>
  );
}
