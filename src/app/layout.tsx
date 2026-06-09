import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "FreddyDev | AKOUTA Deo-Gratias — Développeur Web, Mobile & Blockchain",
  description:
    "Portfolio de FreddyDev — AKOUTA Deo-Gratias, développeur d'applications web, mobile et blockchain basé à Cotonou, Bénin.",
  keywords: [
    "développeur web",
    "développeur mobile",
    "blockchain",
    "Next.js",
    "React",
    "Cotonou",
    "Bénin",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${poppins.variable} scroll-smooth`}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
