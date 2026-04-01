import type { Metadata } from "next";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "InteligenciaSevilla.com",
  description:
    "Consultora especializada en inteligencia artificial, desarrollo, marketing y consultoría estratégica.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <div className="site-grid" />
        <div className="site-noise" />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
