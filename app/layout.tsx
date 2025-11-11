import type { Metadata } from "next";
import { Orbitron } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar/NavBar";
import Footer from "@/components/footer/Footer";

const orbitronSans = Orbitron({
  variable: "--font-orbitron-sans",
  subsets: ["latin"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "DuoCom — Full-Stack Development & UI/UX Design",
  description:
    "DuoCom is a full-stack development and UI/UX design agency based in Estonia. We build fast, scalable, and beautiful web experiences for startups and SMEs across Northern Europe.",
  other: {
    "apple-mobile-web-app-title": "DuoCom",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // ⬇️ Lülitame kogu saidi dark-teemasse (kasutab .dark muutujad globals.css-is)
    <html lang="en" className="dark">
      <head>
        <meta name="apple-mobile-web-app-title" content="DuoCom" />
      </head>
      {/* NB! Footer peab olema body sees (õige HTML struktuur) */}
      <body className={`${orbitronSans.variable} ${inter.variable} antialiased`}>
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
