/**
 * Rundwanderwege — Erkennung, Einteilung und die Kreise des Versuchs.
 *
 * ## Warum über den Namen und nicht über ein Merkmal
 *
 * OpenStreetMap kennt für geschlossene Routen das Merkmal `roundtrip=yes`.
 * Die Übernahme zieht es derzeit nicht mit: Aus Overpass kommen `name`,
 * `network`, `ref` und `distance`, mehr nicht. Bis das nachgeholt ist, bleibt
 * nur der Name.
 *
 * Das hat eine Folge, die auf der Seite auch so steht: Erfasst wird, was sich
 * Rundweg *nennt*. Eine tatsächlich geschlossene Route, die „Panoramaweg“
 * heißt, fehlt. Wie viele das sind, lässt sich ohne das Merkmal nicht sagen —
 * deshalb behauptet keine Seite, die Liste sei vollständig.
 *
 * ## Warum diese Wortliste
 *
 * Gezählt am 29.12.2026 über 7.441 Wege: „Rundweg“ 1.134, „Rundwanderweg“
 * 948, das Wort „Runde“ 62, dazu einstellige Zahlen für Rundwanderung,
 * Rundtour, Rundkurs und Rundgang. Zusammen 2.142.
 *
 * „Runde“ braucht die Wortgrenzen \m und \M, sonst trifft es mitten in
 * Wörtern wie „Grundeschlucht“ oder „Rundell“. Die übrigen Begriffe sind als
 * Wortbestandteil eindeutig genug („Panoramarundweg“ soll mitgezählt werden).
 */
export const RUNDWEG_SQL = `(
  t.name ~* '(rundweg|rundwanderweg|rundwanderung|rundtour|rundkurs|rundpfad)'
  OR t.name ~* '\\mrunde\\M'
)`;

/**
 * Die Kreise des Versuchs.
 *
 * Bewusst drei statt der 56 Kreise mit mindestens zehn Rundwegen. Offen ist
 * nicht, ob sich die Seiten bauen lassen, sondern ob Google von dieser Domain
 * noch Verzeichnisseiten in den Index nimmt — elf Ausrüstungsseiten aus dem
 * September stehen seit über drei Monaten draußen. Drei Seiten beantworten
 * das genauso gut wie sechsundfünfzig und kosten weniger, falls die Antwort
 * nein lautet.
 *
 * Ausgewählt nach Anzahl *und* Längenabdeckung, denn ohne Kilometer ist eine
 * Zeile kaum etwas wert. Miltenberg stand zunächst auf der Liste (81 Wege)
 * und ist wieder heruntergefallen: nur 18 davon haben eine Länge. Der
 * Rems-Murr-Kreis hat 65 von 66.
 */
export const VERSUCH: { slug: string; wege: number; mitLaenge: number }[] = [
  { slug: "bergstrasse", wege: 103, mitLaenge: 81 },
  { slug: "kassel-landkreis", wege: 78, mitLaenge: 65 },
  { slug: "rems-murr-kreis", wege: 66, mitLaenge: 65 },
];

export const istVersuchskreis = (slug: string) => VERSUCH.some((v) => v.slug === slug);

/**
 * Längenklassen.
 *
 * Die Grenzen folgen dem, was die Gehzeit daraus macht, nicht einer runden
 * Zahl: Bis 5 Kilometer bleibt man nach der Alpenvereinsformel in der Ebene
 * unter gut einer Stunde, ab 12 wird es ein halber Tag. Wege ohne Längenangabe
 * kommen in eine eigene Gruppe, statt stillschweigend zu verschwinden.
 */
export interface Klasse {
  k: string;
  titel: string;
  hinweis: string;
  von: number;
  bis: number | null;
}

export const KLASSEN: Klasse[] = [
  {
    k: "kurz",
    titel: "Kurze Runden bis 5 Kilometer",
    hinweis: "Gut eine Stunde reine Gehzeit in der Ebene, mehr mit Steigung.",
    von: 0,
    bis: 5,
  },
  {
    k: "mittel",
    titel: "Mittlere Runden, 5 bis 12 Kilometer",
    hinweis: "Ein Vormittag oder Nachmittag, je nach Höhenmetern.",
    von: 5,
    bis: 12,
  },
  {
    k: "lang",
    titel: "Lange Runden ab 12 Kilometern",
    hinweis: "Ein halber bis ganzer Tag. Pausen und Zeitreserve einplanen.",
    von: 12,
    bis: null,
  },
];

/** Die Klasse zu einer Länge; null, wo keine Länge bekannt ist. */
export function klasseFuer(laenge: string | null): Klasse | null {
  if (laenge === null) return null;
  const km = Number(laenge);
  if (!Number.isFinite(km)) return null;
  return KLASSEN.find((c) => km >= c.von && (c.bis === null || km < c.bis)) ?? null;
}
