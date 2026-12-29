import { FREIGABE } from "./ausruestung/freigabe";

/**
 * Wann eine redaktionelle Seite erschienen ist und wann sie zuletzt
 * inhaltlich geändert wurde.
 *
 * Bis hierher trug jede Ausrüstungsseite im Markup ein dateModified mit der
 * Renderzeit — bei stündlicher Revalidierung also ein Datum, das sich
 * stündlich bewegte, ohne dass sich ein Wort geändert hätte. Für eine
 * Suchmaschine ist das entweder wertlos oder ein Täuschungsversuch; beides
 * wollen wir nicht.
 *
 * Deshalb steht das Datum hier von Hand. Beim nächsten echten Eingriff an
 * einer Seite mitziehen — nicht, wenn sich nur Amazon-Preise oder -Bilder
 * ändern. Zeitgesteuerte Seiten erben ihr Erscheinungsdatum aus FREIGABE:
 * Vorher gab es für Suchmaschinen nichts zu sehen.
 *
 * Dieselben Daten speisen das lastmod der Sitemap (siehe lib/sitemap.ts).
 */
export const STAND: Record<string, string> = {
  "/ueber-uns": "2026-09-19T08:51:07+02:00",
  "/toilette-am-wanderparkplatz": "2026-09-19T09:00:23+02:00",
  "/wandern-ohne-auto": "2026-12-05T10:20:00+01:00",
  "/gehzeit-berechnen": "2026-12-28T02:10:00+01:00",
  "/rundwanderwege/bergstrasse": "2026-12-30T11:00:00+01:00",
  "/rundwanderwege/kassel-landkreis": "2026-12-30T11:00:00+01:00",
  "/rundwanderwege/rems-murr-kreis": "2026-12-30T11:00:00+01:00",
  "/ziele/burgen": "2026-12-27T16:30:00+01:00",
  "/ziele/wasserfaelle": "2026-12-27T16:30:00+01:00",
  "/ziele/hoehlen": "2026-12-27T16:30:00+01:00",
  "/ziele/aussichtstuerme": "2026-12-27T16:30:00+01:00",
  "/wanderparkplaetze": "2026-12-27T18:20:00+01:00",
  "/ziele/gipfel": "2026-12-27T16:30:00+01:00",
  "/ausruestung": "2026-10-03T12:00:00+02:00",
  "/ausruestung/wanderstoecke": "2026-09-19T18:11:37+02:00",
  "/ausruestung/wanderrucksack": "2026-09-19T18:11:37+02:00",
  "/ausruestung/huettenschlafsack": "2026-09-19T18:11:37+02:00",
  "/ausruestung/erste-hilfe-set": "2026-09-19T18:28:41+02:00",
  "/ausruestung/stirnlampe": "2026-09-19T18:28:41+02:00",
  "/ausruestung/gamaschen": "2026-09-19T18:40:28+02:00",
  "/ausruestung/groedel": "2026-12-27T15:10:00+01:00",
  "/ausruestung/schneeschuhe": "2026-12-27T17:30:00+01:00",
  "/ausruestung/sonnenbrille": "2026-12-27T20:15:00+01:00",
  "/ausruestung/isomatte": "2026-12-27T22:40:00+01:00",
  "/ausruestung/fernglas": "2026-12-28T00:30:00+01:00",
  "/ausruestung/trinkblase": "2026-09-19T18:57:52+02:00",
  "/ausruestung/wasserfilter": "2026-09-19T18:57:52+02:00",
  "/ausruestung/wandersocken": "2026-09-19T19:38:32+02:00",
  "/ausruestung/schuhe-impraegnieren": "2026-09-19T19:56:03+02:00",
  "/ausruestung/regenhose": "2026-09-19T21:05:48+02:00",
  "/ausruestung/regenjacke": "2026-09-19T21:46:45+02:00",
  "/ausruestung/wanderschuhe": "2026-12-27T15:40:00+01:00",
  "/ausruestung/huettentour": "2026-10-03T08:21:09+02:00",
  "/ausruestung/winterwandern": "2026-10-03T08:21:09+02:00",
};

/**
 * Erscheinungs- und Änderungsdatum für das Markup einer Seite.
 *
 * Erschienen ist eine zeitgesteuerte Seite zum Freigabezeitpunkt, alles
 * andere zu seinem Stand. Geändert wurde sie zum späteren der beiden Daten:
 * Wird eine Seite nach der Freigabe überarbeitet, rückt nur dieses Datum vor.
 */
export function stand(pfad: string): { veroeffentlicht?: string; geaendert?: string } {
  const frei = FREIGABE[pfad];
  const bearbeitet = STAND[pfad];
  if (!frei && !bearbeitet) return {};
  const veroeffentlicht = frei ?? bearbeitet;
  const geaendert =
    frei && bearbeitet && new Date(bearbeitet) > new Date(frei) ? bearbeitet : veroeffentlicht;
  return { veroeffentlicht, geaendert };
}

/** Der sichtbare Stand einer Seite: "Oktober 2026". */
export function standMonat(pfad: string): string {
  const { geaendert } = stand(pfad);
  return geaendert
    ? new Date(geaendert).toLocaleDateString("de-DE", { month: "long", year: "numeric" })
    : "";
}
