"use client";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { apres } from "@/lib/reseau";

/**
 * Rassure quand le réseau est faible : barre et squelette pendant l’ouverture d’une page, message si cela dure,
 * bandeau hors connexion. Installe aussi la réserve locale qui garde les pages déjà vues.
 */
export default function Reseau() {
  const ici = usePathname();
  const [cible, setCible] = useState<{ de: string; lent: boolean } | null>(null), [coupe, setCoupe] = useState(false);
  const attend = cible?.de === ici;

  useEffect(() => {
    let a: ReturnType<typeof setTimeout>, b: ReturnType<typeof setTimeout>, c: ReturnType<typeof setTimeout>;
    const stop = () => { clearTimeout(a); clearTimeout(b); clearTimeout(c); setCible(null); };
    const clic = (e: MouseEvent) => {
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const l = (e.target as Element).closest?.("a");
      if (!l || l.target || l.hasAttribute("download") || l.origin !== location.origin || l.pathname === location.pathname || /\.\w+$/.test(l.pathname)) return;
      const de = location.pathname;
      stop();
      // Une page déjà prête s’ouvre avant ce délai : le squelette n’apparaît que s’il est utile.
      a = setTimeout(() => setCible({ de, lent: false }), 220);
      b = setTimeout(() => setCible({ de, lent: true }), 5000);
      c = setTimeout(stop, 25000);
    };
    const etat = () => setCoupe(!navigator.onLine);
    etat();
    document.addEventListener("click", clic);
    window.addEventListener("popstate", stop);
    window.addEventListener("online", etat);
    window.addEventListener("offline", etat);
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
    return () => { clearTimeout(a); clearTimeout(b); clearTimeout(c); document.removeEventListener("click", clic); window.removeEventListener("popstate", stop); window.removeEventListener("online", etat); window.removeEventListener("offline", etat); };
  }, [ici]);

  // Garde une copie de chaque page ouverte, une fois l’essentiel affiché.
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("caches" in window)) return;
    return apres(() => { caches.open("pages-1").then(async (c) => { if (!(await c.match(ici))) await c.add(ici); }).catch(() => {}); });
  }, [ici]);

  return (
    <div className="hx" aria-live="polite">
      {attend && (
        <div className="sq" role="status">
          <i className="sq-b" />
          <span className="sq-m">{cible.lent ? "Votre connexion est lente. La page arrive…" : "Ouverture de la page…"}</span>
          <i className="sq-h" /><i className="sq-t" /><i className="sq-l" />
          <div><i /><i /><i /></div>
        </div>
      )}
      {coupe && <p className="hl">Vous êtes hors connexion. Les pages déjà vues restent consultables.</p>}
    </div>
  );
}
