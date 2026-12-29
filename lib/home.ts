/** Contenu de l'accueil. Chiffres et dates : registre du projet, décembre 2026. */
export const JOIN_URL = "https://chat.whatsapp.com/JMfCwBhvTElKcznb1qyH6S?s=cl&p=i&ilr=4&iam=0";
export const PARTNER_EMAIL = "partenariats@camertecheurope.org";
export const CONTACT_EMAIL = "contact@camertecheurope.org";

export const NAV = [
  { href: "/about", label: "L'association" },
  { href: "/evenements", label: "Événements" },
  { href: "/communaute", label: "Communauté" },
  { href: "/media", label: "Médias" },
  { href: "/partenaires", label: "Partenaires" },
];

export const FIGURES = [
  { n: "2 500+", l: "personnes dans la communauté" },
  { n: "450+", l: "membres actifs" },
  { n: "1 700+", l: "participants cumulés" },
  { n: "300+", l: "participants à la première édition de Connect" },
];

/** Bandeau d'ouverture : intervenants et moments de la première édition de Connect. */
export const FACES = ["elong", "groupe-1", "etoundi", "intervenant", "nouyep", "public-1", "edson", "remise", "abanda", "groupe-2", "elanga", "salle-1"];

export const INTERVENANTS = [
  { img: "elong", name: "William Elong", role: "Entrepreneur" },
  { img: "etoundi", name: "Richard-Nadine Etoundi", role: "Directrice Talents" },
  { img: "nouyep", name: "Steve Nouyep", role: "Data et cybersécurité" },
  { img: "elanga", name: "Steve Elanga", role: "Lead Data Engineer" },
];

/** Le jour de CamerTech Connect 2. */
export const CONNECT_DAY = "2027-04-17T09:00:00+02:00";

export const ETAPES = [
  { tab: "Jour 1", title: "Le problème est-il réel ?", text: "Chaque équipe part à la recherche d'un vrai problème vécu en Afrique, enquête et apporte ses preuves au jury." },
  { tab: "Jour 2", title: "Le prototype tient-il ?", text: "Une première version doit fonctionner, même modeste. Le soir, elle est montrée au jury et aux entreprises partenaires." },
  { tab: "Jour 3", title: "Est-ce que ça se vend ?", text: "Les équipes cherchent leurs premiers acheteurs. Le soir, on connaît les finalistes." },
  { tab: "Finale", title: "Peut-on convaincre une salle ?", text: "Les finalistes défendent leur solution en direct, sur la scène de CamerTech Connect." },
];

export const RENDEZVOUS = [
  { tone: "g", pixels: ["16+"], title: "Masterclass", when: "En ligne, toute l'année", text: "Ingénieurs, entrepreneurs et dirigeants partagent leur métier.", href: "/evenements" },
  { tone: "y", pixels: ["TALK"], title: "Camer'Tech Talk", when: "Le dimanche, en direct sur TikTok", text: "Quatre invités, un sujet qui divise, et le public qui débat.", href: "/media" },
  { tone: "r", pixels: ["PARIS", "LYON"], title: "Back to School", when: "À la rentrée", text: "Une journée pour accueillir les nouveaux arrivants.", href: "/evenements/back-to-school" },
  { tone: "d", pixels: ["50+"], title: "Rencontres", when: "Dans les villes, avec nos ambassadeurs", text: "Des afterworks pour se connaître autrement qu'en ligne.", href: "/communaute" },
] as const;

export const PARTENAIRES = ["Pilink", "ESMES", "Charis Data Consulting", "Koala Agency", "CamWonders", "YMB Tech"];
