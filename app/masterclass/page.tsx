import type { Metadata } from "next";
import Masterclass from "@/components/home/Masterclass";
import { EVENT_EMAIL } from "@/lib/home";

export const metadata: Metadata = {
  title: "Masterclass en ligne | Camer’Tech Europe",
  description: "Carrière, data, cybersécurité, entrepreneuriat : retrouvez les masterclass de Camer’Tech Europe et leurs intervenants.",
};

export default function Page() {
  return (
    <div className="hx">
      <Masterclass />
      <section className="wrap" aria-labelledby="in-t">
        <div className="end">
          <h2 id="in-t">Vous voulez animer une masterclass ?</h2>
          <a className="b b-d" href={`mailto:${EVENT_EMAIL}?subject=${encodeURIComponent("Proposer une masterclass")}`}>Proposer un thème</a>
        </div>
      </section>
    </div>
  );
}
