// app/layout.tsx
import type { Metadata } from "next";
import { Orbitron, Inter } from "next/font/google";
import "./globals.css";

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
    <html className="dark">
      <body className={`${orbitronSans.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
