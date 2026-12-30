"use client";
import { Check } from "lucide-react";
import { useState } from "react";
import { APPORTS } from "@/lib/contenu";
import { PARTNER_EMAIL } from "@/lib/home";
import { Pix } from "./marks";

/** On coche ce qui intéresse, le message se prépare tout seul. */
export default function Apports() {
  const [c, set] = useState<string[]>([]);
  const corps = `Bonjour,\n\nNotre organisation souhaite échanger avec Camer’Tech Europe${c.length ? " sur les points suivants :\n" + c.map((x) => `- ${x}`).join("\n") : "."}\n\nOrganisation :\nNom et fonction :\nTéléphone :\n`;
  return (
    <>
      <div className="app" role="group" aria-label="Ce qui vous intéresse">
        {APPORTS.map((a) => {
          const on = c.includes(a.titre);
          return <button key={a.titre} type="button" aria-pressed={on} onClick={() => set(on ? c.filter((x) => x !== a.titre) : [...c, a.titre])}><Pix i={a.icone} /><strong>{a.titre}</strong><span>{a.texte}</span><i aria-hidden="true"><Check strokeWidth={3} /></i></button>;
        })}
      </div>
      <div className="app-f">
        <p aria-live="polite">{c.length ? `${c.length} ${c.length > 1 ? "sujets choisis" : "sujet choisi"}. Votre message est prêt.` : "Cochez ce qui vous intéresse, le message s’écrit tout seul."}</p>
        <a className="b b-d" href={`mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent("Partenariat avec Camer’Tech Europe")}&body=${encodeURIComponent(corps)}`}>Écrire à l’équipe partenariats</a>
      </div>
    </>
  );
}
