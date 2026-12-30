"use client";
import { useEffect, type RefObject } from "react";

export const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Frame = (t: number, dt: number) => void;

/** Boucle d'animation qui s'arrête hors écran, onglet masqué, ou si l'utilisateur limite les animations. */
export function useFrame(ref: RefObject<HTMLElement | null>, setup: (fin: AbortSignal) => Frame | void, deps: unknown[] = []) {
  useEffect(() => {
    const el = ref.current;
    const fin = new AbortController();
    const frame = el && setup(fin.signal);
    if (!el || !frame) return () => fin.abort();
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
    if (still) { observe(el, fixe, fin.signal); document.fonts?.ready.then(fixe); }
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { rootMargin: "60px" });
    io.observe(el);
    document.addEventListener("visibilitychange", sync, { signal: fin.signal });
    return () => { cancelAnimationFrame(raf); io.disconnect(); fin.abort(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/** Appelle `fn` à chaque changement de taille, jusqu'au démontage. */
export function observe(el: Element, fn: () => void, fin: AbortSignal) {
  const ro = new ResizeObserver(fn);
  ro.observe(el);
  fin.addEventListener("abort", () => ro.disconnect());
}

/** Glisser horizontal. Le défilement vertical reste disponible au doigt. `data-moved` évite un clic après un glissé. */
export function useDrag(ref: RefObject<HTMLElement | null>, onMove: (dx: number) => void) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fin = new AbortController(), o = { signal: fin.signal };
    let x = 0, on = false, total = 0;
    const up = () => { on = false; delete el.dataset.drag; };
    el.addEventListener("pointerdown", (e) => { on = true; x = e.clientX; total = 0; delete el.dataset.moved; }, o);
    window.addEventListener("pointermove", (e) => {
      if (!on) return;
      total += Math.abs(e.clientX - x);
      if (total > 6) { el.dataset.moved = "1"; el.dataset.drag = "1"; }
      onMove(e.clientX - x);
      x = e.clientX;
    }, o);
    window.addEventListener("pointerup", up, o);
    window.addEventListener("pointercancel", up, o);
    el.addEventListener("click", (e) => { if (el.dataset.moved) { e.preventDefault(); e.stopPropagation(); delete el.dataset.moved; } }, { capture: true, signal: fin.signal });
    return () => fin.abort();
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
