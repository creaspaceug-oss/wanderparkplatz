import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,

  images: {
    // Bilder liegen auf den Wikimedia-Servern; Next lädt sie einmal, rechnet
    // sie um und liefert sie danach aus dem eigenen Zwischenspeicher aus —
    // das schont die Wikimedia-Infrastruktur und ist für Besucher schneller.
    // Commons liefert Vorschaubilder über thumb.wikimedia.org, Originale in
    // Zielgröße dagegen über upload.wikimedia.org — beide kommen im Bestand vor.
    remotePatterns: [
      { protocol: "https", hostname: "thumb.wikimedia.org" },
      { protocol: "https", hostname: "upload.wikimedia.org" },
    ],
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2_592_000, // 30 Tage
  },

  async headers() {
    return [
      {
        source: "/:pfad*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          // geolocation=(self) ist Pflicht — sonst blockiert die Richtlinie die
          // Standortsuche, also genau die Kernfunktion der Startseite.
          {
            key: "Permissions-Policy",
            value: "geolocation=(self), camera=(), microphone=(), payment=(), usb=()",
          },
        ],
      },
      // Sitemaps: Vercel liefert sie als statische Dateien aus und hängt dabei
      // anhand der .xml-Endung ein Content-Disposition an — beim Index sogar
      // mit filename, und der Content-Type verliert sein charset. Lokal
      // passiert das nicht; es ist eine Eigenheit der Auslieferung.
      //
      // Die Search Console meldet seit dem 12.09.2026 "Sitemap konnte nicht
      // abgerufen werden", obwohl der Live-Test der URL-Prüfung die Datei
      // problemlos holt und alle neun Dateien gültig sind. Ein Beleg, dass es
      // an diesen Kopfzeilen liegt, fehlt — sie sind nur das Einzige, was in
      // der Auslieferung von der Norm abweicht. Hier stehen sie wieder so, wie
      // die Routen sie selbst setzen.
      {
        source: "/sitemap.xml",
        headers: [
          { key: "Content-Type", value: "application/xml; charset=utf-8" },
          { key: "Content-Disposition", value: "inline" },
        ],
      },
      {
        source: "/sitemaps/:datei",
        headers: [
          { key: "Content-Type", value: "application/xml; charset=utf-8" },
          { key: "Content-Disposition", value: "inline" },
        ],
      },
    ];
  },
};

export default nextConfig;
