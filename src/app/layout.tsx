import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Plantilla Full-Stack",
  description: "Sistema de autenticación profesional con Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${inter.className} bg-black text-white min-h-screen flex flex-col antialiased selection:bg-indigo-500/30`}
      >
        <Navbar />
        <main className="flex-1 flex flex-col relative">
          {/* Decorative background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-lg h-[400px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none -z-10" />
          {children}
        </main>
      </body>
    </html>
  );
}
