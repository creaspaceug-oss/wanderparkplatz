import { saison } from "../saison";
import { sonne, uhr } from "../sonne";
import { nf } from "../format";

/**
 * Welcher Hinweis vom Verzeichnis in den Ausrüstungsteil führt.
 *
 * Der Anlass stand in der Search Console: Von den siebzehn
 * Ausrüstungsseiten bekommt eine einzige nennenswerte Einblendungen, und
 * sämtliche vierzehn internen Verweise auf sie kommen von anderen
 * Ausrüstungsseiten — also von Seiten, die selbst niemand sieht. Das
 * Verzeichnis mit seinen 21.000 Einblendungen verwies bis dahin nur von
 * Parkplatz-, Wege- und Kreisseiten hinüber, und dort fast immer mit
 * demselben Satz.
 *
 * Ziel ist deshalb beides: mehr Seitenarten, die verweisen, und ein Text,
 * der je Seite ein anderer ist. Letzteres tragen die Daten — der
 * Sonnenuntergang an genau diesem Punkt, der höchste Gipfel in Reichweite,
 * der Fernwanderweg, der vorbeiführt.
 *
 * Die Regel bleibt: Verzeichnisseiten tragen keine Partnerverweise. Alle
 * Ziele hier sind werbefreie Übersichten; die Vergleiche stehen erst eine
 * Ebene dahinter.
 */
export interface Bruecke {
  titel: string;
  text: string;
  href: string;
  verweis: string;
}

export interface BrueckenDaten {
  /** Für den Sonnenuntergang. Kreis, Ort, Parkplatz und Ziel haben beides. */
  lat?: number | null;
  lon?: number | null;
  /** Höchster Gipfel in Reichweite — benannt wird er erst ab einer Höhe, die etwas heißt. */
  gipfel?: { name: string; hoehe_m: number | null } | null;
  /** Ein Fernwanderweg, der hier vorbeiführt. */
  fernweg?: string | null;
}

/**
 * Ab hier trägt die Höhe den Satz.
 *
 * Unter 600 Metern ist der Hinweis auf Schnee am Gipfel eine Behauptung, die
 * in Schleswig-Holstein lächerlich wirkt. 1.527 Ausgangspunkte liegen über
 * dieser Marke, 111 über 1.300 — die alte Schwelle traf nur vierzehn
 * Landkreise und blieb deshalb praktisch unsichtbar.
 */
const GIPFEL_AB_M = 600;

const MONATE = [
  "Januar", "Februar", "März", "April", "Mai", "Juni",
  "Juli", "August", "September", "Oktober", "November", "Dezember",
];

/**
 * Sonnenuntergang zur Monatsmitte am angegebenen Punkt.
 *
 * Gerechnet wird auf den 15., genannt wird "Mitte <Monat>". Ab dem 23. zeigt
 * die Angabe auf den nächsten Monat — am 27. Dezember ist "Mitte Dezember"
 * vorbei, und die Seiten liegen bis zu einer Woche im Zwischenspeicher. Im
 * Februar bleibt es beim laufenden Monat: Mitte März geht die Sonne nach
 * sechs Uhr abends unter, das trägt den Hinweis auf frühe Dunkelheit nicht
 * mehr.
 */
function licht(lat: number, lon: number, jetzt: Date) {
  const vor = jetzt.getDate() >= 23 && jetzt.getMonth() !== 1;
  const monat = vor ? (jetzt.getMonth() + 1) % 12 : jetzt.getMonth();
  const jahr = jetzt.getFullYear() + (vor && monat === 0 ? 1 : 0);
  const s = sonne(jahr, monat, 15, lat, lon);
  return { monat: MONATE[monat], unter: uhr(s.unter), dunkel: uhr(s.dunkel) };
}

const PACKLISTE: Bruecke = {
  titel: "Vor der Tour",
  text:
    "Was in den Rucksack gehört, hat der Deutsche Alpenverein zusammengestellt. Unsere Packliste folgt ihr und lässt sich für Tagestour, Hüttentour und Winter abhaken.",
  href: "/ausruestung#packliste",
  verweis: "Zur Packliste",
};

const huettentour = (weg: string): Bruecke => ({
  titel: "Mehrtägig unterwegs",
  text: `Der ${weg} lässt sich in Etappen gehen, und damit stellt sich die Frage nach der Hüttenübernachtung. Unsere Packliste dafür folgt der des Alpenvereins — vom Hüttenschlafsack bis zum Bargeld.`,
  href: "/ausruestung/huettentour",
  verweis: "Zur Hüttentour-Packliste",
});

export function bruecke(d: BrueckenDaten, jetzt = new Date()): Bruecke {
  const winter = saison(jetzt) === "winter";
  const hoch =
    d.gipfel && d.gipfel.hoehe_m != null && d.gipfel.hoehe_m >= GIPFEL_AB_M
      ? { name: d.gipfel.name, hoehe_m: d.gipfel.hoehe_m }
      : null;

  if (winter) {
    const l = d.lat != null && d.lon != null ? licht(d.lat, d.lon, jetzt) : null;
    const saetze = [
      hoch
        ? `Der höchste Punkt in Reichweite misst ${nf.format(hoch.hoehe_m)} Meter: ${hoch.name}. Oben kann Schnee liegen, wenn unten keiner liegt.`
        : null,
      l
        ? `Mitte ${l.monat} geht die Sonne hier um ${l.unter} Uhr unter, dunkel ist es ab ${l.dunkel} Uhr.`
        : "Gefrorener Boden, nasser Schnee und Dunkelheit am Nachmittag ändern die Ausrüstung.",
      "Was das für Schuhe, Grödel und Licht heißt, steht in der Winterausrüstung.",
    ].filter(Boolean);
    return {
      titel: "Im Winter",
      text: saetze.join(" "),
      href: "/ausruestung/winterwandern",
      verweis: "Zur Winterausrüstung",
    };
  }

  if (d.fernweg) return huettentour(d.fernweg);
  return PACKLISTE;
}

/**
 * Der höchste Gipfel aus einer Zielliste.
 *
 * Bewusst ohne Superlativ im Text: Die Seiten laden nur die bekanntesten
 * Ziele, der tatsächlich höchste Gipfel der Gegend kann fehlen. "Der
 * Feldberg misst 1.493 Meter" stimmt deshalb immer, "der höchste Gipfel
 * hier" nicht.
 */
export function hoechsterGipfel(
  ziele: { name: string; art: string; hoehe_m: number | null }[],
): { name: string; hoehe_m: number | null } | null {
  const gipfel = ziele.filter((z) => z.art === "gipfel" && z.hoehe_m != null);
  if (!gipfel.length) return null;
  const beste = gipfel.reduce((a, b) => (b.hoehe_m! > a.hoehe_m! ? b : a));
  return { name: beste.name, hoehe_m: beste.hoehe_m };
}

/** Ein Fernwanderweg aus einer Wegeliste — die Hüttenfrage stellt sich nur dort. */
export function fernweg(wege: { name: string; netz: string | null }[]): string | null {
  return wege.find((w) => w.netz === "iwn" || w.netz === "nwn")?.name ?? null;
}
