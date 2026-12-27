import type { Metadata, Viewport } from "next";
import { Cinzel, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { ConsentProvider } from "@/components/consent/ConsentProvider";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { TopStrip } from "@/components/layout/TopStrip";
import { icons } from "@/data/seo";
import { site } from "@/data/site";
import "./globals.css";

// Downloaded when the site is built and served from our own domain.
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel-face" });
const playfair = Playfair_Display({ subsets: ["latin"], style: "italic", variable: "--font-playfair-face" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta-face" });

export const metadata: Metadata = { metadataBase: new URL(site.url), icons };
export const viewport: Viewport = { themeColor: site.themeColor };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang={site.language}
      data-scroll-behavior="smooth"
      className={`${cinzel.variable} ${playfair.variable} ${jakarta.variable}`}
    >
      <body className="antialiased selection:bg-gold selection:text-obsidian">
        <SkipLink />
        <ConsentProvider>
          <TopStrip />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          <FloatingActions />
        </ConsentProvider>
      </body>
    </html>
  );
}
