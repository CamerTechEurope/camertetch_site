/** Contenu des pages intérieures. Sources : affiches du Drive et registre du projet, décembre 2026. */
import type { Icone } from "./pixels";

export type Domaine = "Carrière" | "Data" | "Cyber et automatisation" | "Entreprendre";
export type Masterclass = { id: string; nom: string; role: string; theme: string; quand?: string; domaine: Domaine; r: number; pour: string };

/** De la plus récente à la plus ancienne. `r` : largeur de l’affiche rapportée à sa hauteur. */
export const MASTERCLASS: Masterclass[] = [
  { id: "marie-ange", nom: "Dr Marie-Ange Eyoum Tagne", role: "Product Executive, ex-Meta, Amazon et Intel", theme: "Du potentiel au leadership dans la Silicon Valley", quand: "18 décembre 2026", domaine: "Carrière", r: 0.822, pour: "Construire sa trajectoire et exercer une influence dans l’industrie technologique mondiale." },
  { id: "duplex", nom: "Duplex Eric Kamgang", role: "CEO et Chairman de Studely", theme: "De l’idée à l’impact", quand: "4 décembre 2026", domaine: "Entreprendre", r: 0.8227, pour: "Les coulisses d’une réussite entrepreneuriale." },
  { id: "andre", nom: "André Hot", role: "Fondateur de Campus Métiers, coach de carrière", theme: "Décrocher son stage, son alternance ou son premier CDI", quand: "28 novembre 2026", domaine: "Carrière", r: 0.822, pour: "Les codes du CV, de LinkedIn, des entretiens et du positionnement professionnel." },
  { id: "stephane", nom: "Stéphane Robert", role: "Principal DevSecOps Engineer", theme: "Intelligence artificielle et avenir du travail", quand: "23 octobre 2026", domaine: "Carrière", r: 1, pour: "Comment s’adapter et saisir les nouvelles opportunités." },
  { id: "theophane", nom: "Théophane Kengni Sokoudjou", role: "Customer Engineer chez Google et entrepreneur", theme: "Devenir le profil que les grandes entreprises veulent recruter", quand: "29 août 2026", domaine: "Carrière", r: 1, pour: "Les compétences, les codes et la méthode pour y arriver." },
  { id: "brayan", nom: "Brayan Yebga", role: "Formateur, architecte systèmes, réseaux et cybersécurité", theme: "S’initier à l’automatisation avec n8n", quand: "1er août 2026", domaine: "Cyber et automatisation", r: 1, pour: "Créer pas à pas un workflow qui publie automatiquement sur LinkedIn." },
  { id: "sidney", nom: "Sidney Hodieb", role: "Lead Data Engineer, expert cloud et data platform", theme: "Réussir sa carrière dans l’IT en France", quand: "30 mai 2026", domaine: "Data", r: 1, pour: "Une méthode, un témoignage et un retour d’expérience." },
  { id: "jonathan", nom: "Jonathan Chemla", role: "Business Manager chez Agate IT", theme: "Réussir ses entretiens", quand: "2 mai 2026", domaine: "Carrière", r: 1, pour: "Trois simulations d’entretien, des conseils pour se démarquer et le décryptage des attentes des ESN." },
  { id: "steve", nom: "Steve Nouyep", role: "Entrepreneur tech et formateur", theme: "La data au cœur de la cybersécurité", quand: "11 avril 2026", domaine: "Cyber et automatisation", r: 1, pour: "Comprendre, détecter et anticiper les menaces grâce aux données." },
  { id: "william", nom: "William Elong", role: "Entrepreneur, créateur du premier drone civil du Cameroun", theme: "Choisir sa spécialité, trouver des contrats, lever des fonds", quand: "28 février 2026", domaine: "Entreprendre", r: 0.863, pour: "Se lancer en freelance et monter un projet tech solide." },
  { id: "edson", nom: "Edson Kanou Tayoutsop", role: "Platform Engineer", theme: "Comprendre les pipelines de données", domaine: "Data", r: 0.75, pour: "Du chaos des données à leur valeur." },
];

export const VISAGES = [
  { id: "etoundi", nom: "Richard-Nadine Etoundi", role: "Invitée de Connect" },
  { id: "yannick", nom: "Yannick Olinga", role: "Ambassadeur à Lyon" },
  { id: "marie-ange", nom: "Marie-Ange Eyoum Tagne", role: "Masterclass" },
  { id: "elanga", nom: "Steve Elanga", role: "Invité de Connect" },
  { id: "theophane", nom: "Théophane Kengni", role: "Masterclass" },
  { id: "etincelle", nom: "Étincelle", role: "Ambassadeur à Rouen" },
  { id: "elong", nom: "William Elong", role: "Invité de Connect" },
  { id: "edson", nom: "Edson Kanou", role: "Masterclass" },
  { id: "abanda", nom: "Armand Claude Abanda", role: "Invité de Connect" },
  { id: "brayan", nom: "Brayan Yebga", role: "Masterclass" },
  { id: "steve", nom: "Steve Nouyep", role: "Masterclass" },
  { id: "ismael", nom: "Ismael Nzouetom", role: "Invité de Connect" },
  { id: "boris", nom: "Boris Yepmo", role: "Invité de Connect" },
  { id: "duplex", nom: "Duplex Kamgang", role: "Masterclass" },
];

/** Photos de groupe glissées entre les portraits du ruban. */
export const GROUPES = [
  { src: "connect/04", nom: "Première édition de Connect", role: "Paris, mars 2026", pos: "42% 50%" },
  { src: "vie/match", nom: "Match N’damba 2.0", role: "Mars 2026", pos: "52% 40%" },
  { src: "vie/afterwork-groupe", nom: "Afterwork", role: "Région parisienne", pos: "60% 60%" },
  { src: "vie/vivatech", nom: "VivaTech", role: "Paris", pos: "45% 50%" },
  { src: "connect/02", nom: "Remise des attestations", role: "Paris, mars 2026", pos: "48% 60%" },
];

export const INVITES = [
  { id: "abanda", nom: "Armand Claude Abanda", role: "Chaire UNESCO, IAI Cameroun" },
  { id: "etoundi", nom: "Richard-Nadine Etoundi", role: "Programmes talents, Groupe Orange" },
  { id: "elong", nom: "William Elong", role: "Entrepreneur, IA et cybersécurité" },
  { id: "elanga", nom: "Steve Elanga", role: "Cofondateur de Pilink" },
  { id: "boris", nom: "Boris Yepmo", role: "Cofondateur de Neno Bank" },
  { id: "ismael", nom: "Ismael Nzouetom", role: "Fondateur d’Aga City World" },
];

type Mois = { m: string; titre: string; texte: string; image?: string; icone: Icone; href?: string };
export const ANNEE: Mois[] = [
  { m: "Janvier", titre: "Les premiers débats", texte: "Se retrouver en ligne et débattre, sans filtre.", image: "vie/debat-passeport", icone: "message", href: "/media" },
  { m: "Février", titre: "Masterclass de William Elong", texte: "Choisir sa spécialité, trouver des contrats, lever des fonds.", image: "masterclass/william", icone: "micro", href: "/masterclass" },
  { m: "Mars", titre: "Première édition de Connect", texte: "Plus de 300 participants, à Paris et en ligne.", image: "connect/04", icone: "communaute", href: "/camertech-connect" },
  { m: "Avril", titre: "Masterclass de Steve Nouyep", texte: "La data au cœur de la cybersécurité.", image: "masterclass/steve", icone: "bouclier", href: "/masterclass" },
  { m: "Mai", titre: "Carrière et grand débat sur l’IA", texte: "L’IA va-t-elle remplacer votre métier ?", image: "vie/debat-ia", icone: "valise", href: "/media" },
  { m: "Juin", titre: "Cap sur VivaTech", texte: "La communauté au milieu des startups du monde entier.", image: "vie/vivatech", icone: "fusee" },
  { m: "Juillet", titre: "Afterwork Connect & Chill", texte: "Une fin d’après-midi pour se rencontrer, loin des écrans.", image: "vie/afterwork-juillet", icone: "verre" },
  { m: "Août", titre: "Deux masterclass dans l’été", texte: "L’automatisation avec Brayan Yebga, le recrutement avec Théophane Kengni Sokoudjou.", image: "masterclass/theophane", icone: "ordi", href: "/masterclass" },
  { m: "Septembre", titre: "Des ambassadeurs dans les villes", texte: "La communauté s’organise au plus près de ses membres.", image: "portraits/yannick", icone: "lieu", href: "/communaute" },
  { m: "Octobre", titre: "Back to School", texte: "Paris et Lyon accueillent les nouveaux arrivants le même jour.", image: "vie/bts-groupe", icone: "sac", href: "/evenements/back-to-school" },
  { m: "Novembre", titre: "Naissance de Camer’Tech Talk", texte: "Un débat en direct sur TikTok, chaque dimanche.", image: "vie/nvidia", icone: "direct", href: "/media" },
  { m: "Décembre", titre: "De Studely à la Silicon Valley", texte: "Duplex Kamgang, Dr Marie-Ange Eyoum Tagne, puis un arbre de Noël en famille.", image: "vie/noel", icone: "cadeau", href: "/masterclass" },
];

export const DEBATS = [
  { image: "vie/nvidia", titre: "Et si le géant de l’IA tombait ?", genre: "Camer’Tech Talk, épisode 1", w: 720, h: 900 },
  { image: "vie/debat-ia", titre: "L’IA va-t-elle remplacer votre métier ?", genre: "Débat ouvert", w: 1000, h: 563 },
  { image: "vie/debat-passeport", titre: "200 millions de FCFA ou passeport bordeaux ?", genre: "Débat ouvert", w: 720, h: 900 },
  { image: "vie/tips", titre: "Ton GitHub peut faire la différence", genre: "Tips du jour", w: 720, h: 900 },
  { image: "vie/afterwork", titre: "Connect & Chill", genre: "Afterwork", w: 636, h: 900 },
];

export const APPORTS: { titre: string; texte: string; icone: Icone }[] = [
  { titre: "Recruter des talents", texte: "Étudiants, ingénieurs, experts.", icone: "valise" },
  { titre: "Poser un défi", texte: "Un vrai problème, des équipes, vos critères.", icone: "cible" },
  { titre: "Exposer à Connect", texte: "Stand, prise de parole, présence.", icone: "cloche" },
  { titre: "Partager une expertise", texte: "Masterclass ou mentorat.", icone: "ampoule" },
  { titre: "Prêter un lieu", texte: "Rencontres, auditions, équipement.", icone: "ordi" },
  { titre: "Soutenir la cause", texte: "Doter un prix, aider une rencontre.", icone: "coeur" },
];

/** Logos : sites officiels de Pilink et d’ESMES, fichiers de Lucien, affiche de Connect 1 pour les autres. */
export const PARTENAIRES: { nom: string; logo: string; w: number; h: number; url?: string }[] = [
  { nom: "Pilink", logo: "pilink.svg", w: 200, h: 100, url: "https://pi-link.fr" },
  { nom: "ESMES", logo: "esmes.png", w: 360, h: 360, url: "https://esmes-lyon.com" },
  { nom: "Yankap", logo: "yankap.svg", w: 579, h: 167, url: "https://yankap.com" },
  { nom: "Shwîter", logo: "shwiter.svg", w: 749, h: 171, url: "https://shwiter.com" },
  { nom: "Kanora", logo: "kanora.svg", w: 1566, h: 580 },
  { nom: "Charis Data Consulting", logo: "charis.svg", w: 526, h: 314 },
  { nom: "Koala Agency", logo: "koala.svg", w: 1580, h: 650 },
  { nom: "CamWonders", logo: "camwonders.svg", w: 1917, h: 346, url: "https://www.camwonders.com" },
  { nom: "Njanggo", logo: "symbole.png", w: 640, h: 520, url: "https://njanggo.com" },
  { nom: "Odel Creativ", logo: "odel.svg", w: 979, h: 440, url: "https://patient-room-873296.framer.app/" },
];
