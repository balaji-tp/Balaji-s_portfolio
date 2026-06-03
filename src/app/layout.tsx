import type { Metadata } from "next";
import { Inter, JetBrains_Mono, League_Gothic } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const leagueGothic = League_Gothic({
  variable: "--font-league-gothic",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "BALAJI T P — Software Developer & ECE Engineer",
  description:
    "Portfolio of BALAJI T P — Aspiring Software Developer, Electronics & Communication Engineer, and Full-Stack Automation Architect.",
  keywords: [
    "Balaji T P",
    "Software Developer",
    "ECE Engineer",
    "Full-Stack Developer",
    "Portfolio",
  ],
  authors: [{ name: "BALAJI T P" }],
  openGraph: {
    title: "BALAJI T P — Software Developer & ECE Engineer",
    description:
      "Bridging hardware architecture with scalable software ecosystems.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "BALAJI T P — Portfolio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${leagueGothic.variable} antialiased`}
    >
      <body className="min-h-screen bg-bg font-sans text-text-primary">
        {children}
      </body>
    </html>
  );
}
