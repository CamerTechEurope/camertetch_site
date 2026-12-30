import { noise, reduced } from "./hooks";

const PASSAGE = 1100;

/** Recompose en carreaux la ligne `[data-on=true]` du titre `el`, puis rend la main au texte net. */
export function composer(el: HTMLElement, encre: string, eclats: [string, string]) {
  const c = el.querySelector("canvas")!, ligne = el.querySelector<HTMLElement>("[data-on=true]")!;
  if (reduced()) return () => {};
  let raf = 0, mort = false;
  const lance = () => {
    if (mort || !c.clientWidth || !c.clientHeight) return;
    const b = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2), q = Math.max(3, Math.round(parseFloat(getComputedStyle(el).fontSize) / 15));
    c.width = b.width * d; c.height = b.height * d;
    const x = c.getContext("2d", { willReadFrequently: true })!, st = getComputedStyle(el);
    x.scale(d, d);
    x.font = `${st.fontWeight} ${st.fontSize} ${st.fontFamily}`;
    if ("letterSpacing" in x) x.letterSpacing = st.letterSpacing;
    x.textBaseline = "alphabetic"; x.fillStyle = "#fff";
    const m = x.measureText("x");
    ligne.querySelectorAll("span").forEach((s) => { const r = s.getBoundingClientRect(); x.fillText(s.textContent!, r.left - b.left, r.top - b.top + (r.height + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2); });
    const im = x.getImageData(0, 0, c.width, c.height).data, cases: { a: number; b: number; n: number; m: number }[] = [];
    for (let j = 0; j < b.height; j += q) for (let k = 0; k < b.width; k += q) if (im[(Math.floor((j + q / 2) * d) * c.width + Math.floor((k + q / 2) * d)) * 4 + 3] > 110) cases.push({ a: k, b: j, n: noise(k, j), m: noise(j, k) });
    const t0 = performance.now();
    ligne.style.opacity = "0";
    const pas = (t: number) => {
      const u = Math.min(1, (t - t0) / PASSAGE);
      x.clearRect(0, 0, b.width, b.height);
      for (const p of cases) {
        const v = Math.min(1, Math.max(0, (u - (p.a / b.width) * 0.3 - p.n * 0.22) / 0.42));
        if (!v) continue;
        const e = 1 - (1 - v) ** 3, z = q * (0.35 + 0.6 * e);
        x.fillStyle = v > 0.9 ? encre : p.m > 0.72 ? eclats[0] : p.m > 0.4 ? eclats[1] : encre;
        // Les carreaux glissent case par case, comme sur un écran à basse définition.
        x.fillRect(p.a + Math.round(((p.m - 0.5) * 22 * (1 - e))) * q, p.b + Math.round((p.n - 0.5) * 12 * (1 - e)) * q, z, z);
      }
      if (u < 1) raf = requestAnimationFrame(pas);
      else { ligne.style.opacity = ""; ligne.animate([{ opacity: 0.4 }, { opacity: 1 }], 220); x.clearRect(0, 0, b.width, b.height); }
    };
    raf = requestAnimationFrame(pas);
  };
  (document.fonts?.ready ?? Promise.resolve()).then(lance);
  return () => { mort = true; cancelAnimationFrame(raf); ligne.style.opacity = ""; };
}
