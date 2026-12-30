/** Contenu de l’accueil. Chiffres et dates : registre du projet, décembre 2026. */
export const JOIN_URL = "https://chat.whatsapp.com/JMfCwBhvTElKcznb1qyH6S?s=cl&p=i&ilr=4&iam=0";
export const PARTNER_EMAIL = "partenariats@camertecheurope.org";
export const CONTACT_EMAIL = "contact@camertecheurope.org";

export const EVENT_EMAIL = "evenements.camertecheurope@camertecheurope.org";
export const TIKTOK = "https://www.tiktok.com/@camertech_europe1";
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
export const FACES = ["faces/elong", "faces/groupe-1", "portraits/marie-ange", "faces/intervenant", "portraits/theophane", "faces/etoundi", "faces/public-1", "portraits/duplex", "faces/remise", "faces/edson", "portraits/yannick", "faces/groupe-2", "faces/abanda", "portraits/brayan", "faces/salle-1", "faces/elanga", "portraits/etincelle", "faces/yepmo", "faces/public-2", "portraits/steve", "portraits/andre", "portraits/ismael", "portraits/sidney", "portraits/jonathan"];

/** Le jour de CamerTech Connect 2. */
export const CONNECT_DAY = "2027-04-17T09:00:00+02:00";

export const ETAPES = [
  { tab: "Jour 1", title: "Le problème est-il réel ?", text: "Les équipes enquêtent sur le terrain, vérifient que le problème existe vraiment et apportent leurs preuves au jury." },
  { tab: "Jour 2", title: "Le prototype tient-il ?", text: "Une première version doit fonctionner, même modeste. Le soir, elle est montrée au jury et aux entreprises partenaires." },
  { tab: "Jour 3", title: "Est-ce que ça se vend ?", text: "Les équipes cherchent leurs premiers acheteurs. Le soir, on connaît les finalistes." },
  { tab: "Finale", title: "Peut-on convaincre une salle ?", text: "Les finalistes défendent leur solution en direct, sur la scène de CamerTech Connect." },
];

/**
 * Espace « À la une » de l’accueil. Pour annoncer quelque chose, ajouter une entrée en tête de liste :
 * la première encore valable est mise en grand, les deux suivantes à côté.
 * `jusqua` retire l’annonce toute seule après cette date.
 */
export type Annonce = { quand: string; titre: string; texte: string; href: string; lien: string; jusqua?: string; image?: string; alt?: string };
export const ANNONCES: Annonce[] = [
  { quand: "Samedi 17 avril 2027, Paris", titre: "CamerTech Connect revient", texte: "Conférences, exposants et finale du Challenge en direct, à la Maison de la Chimie.", href: "/camertech-connect", lien: "Découvrir Connect", jusqua: CONNECT_DAY, image: "/images/connect/public.jpg", alt: "Le public de la première édition de CamerTech Connect" },
  { quand: "Saison 1", titre: "Le Challenge se prépare", texte: "20 talents africains, 72 heures, de vrais défis d’entreprises.", href: "/challenge", lien: "Voir comment ça se passe" },
  { quand: "Chaque dimanche", titre: "Camer’Tech Talk en direct", texte: "Un sujet tech qui divise, quatre invités, et vous.", href: TIKTOK, lien: "Suivre sur TikTok" },
];

export const PLACES = [
  { tone: "g", title: "Vous avez un défi", text: "Entreprise ou startup : posez-le. Les équipes s’y attaquent, vous jugez leurs réponses.", gain: "Des solutions et des talents" },
  { tone: "y", title: "Vous avez un lieu", text: "Coworking, incubateur, résidence : accueillez les équipes pendant l’épreuve, ou les auditions.", gain: "Un lieu vu à l’écran" },
  { tone: "m", title: "Vous avez du matériel", text: "Caméras, ordinateurs, logiciels : équipez les équipes en situation réelle.", gain: "Une démonstration grandeur nature" },
  { tone: "r", title: "Vous avez une cause", text: "Fondation, école, institution : dotez un prix ou envoyez un mentor.", gain: "Des talents qui repartent plus forts" },
] as const;

export const PARTENAIRES = ["Pilink", "ESMES", "Charis Data Consulting", "Koala Agency", "CamWonders", "YMB Tech"];
