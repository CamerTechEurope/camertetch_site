/** Données structurées pour Google (schema.org). */
export default function Donnees({ d }: { d: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...d }).replace(/</g, "\\u003c") }} />;
}
