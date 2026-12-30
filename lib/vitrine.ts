/**
 * Vitrine de l’accueil : ce que l’on met en avant, dans l’ordre d’importance.
 * Les deux premiers sujets reviennent à chaque tour, les autres un tour sur trois.
 * `jusqua` retire un sujet tout seul après cette date.
 */
import type { Icone } from "./pixels";
import { CONNECT_DAY } from "./home";

export type Photo = { src: string; nom?: string; role?: string; pos?: string; entier?: boolean };
export type Carte = { ton: "g" | "y" | "r" | "m" | "d"; gros?: string; texte: string; icone?: Icone; compte?: boolean; pixels?: string };
export type Sujet = { onglet: string; titre: string; ligne: string; lien: string; href: string; jusqua?: string; photos: [Photo, Photo, Photo]; cartes: [Carte, Carte, Carte] };

export const VITRINE: Sujet[] = [
  {
    onglet: "Connect", titre: "On se retrouve le 17 avril à Paris.", ligne: "CamerTech Connect, deuxième édition, à la Maison de la Chimie.", lien: "Découvrir Connect", href: "/camertech-connect/edition-2", jusqua: CONNECT_DAY,
    photos: [{ src: "connect/04", nom: "Première édition", role: "Mars 2026", pos: "42% 50%" }, { src: "portraits/etoundi", nom: "Richard-Nadine Etoundi", role: "Invitée 2026" }, { src: "connect/06", pos: "50% 40%" }],
    cartes: [{ ton: "y", gros: "17 avril", texte: "2027", compte: true }, { ton: "g", icone: "micro", texte: "Conférences et exposants" }, { ton: "r", gros: "300+", texte: "participants à la première édition" }],
  },
  {
    onglet: "Hackathon", titre: "72 heures pour inventer sous contrainte.", ligne: "Le Challenge CamerTech, notre hackathon filmé. Saison 1.", lien: "Découvrir le Challenge", href: "/challenge",
    photos: [{ src: "../brand/challenge", entier: true }, { src: "faces/groupe-1", nom: "20 talents", role: "Saison 1" }, { src: "faces/public-1" }],
    cartes: [{ ton: "r", pixels: "72H", texte: "de création" }, { ton: "y", icone: "trophee", texte: "Finale en direct à Connect" }, { ton: "d", gros: "3", texte: "épreuves face au jury" }],
  },
  {
    onglet: "Masterclass", titre: "Un expert vous transmet son métier.", ligne: "En ligne, ouvertes à toute la communauté.", lien: "Voir les masterclass", href: "/masterclass",
    photos: [{ src: "portraits/marie-ange", nom: "Dr Marie-Ange Eyoum Tagne", role: "Product Executive" }, { src: "portraits/theophane", nom: "Théophane Kengni", role: "Customer Engineer" }, { src: "portraits/brayan", nom: "Brayan Yebga", role: "Cybersécurité" }],
    cartes: [{ ton: "g", icone: "micro", texte: "Un thème, vos questions" }, { ton: "y", gros: "16", texte: "masterclass en 2026" }, { ton: "m", icone: "valise", texte: "Carrière, data, cyber" }],
  },
  {
    onglet: "Talk", titre: "Le débat, chaque dimanche en direct.", ligne: "Camer’Tech Talk, sur TikTok. Un sujet qui divise, et vous.", lien: "Voir les débats", href: "/media",
    photos: [{ src: "vie/debat-ia", pos: "88% 50%" }, { src: "vie/nvidia", pos: "50% 72%" }, { src: "vie/debat-passeport", pos: "50% 20%" }],
    cartes: [{ ton: "r", icone: "direct", texte: "En direct sur TikTok" }, { ton: "m", icone: "message", texte: "Vous montez sur le live" }, { ton: "g", gros: "18+", texte: "lives et débats" }],
  },
  {
    onglet: "Communauté", titre: "Ici, quelqu’un connaît déjà votre chemin.", ligne: "Étudiants, ingénieurs et entrepreneurs, entre l’Europe et l’Afrique.", lien: "Voir les ambassadeurs", href: "/ambassadeurs",
    photos: [{ src: "portraits/yannick", nom: "Yannick Olinga", role: "Ambassadeur à Lyon" }, { src: "portraits/etincelle", nom: "Étincelle", role: "Ambassadeur à Rouen" }, { src: "faces/afterwork-2", nom: "Afterwork", role: "Juillet 2026" }],
    cartes: [{ ton: "g", gros: "2 500+", texte: "membres" }, { ton: "r", icone: "coeur", texte: "Plus de 20 bénévoles" }, { ton: "y", icone: "lieu", texte: "Des relais dans les villes" }],
  },
];
