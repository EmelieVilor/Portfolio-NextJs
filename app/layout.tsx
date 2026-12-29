import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import { Cherry_Bomb_One } from 'next/font/google';
import { Fascinate } from 'next/font/google';
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ProjectProvider } from "@/hooks/ProjectContext";
import { Londrina_Solid } from 'next/font/google';

import { config } from '@fortawesome/fontawesome-svg-core'
import '@fortawesome/fontawesome-svg-core/styles.css'
config.autoAddCss = false

const fascinate = Londrina_Solid({
  weight: "900",
  variable: "--font-fascinate",
  subsets: ['latin'],
});

const IBMmono = IBM_Plex_Mono({
  weight: ["400", "500", "700"],
  variable: "--font-ibm-mono",
  subsets: ["latin"],
});

const cherryBomb = Cherry_Bomb_One({
  weight: "400",
  variable: "--font-cherry-bomb",
  subsets: ['latin'],
});

// const fascinate = Fascinate({
//   weight: "400",
//   variable: "--font-fascinate",
//   subsets: ['latin'],
// });

export const metadata: Metadata = {
  title: "Emelie Vilör | Web Developer & UX Designer",
  description: "Portfolio for design and development projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${IBMmono.variable} ${cherryBomb.variable} ${fascinate.variable} h-full antialiased`}>
      <body className="bg-dark min-h-full pattern">
        <Navbar />
        <ProjectProvider>
          <main>{children}</main>
        </ProjectProvider>
        <Footer />
      </body>
    </html>
  );
}
