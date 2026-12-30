"use client";
import { useSyncExternalStore } from "react";
import { CONNECT_DAY } from "@/lib/home";

/** Numéro du jour, à l’heure de Paris. */
export const jour = (d: Date) => Date.parse(new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris" }).format(d)) / 864e5;
const none = () => () => {};
const reste = () => jour(new Date(CONNECT_DAY)) - jour(new Date());

export default function Compte() {
  const n = useSyncExternalStore(none, reste, () => -1);
  if (n < 0) return null;
  return <span className="cpt">{n === 0 ? "C’est aujourd’hui" : n === 1 ? "C’est demain" : <>Dans <b>{n}</b> jours</>}</span>;
}
