/**
 * Gehzeit: vier Verfahren, vier Ergebnisse.
 *
 * Auf jedem Wanderschild steht eine Zeit, und fast niemand weiß, woher sie
 * kommt. Die Antwort ist unangenehmer, als sie klingt: Es gibt nicht ein
 * Verfahren, sondern mehrere, sie widersprechen sich, und das am häufigsten
 * zitierte steht in einer Norm, die kaum jemand gelesen hat.
 *
 * Diese Datei hält die Verfahren als nachvollziehbare Funktionen vor. Jede
 * nennt ihre Quelle und das, was die Quelle wirklich hergibt — mehr nicht.
 * Wo eine Quelle nur Stundenwerte nennt und keine Verrechnungsregel, steht
 * das ausdrücklich dabei, statt die Lücke stillschweigend zu füllen.
 */

export interface Verfahren {
  k: string;
  titel: string;
  kurz: string;
  /** Wer so rechnet, und seit wann. */
  herkunft: string;
  /** Die Rechenvorschrift in einem Satz. */
  regel: string;
  quelle: { text: string; url: string };
  /** Deckt das Verfahren den Abstieg ab? */
  abstieg: boolean;
  /** Steht die Verrechnungsregel in der Quelle, oder haben wir sie übertragen? */
  uebertragen?: string;
  /** Stunden, aus km Strecke, Metern Aufstieg und Metern Abstieg. */
  rechne: (km: number, auf: number, ab: number) => number;
}

/**
 * Die Verrechnung der Alpenvereine: beide Teilzeiten getrennt rechnen, dann
 * die kleinere halbieren und zur größeren addieren.
 *
 * Diese Regel ist der Grund für das merkwürdige Verhalten im Kapitel über
 * geteilte Strecken: Sie ist nicht additiv.
 */
function halbiert(horizontal: number, vertikal: number): number {
  return Math.max(horizontal, vertikal) + Math.min(horizontal, vertikal) / 2;
}

export const VERFAHREN: Verfahren[] = [
  {
    k: "alpenverein",
    titel: "Alpenvereine",
    kurz: "300 m hoch, 500 m runter, 4 km — kleinere Zeit halbiert",
    herkunft:
      "Das Verfahren hinter den Zeiten auf deutschen und österreichischen Wanderschildern. Der Deutsche Alpenverein beruft sich dafür auf DIN 33466.",
    regel:
      "Je eine Stunde für 300 Höhenmeter Aufstieg, 500 Höhenmeter Abstieg und 4 Kilometer Strecke. Horizontal- und Vertikalzeit getrennt rechnen, dann die kleinere halbieren und zur größeren addieren.",
    quelle: {
      text: "Alpenverein München & Oberland: Woher kommt die Gehzeit auf den Wanderschildern",
      url: "https://www.alpenverein-muenchen-oberland.de/mitgliederservice/alpine-beratung-dav/bergwissen/tourenplanung-einstieg/woher-kommt-die-gehzeit-auf-den-wanderschildern",
    },
    abstieg: true,
    rechne: (km, auf, ab) => halbiert(km / 4, auf / 300 + ab / 500),
  },
  {
    k: "sac",
    titel: "Schweizer Alpen-Club",
    kurz: "400 m hoch, 800 m runter, 4 km — für Trainierte",
    herkunft:
      "Die Handbücher des Schweizer Alpen-Clubs rechnen mit deutlich schnelleren Werten, ausdrücklich für gut trainierte Wanderer.",
    regel:
      "Je eine Stunde für 400 Höhenmeter Aufstieg, 800 Höhenmeter Abstieg und 4 Kilometer Strecke.",
    quelle: {
      text: "Wikipedia: Marschzeitberechnung, mit Verweis auf die SAC-Handbücher „Bergsport Sommer“ und „Bergsport Winter“",
      url: "https://de.wikipedia.org/wiki/Marschzeitberechnung",
    },
    abstieg: true,
    uebertragen:
      "Die Quelle nennt für den SAC nur die Stundenwerte, keine eigene Verrechnungsregel. Hier ist dieselbe Halbierung angewandt wie bei den Alpenvereinen — das ist eine Übertragung, keine Angabe des SAC.",
    rechne: (km, auf, ab) => halbiert(km / 4, auf / 400 + ab / 800),
  },
  {
    k: "schweiz",
    titel: "Schweizer Faustregel",
    kurz: "Viertelstunde je Kilometer, je 100 m hoch, je 200 m runter",
    /* Umgerechnet sind das 4 km/h, 400 Hm/h aufwärts und 800 Hm/h abwärts —
       exakt die Werte des SAC. Die beiden Verfahren unterscheiden sich also
       in keiner einzigen Geschwindigkeit, sondern nur darin, ob am Ende
       halbiert oder addiert wird. Das macht sie zum sauberen Gegentest. */
    herkunft:
      "Die Faustregel, die die Schweizer Wanderwege neben ihrer Software angeben. Sie addiert schlicht, ohne Halbierung.",
    regel:
      "Eine Viertelstunde je Kilometer in der Ebene, eine Viertelstunde je 100 Höhenmeter Aufstieg, eine Viertelstunde je 200 Meter Abstieg. Alles zusammenzählen.",
    quelle: {
      text: "Schweizer Wanderwege: Wanderzeit",
      url: "https://www.schweizer-wanderwege.ch/de/wissen/signalisation/wanderzeit",
    },
    abstieg: true,
    rechne: (km, auf, ab) => (km * 15 + (auf / 100) * 15 + (ab / 200) * 15) / 60,
  },
  {
    k: "naismith",
    titel: "Regel von Naismith",
    kurz: "Eine Stunde je 5 km, eine Stunde je 600 m Aufstieg",
    herkunft:
      "Die älteste der vier: aufgestellt 1892 vom schottischen Bergsteiger William W. Naismith, notiert im letzten Satz eines Tourenberichts im Journal des Scottish Mountaineering Club.",
    regel:
      "Eine Stunde je drei Meilen Karte plus eine Stunde je 2.000 Fuß Aufstieg, heute meist als 5 Kilometer und 600 Höhenmeter angegeben.",
    quelle: {
      text: "Wikipedia (englisch): Naismith's rule",
      url: "https://en.wikipedia.org/wiki/Naismith%27s_rule",
    },
    abstieg: false,
    uebertragen:
      "Die ursprüngliche Regel kennt nur den Aufstieg. Der Abstieg bleibt hier deshalb unberücksichtigt — spätere Ergänzungen wie die von Langmuir sind nicht eingerechnet.",
    rechne: (km, auf) => km / 5 + auf / 600,
  },
];

/**
 * Die Schweizer Software-Formel.
 *
 * Sie lässt sich hier nicht nachrechnen, und das ist bemerkenswert genug, um
 * es festzuhalten: Die Quelle nennt den Aufbau der Formel, aber keine
 * Zahlenwerte für die Konstanten C0 bis C15. Das einzige Verfahren, das
 * landesweit verbindlich im Einsatz ist, ist damit nicht reproduzierbar.
 */
export const SCHWEIZER_FORMEL = {
  aufbau: "t = L · [C₀ + C₁·S + C₂·S² + … + C₁₅·S¹⁵] / 1000",
  groessen: [
    ["t", "Wegzeit zwischen A und B"],
    ["L", "Horizontaldistanz zwischen A und B"],
    ["H", "Höhendifferenz zwischen A und B"],
    ["S", "Steigung, also 100 · H/L"],
    ["C₀ … C₁₅", "Konstanten — Zahlenwerte nicht veröffentlicht"],
  ] as [string, string][],
  urheber: "Stephan Weber",
  hergeleitet: "in den 1980er-Jahren",
  seit: 2006,
  quelle: "https://www.schweizer-wanderwege.ch/de/wissen/signalisation/wanderzeit",
};

/** Was der Katalogeintrag des Herausgebers über DIN 33466 hergibt. */
export const NORM = {
  nummer: "DIN 33466",
  ausgabe: "2004-05",
  titel: "Wegweiser für Wanderwege",
  titelEnglisch: "Sign-posts for trails",
  seiten: 12,
  doi: "10.31030/9554401",
  ics: "03.200.01",
  preis: "67,70 €",
  status: "Standard [CURRENT]",
  url: "https://www.dinmedia.de/en/standard/din-33466/71697858",
  /* Was auf der Katalogseite NICHT steht — der eigentliche Befund. */
  ohne: [
    "kein Inhaltsverzeichnis",
    "kein Anwendungsbereich",
    "kein Vorwort",
    "kein Wort über Gehzeiten, Stundenwerte oder Rechenregeln",
  ],
};

/** Die Fundstelle, auf die Wikipedia die Formel zurückführt. */
export const WEGEHANDBUCH = {
  titel: "Wegehandbuch der Alpenvereine",
  herausgeber: "Deutscher Alpenverein, Österreichischer Alpenverein",
  datum: "August 2011",
  abschnitt: "1.6.2.5 Berechnung der Gehzeiten",
  seite: 30,
};

/**
 * Der sauberste Vergleich, den diese Seite anstellen kann.
 *
 * Die Schweizer Faustregel und der Schweizer Alpen-Club rechnen mit exakt
 * denselben Geschwindigkeiten: 4 km/h in der Ebene, 400 Höhenmeter pro Stunde
 * aufwärts, 800 abwärts. Sie unterscheiden sich in nichts außer der letzten
 * Rechenoperation — einmal wird addiert, einmal die kleinere Teilzeit
 * halbiert. Wer wissen will, was die Halbierungsregel allein ausmacht, muss
 * nur diese beiden Zeilen vergleichen.
 */
export const GLEICHE_WERTE = { a: "schweiz", b: "sac", kmh: 4, auf: 400, ab: 800 };

/** Stunden als „3:40 h“. */
export function alsZeit(stunden: number): string {
  const m = Math.round(stunden * 60);
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
}

/** Deutsche Schreibweise mit Komma. */
export function komma(n: number, stellen = 1): string {
  return n.toLocaleString("de-DE", { minimumFractionDigits: stellen, maximumFractionDigits: stellen });
}

/**
 * Das Beispiel, an dem sich zeigt, dass die Halbierungsregel nicht additiv ist.
 *
 * Ein flaches Stück und ein steiles Stück, einmal zusammen gerechnet und
 * einmal einzeln. Weil die Regel immer nur die jeweils kleinere Teilzeit
 * halbiert, kommt für die ganze Strecke weniger heraus als für die Summe der
 * Abschnitte. Die Zahl auf dem Schild hängt also davon ab, wo die Schilder
 * stehen — und beide Angaben sind nach demselben Verfahren richtig.
 */
export const GETEILT = {
  a: { name: "Talweg", km: 8, auf: 0, ab: 0 },
  b: { name: "Anstieg", km: 1, auf: 600, ab: 0 },
};

export const FRAGEN: { frage: string; antwort: string }[] = [
  {
    frage: "Wie berechnet man die Gehzeit einer Wanderung?",
    antwort:
      "Nach dem Verfahren der Alpenvereine rechnet man je eine Stunde für 300 Höhenmeter Aufstieg, 500 Höhenmeter Abstieg und 4 Kilometer Strecke. Horizontal- und Vertikalzeit werden getrennt ermittelt, dann wird die kleinere halbiert und zur größeren addiert. Bei 1.200 Höhenmetern und 8 Kilometern sind das 4 Stunden und 2 Stunden, also 4 + 1 = 5 Stunden.",
  },
  {
    frage: "Woher kommt die Zeit auf dem Wanderschild?",
    antwort:
      "Sie ist berechnet, nicht geschätzt. In Deutschland und Österreich liegt das Verfahren der Alpenvereine zugrunde, das sich auf DIN 33466 beruft. In der Schweiz rechnet seit 2006 eine Software mit einer Formel, die in den 1980er-Jahren von Stephan Weber hergeleitet wurde. Pausen sind in keinem der Verfahren enthalten.",
  },
  {
    frage: "Warum stimmt die Gehzeit auf dem Schild oft nicht?",
    antwort:
      "Weil die Formel bewusst nur Strecke und Höhenmeter kennt. Der Deutsche Alpenverein nennt ausdrücklich, was unberücksichtigt bleibt: Pausen, Tagesform, Wetter, Gepäck, Fotostopps und die Dynamik in einer Gruppe. Die Gehzeit ist als Orientierung gemeint, nicht als Versprechen.",
  },
  {
    frage: "Sind Pausen in der Gehzeit enthalten?",
    antwort:
      "Nein, in keinem der gängigen Verfahren. Die Schweizer Wanderwege schreiben es ausdrücklich: Die Zeitangaben beziehen sich auf die reine Wanderzeit. Als Richtwert nennt Wikipedia 5 bis 10 Minuten Pause pro Stunde, bei größeren Gruppen eher mehr, dazu mindestens eine Stunde Zeitreserve für eine Tagestour.",
  },
  {
    frage: "Was sagt DIN 33466 über die Gehzeit?",
    antwort:
      "Das lässt sich von außen nicht beantworten. Der Katalogeintrag des Herausgebers zeigt eine 12-seitige Norm von Mai 2004 mit dem Titel „Wegweiser für Wanderwege“ zum Preis von 67,70 Euro — ohne Inhaltsverzeichnis, ohne Anwendungsbereich und ohne ein Wort über Gehzeiten. Nachprüfbar belegt sind die Stundenwerte im Wegehandbuch der Alpenvereine von August 2011, Abschnitt 1.6.2.5 auf Seite 30.",
  },
  {
    frage: "Wie viele Kilometer schafft man am Tag beim Wandern?",
    antwort:
      "Das hängt vor allem an den Höhenmetern, nicht an der Strecke. In der Ebene rechnen alle Verfahren mit 4 bis 5 Kilometern pro Stunde, bei sechs Gehstunden also 24 bis 30 Kilometer. Kommen 1.000 Höhenmeter dazu, bleiben nach der Alpenvereinsformel in derselben Zeit nur noch gut 17 Kilometer übrig.",
  },
  {
    frage: "Wie lange dauern 10 Kilometer wandern?",
    antwort:
      "In der Ebene zweieinhalb Stunden nach dem Verfahren der Alpenvereine, zwei Stunden nach Naismith. Mit 300 Höhenmetern Aufstieg werden daraus nach Alpenverein 3 Stunden, nach der Schweizer Faustregel 3 Stunden und 15 Minuten. Pausen kommen in jedem Fall obendrauf.",
  },
  {
    frage: "Wie viele Höhenmeter schafft man pro Stunde?",
    antwort:
      "Die Verfahren setzen zwischen 300 und 400 Höhenmeter pro Stunde im Aufstieg an. Die Alpenvereine rechnen mit 300 für durchschnittliche Bergwanderer, der Schweizer Alpen-Club mit 400 für gut trainierte. Im Abstieg reicht die Spanne von 500 bis 800 Höhenmetern pro Stunde.",
  },
  {
    frage: "Rechnet man den Abstieg mit?",
    antwort:
      "Bei drei der vier Verfahren ja, bei Naismith nicht — dessen Regel von 1892 kennt nur den Aufstieg. Schneller geht der Abstieg dabei nicht automatisch: Die Schweizer Wanderwege setzen für 200 Höhenmeter abwärts dieselbe Viertelstunde an wie für 100 Höhenmeter aufwärts, und bei steilem Gefälle kostet der Abstieg nach einer Ergänzung von Langmuir sogar zusätzliche Zeit.",
  },
  {
    frage: "Welche Formel ist die richtige?",
    antwort:
      "Keine ist amtlich für alle. Für dieselbe Tour liegen die vier Verfahren hier oft eine Stunde und mehr auseinander, und die Schweiz hat die Faustformel 2006 zugunsten einer Software aufgegeben, deren Konstanten nicht veröffentlicht sind. Sinnvoll ist deshalb, mit der langsamsten Rechnung zu planen und Pausen und Reserve getrennt dazuzuzählen.",
  },
];
