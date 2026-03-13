import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL("https://itzinternational.com"),
  title: "ITZ International | Líderes en Transformación Digital y Desarrollo de Software",
  description: "Expertos en desarrollo de software, DevOps, Cloud Computing e Inteligencia Artificial. Impulsamos la competitividad de su empresa con soluciones tecnológicas premium.",
  keywords: ["desarrollo de software", "cloud", "servicios TI", "DevOps", "Data & AI", "transformación digital", "servicios gestionados", "República Dominicana"],
  authors: [{ name: "ITZ International" }],
  openGraph: {
    title: "ITZ International | Transformación Digital de Élite",
    description: "Convertimos desafíos tecnológicos en ventajas competitivas.",
    url: "https://itzinternational.com",
    siteName: "ITZ International",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
      },
    ],
    locale: "es_DO",
    type: "website",
  },
};

import WhatsAppButton from "@/components/WhatsAppButton";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} ${montserrat.variable} font-sans antialiased bg-brand-navy`}>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
