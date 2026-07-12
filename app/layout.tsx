import type { Metadata } from "next";
import { Fraunces, Inter, IBM_Plex_Mono } from "next/font/google";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://growthspaceco.com"),
  title: {
    default: "Growth Space Co | Internationally Accredited NLP & Hypnosis Training",
    template: "%s | Growth Space Co",
  },
  description:
    "Growth Space Co helps people unlock their potential for growth across emotional, relational and financial spaces through internationally accredited NLP & Hypnosis training, therapy sessions, and coaching. Based in Lahore, serving clients globally.",
  keywords: [
    "NLP training",
    "hypnosis therapy",
    "NLP certification",
    "clinical hypnosis",
    "life coaching",
    "therapy sessions",
    "emotional coaching",
    "financial mindset",
    "relational coaching",
    "growth coaching",
    "Lahore",
    "Pakistan",
    "ABNLP",
    "Areeha Rafique",
  ],
  authors: [{ name: "Growth Space Co" }],
  creator: "Growth Space Co",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://growthspaceco.com",
    siteName: "Growth Space Co",
    title: "Growth Space Co | Internationally Accredited NLP & Hypnosis Training",
    description:
      "Unlock your potential for growth across emotional, relational and financial spaces. ABNLP & ABH accredited training and coaching.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Growth Space Co",
    description:
      "Internationally accredited NLP & Hypnosis training and coaching. Unlock your potential for growth.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${inter.variable} ${plexMono.variable} antialiased`}
        style={{ fontFamily: "var(--font-inter)" }}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}