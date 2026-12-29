"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Le nouvel habillage s'applique page par page, au fil de la refonte. */
const REFONTE = ["/", "/challenge"];

export default function Shell({ nav, footer, oldNav, oldFooter, children }: { nav: ReactNode; footer: ReactNode; oldNav: ReactNode; oldFooter: ReactNode; children: ReactNode }) {
  const neuf = REFONTE.includes(usePathname());
  return <>{neuf ? nav : oldNav}<main id="contenu">{children}</main>{neuf ? footer : oldFooter}</>;
}
