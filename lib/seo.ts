import type { Metadata } from "next";

export const SITE = "https://camertecheurope.org";

/** Titre, description, adresse officielle et image de partage d’une page. */
export function fiche(chemin: string, title: string, description: string, image = "/og/camertech.jpg"): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  return {
    title, description, alternates: { canonical: chemin },
    openGraph: { title, description, url: chemin, siteName: "Camer’Tech Europe", locale: "fr_FR", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** Toutes les pages publiques, pour le plan du site. */
export const CHEMINS = ["/", "/about", "/evenements", "/evenements/back-to-school", "/camertech-connect", "/camertech-connect/edition-2", "/camertech-connect/edition-1", "/masterclass", "/challenge", "/communaute", "/ambassadeurs", "/benevole", "/media", "/partenaires", "/mentions-legales"];
