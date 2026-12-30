import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import "./globals.css";
import "./home.css";
import "./pages.css";
import Trames from "@/components/home/Trames";
import Ariane from "@/components/home/Ariane";
import HomeNav from "@/components/home/HomeNav";
import HomeFooter from "@/components/home/HomeFooter";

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

export const metadata: Metadata = {
  title: "Camer’Tech Europe, la communauté tech camerounaise et africaine en Europe",
  description:
    "L’association des talents tech camerounais et africains en Europe : masterclass, débats en direct, CamerTech Connect et le Challenge.",
  keywords: [
    "diaspora tech camerounaise",
    "communauté tech africaine Europe",
    "tech cameroun France",
    "événements tech africains Paris",
    "networking tech camerounais",
    "développeurs camerounais Europe",
  ],
  openGraph: {
    title: "Camer'Tech Europe",
    description: "La communauté des talents tech camerounais en Europe.",
    url: "https://camertecheurope.org",
    siteName: "Camer'Tech Europe",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Camer'Tech Europe",
    description: "La communauté des talents tech camerounais en Europe.",
  },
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" data-theme="light">
      <body className={`${bricolage.variable} ${dmSans.variable}`}>
        <HomeNav />
        <main id="contenu"><Ariane />{children}</main>
        <HomeFooter />
        <Trames />
      </body>
    </html>
  );
}