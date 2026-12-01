import type { Metadata } from "next";
import "./globals.css";
import "lenis/dist/lenis.css";
import Providers from "./providers";
import Header from "@/src/components/Header";
import Footer from "@/src/components/Footer";
import { CHURCH_INFO } from "@/src/lib/church-data";

export const metadata: Metadata = {
  title: {
    default: `${CHURCH_INFO.name} | Vijayawada`,
    template: `%s | ${CHURCH_INFO.name}`,
  },
  description:
    "Alive Forever Worship Center in Christurajupuram, Vijayawada, Andhra Pradesh. Worship services, featured worship video, location, and visitor contact.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Providers>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
