import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Building2, FileText, Globe, Mail, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Mentions légales — CAMERTECH EUROPE",
  description:
    "Mentions légales de CAMERTECH EUROPE, association à but non lucratif (Loi 1901), RNA W771023572, siège social à Chelles (77500).",
};

export default function MentionsLegalesPage() {
  return (
    <div style={{ paddingTop: "5.5rem" }}>
      <div className="ct" style={{ padding: "1.25rem 2rem 0" }}>
        <Link
          href="/"
          className="btn btn-o"
          style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, padding: "0.45rem 0.9rem" }}
        >
          <ArrowLeft size={15} /> Retour à l&apos;accueil
        </Link>
      </div>

      <section style={{ padding: "2.5rem 2rem 5rem" }}>
        <div className="ct" style={{ maxWidth: 920 }}>
          <div style={{ marginBottom: "2.5rem" }}>
            <div className="label">Informations légales</div>
            <h1 style={{ fontSize: "clamp(2rem, 4vw, 3.2rem)", fontWeight: 800, lineHeight: 1.15, marginBottom: "1rem" }}>
              Mentions <span className="g">légales</span>
            </h1>
            <p className="desc" style={{ fontSize: 16, lineHeight: 1.7, color: "var(--muted)" }}>
              Conformément aux dispositions de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l&apos;économie numérique (LCEN), voici les informations légales relatives à l&apos;éditeur et à l&apos;hébergement du site de CAMERTECH EUROPE.
            </p>
          </div>

          <div style={{ display: "grid", gap: "1.5rem" }}>
            <article className="card" style={{ padding: "1.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem" }}>
                <Building2 size={20} style={{ color: "var(--green)" }} />
                <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--text)" }}>1. Éditeur du site</h2>
              </div>
              <dl style={{ display: "grid", gap: "0.65rem", fontSize: 14.5, color: "var(--muted)", lineHeight: 1.65 }}>
                <div>
                  <strong style={{ color: "var(--text)" }}>Dénomination officielle :</strong> CAMERTECH EUROPE
                </div>
                <div>
                  <strong style={{ color: "var(--text)" }}>Statut juridique :</strong> Association déclarée à but non lucratif (Loi du 1er juillet 1901)
                </div>
                <div>
                  <strong style={{ color: "var(--text)" }}>Numéro RNA :</strong> W771023572
                </div>
                <div>
                  <strong style={{ color: "var(--text)" }}>Siège social :</strong> 77500 Chelles, France
                </div>
                <div>
                  <strong style={{ color: "var(--text)" }}>Direction de la publication :</strong> Le Bureau de l&apos;association CAMERTECH EUROPE
                </div>
              </dl>
            </article>

            <article className="card" style={{ padding: "1.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem" }}>
                <FileText size={20} style={{ color: "var(--yellow)" }} />
                <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--text)" }}>2. Publication officielle (JOAFE)</h2>
              </div>
              <p style={{ fontSize: 14.5, color: "var(--muted)", lineHeight: 1.7 }}>
                Association déclarée à la sous-préfecture de Meaux et publiée au Journal Officiel des Associations et Fondations d&apos;Entreprise (JOAFE) :
                <br />
                <strong style={{ color: "var(--text)" }}>Annonce n° 2139 du 22/09/2026</strong> — RNA <strong style={{ color: "var(--text)" }}>W771023572</strong>.
              </p>
            </article>

            <article className="card" style={{ padding: "1.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem" }}>
                <Mail size={20} style={{ color: "var(--green)" }} />
                <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--text)" }}>3. Contacts officiels</h2>
              </div>
              <ul style={{ display: "grid", gap: "0.6rem", fontSize: 14.5, color: "var(--muted)", listStyle: "none", padding: 0, margin: 0 }}>
                <li>
                  <strong style={{ color: "var(--text)" }}>Contact général :</strong>{" "}
                  <a href="mailto:contact@camertecheurope.org" style={{ color: "var(--green)", textDecoration: "underline" }}>
                    contact@camertecheurope.org
                  </a>
                </li>
                <li>
                  <strong style={{ color: "var(--text)" }}>Partenariats :</strong>{" "}
                  <a href="mailto:partenariats@camertecheurope.org" style={{ color: "var(--green)", textDecoration: "underline" }}>
                    partenariats@camertecheurope.org
                  </a>
                </li>
                <li>
                  <strong style={{ color: "var(--text)" }}>Événements :</strong>{" "}
                  <a href="mailto:evenements.camertecheurope@camertecheurope.org" style={{ color: "var(--green)", textDecoration: "underline" }}>
                    evenements.camertecheurope@camertecheurope.org
                  </a>
                </li>
              </ul>
            </article>

            <article className="card" style={{ padding: "1.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem" }}>
                <Globe size={20} style={{ color: "var(--red)" }} />
                <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--text)" }}>4. Hébergement</h2>
              </div>
              <p style={{ fontSize: 14.5, color: "var(--muted)", lineHeight: 1.7 }}>
                Ce site est hébergé sur l&apos;infrastructure <strong style={{ color: "var(--text)" }}>Cloudflare</strong> (Cloudflare, Inc. — 101 Townsend St, San Francisco, CA 94107, États-Unis).
              </p>
            </article>

            <article className="card" style={{ padding: "1.75rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "1rem" }}>
                <ShieldCheck size={20} style={{ color: "var(--green)" }} />
                <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--text)" }}>5. Propriété intellectuelle &amp; Données personnelles</h2>
              </div>
              <p style={{ fontSize: 14.5, color: "var(--muted)", lineHeight: 1.7, marginBottom: "0.75rem" }}>
                L&apos;ensemble des contenus présents sur ce site (textes, visuels, logos, supports) est la propriété de CAMERTECH EUROPE ou fait l&apos;objet d&apos;une autorisation d&apos;utilisation. Toute reproduction ou représentation sans autorisation préalable est interdite.
              </p>
              <p style={{ fontSize: 14.5, color: "var(--muted)", lineHeight: 1.7 }}>
                Les informations éventuellement recueillies via nos formulaires ou échanges par e-mail sont utilisées uniquement dans le cadre des activités associatives de CAMERTECH EUROPE. Conformément au RGPD, vous pouvez demander l&apos;accès, la rectification ou la suppression de vos données en écrivant à{" "}
                <a href="mailto:contact@camertecheurope.org" style={{ color: "var(--green)", textDecoration: "underline" }}>
                  contact@camertecheurope.org
                </a>.
              </p>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
