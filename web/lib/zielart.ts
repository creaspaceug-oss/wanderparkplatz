/** Zielarten in lesbarem Deutsch, mit korrektem Artikel für Fließtext. */
export const ZIELART: Record<
  string,
  { titel: string; artikel: string; plural: string }
> = {
  gipfel: { titel: "Gipfel", artikel: "der", plural: "Gipfel" },
  burg: { titel: "Burg oder Ruine", artikel: "die", plural: "Burgen und Ruinen" },
  wasserfall: { titel: "Wasserfall", artikel: "der", plural: "Wasserfälle" },
  hoehle: { titel: "Höhle", artikel: "die", plural: "Höhlen" },
  turm: { titel: "Aussichtsturm", artikel: "der", plural: "Aussichtstürme" },
  aussicht: { titel: "Aussichtspunkt", artikel: "der", plural: "Aussichtspunkte" },
};

export const zielTitel = (art: string) => ZIELART[art]?.titel ?? "Wanderziel";

/**
 * Übersichtsseiten je Zielart.
 *
 * Die Zielseiten selbst ranken gut, solange „parken“ in der Anfrage steht;
 * gesucht wird aber auch nach der Art — „vier burgen neckarsteinach“,
 * „schloss achberg wanderwege“. Dafür fehlte der Einstieg: /ziele zeigt je
 * Gruppe nur die stärksten 150 Einträge und ist nach nichts durchsuchbar.
 *
 * Jede Art steht für sich, weil die Vorbehalte verschieden sind: Bei Höhlen
 * sagt der Eintrag nichts über die Begehbarkeit, bei Türmen nichts über
 * Öffnungszeiten, bei Wasserfällen nichts über die Wasserführung.
 */
export interface ZielartSeite {
  /** Pfadteil unter /ziele. */
  slug: string;
  /** Wert der Spalte ziel.art. */
  art: string;
  h1: string;
  /** Kurzform für Titel und Verweise. */
  kurz: string;
  einleitung: string;
  /** Der zweite Absatz — trägt den Vorbehalt, den diese Art hat. */
  vorbehalt: string;
  /** Verschlagwortung in OpenStreetMap, wörtlich wie in der Abfrage. */
  tag: string;
  /** Spalte mit der Höhe zeigen? Nur bei Gipfeln ist sie gefüllt. */
  hoehe?: boolean;
}

export const ZIELART_SEITEN: ZielartSeite[] = [
  {
    slug: "burgen",
    art: "burg",
    h1: "Burgen und Ruinen mit Wanderparkplatz",
    kurz: "Burgen und Ruinen",
    einleitung:
      "Zu einer Burg führt selten eine Straße. Sie steht auf dem Berg, weil sie dort hingehörte, und wer hinauf will, stellt das Auto unten ab.",
    vorbehalt:
      "Ob eine Ruine betreten werden darf, steht hier nicht. Manche sind Museum mit Kasse, andere gesichert und eingezäunt, wieder andere stehen frei im Wald. Erfasst ist der Standort, nicht der Zugang. Und nicht jede Ruine war eine Burg: Unter historic=ruins stehen in OpenStreetMap auch Klöster, Gutshöfe, Kalköfen und gut vierzig Bunker und Stollen. Sie bleiben in der Liste, weil die Verschlagwortung sie nicht trennt und eine eigene Auswahl nach Namen mehr verstecken als klären würde.",
    tag: "historic=castle oder historic=ruins",
  },
  {
    slug: "wasserfaelle",
    art: "wasserfall",
    h1: "Wasserfälle mit Wanderparkplatz",
    kurz: "Wasserfälle",
    einleitung:
      "Ein Wasserfall führt im Frühjahr am meisten Wasser, wenn die Schmelze einsetzt, und im Hochsommer am wenigsten. Wer im August vor einer feuchten Felswand steht, ist nicht falsch abgebogen.",
    vorbehalt:
      "Zur Wasserführung, zur Fallhöhe und dazu, ob der Weg zum Fuß des Falls gesichert ist, liegen keine Daten vor. Nach Regen und bei Frost sind die Felsen am Rand erfahrungsgemäß am glattesten.",
    tag: "waterway=waterfall, daneben das seltenere natural=waterfall",
  },
  {
    slug: "hoehlen",
    art: "hoehle",
    h1: "Höhlen mit Wanderparkplatz",
    kurz: "Höhlen",
    einleitung:
      "Verzeichnet ist der Höhleneingang — der Punkt, an dem der Berg aufhört, ein Berg zu sein. Für die Wanderung dorthin reicht das; für alles dahinter nicht.",
    vorbehalt:
      "Ein Eintrag sagt nichts darüber, ob eine Höhle betreten werden darf oder kann. Manche sind Schauhöhlen mit Führung, andere verschlossen, befahrbar nur mit Ausrüstung und Ortskenntnis. Viele sind Winterquartier für Fledermäuse und dürfen in der kalten Jahreszeit nicht betreten werden.",
    tag: "natural=cave_entrance",
  },
  {
    slug: "aussichtstuerme",
    art: "turm",
    h1: "Aussichtstürme mit Wanderparkplatz",
    kurz: "Aussichtstürme",
    einleitung:
      "Ein Aussichtsturm ist der kürzeste Weg zu einem weiten Blick: fünf Minuten Treppe statt einer Stunde Anstieg. Viele stehen auf Mittelgebirgskuppen, zu denen sonst niemand aufbrechen würde.",
    vorbehalt:
      "Öffnungszeiten, Eintritt und Zustand sind nicht erfasst. Türme werden gesperrt, wenn das Holz morsch oder der Sturm zu stark ist — ein Anruf bei der Gemeinde oder dem Verein, der ihn betreut, spart den Umweg.",
    tag: "man_made=tower mit tower:type=observation",
  },
  {
    slug: "gipfel",
    art: "gipfel",
    h1: "Gipfel mit Wanderparkplatz",
    kurz: "Gipfel",
    einleitung:
      "Der Gipfel ist das älteste Wanderziel, und der Parkplatz darunter entscheidet, wie lang der Tag wird. Zu jedem steht hier, von welchen Ausgangspunkten er erfasst ist.",
    vorbehalt:
      "Aufgenommen sind nur Gipfel mit einem Eintrag in Wikidata oder Wikipedia. Ohne diese Hürde stünden hier auch die knapp sechzehntausend benannten Erhebungen, die niemand sucht. Höhenangaben stammen aus OpenStreetMap und sind dort gerundet oder geschätzt, wo keine amtliche Messung vorliegt.",
    tag: "natural=peak",
    hoehe: true,
  },
];

export const zielartSeite = (slug: string) => ZIELART_SEITEN.find((z) => z.slug === slug);
