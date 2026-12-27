import type { Metadata } from "next";
import Klickzaehler from "@/components/Klickzaehler";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { SITE, SITE_NAME } from "@/lib/site";
import Suche from "@/components/Suche";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  // Kein "%s | Marke"-Template: der Zusatz kostet 29 Zeichen, und Google
  // schneidet Titel bei rund 60 ab. Jede Seite trägt ihren Titel selbst.
  title: "Wanderparkplatz in meiner Nähe – Verzeichnis für Deutschland",
  description:
    "Finde Wanderparkplätze in deiner Nähe: Stellplätze, Gebühren, Untergrund und Zufahrt für Wanderparkplätze in ganz Deutschland.",
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: SITE_NAME,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${geist.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <header className="border-b border-line">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-4 sm:gap-4">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <span aria-hidden className="text-xl">🥾</span>
              <span>
                Wander<span className="text-accent">parkplatz</span>
              </span>
            </Link>
            <div className="hidden flex-1 justify-center px-4 sm:flex">
              <Suche />
            </div>
            <nav className="flex shrink-0 gap-3.5 text-sm text-muted sm:gap-5">
              <Link href="/suche" className="hover:text-foreground sm:hidden">
                Suche
              </Link>
              {/* Der Seitentyp, auf den das meiste Suchinteresse fällt, stand als
                  einziger ohne Verzeichnis in der Navigation. */}
              <Link href="/wanderparkplaetze" className="hover:text-foreground">
                Parkplätze
              </Link>
              <Link href="/regionen" className="hover:text-foreground">
                Regionen
              </Link>
              <Link href="/wanderwege" className="hidden hover:text-foreground sm:inline">
                Wanderwege
              </Link>
              <Link href="/ziele" className="hidden hover:text-foreground sm:inline">
                Ziele
              </Link>
              <Link href="/bundeslaender" className="hidden hover:text-foreground sm:inline">
                Bundesländer
              </Link>
            </nav>
          </div>
        </header>

        {/* min-w-0: body ist ein Flex-Container, und ein Flex-Element schrumpft
            sonst nicht unter die Breite seines breitesten Inhalts. Tabellen in
            scrollbaren Rahmen drückten dadurch die ganze Seite breiter, statt
            selbst zu scrollen — auf dem Handy zoomte der Browser heraus. */}
        <main className="min-w-0 flex-1">{children}</main>
        <Klickzaehler />

        {/* Beide cookielos — kein Einwilligungsbanner nötig, damit auch kein
            Layoutsprung, der die Web Vitals verschlechtert. */}
        <Analytics />
        <SpeedInsights />

        <footer className="mt-16 border-t border-line">
          <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-muted">
            <p>
              Standortdaten aus{" "}
              <a
                href="https://www.openstreetmap.org/copyright"
                className="underline hover:text-foreground"
                rel="noopener"
              >
                OpenStreetMap
              </a>
              , lizenziert unter ODbL. Angaben zu Gebühren, Kapazität und Zufahrt können
              veralten — bitte vor Ort prüfen.
            </p>
            <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
              <Link href="/wandern-ohne-auto" className="hover:text-foreground">
                Wandern ohne Auto
              </Link>
              <Link href="/toilette-am-wanderparkplatz" className="hover:text-foreground">
                Toiletten
              </Link>
              <Link href="/ausruestung" className="hover:text-foreground">
                Ausrüstung
              </Link>
              <Link href="/ueber-uns" className="hover:text-foreground">Über uns</Link>
              <Link href="/impressum" className="hover:text-foreground">Impressum</Link>
              <Link href="/datenschutz" className="hover:text-foreground">Datenschutz</Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
