import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/app/components/layout/Navbar";
import Footer from "@/app/components/layout/Footer";
import CookieBanner from "@/app/components/layout/CookieBanner";
import BackToTop from "@/app/components/layout/BackToTop";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Oasis Flamme d'Espérance | ONG Cameroun",
  description: "L'Oasis Flamme d'Espérance (OFE) est une ONG basée à Douala, Cameroun, dédiée à l'éducation des enfants, l'aide aux familles vulnérables et le développement communautaire.",
  openGraph: {
    title: "Oasis Flamme d'Espérance",
    description: "Ensemble, allumez la flamme de l'espoir pour les enfants du Cameroun.",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oasis Flamme d'Espérance",
    description: "Ensemble, allumez la flamme de l'espoir pour les enfants du Cameroun.",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${plusJakarta.variable} ${inter.variable} font-body bg-white text-ofe-blue-deep antialiased flex flex-col min-h-screen`}>
        <Navbar />
        <main className="flex-grow pt-16 md:pt-20">
          {children}
        </main>
        <Footer />
        <CookieBanner />
        <BackToTop />
      </body>
    </html>
  );
}
