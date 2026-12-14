import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Izabela Estética | Tratamentos Estéticos no Rio de Janeiro",
  description:
    "Atendimento estético profissional no local para spas, hotéis, empresas e domicílio no Rio de Janeiro. Limpeza de pele, massagem relaxante, drenagem linfática e peeling facial.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.className} bg-white text-ink antialiased`}>
        {children}
      </body>
    </html>
  );
}