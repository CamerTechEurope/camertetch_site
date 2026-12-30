import type { Metadata } from "next";
import Apports from "@/components/home/Apports";
import Banniere from "@/components/home/Banniere";
import Logos from "@/components/home/Logos";
import { PARTNER_EMAIL } from "@/lib/home";

export const metadata: Metadata = {
  title: "Partenaires | Camer’Tech Europe",
  description: "Recruter, poser un défi, exposer à Connect, transmettre une expertise : construisez un partenariat avec Camer’Tech Europe.",
};

export default function Page() {
  return (
    <div className="hx">
      <Banniere motif="tissage" titre="Vous avez des défis. Nous avons des talents." texte="En 2027 : CamerTech Connect et le Challenge."
        actions={<><a className="b b-y" href="#apports">Devenir partenaire</a><a className="b b-o" href={`mailto:${PARTNER_EMAIL}?subject=${encodeURIComponent("Dossier de partenariat")}`}>Le dossier</a></>}>
        <dl className="fi"><div><dt>membres</dt><dd>2 500+</dd></div><div><dt>participants cumulés</dt><dd>1 700+</dd></div><div><dt>masterclass en 2026</dt><dd>16</dd></div></dl>
      </Banniere>
      <section className="wrap" id="apports" aria-labelledby="ap-t">
        <h2 id="ap-t">Qu’aimeriez-vous faire avec nous ?</h2>
        <Apports />
      </section>
      <Logos titre="Ils nous accompagnent" />
    </div>
  );
}
