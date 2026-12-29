/** L'apostrophe du logo, tracé d'origine. */
export const Apostrophe = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 66 94" aria-hidden="true"><path d="M0 0H66V66L40 94H18L25 66H0Z" fill="#F6CD12" /></svg>
);

/** Symbole du logo : l'arche rouge et verte, l'apostrophe jaune. */
export const Arch = ({ className, light }: { className?: string; light?: boolean }) => (
  <svg className={className} viewBox="0 0 368 389" aria-hidden="true">
    <path d="M82 51C34 64 0 105 0 157V329H82Z" fill={light ? "#fff" : "#00755D"} />
    <path d="M82 0H277C327 0 368 41 368 91V389H211L264 329V147H82Z" fill="#C81127" />
    <path d="M82 329H149L132 389H82Z" fill="#F6CD12" />
  </svg>
);

