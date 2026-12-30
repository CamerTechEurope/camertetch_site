/**
 * Accueil, « À venir » : trois rendez-vous, dans l’ordre d’importance, qui passent à tour de rôle.
 * Uniquement des photos de groupe. `jusqua` retire un sujet tout seul après cette date.
 */
import { CONNECT_DAY } from "./home";

export type Photo = { src: string; pos?: string };
export type Carte = { ton: "g" | "y" | "r" | "m" | "d"; gros?: string; texte: string; compte?: boolean; pixels?: string };
export type Sujet = { nom: string; logo: string; sombre?: boolean; titre: string; ligne: string; lien: string; href: string; jusqua?: string; photos: [Photo, Photo, Photo]; cartes: [Carte, Carte] };

export const VITRINE: Sujet[] = [
  {
    nom: "CamerTech Connect, deuxième édition", logo: "/brand/connect-2.svg", titre: "On se retrouve le 17 avril à Paris.", ligne: "CamerTech Connect, deuxième édition, à la Maison de la Chimie.", lien: "Réserver mon billet", href: "/camertech-connect/edition-2#billetterie", jusqua: CONNECT_DAY,
    photos: [{ src: "vie/connect-salle", pos: "70% 60%" }, { src: "connect/04", pos: "42% 50%" }, { src: "connect/02" }],
    cartes: [{ ton: "y", gros: "17 avril", texte: "2027", compte: true }, { ton: "r", gros: "300+", texte: "à la première édition" }],
  },
  {
    nom: "Challenge CamerTech", logo: "/brand/challenge.png", sombre: true, titre: "72 heures pour inventer sous contrainte.", ligne: "Le Challenge CamerTech, notre hackathon filmé. En mars 2027.", lien: "Découvrir le Challenge", href: "/challenge",
    photos: [{ src: "faces/groupe-1", pos: "50% 40%" }, { src: "faces/groupe-2", pos: "50% 40%" }, { src: "faces/public-1" }],
    cartes: [{ ton: "r", pixels: "72H", texte: "de création" }, { ton: "y", gros: "Mars", texte: "2027" }],
  },
  {
    nom: "Les masterclass", logo: "/brand/masterclass.png", titre: "Un expert vous transmet son métier.", ligne: "Au moins une masterclass par mois, en ligne.", lien: "Voir la prochaine masterclass", href: "/masterclass",
    photos: [{ src: "vie/afterwork-groupe", pos: "50% 60%" }, { src: "vie/bts-groupe" }, { src: "faces/groupe-3", pos: "50% 40%" }],
    cartes: [{ ton: "g", gros: "1 / mois", texte: "au minimum" }, { ton: "y", gros: "16", texte: "en 2026" }],
  },
];
