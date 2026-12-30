/** Contenu de l’accueil. Chiffres et dates : registre du projet, décembre 2026. */
export const JOIN_URL = "https://chat.whatsapp.com/JMfCwBhvTElKcznb1qyH6S?s=cl&p=i&ilr=4&iam=0";
export const PARTNER_EMAIL = "partenariats@camertecheurope.org";
export const CONTACT_EMAIL = "contact@camertecheurope.org";

export const EVENT_EMAIL = "evenements.camertecheurope@camertecheurope.org";
export const TIKTOK = "https://www.tiktok.com/@camertech_europe1";
/** À remplacer par le lien du formulaire bénévole dès que Lucien l’envoie. */
export const BENEVOLE_URL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Devenir bénévole")}`;

export const LINKEDIN = "https://www.linkedin.com/company/camertecheurope/";

export const NAV = [
  { href: "/about", label: "L’association" },
  { href: "/evenements", label: "Événements" },
  { href: "/masterclass", label: "Masterclass" },
  { href: "/challenge", label: "Challenge" },
  { href: "/communaute", label: "Communauté" },
  { href: "/media", label: "Médias" },
  { href: "/partenaires", label: "Partenaires" },
];

/** Phrases d’ouverture. La première revient une fois sur deux. */
export const ACCROCHES = [
  "La tech africaine rayonne depuis l’Europe.",
  "Un réseau qui vous ouvre des portes.",
  "Chaque mois, un expert vous transmet son métier.",
  "17 avril 2027 : on se retrouve à Paris.",
  "72 heures pour inventer sous contrainte.",
];

export const FIGURES = [
  { n: "2 500+", l: "membres dans la communauté" },
  { n: "1 700+", l: "participants cumulés" },
  { n: "300+", l: "au premier Connect" },
];

/** Bandeau d’ouverture : la communauté, ses intervenants et la première édition de Connect. */
export const FACES = ["faces/elong", "faces/groupe-1", "portraits/marie-ange", "faces/intervenant", "portraits/theophane", "faces/etoundi", "faces/public-1", "portraits/duplex", "faces/remise", "faces/edson", "portraits/yannick", "vie/afterwork-groupe", "faces/abanda", "portraits/brayan", "vie/connect-salle", "faces/elanga", "portraits/etincelle", "faces/yepmo", "vie/vivatech", "portraits/steve", "portraits/andre", "portraits/ismael", "faces/public-2", "portraits/jonathan"];

/** Le jour de CamerTech Connect 2. */
export const CONNECT_DAY = "2027-04-17T09:00:00+02:00";

export const ETAPES = [
  { tab: "Jour 1", title: "Comprendre le besoin", text: "Vous interrogez de vraies personnes et montrez vos résultats au jury." },
  { tab: "Jour 2", title: "Construire le prototype", text: "Une première version doit fonctionner, même simple." },
  { tab: "Jour 3", title: "Trouver des clients", text: "Vous cherchez vos premiers acheteurs. Le soir, les finalistes sont annoncés." },
  { tab: "Finale", title: "Convaincre le public", text: "En direct, sur la scène de CamerTech Connect." },
];

export const PLACES = [
  { tone: "g", icone: "cible", title: "Un défi", gain: "Repartez avec des solutions et des talents." },
  { tone: "y", icone: "lieu", title: "Un lieu", gain: "Votre espace vu à l’écran." },
  { tone: "m", icone: "ordi", title: "Du matériel", gain: "Une démonstration grandeur nature." },
  { tone: "r", icone: "coeur", title: "Une cause", gain: "Des talents qui repartent plus forts." },
] as const;

/** Billetterie de Connect 2 : remplacer par le lien du partenaire de billetterie dès qu’il est fourni. */
export const NJANGGO_URL = "https://njanggo.com";
export const BILLET_URL = `mailto:${EVENT_EMAIL}?subject=${encodeURIComponent("Réserver mon billet, CamerTech Connect 2027")}&body=${encodeURIComponent("Prénom et nom :\nNombre de places :\n")}`;
