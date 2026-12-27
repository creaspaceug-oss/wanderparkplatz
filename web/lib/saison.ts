/**
 * Welche Ausrüstung gerade zählt.
 *
 * Im Dezember sucht niemand nach Trinkblasen, im Juli niemand nach Grödeln.
 * Die Startseite und die Ausrüstungsübersicht sortieren danach — dieselben
 * Seiten, andere Reihenfolge. Ein Platz weiter oben ist ein stärkerer
 * interner Verweis und spart dem Leser das Suchen.
 *
 * Grob nach Monat statt nach Wetter: Die Seiten werden täglich neu erzeugt,
 * und eine Vorhersage je Region wäre eine Genauigkeit, die niemand braucht.
 */
export type Saison = "winter" | "uebergang" | "sommer";

export function saison(datum = new Date()): Saison {
  const monat = datum.getMonth() + 1;
  if (monat === 12 || monat <= 2) return "winter";
  if (monat >= 6 && monat <= 8) return "sommer";
  return "uebergang";
}

/**
 * Pfade, die in dieser Jahreszeit nach vorn gehören. Was nicht aufgeführt
 * ist, behält seine Reihenfolge und folgt dahinter.
 */
const VORNE: Record<Saison, string[]> = {
  winter: [
    "/ausruestung/winterwandern",
    "/ausruestung/schneeschuhe",
    "/ausruestung/sonnenbrille",
    "/ausruestung/groedel",
    "/ausruestung/stirnlampe",
    "/ausruestung/gamaschen",
    "/ausruestung/wanderschuhe",
  ],
  uebergang: [
    "/ausruestung/fernglas",
    "/ausruestung/regenjacke",
    "/ausruestung/regenhose",
    "/ausruestung/wanderschuhe",
    "/ausruestung/schuhe-impraegnieren",
  ],
  sommer: [
    "/ausruestung/trinkblase",
    "/ausruestung/isomatte",
    "/ausruestung/wasserfilter",
    "/ausruestung/huettentour",
    "/ausruestung/wandersocken",
  ],
};

/** Sortiert eine Liste nach Jahreszeit um, ohne Einträge zu verlieren. */
export function nachSaison<T extends { pfad: string }>(liste: T[], jetzt = new Date()): T[] {
  const vorne = VORNE[saison(jetzt)];
  const rang = (pfad: string) => {
    const i = vorne.indexOf(pfad);
    return i === -1 ? vorne.length : i;
  };
  return [...liste].sort((a, b) => rang(a.pfad) - rang(b.pfad));
}

/** Eine Zeile, die die Reihenfolge erklärt — sonst wirkt sie willkürlich. */
export const SAISON_HINWEIS: Record<Saison, string> = {
  winter: "Zuerst, was jetzt zählt: Schnee, Eis und früh einsetzende Dunkelheit.",
  uebergang: "Zuerst, was jetzt zählt: Regen und nasses Gelände.",
  sommer: "Zuerst, was jetzt zählt: Wasser, lange Touren und Hüttenübernachtungen.",
};
