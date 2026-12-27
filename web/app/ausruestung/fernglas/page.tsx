import type { Metadata } from "next";
import Link from "next/link";
import Brotkrumen from "@/components/Brotkrumen";
import Fernglasrechner from "@/components/ausruestung/Fernglasrechner";
import Merkleiste from "@/components/ausruestung/Merkleiste";
import Vorladen from "@/components/ausruestung/Vorladen";
import {
  Kapitel,
  Merksatz,
  Inhalt,
  Uebersicht,
  Entscheidung,
  Produktbericht,
} from "@/components/ausruestung/Bausteine";
import { preise, partnerUrl, PREISHINWEIS, PARTNER } from "@/lib/amazon";
import {
  GLAESER,
  NABU,
  FRAGEN,
  alsProdukt,
  austrittspupille,
  lichtstaerke,
  daemmerungszahl,
  komma,
} from "@/lib/ausruestung/fernglas";
import { stand as seitenstand, standMonat } from "@/lib/stand";
import { jsonLd } from "@/lib/format";
import { titel, beschreibung } from "@/lib/meta";
import { SITE } from "@/lib/site";

export const revalidate = 3600;

/*
 * Ziel ist "fernglas vogelbeobachtung" (1.600 Suchen im Monat). Auf Platz 1
 * dieser Trefferliste steht der NABU mit einem Kaufratgeber, dahinter
 * Ratgeberartikel von ZEISS, Nikon und Foto Koch sowie ein Reddit-Faden. Kein
 * Testpublisher in den ersten zehn — anders als bei "fernglas test stiftung
 * warentest" (720), das deshalb nicht angesteuert wird.
 *
 * Was diese Seite von den Ratgebern unterscheidet, die dort stehen: Sie
 * rechnet. Austrittspupille, Lichtstärke und Dämmerungszahl folgen zwingend
 * aus den zwei Zahlen im Produktnamen, und fast kein Angebot führt das vor.
 * Wo eines es doch tut, prüft die Seite nach.
 */
const TITEL =
  "Fernglas zur Vogelbeobachtung: was 8x42 bedeutet — und sechs Gläser nachgerechnet";

export const metadata: Metadata = {
  title: titel("Fernglas Vogelbeobachtung: 8x42 erklärt, 6 im Test"),
  description: beschreibung(
    "Was die zwei Zahlen am Fernglas bedeuten, wie man Austrittspupille, Lichtstärke und Dämmerungszahl selbst ausrechnet, was der NABU empfiehlt — und sechs Gläser im Vergleich, mit Rechner.",
  ),
  alternates: { canonical: "/ausruestung/fernglas" },
};

const KAPITEL: [string, string][] = [
  ["zahlen", "Was 8x42 bedeutet"],
  ["vergroesserung", "Wie viel Vergrößerung ist sinnvoll?"],
  ["rechner", "Der Rechner: zwei Zahlen, drei Kennwerte"],
  ["pupille", "Austrittspupille und Lichtstärke"],
  ["daemmerung", "Die Dämmerungszahl"],
  ["sehfeld", "Das Sehfeld — die unterschätzte Zahl"],
  ["nachgerechnet", "Was passiert, wenn man die Angebote nachrechnet"],
  ["prisma", "Was sich nicht ausrechnen lässt"],
  ["vergleich", "Technische Daten im Vergleich"],
  ["modelle", "Die Gläser einzeln"],
  ["brille", "Für Brillenträger"],
  ["unterwegs", "Fernglas beim Wandern"],
  ["fragen", "Häufige Fragen"],
  ["methode", "Woher die Angaben stammen"],
];

export default async function Fernglas() {
  const datum = seitenstand("/ausruestung/fernglas");
  const p = await preise(GLAESER.map((g) => g.asin));

  const PRODUKTE = GLAESER.map(alsProdukt);
  const erste = PRODUKTE[0];
  const ep = p.get(erste.asin);
  const zeitVon = (asin: string) => {
    const a = p.get(asin)?.abgerufen;
    return a
      ? new Date(a).toLocaleString("de-DE", {
          day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Berlin",
        })
      : null;
  };
  const stand = standMonat("/ausruestung/fernglas");

  const rechnerGlaeser = GLAESER.map((g) => ({
    name: g.name,
    marke: g.marke,
    anker: g.asin,
    v: g.vergroesserung,
    o: g.objektiv,
  }));

  /* Zahlen, die die Seite im Einstieg behauptet und die aus den Daten kommen
     müssen, statt beim Umschreiben still falsch zu werden. */
  const mitSehfeld = GLAESER.filter((g) => g.sehfeld !== null).length;
  const mitGewicht = GLAESER.filter((g) => g.gramm !== null).length;
  const rechnen = GLAESER.filter((g) => g.rechnetVor !== null);
  const bresser = GLAESER.find((g) => g.marke === "Bresser");
  const timorn = GLAESER.find((g) => g.marke === "Timorn");

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: TITEL,
            url: `${SITE}/ausruestung/fernglas`,
            inLanguage: "de-DE",
            ...(datum.veroeffentlicht ? { datePublished: datum.veroeffentlicht } : {}),
            ...(datum.geaendert ? { dateModified: datum.geaendert } : {}),
            isAccessibleForFree: true,
            author: { "@type": "Organization", name: "wanderparkplatz.info", url: SITE },
            publisher: { "@type": "Organization", name: "wanderparkplatz.info", url: SITE },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FRAGEN.map((f) => ({
              "@type": "Question",
              name: f.frage,
              acceptedAnswer: { "@type": "Answer", text: f.antwort },
            })),
          },
        ])}
      />

      <Vorladen
        bilder={PRODUKTE.slice(0, 3)
          .map((x) => p.get(x.asin)?.bildKlein)
          .filter((x): x is string => Boolean(x))}
      />

      <Brotkrumen
        pfad={[
          { name: "Startseite", url: "/" },
          { name: "Ausrüstung", url: "/ausruestung" },
        ]}
        aktuell="Fernglas"
      />

      {/* ─────────────────────────── Einstieg ─────────────────────────── */}
      <header className="mt-4 overflow-hidden rounded-3xl bg-sand px-6 py-8 sm:px-10 sm:py-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">
          Kaufberatung · Stand {stand}
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem]">
          {TITEL}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed sm:text-xl">
          Jedes Fernglas trägt seine wichtigsten Eigenschaften im Namen. Aus den zwei Zahlen in
          „8x42“ folgen Austrittspupille, Lichtstärke und Dämmerungszahl zwingend — man muss sie nur
          ausrechnen. Fast kein Angebot tut das.
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Der <a href="#rechner" className="underline hover:text-accent">Rechner weiter unten</a>{" "}
          nimmt einem das ab und legt daneben, was der NABU in seinem Kaufratgeber empfiehlt. Dazu
          sechs Gläser, von denen nur {mitSehfeld} ein Sehfeld und {mitGewicht} ein Gewicht nennen —
          und eines, das seine Kennzahlen selbst vorrechnet und dabei richtig liegt.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2 text-sm">
          {[
            `${GLAESER.length} Ferngläser verglichen`,
            "Rechner für jedes Format",
            "Empfehlungen des NABU",
            "Zwei Angebote, die sich selbst widersprechen",
          ].map((t) => (
            <li key={t} className="rounded-full border border-line bg-card px-3 py-1">
              {t}
            </li>
          ))}
        </ul>
      </header>

      {/* ─────────────────────────── Übersicht ─────────────────────────── */}
      <section id="uebersicht" className="mt-8 scroll-mt-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-2xl font-bold tracking-tight sm:text-[1.75rem]">
            Alle sechs auf einen Blick
          </h2>
          <a href="#modelle" className="text-sm text-muted underline hover:text-accent">
            Zu den ausführlichen Einschätzungen
          </a>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          <strong className="text-foreground">Anzeige:</strong> Bilder, Namen und grüne Knöpfe
          führen zu Amazon und tragen eine Partnerkennung. {PARTNER} Für dich ändert sich am Preis
          nichts. Was das Format in der dritten Spalte bedeutet, steht im{" "}
          <a href="#zahlen" className="underline hover:text-accent">ersten Kapitel</a>.
        </p>
        <div className="mt-5">
          <Uebersicht
            kennwertTitel="Format"
            kennwertLeer="k. A."
            zeilen={PRODUKTE.map((s, i) => ({
              s,
              preis: p.get(s.asin),
              fuer: GLAESER[i].abzeichen,
              url: partnerUrl(s.asin),
            }))}
          />
        </div>
        <p className="mt-2 text-xs text-muted">{PREISHINWEIS}</p>
      </section>

      <div className="mt-12">
        <Inhalt eintraege={KAPITEL} />
      </div>

      {/* ─────────────────────────── Die Zahlen ─────────────────────────── */}
      <Kapitel
        id="zahlen"
        titel="Was 8x42 bedeutet"
        unterzeile="Zwei Zahlen, aus denen alles Weitere folgt."
      >
        <p>
          Die erste Zahl ist die <strong>Vergrößerung</strong>. Bei 8× erscheint ein Vogel in 80
          Metern Entfernung so groß wie mit bloßem Auge in 10 Metern. Die zweite Zahl ist der{" "}
          <strong>Durchmesser der Frontlinse</strong> in Millimetern — sie bestimmt, wie viel Licht
          überhaupt ins Glas fällt. Der NABU nennt sie in seinem Ratgeber durchgehend Frontlinse,
          die Hersteller meist Objektivdurchmesser; gemeint ist dasselbe.
        </p>
        <p>
          Aus diesen beiden Zahlen ergeben sich drei weitere, die in Produktbeschreibungen
          herumgeistern und selten erklärt werden:
        </p>
        <ul className="mt-3 space-y-2">
          <li>
            <strong>Austrittspupille</strong> — Frontlinse geteilt durch Vergrößerung. Bei 8x42
            also 42 ÷ 8 = 5,25 Millimeter.
          </li>
          <li>
            <strong>Lichtstärke</strong> — die Austrittspupille mal sich selbst. Bei 8x42 rund 27,6.
          </li>
          <li>
            <strong>Dämmerungszahl</strong> — die Wurzel aus Vergrößerung mal Frontlinse. Bei 8x42
            die Wurzel aus 336, also 18,33.
          </li>
        </ul>
        <Merksatz>
          Wer die zwei Zahlen im Namen liest, kennt die halbe Optik. Was sie nicht verraten, ist die
          Qualität der Vergütung und der Prismen — und genau dort trennen sich 40-Euro-Gläser von
          200-Euro-Gläsern.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── Vergrößerung ─────────────────────────── */}
      <Kapitel
        id="vergroesserung"
        titel="Wie viel Vergrößerung ist sinnvoll?"
        unterzeile="Mehr ist ab einem Punkt weniger — weil die Hand zittert."
      >
        <p>
          Der NABU wird in seinem Kaufratgeber deutlich:{" "}
          <em>„Zum Beobachten sind sieben- bis zehnfache Vergrößerungen ideal. Bei höheren Werten
          lässt sich ein Fernglas nicht ausreichend ruhig halten, das Bild zittert und wackelt.“</em>{" "}
          Das ist kein Komfortargument, sondern ein hartes Limit: Was wackelt, lässt sich nicht
          bestimmen.
        </p>
        <p>
          Dazu kommt der zweite Zusammenhang:{" "}
          <em>„Je stärker die Vergrößerung, umso kleiner ist das Seh- oder Gesichtsfeld und umso
          schwieriger ist ein Zielobjekt zu finden.“</em> Wer schon einmal versucht hat, einen
          Greifvogel im Flug ins Bild zu bekommen, kennt das Problem — man sucht länger, als der
          Vogel bleibt.
        </p>
        <p>
          Konkret empfiehlt der NABU für gelegentliches Beobachten <strong>7x42, 7x50 oder
          8x42</strong>, für leidenschaftliche Beobachter <strong>10x40 oder 10x50</strong> und für
          die Dämmerung ein 8x56. Kompakte <strong>8x25 oder 10x25</strong> nennt er ausdrücklich
          für Bergtouren — also für genau die Situation, um die es auf dieser Seite meistens geht.
        </p>
      </Kapitel>

      {/* ─────────────────────────── Rechner ─────────────────────────── */}
      <Kapitel
        id="rechner"
        titel="Der Rechner: zwei Zahlen, drei Kennwerte"
        unterzeile="Format wählen und sehen, was daraus folgt — und was der NABU dazu sagt."
        breit
      >
        <p>
          Stell ein beliebiges Format ein. Der Rechner zeigt die drei Kennwerte, prüft sie gegen die
          Empfehlungen des NABU und verrät, ob eines der verglichenen Gläser genau dieses Format hat.
          Im Feld rechts siehst du beide Zahlen zugleich: Die Flächen sind die vom NABU genannten
          Bereiche, die grauen Punkte die verglichenen Gläser.
        </p>
        <div className="mt-5">
          <Fernglasrechner glaeser={rechnerGlaeser} nabu={NABU} />
        </div>
      </Kapitel>

      {/* ─────────────────────────── Austrittspupille ─────────────────────────── */}
      <Kapitel
        id="pupille"
        titel="Austrittspupille und Lichtstärke"
        unterzeile="Der Lichtpunkt hinten im Okular — und warum er zur eigenen Pupille passen muss."
      >
        <p>
          Halte ein Fernglas eine Armlänge von dir weg und schau von hinten hinein: Du siehst in
          jedem Okular einen hellen Kreis. Das ist die Austrittspupille, und ihr Durchmesser ist
          Frontlinse geteilt durch Vergrößerung. Ein 8x42 hat 5,25 Millimeter, ein 10x42 nur 4,2.
        </p>
        <p>
          Warum das zählt, formuliert der NABU so:{" "}
          <em>„Die Lichtstärke des Fernglases lässt sich von einer bei Dämmerung maximal geweiteten
          Pupille nur ausnutzen, wenn das Okular eine große Austrittsöffnung hat.“</em> Je dunkler
          es wird, desto weiter öffnet sich die eigene Pupille — und wenn das Glas weniger Licht
          liefert, als das Auge aufnehmen könnte, bleibt das Bild dunkel.
        </p>
        <p>
          Die <strong>Lichtstärke</strong> ist einfach die Austrittspupille zum Quadrat. Der NABU
          gibt die Rechenvorschrift wörtlich an:{" "}
          <em>„Die Lichtstärke errechnet sich, indem man die Frontlinsengröße durch die Vergrößerung
          teilt und das Ergebnis mit sich selbst multipliziert (im Beispiel 40 durch 10 = 4 mal 4 =
          16).“</em>
        </p>
        <Merksatz>
          Bei gleicher Frontlinse kostet mehr Vergrößerung immer Licht. 8x42 kommt auf eine
          Austrittspupille von {komma(austrittspupille(8, 42), 2)} Millimetern, 10x42 nur auf{" "}
          {komma(austrittspupille(10, 42), 2)}. Wer in der Dämmerung beobachtet, zahlt für die
          stärkere Vergrößerung mit einem dunkleren Bild.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── Dämmerungszahl ─────────────────────────── */}
      <Kapitel
        id="daemmerung"
        titel="Die Dämmerungszahl"
        unterzeile="Die einzige Kennzahl, die Vergrößerung und Licht zugleich bewertet."
      >
        <p>
          Die Lichtstärke sagt nur, wie hell das Bild wird. Beim Beobachten in der Dämmerung hilft
          aber auch Vergrößerung, weil ein größeres Bild mehr Details preisgibt. Genau das bildet
          die Dämmerungszahl ab: die Wurzel aus Vergrößerung mal Frontlinse.
        </p>
        <p>
          Der NABU nennt für sie keine Formel, wohl aber einen Zielbereich — sie{" "}
          <em>„sollte zwischen 12 und 25 liegen“</em>. Die Formel steht an anderer Stelle: Im Angebot
          der Bresser Condor 10x50 heißt es, die Optik erzeuge{" "}
          <em>„eine Lichtstärke von 25 und die Dämmerungszahl beträgt 22.36“</em>. Beides lässt sich
          nachprüfen — 50 geteilt durch 10 ergibt 5, mal sich selbst 25; und die Wurzel aus 500 ist
          22,3607. Die Angaben stimmen auf die zweite Stelle.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[30rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-line text-left">
                <th className="py-2 pr-3 font-semibold">Format</th>
                <th className="py-2 pr-3 font-semibold">Austrittspupille</th>
                <th className="py-2 pr-3 font-semibold">Lichtstärke</th>
                <th className="py-2 font-semibold">Dämmerungszahl</th>
              </tr>
            </thead>
            <tbody>
              {([
                [8, 25], [8, 32], [8, 42], [10, 42], [10, 50], [8, 56],
              ] as [number, number][]).map(([v, o]) => (
                <tr key={`${v}x${o}`} className="border-b border-line/60">
                  <td className="py-2 pr-3 font-medium tabular-nums">
                    {v}×{o}
                  </td>
                  <td className="py-2 pr-3 tabular-nums text-muted">
                    {komma(austrittspupille(v, o), 2)} mm
                  </td>
                  <td className="py-2 pr-3 tabular-nums text-muted">{komma(lichtstaerke(v, o))}</td>
                  <td className="py-2 tabular-nums text-muted">{komma(daemmerungszahl(v, o), 2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">
          Alle Werte aus den beiden Zahlen des Formats gerechnet, nicht aus Angeboten übernommen.
        </p>
      </Kapitel>

      {/* ─────────────────────────── Sehfeld ─────────────────────────── */}
      <Kapitel
        id="sehfeld"
        titel="Das Sehfeld — die unterschätzte Zahl"
        unterzeile="Sie steht in keinem Produktnamen, entscheidet aber, ob man den Vogel überhaupt findet."
      >
        <p>
          Das Sehfeld beschreibt, wie breit der Ausschnitt ist, den du auf 1.000 Meter überblickst.
          Der NABU definiert es als{" "}
          <em>„die Größe des überschaubaren Bereiches auf 1000 Meter Distanz“</em> und ergänzt den
          Satz, der beim Kauf am meisten wert ist:{" "}
          <em>„Fliegende Vögel sind mit einem größeren Sehfeld besser auszumachen.“</em>
        </p>
        <p>
          Anders als die drei Kennwerte oben lässt sich das Sehfeld <strong>nicht</strong> aus dem
          Format ausrechnen — es hängt von der Okularkonstruktion ab. Man ist also auf die Angabe im
          Angebot angewiesen, und genau daran scheitern mehrere Gläser hier: Nur {mitSehfeld} von{" "}
          {GLAESER.length} nennen überhaupt eines.
        </p>
        <p>
          Die Spanne ist erheblich. Die {timorn?.marke} {timorn?.name} nennt {timorn?.sehfeld} Meter,
          die {bresser?.marke} {bresser?.name} nur {bresser?.sehfeld}, und das günstigste Glas im
          Vergleich kommt auf 91. Zwischen 144 und 91 Metern liegt rund ein Drittel des Bildes.
        </p>
        <Merksatz>
          Wer ein Fernglas ohne Sehfeldangabe kauft, kauft die wichtigste Zahl ungesehen. Sie steht
          in keinem Produktnamen und folgt aus keiner Formel.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── Nachgerechnet ─────────────────────────── */}
      <Kapitel
        id="nachgerechnet"
        titel="Was passiert, wenn man die Angebote nachrechnet"
        unterzeile="Ein Angebot rechnet richtig, zwei widersprechen sich selbst."
      >
        <p>
          Weil sich die Kennwerte aus dem Format ergeben, lässt sich jede Angabe prüfen. Das haben
          wir für alle sechs Gläser getan, und für zwei weitere, die es deshalb nicht in den
          Vergleich geschafft haben.
        </p>
        <h3 className="mt-5 text-lg font-semibold">Was aufgeht</h3>
        <ul className="mt-2 space-y-2">
          {rechnen.map((g) => (
            <li key={g.asin}>
              <a href={`#${g.asin}`} className="font-medium underline hover:text-accent">
                {g.marke} {g.name}
              </a>{" "}
              <span className="text-muted">— {g.rechnetVor}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-muted">
          Zwei von sechs führen also eine ihrer Kennzahlen vor, und beide liegen richtig. Das klingt
          nach einer niedrigen Hürde, ist aber in dieser Produktgruppe bereits überdurchschnittlich.
        </p>

        <h3 className="mt-6 text-lg font-semibold">Was nicht aufgeht</h3>
        <p className="mt-2">
          Zwei günstige Angebote sind an sich selbst gescheitert und stehen deshalb nicht im
          Vergleich:
        </p>
        <ul className="mt-3 space-y-3">
          <li className="rounded-xl border border-warn/40 bg-warn/5 p-4">
            <strong>Ein 10x42 für rund 60 Euro</strong>, dessen Titel „10x42“ sagt und dessen erstes
            Merkmal mit <em>„Dieses Fernglas verfügt über eine 8-fache Vergrößerung“</em> beginnt.
            Titel und Beschreibung widersprechen sich bei der grundlegendsten aller Angaben — und
            von ihr hängen alle Kennwerte ab. Dazu steht derselbe Absatz über die Okulare zweimal
            wortgleich in der Liste.
          </li>
          <li className="rounded-xl border border-warn/40 bg-warn/5 p-4">
            <strong>Ein 8x42 für rund 80 Euro</strong>, dessen fünf Merkmalspunkte ausschließlich
            aus Stimmungsprosa bestehen — vom Morgen, der sich anders anfühlt, bis zum Fernglas, das
            wieder an die Wasseroberfläche treibt. In der gesamten Beschreibung steht keine einzige
            Zahl: kein Sehfeld, kein Gewicht, kein Prismentyp, keine Austrittspupille.
          </li>
        </ul>
        <Merksatz>
          Ein Angebot, das seine Zahlen nennt, kann man prüfen. Eines, das keine nennt, kann man nur
          glauben. Der Unterschied kostet hier nichts — er ist der ganze Punkt.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── Prisma ─────────────────────────── */}
      <Kapitel
        id="prisma"
        titel="Was sich nicht ausrechnen lässt"
        unterzeile="Vergütung, Prismen und Phasenkorrektur — die Merkmale, bei denen man dem Angebot glauben muss."
      >
        <p>
          Bis hierher ließ sich alles nachprüfen. Bei den folgenden drei Merkmalen hört das auf: Sie
          stehen im Angebot oder nicht, und nachrechnen kann man sie nicht.
        </p>
        <p>
          <strong>Prismentyp.</strong> Dachkantprismen bauen schlank und gerade, Porroprismen
          erzeugen die klassische geknickte Form. Dachkant ist heute die Regel, braucht aber mehr
          Aufwand, um dieselbe Bildqualität zu erreichen. <strong>BaK-4</strong> bezeichnet das
          bessere der beiden üblichen Prismengläser.
        </p>
        <p>
          <strong>Phasenkorrektur.</strong> In Dachkantprismen entsteht ein optischer Fehler, der
          den Kontrast mindert; eine Phasenbeschichtung hebt ihn auf. Ein Dachkantglas ohne
          Phasenkorrektur ist bei gleichem Format sichtbar flauer — und das ist genau das Merkmal,
          das günstige Gläser weglassen und nicht erwähnen. Drei der sechs Gläser hier nennen es, drei nicht.
        </p>
        <p>
          <strong>Vergütung.</strong> „Vollständig mehrschichtvergütet“ (oft FMC) heißt, dass alle
          Glas-Luft-Flächen mehrlagig beschichtet sind. Das ist mehr als „mehrschichtvergütet“, wo
          nur manche Flächen behandelt sind — ein Wortunterschied, der leicht zu überlesen ist.
        </p>
        <p>
          <strong>ED-Glas</strong> mindert Farbsäume an hellen Kanten, was beim Bestimmen von
          Gefieder gegen den Himmel tatsächlich hilft. Im Vergleich wirbt nur ein Glas damit.
        </p>
      </Kapitel>

      {/* ─────────────────────────── Vergleich ─────────────────────────── */}
      <Kapitel
        id="vergleich"
        titel="Technische Daten im Vergleich"
        unterzeile="Gerechnete Werte und Angaben aus den Angeboten, getrennt gehalten."
        breit
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-line text-left">
                <th className="py-2 pr-3 font-semibold">Glas</th>
                <th className="py-2 pr-3 font-semibold">Format</th>
                <th className="py-2 pr-3 font-semibold">AP</th>
                <th className="py-2 pr-3 font-semibold">Dämm.-Zahl</th>
                <th className="py-2 pr-3 font-semibold">Sehfeld</th>
                <th className="py-2 pr-3 font-semibold">Gewicht</th>
                <th className="py-2 font-semibold">Phasenkorrektur</th>
              </tr>
            </thead>
            <tbody>
              {GLAESER.map((g) => (
                <tr key={g.asin} className="border-b border-line/60">
                  <td className="py-2 pr-3">
                    <a href={`#${g.asin}`} className="font-medium underline hover:text-accent">
                      {g.marke} {g.name}
                    </a>
                  </td>
                  <td className="py-2 pr-3 tabular-nums">
                    {g.vergroesserung}×{g.objektiv}
                  </td>
                  <td className="py-2 pr-3 tabular-nums text-muted">
                    {komma(austrittspupille(g.vergroesserung, g.objektiv), 2)} mm
                  </td>
                  <td className="py-2 pr-3 tabular-nums text-muted">
                    {komma(daemmerungszahl(g.vergroesserung, g.objektiv), 2)}
                  </td>
                  <td className="py-2 pr-3 tabular-nums text-muted">
                    {g.sehfeld ? `${g.sehfeld} m` : <span className="text-warn">nicht genannt</span>}
                  </td>
                  <td className="py-2 pr-3 tabular-nums text-muted">
                    {g.gramm ? `${g.gramm} g` : <span className="text-warn">nicht genannt</span>}
                  </td>
                  <td className="py-2 text-muted">
                    {/phasen/i.test(g.prisma) || /phasen/i.test(g.verguetung) ? "genannt" : "nicht genannt"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-muted">
          Austrittspupille und Dämmerungszahl sind aus dem Format gerechnet. Sehfeld, Gewicht und
          Phasenkorrektur stammen aus den Angeboten; wo dort nichts steht, steht hier nichts.
        </p>
      </Kapitel>

      {/* ─────────────────────────── Modelle ─────────────────────────── */}
      <Kapitel
        id="modelle"
        titel="Die Gläser einzeln"
        unterzeile="Sechs Ferngläser, jedes mit dem, was es kann und was es verschweigt."
        breit
      >
        <div className="space-y-10">
          {PRODUKTE.map((s, i) => (
            <Produktbericht
              key={s.asin}
              s={s}
              preis={p.get(s.asin)}
              nummer={i + 1}
              urlErsatz={partnerUrl(s.asin)}
            />
          ))}
        </div>
      </Kapitel>

      {/* ─────────────────────────── Brillenträger ─────────────────────────── */}
      <Kapitel
        id="brille"
        titel="Für Brillenträger"
        unterzeile="Ein Merkmal, das über das halbe Bild entscheidet."
      >
        <p>
          Wer mit Brille durch ein Fernglas schaut, hält das Auge weiter vom Okular entfernt — und
          verliert dadurch Sehfeld. Der NABU beschreibt das Gegenmittel:{" "}
          <em>„Bei Brillenträgern entscheidet der Abstand zwischen Okular und Brille über die volle
          Sehfeldnutzung. Qualitätsferngläser verfügen über verstellbare Okularblenden, sodass das
          Blickfeld mit Brille nicht kleiner wird als ohne.“</em>
        </p>
        <p>
          In Produktbeschreibungen heißen diese Blenden meist{" "}
          <strong>Twist-up-Augenmuscheln</strong>: Man dreht sie für die Nutzung mit Brille ein. Vier
          der sechs Gläser hier nennen sie ausdrücklich. Dazu rät der NABU,{" "}
          <em>„besser mit Brille durchs Fernglas“</em> zu blicken und die Okularblenden dafür zu
          entfernen — also nicht die Brille abzusetzen und mit dem Dioptrienausgleich zu arbeiten.
        </p>
        <p>
          Der <strong>Dioptrienausgleich</strong> ist davon unabhängig: Er gleicht den Unterschied
          zwischen dem linken und dem rechten Auge aus und gehört an jedem brauchbaren Glas dazu.
        </p>
      </Kapitel>

      {/* ─────────────────────────── Unterwegs ─────────────────────────── */}
      <Kapitel
        id="unterwegs"
        titel="Fernglas beim Wandern"
        unterzeile="Das beste Glas ist das, das man dabeihat."
      >
        <p>
          Zwischen dem leichtesten und dem schwersten Glas im Vergleich liegen{" "}
          {(() => {
            const g = GLAESER.filter((x) => x.gramm !== null).map((x) => x.gramm as number);
            return `${Math.max(...g) - Math.min(...g)} Gramm`;
          })()}{" "}
          — mehr als ein halbes Kilo. Das ist der Unterschied zwischen einem Glas, das jede
          Tageswanderung mitkommt, und einem, das zu Hause bleibt, weil der Rucksack schon voll ist.
        </p>
        <p>
          Der NABU nennt für Bergtouren ausdrücklich kompakte 8x25 oder 10x25. Das ist konsequent,
          hat aber seinen Preis: Ein 8x25 kommt auf eine Austrittspupille von{" "}
          {komma(austrittspupille(8, 25), 2)} Millimetern und eine Dämmerungszahl von{" "}
          {komma(daemmerungszahl(8, 25), 2)} — unterhalb des Bereichs, den er selbst als sinnvoll
          angibt. Am hellen Tag merkt man das kaum, am Waldrand in der Dämmerung sofort.
        </p>
        <p>
          Wer vom Parkplatz aus losgeht, hat es leichter als auf einer Mehrtagestour: Das Glas muss
          nur den Tag überstehen, nicht die Woche. Für Touren zu Aussichtspunkten, Seen und
          Wildgehegen findest du Ausgangspunkte über die{" "}
          <Link href="/wanderwege" className="underline hover:text-accent">
            Wanderwege
          </Link>{" "}
          und die{" "}
          <Link href="/ziele" className="underline hover:text-accent">
            Wanderziele
          </Link>
          .
        </p>
      </Kapitel>

      {/* ─────────────────────────── Entscheidung ─────────────────────────── */}
      <Entscheidung s={erste} preis={ep} url={partnerUrl(erste.asin)}>
        <p>
          Weil 389 Gramm der Unterschied zwischen Mitnehmen und Daheimlassen sind — und weil sie als
          eines von drei Gläsern hier phasenkorrigierte BaK-4-Prismen nennt, also das Merkmal, das
          man nicht selbst nachrechnen kann. Achtfache Vergrößerung liegt in dem Bereich, den der
          NABU empfiehlt, und Brillenträger-Okulare samt Dioptrienausgleich sind ausdrücklich
          genannt.
        </p>
        <p className="mt-2 text-muted">
          Wenn du vor allem in der Dämmerung beobachtest, ist sie die falsche Wahl: 32 Millimeter
          Frontlinse sind nach dem NABU eine Tagoptik. Dann nimm die{" "}
          <a href={`#${bresser?.asin}`} className="underline hover:text-accent">
            Bresser Condor 10x50
          </a>{" "}
          — Dämmerungszahl {bresser ? komma(daemmerungszahl(bresser.vergroesserung, bresser.objektiv), 2) : ""},
          dafür 917 Gramm. Willst du das Format, das der NABU für gelegentliches Beobachten nennt,
          und das größte Sehfeld im Vergleich, ist die{" "}
          <a href={`#${timorn?.asin}`} className="underline hover:text-accent">
            Timorn 8x42
          </a>{" "}
          die Wahl: {timorn?.sehfeld} Meter auf 1.000 Meter, und ihre eigenen Angaben gehen beim
          Nachrechnen auf.
        </p>
      </Entscheidung>

      {/* ─────────────────────────── Fragen ─────────────────────────── */}
      <Kapitel
        id="fragen"
        titel="Häufige Fragen"
        unterzeile="Kurz beantwortet, mit Quelle, wo es eine gibt."
      >
        <div className="divide-y divide-line">
          {FRAGEN.map((f) => (
            <details key={f.frage} className="group py-4">
              <summary className="cursor-pointer list-none font-semibold marker:content-none">
                <span className="inline-block w-5 text-accent transition group-open:rotate-90">›</span>
                {f.frage}
              </summary>
              <p className="mt-2 pl-5 leading-relaxed text-muted">{f.antwort}</p>
            </details>
          ))}
        </div>
      </Kapitel>

      {/* ─────────────────────────── Methode ─────────────────────────── */}
      <Kapitel
        id="methode"
        titel="Woher die Angaben stammen"
        unterzeile="Was gerechnet ist, was aus Angeboten kommt und was wir nicht wissen."
      >
        <p>
          Austrittspupille, Lichtstärke und Dämmerungszahl auf dieser Seite sind{" "}
          <strong>gerechnet</strong>, nicht aus Angeboten übernommen — aus den beiden Zahlen des
          Formats nach den oben genannten Formeln. Wo ein Angebot selbst einen dieser Werte nennt,
          steht das ausdrücklich dabei, samt Ergebnis der Prüfung.
        </p>
        <p>
          Alle anderen technischen Angaben — Sehfeld, Gewicht, Nahpunkt, Prismentyp, Vergütung,
          Lieferumfang, Garantie — stammen aus den Produktbeschreibungen bei Amazon und sind so
          übernommen, wie sie dort stehen. Wo eine Angabe fehlt, steht „nicht genannt“ statt einer
          Schätzung. Versandgewichte haben wir bewusst nicht verwendet, weil sie Verpackung und
          Zubehör enthalten.
        </p>
        <p>
          Preise werden bei jedem Seitenaufruf frisch über die Amazon-Schnittstelle geholt und mit
          Abrufzeit angezeigt. {PREISHINWEIS}
        </p>
        <p>
          <strong>Keine eigenen Messungen.</strong> Wir haben keines dieser Gläser optisch
          vermessen. Die Seite leistet zweierlei: Sie rechnet nach, was sich aus den Angaben
          zwingend ergibt, und sie macht sichtbar, welche Angaben fehlen. Über Bildqualität,
          Randschärfe oder Verarbeitung sagt sie nichts — dafür müsste man durchschauen, und der
          NABU rät nicht ohne Grund, mehrere Modelle beim Fachhändler zu vergleichen.
        </p>
        <h3 className="mt-5 text-lg font-semibold">Quellen</h3>
        <ul className="mt-2 space-y-2 text-sm">
          <li>
            <a
              href={NABU.url}
              rel="nofollow noopener"
              target="_blank"
              className="underline hover:text-accent"
            >
              NABU: Tipps zum Fernglaskauf
            </a>{" "}
            — von {NABU.autor}, erschienen in {NABU.quelle}. Quelle für die empfohlene Vergrößerung
            (sieben- bis zehnfach), die Frontlinsenbereiche, die Formel der Lichtstärke, den Bereich
            der Dämmerungszahl von 12 bis 25, das Sehfeld und den Rat an Brillenträger. Der Artikel
            ist zwanzig Jahre alt; an der Optik hat das nichts geändert, am Angebot schon — die
            genannten Formate stammen aus einer Zeit vor den heutigen Einsteigergläsern.
          </li>
          <li>
            Die Formel der Dämmerungszahl nennt der NABU nicht. Sie stammt aus der
            Produktbeschreibung der {bresser?.marke} {bresser?.name}, die für ein 10x50 den Wert
            22,36 angibt — nachgerechnet die Wurzel aus 500.
          </li>
          <li>
            Dass die Austrittspupille Frontlinse geteilt durch Vergrößerung ist, folgt aus der
            Lichtstärke-Formel des NABU und wird von der Beschreibung der {timorn?.marke}{" "}
            {timorn?.name} bestätigt, die für ein 8x42 eine Austrittspupille von 5,2 Millimetern
            nennt.
          </li>
        </ul>
      </Kapitel>

      {/* ─────────────────────────── Passend dazu ─────────────────────────── */}
      <aside className="mt-14 rounded-3xl border border-line bg-sand px-6 py-7 sm:px-8">
        <h2 className="text-xl font-bold tracking-tight">Passend dazu</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            ["/ausruestung/sonnenbrille", "Sonnenbrille", "Die andere Optik, die mitkommt — und ihre Kategorien."],
            ["/ausruestung/wanderrucksack", "Wanderrucksack", "Wohin das Fernglas kommt, damit es griffbereit bleibt."],
            ["/ziele", "Wanderziele", "Aussichtspunkte, Seen und Wildgehege als Ausgangspunkt."],
            ["/ausruestung", "Alle Ausrüstungsvergleiche", "Die Übersicht über alle Kaufberatungen."],
          ].map(([href, t, u]) => (
            <li key={href}>
              <Link
                href={href}
                className="block rounded-2xl border border-line bg-card px-4 py-3 transition hover:border-accent"
              >
                <span className="font-semibold">{t}</span>
                <span className="mt-0.5 block text-sm text-muted">{u}</span>
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      <Merkleiste
        name={`${erste.marke} ${erste.name}`}
        preis={ep?.anzeige}
        zeit={zeitVon(erste.asin)}
        bild={ep?.bildKlein}
        url={ep?.url ?? partnerUrl(erste.asin)}
        oben="uebersicht"
        unten="methode"
      />
    </div>
  );
}
