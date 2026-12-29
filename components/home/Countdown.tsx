"use client";
import { useSyncExternalStore } from "react";
import { CONNECT_DAY } from "@/lib/home";

const sub = (f: () => void) => { const i = setInterval(f, 60000); return () => clearInterval(i); };
const days = () => Math.ceil((new Date(CONNECT_DAY).getTime() - Date.now()) / 864e5);

/** Nombre de jours avant Connect. Rien ne s'affiche une fois la date passée. */
export default function Countdown() {
  const d = useSyncExternalStore(sub, days, () => null);
  if (d === null || d < 1) return null;
  return <p className="cx-j"><b>{d}</b> {d > 1 ? "jours" : "jour"} avant l&apos;ouverture</p>;
}
