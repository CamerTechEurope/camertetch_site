"use client";
import { useRef } from "react";
import { AFRIQUE, CAMEROUN, EUROPE, HAUTEUR, LARGEUR, NORD, OUEST } from "@/lib/carte";
import { fit, noise, observe, useFrame } from "./hooks";

const lit = (d: string) => { const l = d.split(" "); return (i: number, j: number) => ((parseInt(l[j][i >> 2], 16) >> (3 - (i & 3))) & 1) === 1; };
/** Nom, longitude, latitude, côté de l’étiquette, décalage vertical en lignes. */
const LIEUX: [string, number, number, number, number][] = [["Yaoundé", 11.5, 3.9, 1, 0], ["Paris", 2.3, 48.9, -1, 0.35], ["Lyon", 4.8, 45.7, 1, 0.3], ["Rouen", 1.1, 49.9, -1, -0.8], ["Berlin", 13.4, 52.5, 1, 0]];

/** La caméra : ensemble, Afrique, Cameroun, Europe. Point visé (en carreaux), grossissement, nom affiché. */
const PLANS: [number, number, number, string?][] = [[36, 52, 1], [37, 68, 1.5, "Afrique"], [31.5, 65, 3.4, "Cameroun"], [25, 23, 2.7, "Europe"]];
const TENUE = 2600, TRAJET = 1700;

/** L’Afrique et l’Europe en carreaux. Des signaux partent du Cameroun vers les villes ; la carte s’allume sous le curseur. */
export default function Carte() {
  const ref = useRef<HTMLCanvasElement>(null);
  useFrame(ref, (fin) => {
    const c = ref.current!, e = lit(EUROPE), a = lit(AFRIQUE), k = lit(CAMEROUN);
    const cases: { i: number; j: number; t: number; f: number; n: number }[] = [];
    for (let j = 0; j < HAUTEUR; j++) for (let i = 0; i < LARGEUR; i++) { const t = k(i, j) ? 2 : a(i, j) ? 1 : e(i, j) ? 0 : -1; if (t > 0 || (t === 0 && i < 56 + noise(i, j) * 9 - j * 0.1)) cases.push({ i, j, t, f: 0, n: noise(i, j) }); }
    let x!: CanvasRenderingContext2D, w = 0, h = 0, g0 = 5, fx = 0.5, fy = 0.5, mx = -999, my = -999, acc = 0;
    const build = () => { ({ x, w, h } = fit(c, 2)); // Sur petit écran la carte passe derrière le texte : on vise le bas de l’ouverture.
      const fond = w < 640 && innerWidth <= 900; fx = 0.5; fy = fond ? 0.76 : 0.5; g0 = Math.min(w / LARGEUR, (h * (fond ? 0.62 : 1)) / HAUTEUR); };
    build(); observe(c, build, fin);
    const vise = (ev: PointerEvent) => { const b = c.getBoundingClientRect(); mx = ev.clientX - b.left; my = ev.clientY - b.top; };
    c.addEventListener("pointermove", vise, { passive: true, signal: fin }); c.addEventListener("pointerdown", vise, { passive: true, signal: fin });
    c.addEventListener("pointerleave", () => { mx = my = -999; }, { signal: fin });
    const V = LIEUX.map(([n, lo, la, s, d]) => ({ n, x: lo - OUEST, y: NORD - la, s, d }));
    return (t, dt) => {
      acc += dt; if (dt && acc < 30) return; acc = 0;
      x.clearRect(0, 0, w, h);
      const pas = TENUE + TRAJET, n0 = Math.floor(t / pas) % PLANS.length, u0 = Math.min(1, Math.max(0, ((t % pas) - TENUE) / TRAJET)), e0 = u0 * u0 * (3 - 2 * u0);
      const A = PLANS[n0], B = PLANS[(n0 + 1) % PLANS.length], cx = A[0] + (B[0] - A[0]) * e0, cy = A[1] + (B[1] - A[1]) * e0, z0 = A[2] + (B[2] - A[2]) * e0;
      const g = g0 * z0, ox = w * fx - cx * g, oy = h * fy - cy * g, plan = u0 < 0.5 ? A : B;
      for (const q of cases) {
        const X = ox + q.i * g, Y = oy + q.j * g;
        if (X < -g || X > w || Y < -g || Y > h) continue;
        const d = Math.hypot(X - mx, Y - my); if (d < 74) q.f = Math.max(q.f, 1 - d / 74); q.f *= 0.93;
        const onde = Math.max(0, Math.sin(q.j * 0.16 + q.i * 0.05 + t * 0.0014)) ** 6, z = g * Math.min(1, 0.6 + onde * 0.2 + q.f * 0.4);
        x.fillStyle = q.f > 0.35 && q.n > 0.8 ? "#C81127" : q.t === 2 || (q.f > 0.3 && q.n < 0.4) ? "#F6CD12" : q.t === 1 ? (onde > 0.4 ? "#5FEBBD" : "#17C495") : onde > 0.4 ? "#fff" : "#B9F0DD";
        if (q.f > 0.2 && q.n > 0.55 && q.n < 0.68) x.fillRect(X + g * 0.36, Y, g * 0.28, g); else x.fillRect(X + (g - z) / 2, Y + (g - z) / 2, z, z);
      }
      const o = V[0];
      V.slice(1).forEach((v, n) => {
        for (let s = 0; s < 9; s++) { const u = ((t / 3600 + n * 0.23) % 1.3) - s * 0.022; if (u < 0 || u > 1) continue; const px = o.x + (v.x - o.x) * u - Math.sin(u * Math.PI) * (7 + n * 3) * (n % 2 ? -1 : 1), py = o.y + (v.y - o.y) * u, z = g * (1.5 - s * 0.13); x.fillStyle = s ? "#F6CD12" : "#fff"; x.fillRect(ox + Math.round(px) * g + (g - z) / 2, oy + Math.round(py) * g + (g - z) / 2, z, z); }
      });
      const taille = Math.max(12, Math.min(15, g0 * 2.6)); x.font = `500 ${taille}px ${getComputedStyle(c).fontFamily}`; x.textBaseline = "middle";
      V.forEach((v, n) => {
        const X = ox + v.x * g, Y = oy + v.y * g, p = Math.min(14, g * (1.7 + 0.5 * Math.sin(t / 400 + n)));
        const nomme = v.n === "Yaoundé" || v.n === "Paris" || z0 > 2; x.fillStyle = "#C81127"; x.fillRect(X - p / 2 - 1, Y - p / 2 - 1, p + 2, p + 2); x.fillStyle = "#fff"; x.fillRect(X - p / 4, Y - p / 4, p / 2, p / 2);
        if (!nomme) return;
        const l = x.measureText(v.n).width + 12, H = taille + 7, bx = v.s > 0 ? X + g * 1.6 : X - g * 1.6 - l; x.fillStyle = "#fff"; x.beginPath(); x.roundRect(bx, Y + v.d * H - H / 2, l, H, 5); x.fill(); x.fillStyle = "#004434"; x.fillText(v.n, bx + 6, Y + v.d * H + 1);
      });
      if (plan[3]) {
        x.globalAlpha = Math.abs(u0 - 0.5) * 2;
        x.font = `700 20px ${getComputedStyle(c).fontFamily}`;
        const l = x.measureText(plan[3]).width + 24, bx = w - l - 14, by = h - 48;
        x.fillStyle = "#F6CD12"; x.beginPath(); x.roundRect(bx, by, l, 34, 9); x.fill(); x.fillStyle = "#1E1900"; x.fillText(plan[3], bx + 12, by + 18);
        x.globalAlpha = 1;
      }
    };
  });
  return <canvas ref={ref} className="crt" role="img" aria-label="Carte de l’Afrique et de l’Europe : le Cameroun relié à Paris, Lyon, Rouen et Berlin" />;
}
