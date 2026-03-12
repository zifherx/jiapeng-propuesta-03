import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: "JIAPENG — Motos y Cargueros para la Amazonía Peruana",
  description:
    "Distribuidor oficial de motos y cargueros JIAPENG en Perú. Cargueros, street, eléctricas y scooters. Financiamiento disponible. Desde 1875.",
  keywords:
    "motos, cargueros, selva, Loreto, Ucayali, Perú, JIAPENG, repuestos, financiamiento",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
