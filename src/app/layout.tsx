import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import "./styles/site.css";
import Scene from "./Components/Scene/Scene";
import Navbar from "./Components/Navbar/Navbar";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });

export const metadata: Metadata = {
  title: "Aniket Suryavanshi | Full Stack Developer",
  description:
    "Portfolio of Aniket Suryavanshi - Full Stack Developer (Java Spring Boot, React, Generative AI) at IBM.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#06070c",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body className={`site dark ${inter.variable} ${space.variable}`}>
        <div className="site-root">
          <div className="ambient" aria-hidden="true">
            <div className="ambient__blob ambient__blob--a" />
            <div className="ambient__blob ambient__blob--b" />
            <div className="ambient__blob ambient__blob--c" />
            <div className="ambient__grid" />
            <div className="ambient__noise" />
          </div>
          <Scene /><div className="veil" aria-hidden="true" />
          <div className="loader" aria-hidden="true">
            <div className="loader__box">
              <div className="loader__ring" />
              <div className="loader__text">Compiling portfolio</div>
              <div className="loader__bar">
                <i />
              </div>
            </div>
          </div>
          <Navbar />
          {children}
        </div>
      </body>
    </html>
  );
}
