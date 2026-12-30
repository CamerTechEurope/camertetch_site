"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CONNECT_DAY } from "@/lib/home";
import Compte, { jour } from "./Compte";
import { reduced } from "./hooks";

/** Les trois rendez-vous à venir. Chacun a son logo en bannière et une photo de groupe. */
const SUJETS = [
  { id: "connect", nom: "CamerTech Connect, deuxième édition", quand: "17 avril 2027, Paris", href: "/camertech-connect/edition-2", logo: "/brand/connect-2.svg", photo: "vie/connect-salle", pos: "50% 60%" },
  { id: "challenge", nom: "Challenge CamerTech, le hackathon", quand: "Mars 2027, 72 heures", href: "/challenge", logo: "/brand/challenge.png", photo: "connect/04", pos: "50% 40%" },
  { id: "masterclass", nom: "Les masterclass", quand: "Au moins une par mois, en ligne", href: "/masterclass", logo: "/brand/masterclass.jpg", photo: "vie/afterwork-groupe", pos: "50% 65%" },
];

/** La grande carte change toute seule ; elle s’arrête sous la souris ou au clavier. */
export default function Vitrine() {
  const [tour, setTour] = useState(0), [arret, setArret] = useState(false);
  useEffect(() => {
    if (arret || reduced()) return;
    const t = setInterval(() => setTour((n) => n + 1), 6000);
    return () => clearInterval(t);
  }, [arret]);
  const liste = SUJETS.filter((s) => s.id !== "connect" || jour(new Date()) <= jour(new Date(CONNECT_DAY)));
  return (
    <section className="wrap av" aria-labelledby="av-t" onPointerEnter={(e) => e.pointerType === "mouse" && setArret(true)} onPointerLeave={() => setArret(false)} onFocus={() => setArret(true)} onBlur={() => setArret(false)}>
      <h2 id="av-t">À venir</h2>
      <div className="av-g">
        {liste.map((s, i) => {
          const rang = (i - (tour % liste.length) + liste.length) % liste.length;
          return (
            <Link key={s.id} href={s.href} className={`av-c av-${s.id}`} data-rang={rang} style={{ order: rang }}>
              <span className="av-l"><Image src={s.logo} alt={s.nom} width={600} height={200} unoptimized /></span>
              <span className="av-p">
                <Image src={`/images/${s.photo}.jpg`} alt="" fill sizes="(max-width: 900px) 92vw, 800px" style={{ objectPosition: s.pos }} />
                <span className="av-q"><b>{s.quand}</b>{s.id === "connect" && <Compte />}</span>
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
