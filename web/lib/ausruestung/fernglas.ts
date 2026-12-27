import type { Produkt } from "./typen";

/**
 * Die Auswahl für den Fernglasvergleich — von Hand zusammengestellt.
 *
 * Die Seite zielt auf "fernglas vogelbeobachtung" (1.600 Suchen im Monat).
 * Auf Platz 1 dieser Trefferliste steht der NABU mit einem Kaufratgeber, dazu
 * Ratgeberartikel von ZEISS, Nikon und Foto Koch sowie ein Reddit-Faden —
 * kein Testpublisher in den ersten zehn. "fernglas test stiftung warentest"
 * (720) wird deshalb gar nicht erst angesteuert.
 *
 * Der Unterschied zu den sechs Ratgebern, die dort schon stehen: Diese Seite
 * rechnet. Austrittspupille, Lichtstärke und Dämmerungszahl ergeben sich aus
 * zwei Zahlen, die in jedem Produktnamen stehen, und nur die wenigsten
 * Angebote führen sie vor. Wo ein Hersteller es doch tut, lässt es sich
 * nachprüfen — und bei Bresser stimmt es auf die zweite Stelle.
 *
 * Nicht im Vergleich, aber Stoff für ein Kapitel: Zwei günstige Angebote
 * sind an sich selbst gescheitert. Bei der NOCOEX steht 10x42 im Titel und
 * "8-fache Vergrößerung" im ersten Merkmal; die Hontry füllt fünf Absätze mit
 * Stimmungsprosa, ohne eine einzige Zahl zu nennen.
 */

export interface Glas {
  asin: string;
  name: string;
  marke: string;
  abzeichen: string;
  rolle: string;
  einordnung: string;
  /** Die erste Zahl im Namen, etwa 8 bei 8x42. */
  vergroesserung: number;
  /** Die zweite Zahl: Durchmesser der Frontlinse in Millimetern. */
  objektiv: number;
  /** Sehfeld in Metern auf 1.000 m laut Angebot. */
  sehfeld: number | null;
  /** Gewicht in Gramm laut Angebot — nie das Versandgewicht. */
  gramm: number | null;
  /** Nächste Entfernung, auf die scharfgestellt werden kann. */
  nahpunkt: number | null;
  prisma: string;
  verguetung: string;
  brillentraeger: string;
  wasserdicht: string;
  /** Rechnet das Angebot selbst eine der Kennzahlen vor? */
  rechnetVor: string | null;
  dabei: string;
  garantie: string | null;
  dafuer: string[];
  dagegen: string[];
  nichtFuer: string;
}

export const GLAESER: Glas[] = [
  {
    asin: "B00BEV82RC",
    name: "Sektor D 8x32",
    marke: "Eschenbach",
    abzeichen: "Unsere erste Wahl",
    rolle: "389 Gramm — leicht genug, dass es wirklich mitkommt, statt zu Hause zu bleiben.",
    einordnung:
      "Das leichteste Glas im Vergleich, und zwar mit Abstand: 389 Gramm dank eines Gehäuses aus Polycarbonat. Dazu phasenkorrigierte BaK-4-Prismen, vollständig mehrschichtvergütete Linsen, Okulare für Brillenträger und ein Dioptrienausgleich mit Rastung. Achtfache Vergrößerung liegt genau in dem Bereich, den der NABU für die Vogelbeobachtung nennt.",
    vergroesserung: 8,
    objektiv: 32,
    sehfeld: null,
    gramm: 389,
    nahpunkt: null,
    prisma: "phasenkorrigierte BaK-4-Dachkantprismen",
    verguetung: "vollständig mehrschichtvergütet",
    brillentraeger: "Brillenträger-Okulare, Dioptrienausgleich mit Rastung",
    wasserdicht: "nicht genannt",
    rechnetVor: null,
    dabei: "Staubschutzkappen, Trageriemen mit Schnellverschluss, Tasche, Putztuch",
    garantie: "5 Jahre bei Registrierung",
    dafuer: [
      "389 Gramm — 160 weniger als das nächstleichtere und weniger als die Hälfte der 10x50. Auf einer Tageswanderung ist das der Unterschied zwischen Mitnehmen und Daheimlassen.",
      "Phasenkorrigierte BaK-4-Prismen: das Merkmal, an dem sich brauchbare von beliebiger Optik trennt, und eines der wenigen, das man nicht selbst nachrechnen kann.",
      "Eigene Okulare für Brillenträger plus Dioptrienausgleich mit spürbarer Rastung — beides nennt der NABU als Kaufkriterium.",
      "Fünf Jahre Herstellergarantie bei Registrierung, von einem deutschen Optikhersteller.",
    ],
    dagegen: [
      "32 Millimeter Frontlinse: Der NABU nennt 20 bis 32 für Tagbeobachtungen und 40 bis 80 für ungünstiges Licht. Für die Dämmerung ist dieses Glas die falsche Wahl.",
      "Das Angebot nennt kein Sehfeld — ausgerechnet die Zahl, die beim Verfolgen fliegender Vögel zählt.",
      "Keine Angabe zur Wasserdichtigkeit, anders als bei vier anderen hier.",
      "Mit 219,90 Euro das teuerste Glas im Vergleich, und das bei der kleinsten Frontlinse.",
    ],
    nichtFuer:
      "Beobachtungen in der Dämmerung. Dafür ist die Frontlinse zu klein, und daran ändert auch die gute Optik nichts.",
  },
  {
    asin: "B0BZPDB88Y",
    name: "8x42",
    marke: "Timorn",
    abzeichen: "Das Format, das der NABU nennt",
    rolle: "8x42 mit 144 Metern Sehfeld — und ein Angebot, dessen Zahlen beim Nachrechnen aufgehen.",
    einordnung:
      "8x42 ist das Format, das der NABU für gelegentliches Beobachten ausdrücklich empfiehlt, und dieses Angebot ist das datenreichste im Vergleich: 144 Meter Sehfeld auf 1.000 Meter, 8,2 Grad, 650 Gramm, Nahpunkt 3 Meter, BaK-4-Dachprisma, FMC-Vergütung. Es nennt sogar die Austrittspupille mit 5,2 Millimetern — 42 geteilt durch 8 ergibt 5,25, die Angabe stimmt also.",
    vergroesserung: 8,
    objektiv: 42,
    sehfeld: 144,
    gramm: 650,
    nahpunkt: 3,
    prisma: "BaK-4-Dachkantprisma",
    verguetung: "FMC, vollständig mehrschichtvergütet",
    brillentraeger: "Twist-up-Augenmuscheln, Dioptrienausgleich",
    wasserdicht: "ja, 1 m für 30 Minuten, stickstoffgefüllt",
    rechnetVor: "Austrittspupille 5,2 mm — nachgerechnet 42 ÷ 8 = 5,25",
    dabei: "Smartphone-Adapter, Stativadapter, Tasche mit Riemen",
    garantie: "laut Angebot lebenslang",
    dafuer: [
      "144 Meter Sehfeld auf 1.000 Meter — der größte Wert im Vergleich, und nach dem NABU genau das, worauf es bei fliegenden Vögeln ankommt.",
      "8x42 ist das Format, das der NABU für gelegentliches Beobachten nennt: Austrittspupille 5,25 Millimeter, also auch in der Dämmerung brauchbar.",
      "Die eigenen Angaben gehen auf: 8,2 Grad entsprechen rund 143 Metern auf 1.000 Meter, und die genannten 5,2 Millimeter Austrittspupille treffen die Rechnung.",
      "Wasserdicht mit Angabe (1 m / 30 min) und stickstoffgefüllt — als eines von zweien hier so konkret.",
    ],
    dagegen: [
      "650 Gramm, also zwei Drittel mehr als die Eschenbach. Das merkt man nach ein paar Stunden am Hals.",
      "Kein etablierter Optikhersteller. Die Zahlen stimmen, aber es gibt keine Serviceerfahrung über Jahre wie bei Eschenbach oder Bresser.",
      "Die Merkmalsliste ist streckenweise maschinell übersetzt („Sternengas“, „Leichtwelle“), was kein optischer Mangel ist, aber Sorgfalt vermissen lässt.",
      "„Lebenslange Garantie“ ohne Angabe, wer sie wie lange einlöst.",
    ],
    nichtFuer: "Wer auf jedes Gramm achtet. 650 Gramm hängen spürbar am Hals.",
  },
  {
    asin: "B07GS9SBMR",
    name: "Condor 10x50",
    marke: "Bresser",
    abzeichen: "Für die Dämmerung",
    rolle: "Dämmerungszahl 22,36 — und als einziges Angebot rechnet es sie selbst vor.",
    einordnung:
      "Das Glas für schwindendes Licht: 50 Millimeter Frontlinse, zehnfache Vergrößerung, Austrittspupille 5 Millimeter. Bemerkenswert ist, was im Angebot steht — „eine Lichtstärke von 25 und die Dämmerungszahl beträgt 22.36“. Beides lässt sich nachprüfen: 50 geteilt durch 10 ergibt 5, mal sich selbst 25; und die Wurzel aus 10 mal 50 ergibt 22,36. Das einzige Angebot im Vergleich, das seine Kennzahlen vorrechnet, und es rechnet richtig.",
    vergroesserung: 10,
    objektiv: 50,
    sehfeld: 110,
    gramm: 917,
    nahpunkt: null,
    prisma: "BaK-4-Dachkantprismen, phasenvergütet",
    verguetung: "UR-Mehrschichtvergütung",
    brillentraeger: "Twist-up-Augenmuscheln",
    wasserdicht: "ja, stickstoffgefüllt",
    rechnetVor: "Lichtstärke 25 und Dämmerungszahl 22,36 — beide nachgerechnet korrekt",
    dabei: "breiter Tragegurt, Nylontasche, Objektiv- und Okularschutzdeckel",
    garantie: null,
    dafuer: [
      "Rechnet seine Kennzahlen im Angebot vor — und zwar richtig. Das ist in dieser Produktgruppe die Ausnahme und hier der stärkste Vertrauensbeweis.",
      "50 Millimeter Frontlinse: der Bereich, den der NABU für ungünstige Lichtverhältnisse nennt. Dämmerungszahl 22,36 liegt nahe am oberen Ende seiner Spanne von 12 bis 25.",
      "Phasenvergütete BaK-4-Prismen und UR-Mehrschichtvergütung, also die Merkmale, die bei schwachem Licht wirklich zählen.",
      "Wasserdicht und stickstoffgefüllt, damit es innen nicht beschlägt.",
    ],
    dagegen: [
      "917 Gramm — mehr als das Doppelte der Eschenbach. Für eine Wanderung ist das viel, für den Ansitz am Waldrand egal.",
      "Zehnfache Vergrößerung ist die Obergrenze dessen, was der NABU nennt: Darüber zittert das Bild, und auch bei 10x hält nicht jede Hand ruhig.",
      "110 Meter Sehfeld, also deutlich weniger als die 144 der 8x42 — fliegende Vögel sind schwerer zu fassen.",
      "Keine Garantieangabe im Angebot.",
    ],
    nichtFuer:
      "Lange Touren zu Fuß. Ein Kilogramm am Hals verleidet einem das Beobachten, bevor der erste Vogel kommt.",
  },
  {
    asin: "B005EJOIPK",
    name: "Arena D+ 8x32",
    marke: "Eschenbach",
    abzeichen: "Für den Einstieg",
    rolle: "122 Meter Sehfeld und fünf Jahre Garantie für rund 130 Euro.",
    einordnung:
      "Die günstigere der beiden Eschenbach, und sie nennt mehr Zahlen als ihre teurere Schwester: 122 Meter Sehfeld auf 1.000 Meter, Nahpunkt 3 Meter, 550 Gramm, Maße 125 × 128 × 50 Millimeter. Vollständig mehrschichtvergütete Linsen, Silberverspiegelung, fünf Jahre Garantie bei Registrierung. Als Einstieg in ordentliche Optik ohne Markenaufschlag eine naheliegende Wahl.",
    vergroesserung: 8,
    objektiv: 32,
    sehfeld: 122,
    gramm: 550,
    nahpunkt: 3,
    prisma: "nicht genannt",
    verguetung: "vollständig mehrschichtvergütet, Silberverspiegelung",
    brillentraeger: "nicht genannt",
    wasserdicht: "nicht genannt",
    rechnetVor: null,
    dabei: "Staubschutzkappen, Trageriemen, Tasche, Putztuch, Anleitung",
    garantie: "5 Jahre bei Registrierung",
    dafuer: [
      "Nennt Sehfeld (122 m), Nahpunkt (3 m), Gewicht und Außenmaße — mehr Zahlen als das teurere Schwestermodell.",
      "Fünf Jahre Herstellergarantie bei Registrierung, von einem deutschen Optikhersteller.",
      "Nahpunkt 3 Meter: nah genug für Schmetterlinge und Libellen im eigenen Garten, nicht nur für Vögel im Baum.",
      "Rund 130 Euro für vollständig mehrschichtvergütete Optik mit Garantie ist ein vernünftiger Einstieg.",
    ],
    dagegen: [
      "550 Gramm bei 32 Millimetern Frontlinse — die Timorn wiegt nur 100 Gramm mehr und hat zehn Millimeter mehr Öffnung.",
      "Keine Angabe zum Prismentyp und zur Phasenkorrektur, also ausgerechnet zu den Merkmalen, die man nicht nachrechnen kann.",
      "Nichts zu Brillenträger-Okularen, obwohl das teurere Schwestermodell damit wirbt.",
      "Keine Angabe zur Wasserdichtigkeit.",
    ],
    nichtFuer: "Die Dämmerung — und Brillenträger, solange das Angebot zu den Okularen schweigt.",
  },
  {
    asin: "B0DTKNL297",
    name: "Chisos 8x32 ED",
    marke: "Alpen Optics",
    abzeichen: "ED-Glas gegen Farbsäume",
    rolle: "Das einzige mit ED-Glas — und das mit den wenigsten Zahlen.",
    einordnung:
      "Als einziges Glas im Vergleich wirbt es mit ED-Glas, das chromatische Aberrationen mindert, also die farbigen Säume an hellen Kanten. Dazu PXA-Phasenbeschichtung, volle Mehrfachvergütung, wasserdichtes und gummiarmiertes Gehäuse, Twist-up-Augenmuscheln. Was fehlt, ist auffällig: kein Sehfeld, kein Gewicht, kein Nahpunkt.",
    vergroesserung: 8,
    objektiv: 32,
    sehfeld: null,
    gramm: null,
    nahpunkt: null,
    prisma: "PXA-Phasenbeschichtung",
    verguetung: "volle Mehrfachvergütung, ED-Glas",
    brillentraeger: "Twist-up-Augenmuscheln, Dioptrienausgleich",
    wasserdicht: "ja, gummiarmiert",
    rechnetVor: null,
    dabei: "nicht genannt",
    garantie: null,
    dafuer: [
      "Einziges Glas hier mit ED-Glas: weniger Farbsäume an Kontrastkanten, was beim Bestimmen von Gefieder tatsächlich hilft.",
      "Phasenbeschichtung ausdrücklich genannt — das Merkmal, an dem brauchbare Dachkantoptik hängt.",
      "Wasserdicht und gummiarmiert, mit Twist-up-Augenmuscheln für Brillenträger.",
      "Achtfache Vergrößerung, also im vom NABU empfohlenen Bereich.",
    ],
    dagegen: [
      "Nennt weder Sehfeld noch Gewicht noch Nahpunkt. Bei 209 Euro darf man diese drei Zahlen erwarten.",
      "32 Millimeter Frontlinse: wie bei den Eschenbach eine Tagoptik, keine für die Dämmerung.",
      "Kein Lieferumfang und keine Garantie im Angebot.",
      "ED-Glas ist ein echtes Merkmal, aber ohne Sehfeldangabe lässt sich das Glas gegen die anderen schlicht nicht stellen.",
    ],
    nichtFuer:
      "Alle, die vor dem Kauf wissen wollen, was sie bekommen. Drei Grundangaben fehlen.",
  },
  {
    asin: "B0GVK1G3P7",
    name: "10x42",
    marke: "Optus",
    abzeichen: "Der Günstigste",
    rolle: "Zehnfach für 39 Euro — mit 91 Metern das engste Sehfeld im Vergleich.",
    einordnung:
      "Das mit Abstand günstigste Glas hier, und es nennt immerhin die Zahlen, die zählen: 91 Meter Sehfeld auf 1.000 Meter, Nahfokus ab 4 Metern, Twist-up-Augenmuscheln, Dioptrienausgleich, Stativgewinde. Zehnfache Vergrößerung bei 42 Millimetern ergibt eine Austrittspupille von 4,2 Millimetern — brauchbar am Tag, knapp in der Dämmerung.",
    vergroesserung: 10,
    objektiv: 42,
    sehfeld: 91,
    gramm: null,
    nahpunkt: 4,
    prisma: "nicht genannt",
    verguetung: "Mehrschichtvergütung",
    brillentraeger: "Twist-up-Augenmuscheln, Dioptrienausgleich",
    wasserdicht: "nicht genannt",
    rechnetVor: null,
    dabei: "Tasche, Trageriemen, Linsenputztuch",
    garantie: null,
    dafuer: [
      "Rund 39 Euro, und trotzdem mit Sehfeldangabe, Nahfokus, Dioptrienausgleich und Stativgewinde.",
      "Twist-up-Augenmuscheln für Brillenträger — bei diesem Preis nicht selbstverständlich.",
      "Stativgewinde: Bei zehnfacher Vergrößerung macht ein Stativ den Unterschied, weil das Bild sonst zittert.",
      "Als Zweitglas fürs Handschuhfach oder zum Ausprobieren, ob einen das Beobachten überhaupt packt.",
    ],
    dagegen: [
      "91 Meter Sehfeld — der kleinste Wert hier und rund ein Drittel weniger als bei der 8x42. Fliegende Vögel zu verfolgen ist damit deutlich schwerer.",
      "Kein Gewicht, kein Prismentyp, nichts zur Phasenkorrektur und nichts zur Wasserdichtigkeit im Angebot.",
      "Zehnfache Vergrößerung ohne Stativ zittert, besonders bei kalten Händen.",
      "Keine Garantieangabe.",
    ],
    nichtFuer:
      "Wer ernsthaft Vögel bestimmen will. Beim Sehfeld und bei der Optik spart dieses Glas an den Stellen, die zählen.",
  },
];

/**
 * Was der NABU in seinem Kaufratgeber empfiehlt.
 *
 * Quelle ist der meistgelesene deutschsprachige Ratgeber zum Thema und steht
 * auf Platz 1 der Trefferliste. Wichtig für die Einordnung: Der Text stammt
 * von Stefan Bosch und ist in "Naturschutz heute" 02/2006 erschienen. Die
 * Optik hat sich seitdem nicht geändert, die Marktlage schon — deshalb steht
 * das Erscheinungsjahr auf der Seite ausdrücklich dabei.
 */
export const NABU = {
  url: "https://www.nabu.de/natur-erleben/natur-kennenlernen/tipps-zum-fernglaskauf",
  autor: "Stefan Bosch",
  quelle: "Naturschutz heute 02/2006",
  /** Empfohlene Vergrößerung: sieben- bis zehnfach. */
  vergroesserung: [7, 10] as [number, number],
  /** Frontlinse für Tagbeobachtungen. */
  tag: [20, 32] as [number, number],
  /** Frontlinse für ungünstige Lichtverhältnisse. */
  daemmerung: [40, 80] as [number, number],
  /** Die Dämmerungszahl "sollte zwischen 12 und 25 liegen". */
  daemmerungszahl: [12, 25] as [number, number],
};

export const QUELLEN = {
  nabu: NABU.url,
  wanderwege: "/wanderwege",
};

/**
 * Austrittspupille: Frontlinse geteilt durch Vergrößerung.
 *
 * Der NABU nennt den Begriff nicht, wohl aber die Lichtstärke als
 * "Frontlinsengröße durch die Vergrößerung ... mit sich selbst multipliziert".
 * Die Austrittspupille ist damit genau die Wurzel daraus. Bestätigt wird das
 * vom Timorn-Angebot, das für ein 8x42 eine Austrittspupille von 5,2 mm nennt
 * — 42 ÷ 8 = 5,25.
 */
export function austrittspupille(v: number, o: number): number {
  return Math.round((o / v) * 100) / 100;
}

/** Lichtstärke nach der Rechenvorschrift des NABU: (Frontlinse ÷ Vergrößerung)². */
export function lichtstaerke(v: number, o: number): number {
  const ap = o / v;
  return Math.round(ap * ap * 10) / 10;
}

/**
 * Dämmerungszahl: Wurzel aus Vergrößerung mal Frontlinse.
 *
 * Der NABU nennt für sie nur den Bereich 12 bis 25, keine Formel. Die Formel
 * stammt aus dem Bresser-Angebot, das für ein 10x50 den Wert 22,36 angibt —
 * und die Wurzel aus 500 ist 22,3607. Nachrechenbar und bestätigt.
 */
export function daemmerungszahl(v: number, o: number): number {
  return Math.round(Math.sqrt(v * o) * 100) / 100;
}

/** Deutsche Schreibweise mit Komma. */
export function komma(n: number, stellen = 1): string {
  return n.toLocaleString("de-DE", { minimumFractionDigits: stellen, maximumFractionDigits: stellen });
}

/** Die Gläser in der Form, die die gemeinsamen Bausteine verstehen. */
export function alsProdukt(g: Glas): Produkt {
  const ap = austrittspupille(g.vergroesserung, g.objektiv);
  return {
    asin: g.asin,
    name: g.name,
    marke: g.marke,
    abzeichen: g.abzeichen,
    rolle: g.rolle,
    einordnung: g.einordnung,
    kurz: [
      `${g.vergroesserung}×${g.objektiv}`,
      `AP ${komma(ap, 2)} mm`,
      g.gramm ? `${g.gramm} g` : null,
    ]
      .filter(Boolean)
      .join(" · "),
    eckdaten: [
      ["Vergrößerung und Frontlinse", `${g.vergroesserung}× / ${g.objektiv} mm`],
      ["Austrittspupille", `${komma(ap, 2)} mm (gerechnet)`],
      ["Lichtstärke", `${komma(lichtstaerke(g.vergroesserung, g.objektiv))} (gerechnet)`],
      ["Dämmerungszahl", `${komma(daemmerungszahl(g.vergroesserung, g.objektiv), 2)} (gerechnet)`],
      ["Sehfeld auf 1.000 m", g.sehfeld ? `${g.sehfeld} m laut Angebot` : "nicht genannt"],
      ["Gewicht", g.gramm ? `${g.gramm} g laut Angebot` : "nicht genannt"],
      ["Nahpunkt", g.nahpunkt ? `${komma(g.nahpunkt, 0)} m` : "nicht genannt"],
      ["Prisma", g.prisma],
      ["Vergütung", g.verguetung],
      ["Für Brillenträger", g.brillentraeger],
      ["Wasserdicht", g.wasserdicht],
      ["Garantie", g.garantie ?? "nicht genannt"],
      ["Im Lieferumfang", g.dabei],
    ],
    kennwert: {
      wert: `${g.vergroesserung}×${g.objektiv}`,
      zusatz: "Format",
      unter: `AP ${komma(ap, 2)} mm`,
    },
    dafuer: g.dafuer,
    dagegen: g.dagegen,
    nichtFuer: g.nichtFuer,
  };
}

export const FRAGEN: { frage: string; antwort: string }[] = [
  {
    frage: "Was bedeuten die Zahlen am Fernglas, etwa 8x42?",
    antwort:
      "Die erste Zahl ist die Vergrößerung: Bei 8× erscheint ein Vogel in 80 Metern so groß wie mit bloßem Auge in 10 Metern. Die zweite Zahl ist der Durchmesser der Frontlinse in Millimetern und bestimmt, wie viel Licht ins Glas fällt. Aus beiden zusammen ergeben sich alle weiteren Kennzahlen — Austrittspupille, Lichtstärke und Dämmerungszahl lassen sich aus ihnen ausrechnen.",
  },
  {
    frage: "Welches Fernglas eignet sich zur Vogelbeobachtung?",
    antwort:
      "Der NABU nennt sieben- bis zehnfache Vergrößerung als ideal und begründet die Obergrenze damit, dass sich stärkere Gläser nicht ruhig halten lassen — das Bild zittert und wackelt. Für gelegentliches Beobachten empfiehlt er 7x42, 7x50 oder 8x42, für leidenschaftliche Beobachter 10x40 oder 10x50 und für die Dämmerung ein 8x56. Kompakte 8x25 oder 10x25 nennt er ausdrücklich für Bergtouren.",
  },
  {
    frage: "8x42 oder 10x42 — was ist besser?",
    antwort:
      "Das hängt davon ab, was du beobachtest. 10× zeigt mehr Details, hat aber ein kleineres Sehfeld und zittert stärker. 8× zeigt weniger Details, dafür mehr Umgebung — und nach dem NABU sind fliegende Vögel mit größerem Sehfeld besser auszumachen. Bei gleicher Frontlinse hat 8× außerdem die größere Austrittspupille (5,25 statt 4,2 Millimeter bei 42 mm) und ist deshalb in der Dämmerung heller.",
  },
  {
    frage: "Was ist die Austrittspupille und warum ist sie wichtig?",
    antwort:
      "Sie ist der Lichtpunkt, der hinten aus dem Okular austritt, und ergibt sich aus Frontlinse geteilt durch Vergrößerung: Ein 8x42 hat 5,25 Millimeter, ein 10x42 nur 4,2. Je dunkler es wird, desto weiter öffnet sich die Pupille des Auges — und nur so viel Licht, wie das Glas liefert, kommt an. Der NABU formuliert es so, dass sich die Lichtstärke von einer maximal geweiteten Pupille nur ausnutzen lässt, wenn das Okular eine große Austrittsöffnung hat.",
  },
  {
    frage: "Wie berechnet man die Lichtstärke?",
    antwort:
      "Nach der Rechenvorschrift des NABU teilt man die Frontlinsengröße durch die Vergrößerung und multipliziert das Ergebnis mit sich selbst. Sein Beispiel: 40 durch 10 ergibt 4, mal 4 ergibt 16. Ein 10x50 kommt damit auf 25, ein 8x42 auf rund 27,6. Die Lichtstärke ist also einfach die Austrittspupille zum Quadrat.",
  },
  {
    frage: "Was ist die Dämmerungszahl?",
    antwort:
      "Sie ist die Wurzel aus Vergrößerung mal Frontlinse — bei einem 10x50 also die Wurzel aus 500, nämlich 22,36. Der NABU nennt keine Formel, schreibt aber, der Wert solle zwischen 12 und 25 liegen. Anders als die Lichtstärke berücksichtigt sie die Vergrößerung mit, weil man bei stärkerer Vergrößerung auch mehr Details erkennt, wenn es dämmert.",
  },
  {
    frage: "Was bedeutet das Sehfeld in Metern auf 1.000 Meter?",
    antwort:
      "Es beschreibt, wie breit der Ausschnitt ist, den du auf einen Kilometer Entfernung überblickst. 144 Meter heißt: Auf 1.000 Metern siehst du einen 144 Meter breiten Streifen. Je stärker die Vergrößerung, desto kleiner das Sehfeld — und desto schwerer ist es, ein Zielobjekt überhaupt zu finden.",
  },
  {
    frage: "Worauf müssen Brillenträger achten?",
    antwort:
      "Auf verstellbare Okularblenden, meist als Twist-up-Augenmuscheln ausgeführt. Der NABU schreibt, dass bei Brillenträgern der Abstand zwischen Okular und Brille über die volle Sehfeldnutzung entscheidet und Qualitätsferngläser verstellbare Okularblenden haben, damit das Blickfeld mit Brille nicht kleiner wird als ohne. Man schaut dabei mit Brille durch und dreht die Augenmuscheln ein.",
  },
  {
    frage: "Reicht ein günstiges Fernglas für 40 Euro?",
    antwort:
      "Zum Ausprobieren ja, zum Bestimmen selten. Günstige Gläser sparen meist beim Sehfeld und bei der Phasenkorrektur der Prismen — beides Merkmale, die man nicht am Preis, sondern nur an den Angaben erkennt. Problematischer ist, dass viele billige Angebote gar keine belastbaren Angaben machen: Bei zwei Modellen, die wir geprüft haben, widersprach die Beschreibung dem Produkttitel oder nannte überhaupt keine Zahl.",
  },
];
