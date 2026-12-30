import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";
import "./home.css";
import "./pages.css";
import Trames from "@/components/home/Trames";
import Ariane from "@/components/home/Ariane";
import HomeNav from "@/components/home/HomeNav";
import HomeFooter from "@/components/home/HomeFooter";
import Reseau from "@/components/home/Reseau";
import { fiche, SITE } from "@/lib/seo";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  weight: ["400", "600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  weight: ["300", "400", "500"],
  display: "swap",
});

const TITRE = "Camer’Tech Europe, la communauté tech camerounaise et africaine en Europe";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  ...fiche("/", TITRE, "L’association des talents tech camerounais et africains en Europe : masterclass, débats en direct, CamerTech Connect et le Challenge."),
  // Chaque page donne sa propre adresse ; une page introuvable n’en a pas.
  alternates: undefined,
  icons: {
    icon: [
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-dark-32x32.png", sizes: "32x32", type: "image/png", media: "(prefers-color-scheme: dark)" },
      { url: "/favicon-light.png", media: "(prefers-color-scheme: light)" },
      { url: "/favicon-dark.png", media: "(prefers-color-scheme: dark)" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = { themeColor: "#00755D" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-theme="light">
      <body className={`${bricolage.variable} ${dmSans.variable}`}>
        <HomeNav />
        <main id="contenu"><Ariane />{children}</main>
        <HomeFooter />
        <Trames />
        <Reseau />
      </body>
    </html>
  );
}