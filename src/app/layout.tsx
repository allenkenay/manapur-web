
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CotizacionProvider } from "../components/CotizacionContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Manapur - Materiales de Construcción en Neltume",
  description: "Materiales de construcción de alta calidad en Neltume",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Importar componentes Client
  const Navbar = require("../components/Navbar").default;
  const Footer = require("../components/Footer").default;
  return (
    <html lang="es">
      <head>
        <link rel="shortcut icon" href="/assets/favicon.ico" type="image/x-icon" />
        <link rel="icon" href="/assets/favicon.ico" type="image/x-icon" />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <CotizacionProvider>
          {/* Navbar fijo */}
          <Navbar />
          {/* Contenido principal */}
          <div className="pt-16">
            {children}
          </div>
          {/* Footer */}
          <Footer />
        </CotizacionProvider>
      </body>
    </html>
  );
}
