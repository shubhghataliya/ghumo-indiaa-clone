import type { Metadata, Viewport } from "next";
import { DM_Sans, Libre_Baskerville, Rubik } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";

const rubik = Rubik({ variable: "--font-rubik", subsets: ["latin"], weight: ["400", "500", "600", "700"] });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const logoSerif = Libre_Baskerville({ variable: "--font-logo-serif", subsets: ["latin"], weight: ["700"] });

export const metadata: Metadata = {
  title: {
    default: "Ghumo Indiaa – Journey Your Dream Destination",
    template: "%s | Ghumo Indiaa",
  },
  description:
    "Ghumo Indiaa is a travel agency crafting affordable, unforgettable tour packages across Delhi, Agra, Rajasthan and beyond.",
};

export const viewport: Viewport = {
  themeColor: "#ff7b0d",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${rubik.variable} ${dmSans.variable} ${logoSerif.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only z-[100] rounded-md bg-brand px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
          <BackToTop />
        </SmoothScroll>
      </body>
    </html>
  );
}
