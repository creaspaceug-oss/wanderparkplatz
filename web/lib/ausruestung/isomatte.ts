import type { Produkt } from "./typen";

/**
 * Die Auswahl für den Isomattenvergleich — von Hand zusammengestellt.
 *
 * Die Seite zielt auf "r wert isomatte" (1.600 Suchen im Monat). Die
 * Trefferliste dort besteht aus Bergzeit, Globetrotter, Transa, VAUDE und
 * Reddit — Ratgeber, kein einziger Testpublisher. "isomatte test" (720) wurde
 * geprüft und verworfen: FAZ, Stiftung Warentest, OUTDOOR, Vergleich.org.
 *
 * Der Kern der Seite ist eine Auskunft, die sonst niemand so deutlich gibt:
 * Es gibt KEINE Umrechnung vom R-Wert in eine Außentemperatur. Der frei
 * einsehbare Teil der Norm ASTM F3340-22 ordnet keine Temperaturen zu, und
 * die Jahreszeitentabellen der Händler widersprechen sich (Sommer 0–2 gegen
 * 1–3, drei Jahreszeiten 2–4 gegen 3–5). Wer eine Tabelle "R 5 = bis minus
 * 10 Grad" hinschreibt, erfindet sie.
 *
 * Zweiter Befund: Die günstigen Matten versprechen R-Werte, die über denen
 * der teuersten Markenmatten liegen — HIKENTURE nennt im Titel R 10,9, NYZ
 * R 9,5, während Therm-a-Rests wärmste Matte für 236 Euro mit 7,3 angegeben
 * ist. Diese Modelle sind deshalb NICHT im Vergleich: Die Merkmalsliste der
 * HIKENTURE besteht aus fünfmal demselben Satz "Isomatte Selbstaufblasend".
 * Darüber lässt sich nichts schreiben, was einem Vergleich standhält. Der
 * Befund selbst steht als Kapitel auf der Seite.
 */

export interface Matte {
  asin: string;
  name: string;
  marke: string;
  abzeichen: string;
  rolle: string;
  einordnung: string;
  /** R-Wert laut kaufbarem Angebot. `null`, wenn das Angebot keinen nennt. */
  rwert: number | null;
  /** Nennt das Angebot ausdrücklich die Norm (ASTM)? */
  nachAstm: boolean;
  /** Gewicht in Gramm laut Angebot — nie das Versandgewicht. */
  gramm: number | null;
  masse: string;
  dickeCm: number | null;
  bauart: string;
  material: string;
  ventil: string;
  /** Was der Hersteller SELBST zur Jahreszeit sagt, wörtlich sinngemäß. */
  jahreszeit: string | null;
  dabei: string;
  dafuer: string[];
  dagegen: string[];
  nichtFuer: string;
}

export const MATTEN: Matte[] = [
  {
    asin: "B07YFXVVFD",
    name: "NeoAir XLite",
    marke: "Therm-a-Rest",
    abzeichen: "Unsere erste Wahl",
    rolle: "R 4,2 bei 340 Gramm — das beste Verhältnis von Wärme zu Gewicht im Vergleich.",
    einordnung:
      "Die Matte, an der sich die anderen messen lassen müssen: 4,2 nach ASTM bei 340 Gramm in der Größe Regular. Das Angebot erklärt sogar, was der R-Wert überhaupt ist, und nennt für jede Größe eigene Zahlen — die Damenversion kommt bei kleinerer Fläche auf 5,4. Sechseinhalb Zentimeter dick, mit reflektierender Innenlage und dreieckiger Kammerstruktur.",
    rwert: 4.2,
    nachAstm: true,
    gramm: 340,
    masse: "51 × 183 cm (Regular)",
    dickeCm: 6.4,
    bauart: "Luftmatte mit Reflexlage",
    material: "nicht genannt",
    ventil: "WingLock",
    jahreszeit: "laut Hersteller für drei Jahreszeiten, mit mehr Wärme pro Gramm als jede andere Matte dieser Klasse",
    dabei: "Pumpsack, Packsack, Reparaturkit",
    dafuer: [
      "340 Gramm für R 4,2 — kein anderes Modell hier bringt so viel Wärme pro Gramm.",
      "Das Angebot nennt die Norm ausdrücklich („R-Wert nach ASTM“) und gibt je Größe einen eigenen Wert an.",
      "Die Damenversion hat bei kleinerer Fläche den höheren Wert (5,4) — wer kalt schläft, bekommt hier mehr Isolierung, nicht weniger Matte.",
      "Pumpsack dabei: Man bläst nicht mit dem Atem auf, dessen Feuchtigkeit sonst in der Matte kondensiert.",
    ],
    dagegen: [
      "Über 200 Euro — die Matte ist ihr Geld wert, aber es ist viel Geld.",
      "Luftmatten mit dünner Hülle sind pannenanfälliger als Schaum. Ohne Reparaturkit sollte man nicht losgehen, und es ist zum Glück dabei.",
      "Das Angebot nennt kein Hüllenmaterial, anders als bei der Venture und der XTherm.",
      "Für echten Winter auf Schnee reicht 4,2 nach den Händlerempfehlungen nicht — dafür gibt es die XTherm.",
    ],
    nichtFuer: "Nächte auf Schnee und gefrorenem Boden. Dafür ist sie trotz des guten Werts nicht gebaut.",
  },
  {
    asin: "B0BKFQDRQD",
    name: "NeoAir XTherm NXT MAX",
    marke: "Therm-a-Rest",
    abzeichen: "Für den Winter",
    rolle: "R 7,3 bei 652 Gramm — die Wintermatte mit dem besseren Preis von beiden.",
    einordnung:
      "Dieselbe Bauweise wie die XLite, nur mit deutlich mehr Isolierung: 7,3 nach ASTM, 7,5 Zentimeter dick, rechteckig und besonders breit. Das Angebot nennt als einziges hier ein Hüllenmaterial auf der Unterseite — 70D Nylon — und bezeichnet die Matte als die wärmste ihrer Klasse. Mit 652 Gramm ist sie dabei leichter als manche Sommermatte.",
    rwert: 7.3,
    nachAstm: false,
    gramm: 652,
    masse: "64 × 183 cm (RW)",
    dickeCm: 7.5,
    bauart: "Luftmatte mit Reflexlage",
    material: "70D Nylon (Unterseite)",
    ventil: "WingLock",
    jahreszeit: "laut Hersteller für extreme Kälte, ohne das dafür sonst nötige Gewicht",
    dabei: "Pumpsack, Packsack, Reparaturkit",
    dafuer: [
      "R 7,3 bei 652 Gramm — Wintertauglichkeit, ohne dass der Rucksack es merkt.",
      "Als einzige Matte hier nennt das Angebot das Hüllenmaterial der Unterseite (70D Nylon), also die Seite, die auf Steinen und Eis liegt.",
      "7,5 Zentimeter Dicke und rechteckiger Schnitt: mehr Liegefläche als die konisch geschnittenen Modelle.",
      "Packmaß laut Angebot wie eine Ein-Liter-Flasche.",
    ],
    dagegen: [
      "Das Angebot schreibt „R-Wert von 7,3“, nennt die Norm aber nicht dazu — anders als XLite und Venture desselben Herstellers.",
      "Über 230 Euro.",
      "Rechteckig und breit heißt auch: mehr Packvolumen als die XLite.",
      "Für Sommernächte ist sie überisoliert — man zahlt für Wärme, die man dann nicht braucht.",
    ],
    nichtFuer: "Wer nur zwischen Mai und September draußen schläft.",
  },
  {
    asin: "B0DSVN159Y",
    name: "Ether Light XR Pro",
    marke: "Sea to Summit",
    abzeichen: "Höchster Wert im Vergleich",
    rolle: "R 7,4 und zehn Zentimeter Dicke — die bequemste und die teuerste.",
    einordnung:
      "Der höchste R-Wert in diesem Vergleich, und das Angebot nennt ihn ausdrücklich „ASTM-geprüft“. Dazu zehn Zentimeter Dicke, was auf unebenem Alpingelände mehr ausmacht als jede Zahl: Man liegt über den Steinen statt auf ihnen. Bezahlt wird das mit 790 Gramm und einem Preis, der die XTherm deutlich überschreitet.",
    rwert: 7.4,
    nachAstm: true,
    gramm: 790,
    masse: "198 × 64 cm (rechteckig, groß)",
    dickeCm: 10,
    bauart: "Luftmatte mit mehrschichtiger Reflexlage",
    material: "nicht genannt",
    ventil: "Xpress",
    jahreszeit: "laut Hersteller für alle vier Jahreszeiten und winterliche Expeditionen",
    dabei: "Packsack mit Pumpfunktion, Pillow-Lock",
    dafuer: [
      "7,4 nach ASTM — der höchste Wert hier, und das Angebot benennt die Prüfung ausdrücklich.",
      "Zehn Zentimeter Dicke: der spürbarste Komfortunterschied im ganzen Vergleich, besonders für Seitenschläfer.",
      "198 Zentimeter Länge — die einzige Matte hier, auf die große Menschen ganz passen.",
      "Laut Angebot 25 Prozent leichter und halb so voluminös wie der Vorgänger.",
    ],
    dagegen: [
      "Mit Abstand die teuerste Matte im Vergleich, bei nur 0,1 mehr R-Wert als die deutlich günstigere XTherm.",
      "790 Gramm — fast das Doppelte der Sommermatten und 140 Gramm mehr als die XTherm bei praktisch gleicher Isolierung.",
      "Zehn Zentimeter Luft unter dem Körper kippeln mehr als sechs. Wer unruhig schläft, mag das nicht.",
      "Kein Hüllenmaterial im Angebot genannt.",
    ],
    nichtFuer: "Alle, die aufs Gramm und aufs Geld achten. Die XTherm liefert fast dasselbe für weniger von beidem.",
  },
  {
    asin: "B084RLK2JW",
    name: "Ultralight Insulated",
    marke: "Sea to Summit",
    abzeichen: "Ehrlich eingeordnet",
    rolle: "R 3,1 — und der Hersteller sagt selbst dazu, wofür das reicht und wofür nicht.",
    einordnung:
      "Eine leichte Dreijahreszeitenmatte, die als einzige im Vergleich ihre eigene Grenze mitliefert: 3,1 nach ASTM, und laut Angebot „perfekt für das späte Frühjahr bis zum frühen Herbst“ sowie „2,5 Jahreszeiten“. Das ist bemerkenswert, weil es die Zahl in eine Aussage übersetzt, zu der die Norm selbst schweigt — und weil es die Matte kleiner macht, als Marketing es täte.",
    rwert: 3.1,
    nachAstm: true,
    gramm: 480,
    masse: "183 cm, Schulter 55 cm, Fuß 42 cm",
    dickeCm: null,
    bauart: "Luftmatte mit Reflexlage (Exkin Platinum, Thermolite)",
    material: "30D/40D Obermaterial",
    ventil: "nicht genannt",
    jahreszeit: "laut Hersteller 2,5 Jahreszeiten, spätes Frühjahr bis früher Herbst",
    dabei: "Pumpsack",
    dafuer: [
      "Der Hersteller sagt selbst, wofür die Matte nicht mehr reicht — „2,5 Jahreszeiten“ ist eine Einschränkung, keine Werbung.",
      "R 3,1 nach ASTM bei 480 Gramm und rund hundert Euro: der günstigste Einstieg in echte Dreijahreszeitentauglichkeit hier.",
      "Nennt als eine von zwei Matten hier das Obermaterial (30D/40D).",
      "Konischer Schnitt spart Gewicht dort, wo ohnehin niemand liegt.",
    ],
    dagegen: [
      "Keine Dickenangabe im Angebot — ausgerechnet die Zahl, die über den Liegekomfort entscheidet.",
      "Konisch geschnitten: Am Fußende sind es 42 Zentimeter. Wer sich im Schlaf dreht, liegt irgendwann daneben.",
      "Kein Ventiltyp genannt.",
      "3,1 ist nach beiden Händlerlesarten zu wenig für Frostnächte.",
    ],
    nichtFuer: "Touren mit Frost. Dafür sagt der Hersteller selbst, dass sie nicht gedacht ist.",
  },
  {
    asin: "B07WSDWV6B",
    name: "NeoAir Venture",
    marke: "Therm-a-Rest",
    abzeichen: "Nur für warme Nächte",
    rolle: "R 2,2 — der Beleg dafür, dass billiger hier wirklich weniger Wärme heißt.",
    einordnung:
      "Die günstigste Luftmatte von Therm-a-Rest, und sie zeigt, wie die Zahlen bei einem Hersteller aussehen, der sie ernst nimmt: 2,2 nach ASTM. Keine Phantasiezahl, sondern ungefähr das, was eine einfache isolierte Luftmatte liefert — laut Angebot „doppelt so viel Wärme wie nicht isolierte Matten“. Dafür fünf Zentimeter dick und mit robustem 50D-Polyester.",
    rwert: 2.2,
    nachAstm: true,
    gramm: 540,
    masse: "51 × 183 cm (Regular)",
    dickeCm: 5,
    bauart: "Luftmatte mit WaveCore-Isolierung",
    material: "50D Polyester",
    ventil: "WingLock",
    jahreszeit: "laut Hersteller doppelt so warm wie eine nicht isolierte Matte",
    dafuer: [
      "R 2,2 nach ASTM, offen genannt — der Gegenbeweis zu den Matten, die für weniger Geld R 9 versprechen.",
      "Robusteres Hüllenmaterial (50D Polyester) als die teuren Ultraleichtmodelle.",
      "Fünf Zentimeter Dicke und horizontale Kammern für rund hundert Euro.",
      "Mit der Faltmatte darunter wird daraus rechnerisch eine Dreijahreszeitenmatte — siehe das Kapitel zum Stapeln.",
    ],
    dagegen: [
      "2,2 ist nach beiden Händlerlesarten eine Sommerzahl. Für Frost ist sie allein zu wenig.",
      "540 Gramm für R 2,2 — die XLite wiegt 200 Gramm weniger und isoliert doppelt so gut.",
      "Preislich kaum unter der Sea to Summit, die R 3,1 bietet.",
      "Keine Reflexlage wie bei XLite und XTherm.",
    ],
    nichtFuer: "Nächte unter etwa zehn Grad, jedenfalls ohne eine zweite Matte darunter.",
    dabei: "Pumpsack, Packsack, Reparaturkit",
  },
  {
    asin: "B07YLRMQWD",
    name: "Z Lite Sol",
    marke: "Therm-a-Rest",
    abzeichen: "Die Matte zum Unterlegen",
    rolle: "Unkaputtbarer Schaum für 50 Euro — nur nennt ausgerechnet dieses Angebot keinen R-Wert.",
    einordnung:
      "Die klassische Faltmatte aus geschlossenzelligem Schaum, 410 Gramm, zwei Zentimeter dick, mit einer reflektierenden Seite, die nach oben gehört. Sie kann nicht platzen, braucht kein Aufblasen und kostet ein Viertel der Luftmatten. Und sie hat einen Haken, der für diese Seite bezeichnend ist: Das kaufbare Angebot nennt keinen R-Wert. Eine nicht lieferbare Variante desselben Modells gibt 2 an.",
    rwert: null,
    nachAstm: false,
    gramm: 410,
    masse: "51 × 183 cm",
    dickeCm: 2,
    bauart: "Faltmatte aus geschlossenzelligem Schaum",
    material: "geschlossenzelliger Schaumstoff",
    ventil: "keines",
    jahreszeit: null,
    dabei: "nur die Matte",
    dafuer: [
      "Kann nicht platzen. Das ist auf einer mehrtägigen Tour kein kleiner Punkt — eine undichte Luftmatte beendet die Nacht.",
      "410 Gramm, kein Aufblasen, keine Pflege, rund 50 Euro.",
      "Die naheliegende zweite Matte zum Unterlegen: Schaum nach unten schützt die Luftmatte vor Steinen und Dornen.",
      "Lässt sich unterwegs als Sitzunterlage auffalten, ohne dass man die ganze Matte auspacken muss.",
    ],
    dagegen: [
      "Das kaufbare Angebot nennt keinen R-Wert — ausgerechnet bei der Matte, die man zum Aufaddieren kauft.",
      "Zwei Zentimeter Schaum sind hart. Auf Wurzeln und Steinen merkt man jede davon.",
      "Faltmatten lassen sich nicht klein packen; sie wandern außen an den Rucksack und bleiben an Ästen hängen.",
      "Der Schaum setzt sich mit den Jahren und wird dünner.",
    ],
    nichtFuer: "Wer bequem liegen will. Als alleinige Matte ist sie eine Entscheidung gegen Schlaf.",
  },
];

/**
 * Die Norm, zitiert nach der Seite des Herausgebers.
 *
 * Bewusst knapp: Der Normtext ist kostenpflichtig, und ASTM untersagt die
 * maschinelle Verwertung. Wiedergegeben sind nur die frei sichtbaren
 * Katalogangaben — Nummer, Titel, Gremium, Stand — und sinngemäß, was der
 * frei einsehbare Anwendungsbereich abdeckt.
 */
export const NORM = {
  nummer: "ASTM F3340-22",
  titel:
    "Standard Test Method for Thermal Resistance of Camping Mattresses Using a Guarded Hot Plate Apparatus",
  gremium: "ASTM International, Komitee F08, Unterausschuss F08.22",
  stand: "22. Juli 2022",
  vorgaenger: "F3340-18",
  url: "https://store.astm.org/f3340-22.html",
};

/**
 * Die Jahreszeiteneinteilungen, die im Umlauf sind — und sich widersprechen.
 *
 * Genau das ist der Punkt des Rechners: Es gibt keine amtliche Zuordnung von
 * R-Wert zu Jahreszeit oder Temperatur. Deshalb stehen hier zwei Lesarten
 * nebeneinander, jede mit ihrer Herkunft, und der Rechner zeigt beide.
 */
export const LESARTEN: {
  k: string;
  quelle: string;
  art: string;
  baender: { k: string; titel: string; von: number; bis: number | null }[];
}[] = [
  {
    k: "hersteller",
    quelle: "Sea to Summit",
    art: "Herstellerangabe",
    baender: [
      { k: "sommer", titel: "Sommer", von: 0, bis: 2 },
      { k: "drei", titel: "Drei Jahreszeiten", von: 2, bis: 4 },
      { k: "winter", titel: "Winter", von: 4, bis: null },
    ],
  },
  {
    k: "redaktion",
    quelle: "Switchback Travel",
    art: "Fachredaktion, Stand 12/2025",
    baender: [
      { k: "sommer", titel: "Sommer", von: 1, bis: 3 },
      { k: "drei", titel: "Drei Jahreszeiten", von: 3, bis: 5 },
      { k: "winter", titel: "Winter", von: 5, bis: null },
    ],
  },
];

export const QUELLEN = {
  astm: "https://store.astm.org/f3340-22.html",
  outdoorberater: "https://www.outdoorberater.de/normen/r-wert-isomatten/",
  huettentour: "/ausruestung/huettentour",
};

/** Die Matten in der Form, die die gemeinsamen Bausteine verstehen. */
export function alsProdukt(m: Matte): Produkt {
  return {
    asin: m.asin,
    name: m.name,
    marke: m.marke,
    abzeichen: m.abzeichen,
    rolle: m.rolle,
    einordnung: m.einordnung,
    kurz: [
      m.rwert === null ? "R-Wert nicht genannt" : `R ${komma(m.rwert)}`,
      m.gramm ? `${m.gramm} g` : null,
      m.bauart,
    ]
      .filter(Boolean)
      .join(" · "),
    eckdaten: [
      ["R-Wert", m.rwert === null ? "im Angebot nicht genannt" : komma(m.rwert)],
      ["Norm im Angebot genannt", m.nachAstm ? "ja, ASTM" : "nein"],
      ["Gewicht", m.gramm ? `${m.gramm} g laut Angebot` : "nicht genannt"],
      ["Maße", m.masse],
      ["Dicke", m.dickeCm ? `${komma(m.dickeCm)} cm` : "nicht genannt"],
      ["Bauart", m.bauart],
      ["Material", m.material],
      ["Ventil", m.ventil],
      ["Herstellerangabe zur Jahreszeit", m.jahreszeit ?? "keine"],
      ["Im Lieferumfang", m.dabei],
    ],
    kennwert: {
      wert: m.rwert === null ? "?" : komma(m.rwert),
      zusatz: "R-Wert",
      unter: m.gramm ? `${m.gramm} g` : undefined,
    },
    dafuer: m.dafuer,
    dagegen: m.dagegen,
    nichtFuer: m.nichtFuer,
  };
}

/** Deutsche Schreibweise: Komma statt Punkt. */
export function komma(n: number): string {
  return n.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

export const FRAGEN: { frage: string; antwort: string }[] = [
  {
    frage: "Was bedeutet der R-Wert bei einer Isomatte?",
    antwort:
      "Er misst, wie gut die Matte den Wärmestrom vom Körper in den Boden bremst. Je höher die Zahl, desto mehr Isolierung. Gemessen wird nach ASTM F3340-22: Die Matte liegt unter konstantem Anpressdruck zwischen einer beheizten und einer gekühlten Platte. Entscheidend ist, dass die Zahl nur die Matte beschreibt — nicht den Schlafsack, nicht die Kleidung und nicht, wie kalt dir nachts wird.",
  },
  {
    frage: "Welcher R-Wert reicht bis wie viel Grad?",
    antwort:
      "Diese Frage lässt sich nicht beantworten, und jede Tabelle, die es doch tut, hat ihre Zahlen nicht aus der Norm. Der frei einsehbare Teil von ASTM F3340-22 ordnet keine Außentemperaturen zu. Die Einteilungen der Hersteller und Händler widersprechen sich: Für „Sommer“ nennt die eine Quelle 0 bis 2, die andere 1 bis 3; für drei Jahreszeiten 2 bis 4 gegen 3 bis 5. Verlässlich ist nur der Vergleich zwischen zwei Matten — und auch das erst, seit es die Norm gibt.",
  },
  {
    frage: "Addieren sich die R-Werte zweier Isomatten?",
    antwort:
      "Das sagen die Hersteller, und physikalisch stimmt es für eine echte Reihenschaltung. Eine veröffentlichte Messung an einem Stapel gibt es aber offenbar nicht, und die Norm misst ausdrücklich eine Matte ohne abnehmbare Zusatzisolierung. In der Praxis stört, dass sich beim Stapeln Kompression, eingeschlossene Luft und Konvektion ändern. Als Planungshilfe taugt die Addition, als Versprechen nicht.",
  },
  {
    frage: "Warum hat meine alte Matte plötzlich einen anderen R-Wert?",
    antwort:
      "Weil vor 2018 jeder Hersteller nach eigenem Verfahren gemessen hat. Mit ASTM F3340 wurden die Werte erstmals vergleichbar, und beim Umstellen änderten sie sich in beide Richtungen: Die Therm-a-Rest NeoAir XLite stieg von 3,2 auf 4,2, die Sea to Summit Ether Light XT Insulated fiel von 3,8 auf 3,2. Die Matten wurden dabei nicht anders — nur die Messung.",
  },
  {
    frage: "Warum nennen billige Matten höhere R-Werte als teure?",
    antwort:
      "Weil niemand die Angabe prüft. Es gibt eine Norm, aber keine Instanz, die Hersteller zur Messung zwingt oder die Ergebnisse kontrolliert. So kommt es, dass Matten für unter hundert Euro mit R 9 oder mehr beworben werden, während die wärmste Matte von Therm-a-Rest für über 230 Euro mit 7,3 angegeben ist. Brauchbar ist eine Angabe erst, wenn das Angebot die Norm nennt — und selbst dann ist es eine Herstellerangabe.",
  },
  {
    frage: "Luftmatte, selbstaufblasend oder Schaum?",
    antwort:
      "Luftmatten bieten am meisten Wärme und Komfort pro Gramm, können aber platzen. Schaummatten sind unkaputtbar, leicht und günstig, dafür hart und sperrig. Selbstaufblasende Matten liegen dazwischen: bequemer als Schaum, robuster als reine Luft, aber schwerer als beide. Für Hüttentouren und Trekking mit knappem Gewicht sind Luftmatten die übliche Wahl, oft mit einer Faltmatte als Unterlage.",
  },
  {
    frage: "Welche Seite der Isomatte kommt nach oben?",
    antwort:
      "Bei Matten mit reflektierender Beschichtung die beschichtete Seite — das Angebot der Therm-a-Rest Z Lite Sol sagt es ausdrücklich: Für mehr Wärme die reflektierende Seite nach oben legen. Die Beschichtung soll die vom Körper abgegebene Wärme zurückwerfen, und dafür muss sie zum Körper zeigen.",
  },
  {
    frage: "Wie lagere ich eine Isomatte richtig?",
    antwort:
      "Selbstaufblasende Matten und Luftmatten gehören offen und unaufgerollt in den Schrank, mit geöffnetem Ventil. Dauerhaft eng gepackt setzt sich der Schaumkern, und Restfeuchte im Inneren begünstigt Schimmel. Wer mit dem Mund aufbläst, bekommt diese Feuchtigkeit unvermeidlich hinein — deshalb liegt bei den besseren Matten ein Pumpsack bei.",
  },
  {
    frage: "Brauche ich auf einer Hütte überhaupt eine Isomatte?",
    antwort:
      "Nein. Auf bewirtschafteten Hütten gibt es Matratzen, dort braucht es nur einen Hüttenschlafsack. Eine Isomatte lohnt sich für Zelt, Biwak und Selbstversorgerhütten ohne Ausstattung — also überall dort, wo zwischen dir und dem Boden sonst nichts liegt.",
  },
];
