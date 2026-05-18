import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/NavBar";
import Footer from "@/components/Footer"; // Importation du nouveau Footer
import { LanguageProvider } from "@/context/LanguageContext"; // Importation du provider de langue

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Be Bright Bilingual Academy",
  description: "Official school website platform - Excellence in Bilingual Education",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr" // Passage en français pour Be Bright
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-white">
        {/* Enveloppement global de l'interface avec le LanguageProvider */}
        <LanguageProvider>
          {/* La Navbar est persistante en haut */}
          <Navbar />
          
          {/* L'utilisation de flex-grow sur le main permet de pousser 
              le footer vers le bas si le contenu est court.
          */}
          <main className="flex-grow pt-16">
            {children}
          </main>

          {/* Intégration du Footer en bas de page */}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}