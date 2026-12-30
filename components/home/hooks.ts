"use client";
import { useEffect, type RefObject } from "react";

export const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Boucle d'animation qui s'arrête hors écran, onglet masqué, ou si l'utilisateur limite les animations. */
export function useFrame(ref: RefObject<HTMLElement | null>, setup: () => ((t: number, dt: number) => void) | void, deps: unknown[] = []) {
  useEffect(() => {
    const el = ref.current;
    const frame = el && setup();
    if (!el || !frame) return;
    const still = reduced();
    let raf = 0, last = 0, seen = false;
    const loop = (now: number) => {
      const dt = Math.min(now - last, 60);
      last = now;
      frame(now, dt);
      raf = requestAnimationFrame(loop);
    };
    const sync = () => {
      cancelAnimationFrame(raf);
      if (still) return;
      if (seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); }
    };
    // Animations limitées : une image fixe, redessinée quand la taille ou les polices changent.
    const fixe = () => requestAnimationFrame(() => { frame(4000, 0); frame(4000, 0); });
    const ro = still ? new ResizeObserver(fixe) : null;
    ro?.observe(el);
    if (still) document.fonts?.ready.then(fixe);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { rootMargin: "80px" });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro?.disconnect(); document.removeEventListener("visibilitychange", sync); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Glisser horizontal avec inertie. Le défilement vertical reste disponible au doigt. */
export function useDrag(ref: RefObject<HTMLElement | null>, onMove: (dx: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let x = 0, on = false;
    const down = (e: PointerEvent) => { on = true; x = e.clientX; el.dataset.drag = "1"; };
    const move = (e: PointerEvent) => { if (on) { onMove(e.clientX - x); x = e.clientX; } };
    const up = () => { on = false; delete el.dataset.drag; };
    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => { el.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

/** Bruit stable : même valeur pour une même case. */
export const noise = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };

export function fit(c: HTMLCanvasElement, max = 1.5) {
  const w = c.clientWidth, h = c.clientHeight, d = Math.min(window.devicePixelRatio || 1, max);
  c.width = Math.round(w * d); c.height = Math.round(h * d);
  const x = c.getContext("2d")!;
  x.setTransform(d, 0, 0, d, 0, 0);
  return { x, w, h, d };
}
