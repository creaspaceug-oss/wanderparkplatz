import type { Produkt } from "./typen";

/**
 * Die Auswahl für den Schneeschuhvergleich — von Hand zusammengestellt.
 *
 * Zwei Dinge prägen diese Seite, und beide stehen so in keinem anderen
 * Vergleich im Netz:
 *
 * Erstens hat die Stiftung Warentest Schneeschuhe zuletzt am 24. Oktober 2002
 * geprüft — sechs Modelle zwischen 102 und 245 Euro, ohne Noten und ohne
 * Testsieger. Der Artikel „Einer spurt sehr gut“ von 2013, den Suchmaschinen
 * dafür halten, ist ein Test der österreichischen Verbraucherorganisation VKI,
 * den test.de übernommen hat. Einen aktuellen Warentest gibt es nicht.
 *
 * Zweitens war von den Modellen, die in diesem VKI-Test vorn lagen, im
 * Dezember 2026 keines lieferbar: MSR Lightning Ascent, Tubbs Flex Alp und
 * TSL 438 haben bei Amazon kein kaufbares Angebot. Wer heute Schneeschuhe
 * kauft, kauft also ohnehin ungetestete Modelle. Das gehört an den Anfang,
 * nicht ins Kleingedruckte.
 *
 * Die technischen Angaben stammen aus den Angeboten selbst, weil die
 * Herstellerseiten nicht zu erreichen waren: tsl-outdoor.com hat ein
 * abgelaufenes Zertifikat, inook.eu löst im DNS nicht auf, msrgear.com
 * drosselt Abrufe. Wo ein Angebot nichts nennt, steht hier „nicht genannt“ —
 * geraten wird nichts.
 *
 * Ausdrücklich NICHT übernommen: das Versandgewicht aus `itemDimensions`.
 * Es beschreibt das Paket, nicht das Paar. Gewichte stehen hier nur, wo der
 * Hersteller sie im Angebot selbst nennt.
 */

export interface Schneeschuh {
  asin: string;
  name: string;
  marke: string;
  abzeichen?: string;
  rolle: string;
  einordnung: string;
  /** Decklänge in Zentimetern laut Angebot; null, wenn es keine nennt. */
  deckCm: number | null;
  /** Gramm je Paar laut Angebot. Nie das Versandgewicht. */
  grammPaar: number | null;
  /** Gesamtgewicht des Nutzers samt Gepäck in Kilogramm, wie das Angebot es angibt. */
  traglast: [number | null, number] | null;
  rahmen: string;
  bindung: string;
  /** Was das Angebot zur Steighilfe sagt — oder dass es nichts dazu sagt. */
  steighilfe: string;
  zacken: string;
  /** EU-Schuhgrößen laut Angebot. */
  schuh: [number, number] | null;
  /** Herstellungsland, nur wo das Angebot es nennt. */
  herkunft: string | null;
  /** Was außer den Schneeschuhen im Karton liegt. */
  dabei: string;
  dafuer: string[];
  dagegen: string[];
  nichtFuer: string;
}

export const SCHNEESCHUHE: Schneeschuh[] = [
  {
    asin: "B0B5B8ZQJ9",
    name: "Evo Trail",
    marke: "MSR",
    abzeichen: "Unsere erste Wahl",
    rolle: "Der Einzige im Vergleich, der Maße, Gewicht und Schuhgrößen vollständig nennt.",
    einordnung:
      "MSR gehört zum amerikanischen Hersteller Cascade Designs, und der Evo Trail ist das Modell, das in Europa am ehesten im Laden steht. Kein Rahmen mit bespanntem Deck, sondern ein spritzgegossenes Kunststoffdeck aus einem Stück, unter dem Stahlzacken und durchgehende Traktionsschienen sitzen. Das Angebot nennt 56 × 20 Zentimeter, 1,64 Kilogramm je Paar und die Schuhgrößen 36 bis 47 — diese Vollständigkeit ist in dieser Produktgruppe die Ausnahme, nicht die Regel.",
    deckCm: 56,
    grammPaar: 1640,
    traglast: null,
    rahmen: "Spritzgegossenes Kunststoffdeck aus einem Stück, ohne separaten Rahmen",
    bindung: "Paraglide-Bindung mit elastischem Netzgewebe, laut MSR für nahezu jedes Schuhwerk",
    steighilfe: "nicht genannt",
    zacken: "Harscheisen und durchgehende Traktionsschienen aus Stahl",
    schuh: [36, 47],
    herkunft: "USA",
    dabei: "nur die Schneeschuhe",
    dafuer: [
      "Maße, Gewicht und Schuhgrößen stehen vollständig im Angebot: 56 × 20 cm, 1,64 kg je Paar, EU 36–47.",
      "Durchgehende Traktionsschienen statt nur Frontzacken — sie greifen auch quer zum Hang.",
      "Laut MSR lassen sich 15 cm lange Auftriebsschwänze anstecken, wenn der Schnee tiefer oder das Gepäck schwerer wird. Sie kosten extra.",
      "Als einziges Modell hier mit Herstellungsland im Angebot: USA.",
    ],
    dagegen: [
      "Das mit Abstand teuerste Modell in diesem Vergleich.",
      "Zur Steighilfe steht im Angebot nichts — bei langen Anstiegen ist das genau das Merkmal, das die Waden entlastet.",
      "Keine Angabe, bis zu welchem Gesamtgewicht er trägt. Gerade bei 56 cm Decklänge wäre das die wichtigere Zahl.",
      "Die Herstellerangaben im Angebot stehen auf Englisch.",
    ],
    nichtFuer:
      "Wer einmal im Jahr eine flache Runde im Mittelgebirge dreht. Dafür ist das Geld woanders besser angelegt.",
  },
  {
    asin: "B0BF11BWNJ",
    name: "325 Elevation",
    marke: "TSL",
    abzeichen: "Mit Fersenheber",
    rolle: "Der Einzige mit klarer Traglastangabe — und einer Steighilfe, die benannt ist.",
    einordnung:
      "TSL ist ein französischer Hersteller, der Schneeschuhe seit Jahrzehnten baut. Der 325 Elevation hat ein Deck in Sanduhrform, das laut Angebot das Aneinanderstoßen der Schuhe beim Gehen verringern soll. Zwei Dinge nennt dieses Angebot, die anderswo fehlen: einen klassischen Fersenheber für den Anstieg und die Spanne, für die der Schuh gebaut ist — 50 bis 120 Kilogramm.",
    deckCm: null,
    grammPaar: null,
    traglast: [50, 120],
    rahmen: "Kunststoffdeck in Sanduhrform",
    bindung: "Knöchelspanner mit 19-mm-Zahnstange, dazu ein Speichersystem für die einmal eingestellte Schuhgröße",
    steighilfe: "klassischer Fersenheber",
    zacken: "sechs Frontspikes aus Edelstahl, dazu eine Griffstange",
    schuh: [39, 47],
    herkunft: null,
    dabei: "Tragetasche",
    dafuer: [
      "Traglast steht im Angebot: 50 bis 120 kg. Als einziges Modell hier mit beiden Enden der Spanne.",
      "Fersenheber ausdrücklich genannt — bei langen Anstiegen der Unterschied zwischen Gehen und Stapfen.",
      "Das Speichersystem merkt sich die eingestellte Schuhgröße, man justiert nur einmal.",
      "Sanduhrform: Die Schuhe stoßen beim Gehen weniger aneinander.",
    ],
    dagegen: [
      "Weder Gewicht noch Decklänge stehen im Angebot — zwei der drei Zahlen, nach denen man Schneeschuhe vergleicht.",
      "Das Angebot nennt ihn ein „männliches Modell“ und beginnt bei Schuhgröße 39. Für kleinere Füße ist er nichts.",
      "Kein Herstellungsland im Angebot, obwohl TSL damit sonst wirbt.",
      "Sechs Frontspikes sind weniger Metall unter dem Fuß als bei den Modellen mit durchgehenden Schienen.",
    ],
    nichtFuer: "Wer unter 50 Kilogramm wiegt oder Schuhgröße 38 und kleiner trägt.",
  },
  {
    asin: "B091GYXP53",
    name: "Freestep Light",
    marke: "Inook",
    abzeichen: "Aus Frankreich",
    rolle: "Eine Bindung, die sich ohne Werkzeug über neun Schuhgrößen verstellen lässt.",
    einordnung:
      "Inook fertigt laut Angebot im französischen Oyonnax. Das Besondere an diesem Modell ist die Bindung: Sie lässt sich in Sekunden über einen großen Schuhgrößenbereich verstellen, was ihn zum naheliegenden Schuh macht, wenn mehrere Leute ihn abwechselnd tragen — oder wenn Kinderfüße noch wachsen.",
    deckCm: null,
    grammPaar: null,
    traglast: [null, 200],
    rahmen: "Kunststoff mit Bauteilen aus rostfreiem Edelstahl",
    bindung: "ohne Werkzeug über den ganzen Größenbereich verstellbar, laut Hersteller in Sekunden",
    steighilfe: "laut Produktname vorhanden; wie hoch, sagt das Angebot nicht",
    zacken: "nicht genannt",
    schuh: [34, 42],
    herkunft: "Frankreich (Oyonnax)",
    dabei: "Tragetasche",
    dafuer: [
      "Die Bindung deckt einen ganzen Größenbereich ab — ein Paar für mehrere Leute.",
      "Herstellung in Frankreich, mit Ort im Angebot genannt.",
      "Rostfreier Edelstahl an den Bauteilen, die der Nässe ausgesetzt sind.",
      "Der kleinste Größenbereich im Vergleich: ab Schuhgröße 34, also auch für Jugendliche.",
    ],
    dagegen: [
      "Das Angebot widerspricht sich bei der Größe: Der Produktname sagt EU 34–42, der Beschreibungstext 34 bis 43.",
      "Es widerspricht sich auch bei der Traglast: Im Text stehen 200 kg, in den Produktdaten an anderer Stelle 120 kg. Welche Zahl gilt, lässt sich von außen nicht klären.",
      "Weder Gewicht noch Decklänge noch Zacken stehen im Angebot — die wenigsten belegbaren Daten aller Modelle hier.",
      "Ob die Steighilfe ein Bügel oder nur eine Stufe ist, steht nirgends.",
    ],
    nichtFuer:
      "Wer Schuhgröße 43 oder größer trägt — und wer vor dem Kauf wissen will, worauf er sich verlässt.",
  },
  {
    asin: "B07V23JX3J",
    name: "Schneeschuh-Set 4-in-1",
    marke: "Odoland",
    abzeichen: "Alles dabei",
    rolle: "Schneeschuhe, Stöcke, Gamaschen und Tasche für weniger als achtzig Euro.",
    einordnung:
      "Das vollständigste Angebot im Wortsinn: Zum Paar Schneeschuhe kommen Teleskopstöcke, wasserdichte Gamaschen und eine Tasche. Die Größe wird nicht nach Schuh, sondern nach Gesamtgewicht gewählt — S für 28 bis 54, M für 54 bis 72, L für 72 bis 113 Kilogramm, mit Decklängen von 53, 63 und 76 Zentimetern. Das ist die Logik, nach der Schneeschuhe eigentlich immer ausgesucht werden sollten.",
    deckCm: 63,
    grammPaar: null,
    traglast: [28, 113],
    rahmen: "Rahmen aus 6061-Aluminium, Deck aus HDPE, laut Angebot bis −40 °C kältebeständig",
    bindung: "Ratschensystem mit zwei Riemen, laut Angebot mit Handschuhen bedienbar; rund 20 cm breit",
    steighilfe: "Fersenlift mit 19 Grad",
    zacken: "zwei Reihen Frontzacken von 3,5 cm, seitlich 3 cm lange Zähne",
    schuh: null,
    herkunft: null,
    dabei: "Teleskopstöcke 66–135 cm, wasserdichte Gamaschen, Tragetasche aus 600D-Oxford",
    dafuer: [
      "Drei Größen nach Gesamtgewicht statt nach Schuhgröße — fachlich die richtige Einteilung.",
      "Decklängen stehen dabei: 53, 63 und 76 cm je nach Größe.",
      "Steighilfe mit konkreter Angabe: 19 Grad Fersenlift. Sonst nennt niemand hier einen Wert.",
      "Zackenlängen sind beziffert: 3,5 cm vorn, 3 cm an den Seiten.",
      "Stöcke und Gamaschen sind dabei — beides braucht man beim Schneeschuhwandern ohnehin.",
    ],
    dagegen: [
      "Die Gewichtsangabe im Angebot ist nicht schlüssig: „Jeder Schneeschuh wiegt nur zwischen 1,56 kg und 1,81 kg“. Je Schuh wäre das ein schweres Paar; gemeint ist vermutlich das Paar. So steht es dort aber nicht.",
      "Keine Schuhgrößen im Angebot — nur die Breite von rund 20 cm als Anhaltspunkt für dicke Winterstiefel.",
      "Vier Teile zum Preis von einem heißt bei jedem Teil Abstriche. Die Stöcke sind nicht die, die wir im Stöckevergleich empfehlen würden.",
      "Kein Herstellungsland, keine Prüfzeichen, kein Test, auf den man sich berufen könnte.",
    ],
    nichtFuer:
      "Steile, vereiste Hänge und alles, wo das Material zählt. Für den Einstieg ins flache Gelände ist es gedacht.",
  },
  {
    asin: "B07JY5VHHB",
    name: "Schneeschuhe Gr. 38–45",
    marke: "Alpidex",
    abzeichen: "Günstigster",
    rolle: "Für den einen Winterurlaub — wenn niemand weiß, ob es einen zweiten gibt.",
    einordnung:
      "Sechzig Euro, Kunststoffdeck, Frontzacken aus Carbonstahl, durchgehende Längsschienen und ein Verschluss, den Alpidex „Just-Lock“ nennt. Das Angebot nennt eine Traglast von 130 Kilogramm samt Ausrüstung und die Schuhgrößen 38 bis 45. Mehr steht da nicht, und mehr sollte man auch nicht erwarten.",
    deckCm: null,
    grammPaar: null,
    traglast: [null, 130],
    rahmen: "Kunststoffdeck mit durchgehenden Längsschienen",
    bindung: "symmetrische Double-Traction-Bindung mit Just-Lock-Verschluss",
    steighilfe: "vorhanden; eine Höhe nennt das Angebot nicht",
    zacken: "Frontzacken aus Carbonstahl, Längsschienen vorn gezackt",
    schuh: [38, 45],
    herkunft: null,
    dabei: "Tragetasche; Stöcke gegen Aufpreis",
    dafuer: [
      "Mit Abstand am günstigsten.",
      "Traglast und Schuhgrößen stehen im Angebot: bis 130 kg samt Ausrüstung, EU 38–45.",
      "Durchgehende Längsschienen statt nur Zacken an der Spitze.",
      "Tragetasche dabei, Stöcke optional im selben Set.",
    ],
    dagegen: [
      "Weder Gewicht noch Decklänge im Angebot — und die Decklänge entscheidet, ob man einsinkt.",
      "Kein Prüfzeichen, kein Test, keine Garantieangabe.",
      "Wie hoch die Steighilfe stellt, steht nicht dabei.",
      "Bei dem Preis ist offen, wie viele Winter die Bindung übersteht. Genau dort geben günstige Schneeschuhe zuerst nach.",
    ],
    nichtFuer: "Wer sich an einem steilen Hang auf sie verlassen muss.",
  },
  {
    asin: "B07JR492KR",
    name: "Schneeschuhe 25″ Holzoptik",
    marke: "Alpidex",
    abzeichen: "Decklänge genannt",
    rolle: "Technisch der günstige Alpidex — aber mit 25 Zoll steht hier die Zahl dabei.",
    einordnung:
      "Dieselbe Merkmalsliste wie der Alpidex für sechzig Euro, Wort für Wort: Just-Lock-Verschluss, 130 Kilogramm, Schuhgröße 38 bis 45, Carbonstahl, Double-Traction-Bindung. Der Unterschied ist das Dekor im Holzlook — und die Größenangabe 25 Zoll im Produktnamen, also rund 64 Zentimeter. Wer wissen will, wie lang sein Deck ist, erfährt es ausgerechnet bei der Optikvariante.",
    deckCm: 64,
    grammPaar: null,
    traglast: [null, 130],
    rahmen: "Kunststoffdeck mit durchgehenden Längsschienen, Dekor in Holzoptik",
    bindung: "symmetrische Double-Traction-Bindung mit Just-Lock-Verschluss",
    steighilfe: "vorhanden; eine Höhe nennt das Angebot nicht",
    zacken: "Frontzacken aus Carbonstahl, Längsschienen vorn gezackt",
    schuh: [38, 45],
    herkunft: null,
    dabei: "Tragetasche; Stöcke gegen Aufpreis",
    dafuer: [
      "25 Zoll, also rund 64 cm Decklänge — die Angabe fehlt beim baugleichen günstigeren Modell.",
      "Traglast bis 130 kg samt Ausrüstung, Schuhgröße 38 bis 45.",
      "Carbonstahl an den Frontzacken, durchgehende Längsschienen.",
    ],
    dagegen: [
      "Kostet mehr als das technisch gleiche Modell ohne Dekor. Der Aufpreis ist Optik.",
      "Kein Gewicht, kein Prüfzeichen, kein Test.",
      "64 cm sind für schwerere Personen mit Gepäck im Tiefschnee eher knapp.",
    ],
    nichtFuer: "Wer das Geld lieber in Traktion steckt als in Holzmaserung.",
  },
];

/**
 * Was belegt ist — und was die Suchmaschinen fälschlich dafür halten.
 *
 * Die Reihenfolge ist Absicht: Der aktuellste unabhängige Test steht vorn,
 * der 24 Jahre alte Warentest hinten, weil er für heutige Modelle nichts
 * mehr hergibt und trotzdem genannt gehört.
 */
export const TESTS = [
  {
    quelle: "VKI",
    wo: "veröffentlicht auf test.de",
    datum: "23. Dezember 2013",
    was: "Vier Modelle, geprüft im Labor und am Schneeberg in Niederösterreich.",
    ergebnis:
      "„Sehr gut“ für den MSR Lightning Ascent 22 (damals rund 300 Euro). „Gut“ für den Tubbs Flex Alp (rund 220 Euro) und den TSL 438 Up & down Grip (rund 235 Euro). Für den Poweridge Crest (rund 100 Euro) heißt es nur, er eigne sich für reine Tiefschneetouren.",
    vorbehalt:
      "Der Test stammt von der österreichischen Verbraucherorganisation VKI, nicht von der Stiftung Warentest — test.de hat ihn übernommen. Er ist dreizehn Jahre alt, und keines der vier Modelle hat bei Amazon derzeit ein kaufbares Angebot.",
  },
  {
    quelle: "Stiftung Warentest",
    wo: "test.de",
    datum: "24. Oktober 2002",
    was: "Sechs Schneeschuhe für Sport und Freizeit, 102 bis 245 Euro: Morpho, MSR Denali Classic, Salomon X-Adventure Snowshoe Access, TSL 225, TSL T33 und Tubbs Discovery 27.",
    ergebnis:
      "Keine Noten, kein Testsieger — nur Kommentare. Am günstigsten kam der Salomon weg, dem die Tester die beste Praxisbeurteilung der untersuchten Produkte bescheinigten.",
    vorbehalt:
      "Das ist der letzte eigene Test der Stiftung Warentest zu Schneeschuhen, und er ist 24 Jahre alt. Keines der sechs Modelle wird heute noch gebaut.",
  },
];

export const QUELLEN = {
  warentest2002: "https://www.test.de/Schneeschuhe-Sohlen-fuer-tiefen-Schnee-1063507-0/",
  vki2013: "https://www.test.de/Schneeschuhe-im-Test-Einer-spurt-sehr-gut-4648820-0/",
  outdoor: "https://www.outdoor-magazin.com/test/sonstiges/schneeschuhe-fuer-einsteiger.1638596.3.htm",
  bergzeit: "https://www.bergzeit.de/magazin/beste-schneeschuhe-testsieger/",
  winterwandern: "https://www.alpenverein.de/artikel/sicher-winterwandern_30fdf4a8-1d26-4efc-a0fb-f28db05b8113",
  schneefelder: "https://www.alpenverein.de/artikel/wandern-schneefelder_904a65a4-06a9-465a-9ee1-42e7e0f6f21a",
  steigeisen:
    "https://www.alpenverein.de/artikel/leichtsteigeisen-was-man-wissen-muss_25593d3d-3b42-4011-8784-6c2c1c53b16c",
};

/**
 * Die Faustregel, nach der die Decklänge gewählt wird.
 *
 * Sie stammt aus der Größeneinteilung des Odoland-Sets, dem einzigen Angebot
 * im Vergleich, das Decklänge und Gesamtgewicht ausdrücklich aneinander
 * koppelt: S 53 cm für 28–54 kg, M 63 cm für 54–72 kg, L 76 cm für 72–113 kg.
 * Mehr Gewicht und tieferer Schnee verlangen mehr Fläche — das ist die ganze
 * Physik dahinter.
 */
export const STUFEN: { bis: number; cm: number; zoll: number; text: string }[] = [
  { bis: 54, cm: 53, zoll: 21, text: "Die kleinste Fläche reicht. Sie ist leichter und stört beim Gehen am wenigsten." },
  { bis: 72, cm: 63, zoll: 25, text: "Die mittlere Länge — die Größe, die die meisten Erwachsenen brauchen." },
  { bis: 113, cm: 76, zoll: 30, text: "Die große Fläche. Darunter sinkst du im Pulverschnee zu tief ein." },
];

export function stufeFuer(kg: number) {
  return STUFEN.find((s) => kg <= s.bis) ?? STUFEN[STUFEN.length - 1];
}

/** Die Schneeschuhe in der Form, die die gemeinsamen Bausteine verstehen. */
export function alsProdukt(s: Schneeschuh): Produkt {
  const last = s.traglast
    ? s.traglast[0] !== null
      ? `${s.traglast[0]}–${s.traglast[1]} kg`
      : `bis ${s.traglast[1]} kg`
    : "nicht genannt";
  return {
    asin: s.asin,
    name: s.name,
    marke: s.marke,
    abzeichen: s.abzeichen,
    rolle: s.rolle,
    einordnung: s.einordnung,
    kurz:
      [
        s.deckCm ? `${s.deckCm} cm` : null,
        s.grammPaar ? `${(s.grammPaar / 1000).toLocaleString("de-DE")} kg je Paar` : null,
        s.traglast ? last : null,
      ]
        .filter(Boolean)
        .join(" · ") || s.rahmen,
    eckdaten: [
      ["Decklänge", s.deckCm ? `${s.deckCm} cm` : "nicht genannt"],
      ["Gewicht", s.grammPaar ? `${s.grammPaar.toLocaleString("de-DE")} g je Paar` : "nicht genannt"],
      ["Traglast", last],
      ["Schuhgrößen", s.schuh ? `EU ${s.schuh[0]}–${s.schuh[1]}` : "nicht genannt"],
      ["Bindung", s.bindung],
      ["Steighilfe", s.steighilfe],
      ["Traktion", s.zacken],
      ["Deck und Rahmen", s.rahmen],
      ["Im Lieferumfang", s.dabei],
      ["Herstellung", s.herkunft ?? "nicht genannt"],
    ],
    // Eine Spalte, eine Lesart: oben die Zahl mit ihrer Einheit, darunter,
    // worum es sich handelt. Welche Zahl oben steht, hängt davon ab, was das
    // Angebot hergibt — die Decklänge ist die aussagekräftigere.
    kennwert: s.deckCm
      ? { wert: `${s.deckCm} cm`, unter: s.traglast ? `Deck · ${last}` : "Decklänge" }
      : s.traglast
        ? { wert: last, unter: "Traglast laut Angebot" }
        : undefined,
    dafuer: s.dafuer,
    dagegen: s.dagegen,
    nichtFuer: s.nichtFuer,
  };
}

export const FRAGEN: { frage: string; antwort: string }[] = [
  {
    frage: "Was bringen Schneeschuhe?",
    antwort:
      "Sie verteilen das Gewicht auf eine größere Fläche, sodass man im Schnee oben bleibt statt bei jedem Schritt bis zum Knie einzusinken. Das ist ihr einziger Zweck — und der Grund, warum die Decklänge die wichtigste Zahl beim Kauf ist. Gegen Glätte helfen sie nur nebenbei; dafür sind Grödel oder Steigeisen gebaut.",
  },
  {
    frage: "Welche Größe brauche ich bei Schneeschuhen?",
    antwort:
      "Die Größe richtet sich nicht nach der Schuhgröße, sondern nach dem Gesamtgewicht aus Körper, Kleidung und Rucksack. Als Einteilung nennt das Odoland-Set im Vergleich 53 cm für 28 bis 54 kg, 63 cm für 54 bis 72 kg und 76 cm für 72 bis 113 kg. Je tiefer und lockerer der Schnee, desto mehr Fläche braucht man — bei festem Untergrund darf es knapper sein.",
  },
  {
    frage: "Schneeschuhe oder Grödel — was brauche ich?",
    antwort:
      "Das sind zwei verschiedene Probleme. Schneeschuhe helfen gegen Einsinken in lockerem Schnee, Grödel gegen Rutschen auf vereistem oder festgetretenem Untergrund. Auf einem festgetretenen Winterwanderweg sind Schneeschuhe unnötig und Grödel richtig; abseits der Spur im Pulverschnee ist es umgekehrt. Für harte, steile Schneefelder reicht beides nicht — dort schreibt der Deutsche Alpenverein Steigeisen vor.",
  },
  {
    frage: "Hat die Stiftung Warentest Schneeschuhe getestet?",
    antwort:
      "Zuletzt am 24. Oktober 2002 — sechs Modelle zwischen 102 und 245 Euro, ohne Noten und ohne Testsieger. Keines davon wird heute noch gebaut. Der Artikel „Schneeschuhe im Test: Einer spurt sehr gut“ von 2013, den Suchmaschinen oft dafür halten, stammt nicht von der Stiftung Warentest, sondern von der österreichischen Verbraucherorganisation VKI.",
  },
  {
    frage: "Welche Schneeschuhe sind Testsieger?",
    antwort:
      "Einen aktuellen Testsieger gibt es nicht. Im VKI-Test von 2013 bekam der MSR Lightning Ascent 22 als einziger ein „sehr gut“, der Tubbs Flex Alp und der TSL 438 Up & down Grip je ein „gut“. Alle drei haben bei Amazon derzeit kein kaufbares Angebot. Wer heute Schneeschuhe kauft, kauft ungetestete Modelle — das ist der ehrliche Stand.",
  },
  {
    frage: "Welche Schuhe trägt man unter Schneeschuhen?",
    antwort:
      "Feste, wasserdichte und möglichst hohe Winter- oder Wanderschuhe. Die Bindung muss darum herumpassen: Das Odoland-Set nennt dafür rund 20 cm Breite, MSR gibt für den Evo Trail die Schuhgrößen 36 bis 47 an. Niedrige Halbschuhe funktionieren nicht — der Schnee kommt oben hinein, und ohne Gamaschen hilft auch der beste Schneeschuh nichts.",
  },
  {
    frage: "Braucht man Stöcke zum Schneeschuhwandern?",
    antwort:
      "Ja, praktisch immer. Im tiefen Schnee fehlt der Fußspitze die Rückmeldung, und auf unebenem Untergrund unter der Schneedecke geben Stöcke die Balance zurück. Nötig sind große Schneeteller, die in der Decke nicht durchrutschen — Sommerteller sind dafür zu klein.",
  },
  {
    frage: "Was kostet ein Paar Schneeschuhe?",
    antwort:
      "Die Spanne in diesem Vergleich reicht von rund 60 bis über 220 Euro. Der Unterschied liegt vor allem darin, wie viel der Hersteller über sein Produkt verrät: Die teuren Modelle nennen Maße, Gewicht und Traglast, die günstigen oft nur die Schuhgröße. Fürs gelegentliche Gehen auf flachem Gelände reichen die günstigen; für lange Anstiege lohnen Fersenheber und durchgehende Traktionsschienen.",
  },
  {
    frage: "Darf man mit Schneeschuhen überall gehen?",
    antwort:
      "Nein. Im Winter brauchen Wildtiere jede Kalorie, und Schneeschuhgeher kommen dorthin, wo sonst niemand ist. Wildruhezonen und markierte Schutzgebiete sind deshalb tabu, Aufforstungen und junge Bestände ebenfalls. Der Deutsche Alpenverein weist in seinen Hinweisen zum Winterwandern eigens darauf hin.",
  },
];
