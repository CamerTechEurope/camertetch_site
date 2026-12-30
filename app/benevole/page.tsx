import type { Metadata } from "next";
import Image from "next/image";
import Badges from "@/components/home/Badges";
import Banniere from "@/components/home/Banniere";
import { Pix } from "@/components/home/marks";
import { BENEVOLE_URL, BENEVOLE_WA } from "@/lib/home";
import type { Icone } from "@/lib/pixels";

export const metadata: Metadata = {
  title: "Devenir bénévole | Camer’Tech Europe",
  description: "Rejoignez les bénévoles de Camer’Tech Europe : événements, communication, technique et partenariats.",
};

const MISSIONS: { i: Icone; t: string; x: string }[] = [
  { i: "calendrier", t: "Événements", x: "Préparer et faire vivre les rencontres." },
  { i: "micro", t: "Communication", x: "Visuels, vidéos, réseaux et directs." },
  { i: "message", t: "Communauté", x: "Accueillir et orienter les nouveaux." },
  { i: "valise", t: "Partenariats", x: "Aller vers les écoles et les entreprises." },
];

const BADGE = [{ nom: "Edgar Djeuga", role: "Bénévole", lieu: "Camer’Tech Europe", photo: "/images/portraits/edgar.jpg", numero: "BNV 2027 001", dos: "/brand/qr-benevole.svg" }];

export default function Page() {
  return (
    <div className="hx">
      <Banniere motif="tissage" titre="Devenez bénévole" badge={<Badges mode="cote" porteurs={BADGE} />}
        actions={<a className="b b-y" href={BENEVOLE_URL} target="_blank" rel="noreferrer">Remplir le formulaire</a>} />
      <section className="wrap" aria-labelledby="mi-t">
        <h2 id="mi-t">Où vous pouvez aider</h2>
        <div className="qt">{MISSIONS.map((m) => <div key={m.t}><Pix i={m.i} /><h3>{m.t}</h3><p>{m.x}</p></div>)}</div>
      </section>
      <section className="wrap" aria-labelledby="qr-t">
        <div className="end qr">
          <div><h2 id="qr-t">Bénévole pour Connect 2027</h2><p>Scannez le code pour ouvrir le formulaire. Une question ? Écrivez-nous.</p><a className="b b-d" href={BENEVOLE_WA} target="_blank" rel="noreferrer">Écrire sur WhatsApp</a></div>
          <Image src="/brand/qr-benevole.svg" alt="QR code du formulaire bénévole" width={200} height={200} unoptimized />
        </div>
      </section>
    </div>
  );
}
