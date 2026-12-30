type Lien = { saveData?: boolean; effectiveType?: string };

/** Connexion faible, mode économie de données ou petit appareil : on évite tout ce qui est lourd et facultatif. */
export function leger() {
  const n = navigator as Navigator & { connection?: Lien; deviceMemory?: number }, c = n.connection;
  return !!c?.saveData || (!!c?.effectiveType && c.effectiveType !== "4g") || (n.deviceMemory ?? 8) <= 2;
}

/** Attend que l’essentiel soit affiché avant de lancer le reste. Renvoie de quoi annuler. */
export function apres(fn: () => void) {
  let annule = false;
  const go = () => { const f = () => { if (!annule) fn(); }; if ("requestIdleCallback" in window) requestIdleCallback(f, { timeout: 2500 }); else setTimeout(f, 250); };
  if (document.readyState === "complete") go(); else window.addEventListener("load", go, { once: true });
  return () => { annule = true; window.removeEventListener("load", go); };
}

/** Vrai si l’appareil a une puce graphique : sans elle, la 3D bloquerait la page. */
export function puceGraphique() {
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  const e = gl.getExtension("WEBGL_debug_renderer_info"), nom = String(gl.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|software|basic render/i.test(nom);
}
