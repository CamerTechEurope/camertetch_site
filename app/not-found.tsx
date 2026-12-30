import Link from "next/link";
import Banniere from "@/components/home/Banniere";

export default function NotFound() {
  return (
    <div className="hx">
      <Banniere motif="binaire" className="ban-m" titre="Cette page s’est perdue en route." texte="Le lien est peut-être ancien. Repartez d’ici."
        actions={<><Link className="b b-y" href="/">Revenir à l’accueil</Link><Link className="b b-o" href="/evenements">Voir les événements</Link></>} />
    </div>
  );
}
