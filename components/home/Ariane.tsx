"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const PAGES: Record<string, [string, string?]> = {
  "/about": ["L’association"], "/mission": ["Notre mission", "/about"], "/evenements": ["Événements"], "/evenements/back-to-school": ["Back to School", "/evenements"],
  "/camertech-connect": ["CamerTech Connect", "/evenements"], "/camertech-connect/edition-1": ["Première édition", "/camertech-connect"], "/camertech-connect/edition-2": ["Deuxième édition", "/camertech-connect"],
  "/masterclass": ["Masterclass"], "/challenge": ["Challenge"], "/communaute": ["Communauté"], "/ambassadeurs": ["Ambassadeurs", "/communaute"], "/benevole": ["Devenir bénévole", "/communaute"],
  "/media": ["Médias"], "/partenaires": ["Partenaires"], "/mentions-legales": ["Mentions légales"], "/linkedin": ["LinkedIn", "/communaute"],
};

/** Où l’on est, et comment revenir. Absent de l’accueil. */
export default function Ariane() {
  const ici = usePathname(), router = useRouter();
  if (!PAGES[ici]) return null;
  const chemin: string[] = [];
  for (let p: string | undefined = ici; p; p = PAGES[p][1]) chemin.unshift(p);
  const parent = PAGES[ici][1] ?? "/";
  return (
    <div className="hx ariane" role="navigation" aria-label="Vous êtes ici">
      <button type="button" aria-label="Revenir à la page précédente" onClick={() => (window.history.length > 1 ? router.back() : router.push(parent))}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
      <ol>
        <li><Link href="/">Accueil</Link></li>
        {chemin.map((p) => <li key={p}>{p === ici ? <span aria-current="page">{PAGES[p][0]}</span> : <Link href={p}>{PAGES[p][0]}</Link>}</li>)}
      </ol>
    </div>
  );
}
