import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

/**
 * Ohne `host`.
 *
 * Die Zeile ist eine Yandex-Direktive, die dort ohne Schema erwartet wird;
 * Google kennt sie nicht. Sie stand direkt über dem Sitemap-Verweis und war
 * die einzige nicht standardkonforme Stelle im Auslieferungspfad, als die
 * Search Console drei Monate lang „Sitemap konnte nicht abgerufen werden"
 * meldete. Ein Beleg, dass sie die Ursache war, fehlt — genutzt hat sie uns
 * aber auch nichts, und die kanonische Form steht ohnehin in jedem
 * <link rel="canonical"> und in der Weiterleitung der Apex-Domain.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/admin"] }],
    sitemap: `${SITE}/sitemap.xml`,
  };
}
