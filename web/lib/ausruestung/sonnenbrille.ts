import type { Produkt } from "./typen";

/**
 * Die Auswahl für den Sonnenbrillenvergleich — von Hand zusammengestellt.
 *
 * Diese Seite hat einen Widerspruch als Kern, und er betrifft ausgerechnet
 * eine Seite über Wanderparkplätze: Das Bundesamt für Strahlenschutz verlangt
 * für Schnee im Hochgebirge ausdrücklich Tönungsstufe 4 mit Seitenschutz —
 * und schreibt im selben Text, Stufe 4 sei „im Straßenverkehr nicht
 * zugelassen". Wer zum Wanderparkplatz fährt, braucht also entweder zwei
 * Brillen oder eine selbsttönende. Das steht in keinem Produktangebot.
 *
 * Zwei der sechs Modelle sind bewusst dabei, obwohl sie NICHT Kategorie 4
 * sind: die uvex, weil Kategorie 3 unterhalb des Gletschers die richtige Wahl
 * ist, und die Bertoni, weil sie „Gletscherbrille" heißt und es nach ihren
 * eigenen Zahlen nicht ist. Beides gehört in einen ehrlichen Vergleich.
 *
 * Die Prozentwerte je Kategorie stehen weder beim BfS noch beim Bayerischen
 * Verbraucherportal. Sie stammen aus den Angeboten selbst — Daisan nennt für
 * Kategorie 4 „3% bis 8%", uvex für Kategorie 3 „9-18%". Beide decken sich,
 * und so sind sie hier auch ausgewiesen: als Herstellerangabe, nicht als Norm.
 */

export interface Brille {
  asin: string;
  name: string;
  marke: string;
  /** Pflicht: Die Übersicht zeigt je Zeile eines. */
  abzeichen: string;
  rolle: string;
  einordnung: string;
  /** Filterkategorie laut Angebot. `null`, wenn das Angebot keine nennt. */
  kategorie: number | null;
  /** Zweite Kategorie bei selbsttönenden Gläsern. */
  kategorieBis?: number;
  /** Lichtdurchlässigkeit in Prozent laut Angebot. */
  vlt: [number, number] | null;
  seitenschutz: string;
  glas: string;
  rahmen: string;
  /** Besonderheiten, die das Angebot nennt. */
  extras: string[];
  dabei: string;
  dafuer: string[];
  dagegen: string[];
  nichtFuer: string;
}

export const BRILLEN: Brille[] = [
  {
    asin: "B00BI7CUI4",
    name: "Vermont Classic",
    marke: "Julbo",
    abzeichen: "Unsere erste Wahl",
    rolle: "Die Gletscherbrille, an der sich alle anderen messen — Kategorie 4 mit Leder-Seitenteilen.",
    einordnung:
      "Der französische Hersteller Julbo baut die Vermont seit Generationen, und das Angebot beschreibt genau das, was eine Gletscherbrille ausmacht: Gläser der Kategorie 4 mit der hauseigenen Tönung Spectron 4, dazu Leder-Seitenteile, die seitlich einfallendes Licht abhalten. Die Bügelenden lassen sich in alle Richtungen biegen, sodass die Brille unter Helm, unter Mütze und ohne Kopfbedeckung sitzt.",
    kategorie: 4,
    vlt: null,
    seitenschutz: "feste Leder-Seitenteile",
    glas: "Spectron 4, Kategorie 4",
    rahmen: "Metallgestell, Base 6",
    extras: [
      "Bügelenden um 360 Grad verstellbar — passt unter Helm und Mütze",
      "Leder-Seitenteile als klassischer Schutz gegen seitliches Licht",
    ],
    dabei: "nur die Brille",
    dafuer: [
      "Kategorie 4 steht im Produktnamen — keine Suche in den Merkmalen nötig.",
      "Leder-Seitenteile: genau der „ausgeprägte Seitenschutz“, den das Bundesamt für Strahlenschutz für Schnee im Hochgebirge verlangt.",
      "Die um 360 Grad verstellbaren Bügel lösen das Problem, dass eine Brille unter der Mütze verrutscht.",
      "Ein Modell, das seit Jahrzehnten gebaut wird — Ersatzteile und Erfahrungswerte sind reichlich vorhanden.",
    ],
    dagegen: [
      "Mit Kategorie 4 im Straßenverkehr nicht zugelassen. Für die Fahrt zum Parkplatz brauchst du eine zweite Brille.",
      "Das Angebot nennt keine Lichtdurchlässigkeit in Prozent, nur die Kategorie.",
      "Die Seitenteile sind fest — anders als bei den Modellen mit abnehmbaren Schalen lässt sich die Brille nicht als normale Sonnenbrille tragen.",
      "Die Farbangaben im Angebot widersprechen sich: Der Titel nennt Silber/Schwarz, die Artikeldaten „Blau / Grau Kategorie 4“.",
    ],
    nichtFuer:
      "Wanderungen unterhalb der Schneegrenze. Dort ist Kategorie 4 unnötig dunkel — und am Steuer verboten.",
  },
  {
    asin: "B076X18ZN3",
    name: "Explorer 2.0",
    marke: "Julbo",
    abzeichen: "Selbsttönend 2 bis 4",
    rolle: "Die einzige hier, die das Auto-Problem löst: Sie tönt sich von Kategorie 2 bis 4.",
    einordnung:
      "Selbsttönende Gläser, die laut Angebot zwischen Kategorie 2 und 4 wandern — hell genug im Wald, dunkel genug auf dem Firnfeld. Dazu abnehmbare Seitenschalen, eine Aussparung an der Vorderseite für den Luftstrom gegen Beschlag und Bügel mit griffigem Material. Das ist die technisch aufwendigste Brille im Vergleich und die teuerste.",
    kategorie: 2,
    kategorieBis: 4,
    vlt: null,
    seitenschutz: "abnehmbare Schalen",
    glas: "selbsttönend, Kategorie 2 bis 4",
    rahmen: "Kunststoff mit Grip-Tech-Bügeln",
    extras: [
      "Front Venting: Aussparung an den Gläsern für natürlichen Luftstrom",
      "Nose Grip: weicher, stoßfester Einsatz im Nasenbereich",
      "Bügelenden um 360 Grad verstellbar",
    ],
    dabei: "nur die Brille",
    dafuer: [
      "Löst als einzige das Grundproblem dieser Seite: In Kategorie 2 ist sie im Straßenverkehr zugelassen, auf dem Schnee dunkelt sie bis Kategorie 4 nach.",
      "Seitenschalen abnehmbar — Gletscherbrille am Berg, normale Sportbrille im Tal.",
      "Belüftung an den Gläsern gegen Beschlag, ohne dass ein Loch im Schutz entsteht.",
      "Bügel in alle Richtungen verstellbar, Haftmaterial gegen Verrutschen.",
    ],
    dagegen: [
      "Mit Abstand die teuerste Brille im Vergleich.",
      "Selbsttönende Gläser brauchen Zeit zum Nachdunkeln — der Wechsel vom schattigen Wald aufs Schneefeld geht ihnen nicht schnell genug.",
      "Wie dunkel sie in der Zwischenstufe wirklich ist, sagt das Angebot nicht. Es nennt weder Prozentwerte noch Umschaltzeiten.",
      "Hinter einer Windschutzscheibe tönen viele selbsttönende Gläser kaum nach, weil die Scheibe das auslösende UV-Licht schluckt.",
    ],
    nichtFuer: "Wer eine einfache, günstige Brille für den Sonntagsspaziergang sucht.",
  },
  {
    asin: "B0D31WKZBH",
    name: "8846",
    marke: "Daisan",
    abzeichen: "Beziffert ihre Tönung",
    rolle: "Die einzige, die ihre Lichtdurchlässigkeit in Prozent nennt — 3 bis 8.",
    einordnung:
      "Ein deutscher Anbieter mit einer klassisch gebauten Gletscherbrille: Gestell aus Grilamid TR90, abnehmbare Lederteile an den Seiten und zusätzlich an der Nase. Entscheidend ist aber eine Zahl im Angebot, die sonst keiner nennt — „Lichtdurchlässigkeit von 3% bis 8%“. Das ist genau der Bereich, den die Hersteller übereinstimmend der Kategorie 4 zuordnen, und es macht die Angabe überprüfbar statt bloß behauptet.",
    kategorie: 4,
    vlt: [3, 8],
    seitenschutz: "abnehmbare Lederteile an Seiten und Nase",
    glas: "Polycarbonat, braun mit blauer Verspiegelung, Kategorie 4",
    rahmen: "Grilamid TR90",
    extras: [
      "Antibeschlagbeschichtung",
      "verformbare Bügelenden",
      "Nasenschutz aus Leder, abnehmbar",
    ],
    dabei: "Hartschalenetui und Mikrofaserbeutel",
    dafuer: [
      "Nennt als einzige Brille hier die Lichtdurchlässigkeit: 3 bis 8 Prozent. Damit lässt sich die Kategorieangabe nachprüfen.",
      "Seitenteile UND Nasenschutz, beide abnehmbar — mehr Abdeckung als jede andere hier.",
      "Braune Gläser mit Verspiegelung: Braun hebt laut Angebot Kontraste, die Verspiegelung nimmt Helligkeit.",
      "Etui und Putzbeutel sind dabei, was bei Kategorie-4-Gläsern nicht nebensächlich ist — Kratzer sitzen genau im Blickfeld.",
    ],
    dagegen: [
      "Mit Kategorie 4 im Straßenverkehr nicht zugelassen.",
      "Deutlich teurer als die beiden anderen Daisan-Modelle bei ähnlicher Bauweise.",
      "Kein Gewicht im Angebot.",
      "Der Hersteller ist kein Bergsportname — wer Markenservice erwartet, ist bei Julbo besser aufgehoben.",
    ],
    nichtFuer: "Die Fahrt zum Wanderparkplatz und jeden Weg unterhalb der Schneegrenze.",
  },
  {
    asin: "B0D189Z845",
    name: "Everest",
    marke: "Daisan",
    abzeichen: "Günstigster mit Kategorie 4",
    rolle: "Kategorie 4 mit abnehmbarem Seitenschutz für unter fünfzig Euro.",
    einordnung:
      "Dieselbe Bauart wie die 8846, nur schlichter und zum halben Preis: verspiegelte Gläser der Kategorie 4, abnehmbarer seitlicher Augenschutz, ein Band gegen Herunterfallen und eine Antibeschlagbeschichtung. Das Angebot nennt ausdrücklich „schmale bis normale Kopfgröße“ — eine Einschränkung, die man vor dem Kauf wissen will.",
    kategorie: 4,
    vlt: null,
    seitenschutz: "abnehmbar",
    glas: "verspiegelt, Kategorie 4",
    rahmen: "nicht genannt",
    extras: ["Antibeschlaggläser", "Band gegen Herunterfallen"],
    dabei: "Band",
    dafuer: [
      "Der günstigste Weg zu echter Kategorie 4 mit Seitenschutz in diesem Vergleich.",
      "Seitenschutz abnehmbar — die Brille lässt sich auch im Tal tragen, solange man das Fahrverbot beachtet.",
      "Band gegen Herunterfallen ist dabei. Am Grat ist das keine Spielerei.",
      "Antibeschlaggläser: beim Aufstieg mit schwerem Atem der Unterschied zwischen Sehen und Stehenbleiben.",
    ],
    dagegen: [
      "Mit Kategorie 4 im Straßenverkehr nicht zugelassen.",
      "Keine Lichtdurchlässigkeit, kein Rahmenmaterial, kein Gewicht im Angebot.",
      "Laut Angebot nur für „schmale bis normale Kopfgröße“ — wer einen breiten Kopf hat, sollte woanders suchen.",
      "Verspiegelte Beschichtungen sind kratzempfindlich, und ein Etui ist hier nicht dabei.",
    ],
    nichtFuer: "Breite Köpfe — und wieder: das Steuer.",
  },
  {
    asin: "B0BKM5V6S2",
    name: "sportstyle 312 CV",
    marke: "uvex",
    abzeichen: "Kategorie 3, mit Seitenschutz",
    rolle: "Die richtige Wahl für alles unterhalb des Gletschers — und als einzige fahrtauglich.",
    einordnung:
      "Eine Sportbrille des deutschen Herstellers uvex mit einem magnetisch abnehmbaren Seitenschutz. Sie ist bewusst Kategorie 3 und nicht 4: Das Angebot nennt eine Lichtdurchlässigkeit von 9 bis 18 Prozent. Genau diese Stufe empfiehlt das Bundesamt für Strahlenschutz für normale Verhältnisse — und genau deshalb darf man mit ihr am Tag auch fahren, anders als mit jeder Kategorie-4-Brille hier.",
    kategorie: 3,
    vlt: [9, 18],
    seitenschutz: "magnetisch abnehmbar",
    glas: "Kategorie 3 mit Kontraststeigerung (colorvision)",
    rahmen: "Kunststoff",
    extras: [
      "colorvision: Kontraststeigerung und veränderte Farbwahrnehmung",
      "zugfreie Belüftung der Scheibe gegen Beschlag",
      "100 Prozent UVA-, UVB- und UVC-Schutz laut Angebot",
    ],
    dabei: "magnetischer Seitenschutz",
    dafuer: [
      "Kategorie 3 mit bezifferter Lichtdurchlässigkeit (9–18 %) — die Stufe, die das BfS für normale Verhältnisse nennt.",
      "Als einzige Brille hier am Tag im Straßenverkehr zugelassen. Du kannst sie auf der Fahrt zum Parkplatz tragen und gleich anbehalten.",
      "Magnetischer Seitenschutz: ohne Werkzeug ab und wieder dran.",
      "Kontraststeigerung hilft dort, wo Schnee und Wolken ineinander übergehen und der Weg verschwindet.",
    ],
    dagegen: [
      "Für Schnee im Hochgebirge reicht Kategorie 3 nach den Hinweisen des BfS nicht — dort ist Stufe 4 gefordert.",
      "Teurer als drei der vier echten Kategorie-4-Brillen hier. Man zahlt für Technik, nicht für Tönung.",
      "Kein Gewicht im Angebot.",
      "Der magnetische Seitenschutz ist bequem, aber ein Teil, das sich lösen und verlieren kann.",
    ],
    nichtFuer: "Gletscher, Firnfelder und lange Tage auf Schnee. Dafür ist sie zu hell.",
  },
  {
    asin: "B08HN5FWM1",
    name: "Cortina",
    marke: "Bertoni",
    abzeichen: "Heißt Gletscherbrille",
    rolle: "Polarisiert, mit Lederseiten — aber nach ihren eigenen Zahlen keine Kategorie 4.",
    einordnung:
      "Das Angebot nennt sie „Bergbrille Gletscherbrille Bergsteigerbrille“ und zeigt die klassischen Lederseitenteile. Es nennt aber auch die Lichtdurchlässigkeit: 12,1 Prozent bei den rauchfarbenen, 14,1 Prozent bei den braunen Gläsern. Eine Filterkategorie steht nirgends. Nach den Werten, die uvex für Kategorie 3 angibt (9 bis 18 Prozent), liegt die Cortina damit in Kategorie 3 — nicht in der Stufe, die das BfS für Schnee im Hochgebirge verlangt.",
    kategorie: null,
    vlt: [12, 14],
    seitenschutz: "Lederseitenteile",
    glas: "polarisiert, Kategorie im Angebot nicht genannt",
    rahmen: "nicht genannt",
    extras: [
      "polarisierte Gläser gegen Reflexionen",
      "drei Glasvarianten: Rauch mit blauer oder grüner Verspiegelung, oder Braun",
      "gekrümmte, umhüllende Bügel",
    ],
    dabei: "nicht genannt",
    dafuer: [
      "Die einzige polarisierte Brille im Vergleich — gegen Spiegelungen auf nassem Fels und Wasser wirksam.",
      "Nennt konkrete Lichtdurchlässigkeiten: 12,1 % bzw. 14,1 %. Das ist mehr Offenheit als bei den meisten.",
      "Lederseitenteile und umhüllende Bügel, also die klassische Bauform.",
      "Mit Kategorie 3 am Tag im Straßenverkehr zugelassen — was bei einer „Gletscherbrille“ paradox klingt und hier der Vorteil ist.",
    ],
    dagegen: [
      "Sie heißt Gletscherbrille, ist nach ihren eigenen Zahlen aber Kategorie 3. Für Schnee im Hochgebirge verlangt das BfS Stufe 4.",
      "Eine Filterkategorie nennt das Angebot überhaupt nicht — man muss sie aus der Lichtdurchlässigkeit erschließen.",
      "Polarisierte Gläser können Eisflächen schlechter erkennbar machen, weil sie genau die Spiegelung wegnehmen, die eine vereiste Stelle verrät.",
      "Kein Rahmenmaterial, kein Gewicht, kein Lieferumfang im Angebot.",
    ],
    nichtFuer:
      "Gletscher und Firn. Wer eine Brille für den Hochschnee sucht, kauft hier am Namen entlang und an der Sache vorbei.",
  },
];

/**
 * Die Kategorien, wie das Bayerische Verbraucherportal sie nach
 * DIN EN ISO 12312-1:2022 beschreibt.
 *
 * Die Prozentwerte stehen dort NICHT — die Spalte `prozent` stammt aus den
 * Herstellerangaben der verglichenen Brillen und ist deshalb auf der Seite
 * auch so ausgewiesen. Wo kein Hersteller hier eine Zahl nennt, bleibt sie leer.
 */
export const KATEGORIEN: {
  stufe: number;
  beschreibung: string;
  verwendung: string;
  prozent: string | null;
}[] = [
  {
    stufe: 0,
    beschreibung: "Leicht getönte Sonnenbrille",
    verwendung: "Sehr begrenzte Verminderung der Sonnenstrahlung",
    prozent: null,
  },
  {
    stufe: 1,
    beschreibung: "Leicht getönte Sonnenbrille",
    verwendung: "Eingeschränkter Schutz vor Sonnenstrahlung",
    prozent: null,
  },
  {
    stufe: 2,
    beschreibung: "Sonnenbrille für allgemeine Verwendung",
    verwendung: "Guter Schutz vor Sonnenstrahlung",
    prozent: null,
  },
  {
    stufe: 3,
    beschreibung: "Sonnenbrille für allgemeine Verwendung",
    verwendung: "Hoher Schutz vor Sonnenstrahlung",
    prozent: "9–18 % (laut uvex)",
  },
  {
    stufe: 4,
    beschreibung: "Sehr dunkle Spezialsonnenbrille, sehr hohe Verminderung der Sonnenstrahlung",
    verwendung:
      "Sehr hoher Schutz vor extremer Sonnenstrahlung, z. B. am Meer, in Schneefeldern, im Hochgebirge oder in Wüsten",
    prozent: "3–8 % (laut Daisan)",
  },
];

/**
 * Die Empfehlung je Gelände — und ob sie sich mit dem Autofahren verträgt.
 *
 * Grundlage sind die beiden Sätze des Bundesamts für Strahlenschutz: Stufe 2
 * oder 3 für den Normalfall, Stufe 4 mit ausgeprägtem Seitenschutz für Schnee
 * im Hochgebirge. Der Konflikt mit dem Steuer ist der Grund, warum es diesen
 * Berater überhaupt gibt.
 */
export const GELAENDE: {
  k: string;
  titel: string;
  stufe: number;
  seitenschutz: boolean;
  text: string;
}[] = [
  {
    k: "wald",
    titel: "Wald und Mittelgebirge",
    stufe: 2,
    seitenschutz: false,
    text: "Unter Bäumen und im Mittelgebirge reicht Stufe 2. Das Bundesamt für Strahlenschutz nennt für normale Verhältnisse Stufe 2 oder 3.",
  },
  {
    k: "fels",
    titel: "Fels und Hochgebirge ohne Schnee",
    stufe: 3,
    seitenschutz: false,
    text: "Je höher du kommst, desto mehr UV-Strahlung — und heller Fels wirft zurück. Stufe 3 ist hier die obere Hälfte dessen, was das BfS für normale Verhältnisse nennt.",
  },
  {
    k: "schnee",
    titel: "Schnee, Firn und Gletscher",
    stufe: 4,
    seitenschutz: true,
    text: "Hier verlangt das BfS ausdrücklich Stufe 4 mit ausgeprägtem Seitenschutz. Schnee wirft das Licht von unten zurück, wo eine normale Brille nichts abhält.",
  },
];

export const QUELLEN = {
  bfs: "https://www.bfs.de/DE/themen/opt/uv/schutz/augen/augen_node.html",
  vis: "https://www.vis.bayern.de/produkte_energie/praevention/sonnenbrillen.htm",
  winterwandern: "https://www.alpenverein.de/artikel/sicher-winterwandern_30fdf4a8-1d26-4efc-a0fb-f28db05b8113",
  schneefelder: "https://www.alpenverein.de/artikel/wandern-schneefelder_904a65a4-06a9-465a-9ee1-42e7e0f6f21a",
};

/** Die Brillen in der Form, die die gemeinsamen Bausteine verstehen. */
export function alsProdukt(b: Brille): Produkt {
  const kat = b.kategorie === null
    ? "nicht genannt"
    : b.kategorieBis
      ? `${b.kategorie} bis ${b.kategorieBis}`
      : `${b.kategorie}`;
  const fahren = darfFahren(b);
  return {
    asin: b.asin,
    name: b.name,
    marke: b.marke,
    abzeichen: b.abzeichen,
    rolle: b.rolle,
    einordnung: b.einordnung,
    kurz: [
      b.kategorie === null ? "Kategorie nicht genannt" : `Kategorie ${kat}`,
      b.vlt ? `${b.vlt[0]}–${b.vlt[1]} %` : null,
      b.seitenschutz,
    ]
      .filter(Boolean)
      .join(" · "),
    eckdaten: [
      ["Filterkategorie", kat],
      ["Lichtdurchlässigkeit", b.vlt ? `${b.vlt[0]}–${b.vlt[1]} % laut Angebot` : "nicht genannt"],
      ["Seitenschutz", b.seitenschutz],
      ["Glas", b.glas],
      ["Rahmen", b.rahmen],
      ["Am Steuer", fahren === "ja" ? "am Tag zugelassen" : fahren === "nein" ? "nicht zugelassen (Kategorie 4)" : "unklar, Kategorie fehlt"],
      ["Im Lieferumfang", b.dabei],
    ],
    kennwert: {
      wert: b.kategorie === null ? "?" : kat,
      zusatz: "Kategorie",
      unter: b.vlt ? `${b.vlt[0]}–${b.vlt[1]} % Licht` : undefined,
    },
    dafuer: b.dafuer,
    dagegen: b.dagegen,
    nichtFuer: b.nichtFuer,
  };
}

/**
 * Darf man mit dieser Brille Auto fahren?
 *
 * Kategorie 4 ist laut Bundesamt für Strahlenschutz im Straßenverkehr nicht
 * zugelassen. Eine selbsttönende Brille, die bei 2 beginnt, ist in ihrem
 * hellen Zustand zugelassen — hinter der Windschutzscheibe dunkelt sie
 * ohnehin kaum nach, weil das Glas das auslösende UV-Licht schluckt.
 */
export function darfFahren(b: Brille): "ja" | "nein" | "unklar" {
  if (b.kategorie === null) return "unklar";
  if (b.kategorie === 4) return "nein";
  return "ja";
}

export const FRAGEN: { frage: string; antwort: string }[] = [
  {
    frage: "Welche Filterkategorie brauche ich zum Wandern?",
    antwort:
      "Das Bundesamt für Strahlenschutz schreibt, eine Sonnenbrille solle die Tönungsstufen 2 oder 3 aufweisen. Für Wald und Mittelgebirge reicht Stufe 2, im Hochgebirge ohne Schnee ist Stufe 3 richtig. Nur für Schnee, Firn und Gletscher verlangt das BfS ausdrücklich Stufe 4 — und dann mit ausgeprägtem Seitenschutz.",
  },
  {
    frage: "Darf ich mit einer Sonnenbrille der Kategorie 4 Auto fahren?",
    antwort:
      "Nein. Das Bundesamt für Strahlenschutz schreibt, Tönungsstufe 4 sei „für gutes Sehen zu dunkel und zum Beispiel im Straßenverkehr nicht zugelassen“. Das Bayerische Verbraucherportal formuliert es genauso: Die Gläser verdunkeln so stark, dass man damit nicht im Straßenverkehr fahren darf. Wer zum Wanderparkplatz fährt und auf Schnee unterwegs ist, braucht deshalb zwei Brillen oder eine selbsttönende.",
  },
  {
    frage: "Was ist eine Gletscherbrille?",
    antwort:
      "Eine Sonnenbrille der Kategorie 4 mit seitlicher Abdeckung — klassisch aus Leder, heute oft als abnehmbare Kunststoffschale. Der Seitenschutz ist kein Zierrat: Das BfS begründet ihn damit, dass UV-Strahlung sehr stark streut und deshalb nicht nur von vorn ins Auge fällt. Auf Schnee kommt sie zusätzlich von unten.",
  },
  {
    frage: "Woran erkenne ich, ob eine Sonnenbrille wirklich UV-Schutz hat?",
    antwort:
      "An der Kennzeichnung „UV 400“. Das Bundesamt für Strahlenschutz schreibt, Messungen hätten gezeigt, dass darauf relativ gut Verlass sei und so gekennzeichnete Brillen die gesamte UV-Strahlung bis 400 Nanometer ausreichend herausfilterten. Wichtig: Die Tönung sagt darüber nichts aus — dunkel und UV-dicht sind zwei verschiedene Eigenschaften.",
  },
  {
    frage: "Ist eine dunklere Brille immer besser?",
    antwort:
      "Nein. Je dunkler das Glas, desto weiter öffnet sich die Pupille — ohne UV-Filter gelangt dadurch mehr UV-Strahlung ins Auge als ohne Brille. Und zu dunkel ist auch praktisch ein Problem: Das BfS nennt Stufe 4 „für gutes Sehen zu dunkel“. Entscheidend ist der UV-Schutz, nicht die Tönung.",
  },
  {
    frage: "Was ist Schneeblindheit?",
    antwort:
      "Ein Sonnenbrand auf der Hornhaut, ausgelöst durch UV-Strahlung, die der Schnee zurückwirft. Die Beschwerden kommen mit Stunden Verzögerung — man merkt am Berg nichts und wacht nachts mit brennenden Augen auf. Wer medizinischen Rat braucht, findet ihn bei Augenärzten und Krankenkassen; hier geht es um die Vorbeugung, und die heißt Kategorie 4 mit Seitenschutz.",
  },
  {
    frage: "Braucht eine Gletscherbrille polarisierte Gläser?",
    antwort:
      "Nicht unbedingt, und sie können sogar stören. Polarisation nimmt Spiegelungen weg — genau die Spiegelung aber ist es, an der man eine vereiste Stelle im Weg erkennt. Für Wasser und nassen Fels ist Polarisation ein Gewinn, auf hartem Schnee ist sie Geschmackssache.",
  },
  {
    frage: "Reicht eine normale Sonnenbrille mit großen Gläsern?",
    antwort:
      "Für Wald und Mittelgebirge ja, sofern sie UV 400 trägt. Das BfS rät, auf guten Seitenschutz zu achten — entweder durch die Größe der Gläser oder durch die Form der Brille. Auf Schnee reicht das nicht: Dort kommt das Licht von unten, und dagegen hilft nur eine Brille, die seitlich und unten abschließt.",
  },
  {
    frage: "Was kostet eine brauchbare Brille?",
    antwort:
      "In diesem Vergleich geht Kategorie 4 mit Seitenschutz bei rund 45 Euro los und reicht bis über 180 Euro für das selbsttönende Modell. Der Preis sagt wenig über die Tönung und viel über Rahmenmaterial, Beschlagschutz und Verstellbarkeit. Die günstigste Brille hier nennt ihre Kategorie genauso klar wie die teuerste.",
  },
];
