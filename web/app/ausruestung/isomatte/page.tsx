import type { Metadata } from "next";
import Link from "next/link";
import Brotkrumen from "@/components/Brotkrumen";
import Rwertrechner from "@/components/ausruestung/Rwertrechner";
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
import { MATTEN, NORM, LESARTEN, QUELLEN, FRAGEN, alsProdukt, komma } from "@/lib/ausruestung/isomatte";
import { stand as seitenstand, standMonat } from "@/lib/stand";
import { jsonLd } from "@/lib/format";
import { titel, beschreibung } from "@/lib/meta";
import { SITE } from "@/lib/site";

export const revalidate = 3600;

/*
 * Ziel ist "r wert isomatte" (1.600 Suchen im Monat). Die Trefferliste dort
 * besteht aus Bergzeit, Globetrotter, outdoortrends, Transa, VAUDE und Reddit
 * — Ratgeberartikel, kein Testpublisher. "isomatte test" (720) wurde geprüft
 * und verworfen: FAZ, Stiftung Warentest, OUTDOOR, Vergleich.org.
 *
 * Was diese Seite von den sechs Ratgebern unterscheidet, die dort schon
 * stehen: Sie behauptet nicht, der R-Wert ließe sich in Grad Celsius
 * umrechnen. Genau das tun die anderen, und ihre Tabellen widersprechen sich.
 */
const TITEL =
  "Isomatte und R-Wert: was die Zahl misst, was sie nicht sagt — und sechs Matten im Vergleich";

export const metadata: Metadata = {
  title: titel("Isomatte R-Wert: Norm, Tabellen und 6 Matten"),
  description: beschreibung(
    "Was der R-Wert nach ASTM F3340 misst, warum es keine Umrechnung in Grad gibt, ob sich zwei Matten addieren — und sechs Isomatten im Vergleich, mit Rechner.",
  ),
  alternates: { canonical: "/ausruestung/isomatte" },
};

const KAPITEL: [string, string][] = [
  ["rwert", "Was der R-Wert misst"],
  ["temperatur", "Bis wie viel Grad reicht welcher R-Wert?"],
  ["rechner", "Der Rechner: zwei Lesarten nebeneinander"],
  ["norm", "Warum alte R-Werte nicht vergleichbar sind"],
  ["stapeln", "Zwei Matten übereinander"],
  ["billig", "Warum günstige Matten die höchsten Werte versprechen"],
  ["bauart", "Luft, selbstaufblasend oder Schaum"],
  ["vergleich", "Technische Daten im Vergleich"],
  ["modelle", "Die Matten einzeln"],
  ["gewicht", "Gewicht gegen Wärme"],
  ["pflege", "Lagern und reparieren"],
  ["fragen", "Häufige Fragen"],
  ["methode", "Woher die Angaben stammen"],
];

export default async function Isomatte() {
  const datum = seitenstand("/ausruestung/isomatte");
  const p = await preise(MATTEN.map((m) => m.asin));

  const PRODUKTE = MATTEN.map(alsProdukt);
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
  // Der sichtbare Stand ist der inhaltliche, nicht der Tag des Abrufs.
  const stand = standMonat("/ausruestung/isomatte");

  const faltmatte = MATTEN[MATTEN.length - 1];
  const rechnerMatten = MATTEN.filter((m) => m.rwert !== null).map((m) => ({
    name: `${m.marke} ${m.name}`,
    anker: m.asin,
    rwert: m.rwert,
    gramm: m.gramm,
  }));

  /* Wie viele Angebote die Norm überhaupt beim Namen nennen — eine Zahl, die
     die Seite im Einstieg behauptet und die aus den Daten kommen muss. */
  const mitNorm = MATTEN.filter((m) => m.nachAstm).length;
  const ohneWert = MATTEN.filter((m) => m.rwert === null).length;

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: TITEL,
            url: `${SITE}/ausruestung/isomatte`,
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
        aktuell="Isomatte"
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
          Fast jeder Isomatten-Ratgeber zeigt eine Tabelle, die R-Werte in Außentemperaturen
          übersetzt. Diese Tabellen stehen nicht in der Norm — sie stammen von Händlern, und sie
          widersprechen sich. Für „Sommer“ nennt die eine Quelle 0 bis 2, die andere 1 bis 3.
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Der <a href="#rechner" className="underline hover:text-accent">Rechner weiter unten</a>{" "}
          macht deshalb das Gegenteil einer Tabelle: Er zeigt beide Lesarten nebeneinander und
          markiert, wo sie auseinandergehen. Dazu sechs Matten, von denen {mitNorm} die Norm im
          Angebot beim Namen nennen und {ohneWert} ausgerechnet keinen R-Wert angibt — die
          Faltmatte, die man zum Unterlegen kauft.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2 text-sm">
          {[
            `${MATTEN.length} Isomatten verglichen`,
            "Rechner mit Stapel-Funktion",
            "Was die Norm wirklich sagt",
            "Warum billige Matten R 9 versprechen",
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
          nichts. Was die Zahl in der dritten Spalte bedeutet, steht im{" "}
          <a href="#rwert" className="underline hover:text-accent">ersten Kapitel</a>.
        </p>
        <div className="mt-5">
          <Uebersicht
            kennwertTitel="R-Wert"
            kennwertLeer="k. A."
            zeilen={PRODUKTE.map((s, i) => ({
              s,
              preis: p.get(s.asin),
              fuer: MATTEN[i].abzeichen,
              url: partnerUrl(s.asin),
            }))}
          />
        </div>
        <p className="mt-2 text-xs text-muted">
          {PREISHINWEIS} „k. A.“: Das kaufbare Angebot nennt keinen R-Wert.
        </p>
      </section>

      <div className="mt-12">
        <Inhalt eintraege={KAPITEL} />
      </div>

      {/* ─────────────────────────── 1 ─────────────────────────── */}
      <Kapitel
        id="rwert"
        titel="Was der R-Wert misst"
        unterzeile="Eine Zahl für eine Matte, gemessen zwischen zwei Platten."
      >
        <p>
          Der R-Wert beschreibt, wie gut eine Isomatte den Wärmestrom vom Körper in den Boden
          bremst. Je höher die Zahl, desto mehr Isolierung. Gemessen wird nach einer Norm von ASTM
          International mit der Nummer{" "}
          <a href={NORM.url} className="underline hover:text-accent" rel="noopener" target="_blank">
            {NORM.nummer}
          </a>
          , deren Titel übersetzt „Prüfverfahren für den Wärmedurchlasswiderstand von Campingmatten
          mit einer Guarded-Hot-Plate-Apparatur“ lautet. Stand ist der {NORM.stand}; zuständig ist
          dort das {NORM.gremium}.
        </p>
        <p>
          Das Verfahren im Kern: Die Matte liegt unter gleichbleibendem Anpressdruck zwischen einer
          beheizten und einer gekühlten Platte, und gemessen wird, wie viel Wärme hindurchgeht.
          Entscheidend sind zwei Festlegungen, die man kennen muss, um die Zahl richtig zu lesen.
          Erstens wird eine Matte gemessen, nicht ein Aufbau. Zweitens schließt die Norm abnehmbare
          Zusatzisolierung ausdrücklich aus und nennt als Beispiele Schlafsäcke und Mattenbezüge.
        </p>
        <p>
          Daraus folgt die wichtigste Einschränkung: Der R-Wert sagt etwas über die Matte, nicht
          über deine Nacht. Der Anwendungsbereich der Norm selbst hält fest, dass der Wert nicht
          immer mit der tatsächlichen Isolationsleistung übereinstimmt — genannt werden Randverluste,
          unbedeckte Flächen, veränderte Kompression und die Schlafposition. Wer sich nachts dreht
          und halb neben der Matte liegt, bekommt die gemessene Leistung nicht.
        </p>
        <Merksatz>
          Der R-Wert ist eine Eigenschaft der Matte, keine Vorhersage über dich. Schlafsack,
          Kleidung, Untergrund und Schlafposition stecken nicht darin.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── 2 ─────────────────────────── */}
      <Kapitel
        id="temperatur"
        titel="Bis wie viel Grad reicht welcher R-Wert?"
        unterzeile="Die meistgestellte Frage — und die ehrliche Antwort lautet: Das weiß niemand."
      >
        <p>
          Diese Frage treibt jeden um, der eine Matte kauft, und fast jede Ratgeberseite beantwortet
          sie mit einer Tabelle. Nur: Diese Tabellen haben ihre Zahlen nicht aus der Norm. Der frei
          einsehbare Teil von {NORM.nummer} ordnet dem R-Wert keine Außentemperaturen zu, und auch
          keine Jahreszeiten. Er beschreibt ein Messverfahren, mehr nicht.
        </p>
        <p>
          Dass es keine amtliche Zuordnung gibt, sieht man am deutlichsten daran, wie weit die
          kursierenden Einteilungen auseinanderliegen:
        </p>
        <ul className="ml-5 list-disc space-y-2 text-muted marker:text-accent">
          <li>
            Für <strong className="text-foreground">Sommer</strong> nennt eine Herstellerangabe von
            Sea to Summit den Bereich 0 bis 2, eine Fachredaktion dagegen 1 bis 3.
          </li>
          <li>
            Für <strong className="text-foreground">drei Jahreszeiten</strong> steht 2 bis 4 gegen 3
            bis 5.
          </li>
          <li>
            Die oft kopierte Staffelung „1–2 / 2–4 / 4–6 / über 6“ ließ sich in keiner Hersteller-
            oder Primärquelle nachweisen; sie zirkuliert zwischen Blogs, die voneinander abschreiben.
          </li>
        </ul>
        <p>
          Eine Matte mit R 4,2 ist nach der einen Lesart eine Wintermatte und nach der anderen eine
          für drei Jahreszeiten. Das ist kein Detail, sondern der Unterschied zwischen einer kalten
          und einer brauchbaren Nacht. Wer eine Umrechnung in Grad Celsius anbietet, hat sie sich
          ausgedacht — auch Exped hält fest, dass der Standard die Messung definiert, aber keine
          Außentemperaturbereiche angibt.
        </p>
        <p>
          Was bleibt, ist trotzdem viel wert: Seit es die Norm gibt, lassen sich zwei Matten
          <strong> miteinander</strong> vergleichen. R 7,3 isoliert mehr als R 4,2, und zwar
          messbar. Nur der Sprung von der Zahl zur Gradangabe ist der, den niemand belegen kann.
        </p>
        <Merksatz>
          Der R-Wert taugt zum Vergleichen, nicht zum Vorhersagen. Nutze ihn, um zwei Matten
          gegeneinander zu halten — nicht, um eine Nachttemperatur auszurechnen.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── 3 ─────────────────────────── */}
      <Kapitel
        id="rechner"
        titel="Der Rechner: zwei Lesarten nebeneinander"
        unterzeile="Matte wählen, Faltmatte dazulegen — und sehen, wo die Quellen sich uneins sind."
        breit
      >
        <div className="max-w-3xl space-y-5">
          <p>
            Statt einer Tabelle, die so tut, als wäre die Sache entschieden, zeigt der Rechner beide
            Einteilungen gleichzeitig. Wo sie zum selben Urteil kommen, kannst du dich darauf
            verlassen. Wo sie auseinandergehen, weißt du wenigstens, dass du im Graubereich bist —
            und das ist mehr, als eine einzelne Tabelle dir je sagen würde.
          </p>
        </div>
        <Rwertrechner
          matten={rechnerMatten}
          lesarten={LESARTEN}
          faltmatte={{
            name: `${faltmatte.marke} ${faltmatte.name}`,
            rwert: 2,
            gramm: faltmatte.gramm ?? 410,
            herkunft:
              "aus einer derzeit nicht lieferbaren Variante desselben Modells — das kaufbare Angebot nennt keinen",
          }}
        />
        <div className="max-w-3xl space-y-5">
          <p>
            Zwei Dinge kann der Rechner nicht, und keine Tabelle kann sie. Er kennt{" "}
            <strong>deinen Schlafsack nicht</strong>, der mindestens so viel über die Nacht
            entscheidet wie die Matte. Und er kennt <strong>dich nicht</strong>: Wer kalt schläft,
            braucht bei gleichem Wetter mehr Isolierung, und das ist der Grund, warum Therm-a-Rest
            die Damenversion der XLite mit dem höheren R-Wert baut.
          </p>
        </div>
      </Kapitel>

      {/* ─────────────────────────── 4 ─────────────────────────── */}
      <Kapitel
        id="norm"
        titel="Warum alte R-Werte nicht vergleichbar sind"
        unterzeile="Vor 2018 maß jeder Hersteller, wie er wollte."
      >
        <p>
          Bis zur ersten Fassung der Norm im November 2018 gab es kein gemeinsames Verfahren. Jeder
          Hersteller prüfte nach eigenen Methoden, unter eigenen Bedingungen — mit dem Ergebnis, dass
          die Zahlen zwischen Marken schlicht nicht vergleichbar waren. In der Begründung für die
          Norm heißt es, die Werte seien wegen ungeeigneter Prüfansätze und Prüfbedingungen nicht
          immer vergleichbar oder reproduzierbar gewesen.
        </p>
        <p>
          Beim Umstellen änderten sich die Angaben, und zwar in beide Richtungen. Zwei Beispiele aus
          genau den Marken, die auf dieser Seite stehen: Die Therm-a-Rest NeoAir XLite stieg von 3,2
          auf 4,2, die Sea to Summit Ether Light XT Insulated fiel von 3,8 auf 3,2. An den Matten
          selbst hatte sich nichts geändert — nur daran, wie gemessen wurde.
        </p>
        <p>
          Praktisch heißt das: Eine Zahl aus einem älteren Test, einem alten Katalog oder einer
          Kleinanzeige ist nur dann mit den heutigen vergleichbar, wenn sie nach der Norm ermittelt
          wurde. Steht im Angebot nur „R-Wert 5“ ohne Hinweis auf ASTM, ist offen, woher die Zahl
          stammt. Von den sechs Matten hier nennen {mitNorm} die Norm ausdrücklich.
        </p>
        <Merksatz>
          Eine R-Wert-Angabe ohne Nennung der Norm ist keine Lüge, aber auch kein Versprechen. Der
          Hinweis „nach ASTM“ ist das, worauf es ankommt.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── 5 ─────────────────────────── */}
      <Kapitel
        id="stapeln"
        titel="Zwei Matten übereinander"
        unterzeile="Der günstigste Weg zur Wintermatte — mit einem Vorbehalt, den kaum jemand nennt."
      >
        <p>
          Wer im Winter draußen schläft, braucht nicht zwingend die teuerste Matte. Eine
          Faltmatte aus Schaum unter die vorhandene Luftmatte gelegt, und der Aufbau isoliert
          deutlich besser. Die Faltmatte kostet rund 50 Euro, wiegt 410 Gramm und kann nicht platzen
          — sie schützt die Luftmatte gleich mit vor Steinen und Dornen.
        </p>
        <p>
          Die übliche Rechnung lautet: Die R-Werte addieren sich. Physikalisch stimmt das für eine
          echte Reihenschaltung zweier Widerstände. Und hier kommt der Vorbehalt, den die
          Produktseiten nicht erwähnen:{" "}
          <strong>
            Dass sich R-Werte beim Stapeln addieren, ist eine Herstelleraussage, und eine
            veröffentlichte Messung an einem Stapel gibt es offenbar nicht.
          </strong>{" "}
          Die Norm misst eine einzelne Matte und schließt abnehmbare Zusatzisolierung aus; über
          gestapelte Matten sagt ihr frei einsehbarer Teil nichts. In der Praxis stört zudem, dass
          sich beim Stapeln Kompression, eingeschlossene Luftschichten und Konvektion verändern.
        </p>
        <p>
          Als Planungshilfe ist die Addition trotzdem brauchbar, und der Rechner oben führt sie vor.
          Nur sollte man sie als Näherung behandeln und nicht als Zusage. Übrigens gehört der Schaum
          nach unten — aber aus praktischen Gründen, nämlich wegen Stabilität und Pannenschutz, nicht
          aus thermischen.
        </p>
        <Merksatz>
          Eine Faltmatte für 50 Euro unter der Sommermatte bringt dich rechnerisch in den
          Winterbereich. Gerechnet, nicht gemessen — aber ein weit besseres Geschäft als eine zweite
          Luftmatte.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── 6 ─────────────────────────── */}
      <Kapitel
        id="billig"
        titel="Warum günstige Matten die höchsten Werte versprechen"
        unterzeile="Eine Norm ohne Prüfinstanz ist eine Empfehlung."
      >
        <p>
          Bei der Recherche für diesen Vergleich fiel ein Muster auf, das sich schwer anders deuten
          lässt. Die wärmste Matte von Therm-a-Rest kostet über 230 Euro und wird mit R 7,3
          angegeben. Die Sea to Summit für 330 Euro nennt 7,4. Und dann gibt es
          selbstaufblasende Matten für unter 80 Euro, die im Titel R 9,6 oder 10,9 führen, eine für
          rund 50 Euro mit 9,5 und eine Campingmatratze mit der Angabe 13.
        </p>
        <p>
          Dass eine Matte für ein Fünftel des Preises um die Hälfte besser isoliert als das
          Spitzenmodell zweier Hersteller, die seit Jahrzehnten Isomatten bauen, ist
          unwahrscheinlich. Wahrscheinlicher ist die schlichte Erklärung: Es gibt eine Norm, aber
          keine Instanz, die jemanden zur Messung verpflichtet oder Angaben nachprüft. Wer eine Zahl
          hinschreibt, muss nicht sagen, woher sie kommt.
        </p>
        <p>
          Ein Beispiel aus der Recherche, das für sich spricht: Bei einer dieser Matten besteht die
          komplette Merkmalsliste im Angebot aus fünfmal demselben Satz — „Isomatte
          Selbstaufblasend“. Keine Dicke, kein Gewicht, kein Material, und der R-Wert steht nur im
          Produkttitel. Solche Modelle sind hier nicht im Vergleich, weil sich über sie nichts
          schreiben ließe, was einem Vergleich standhält.
        </p>
        <p>
          Woran man eine belastbare Angabe erkennt, ist zum Glück einfach: Das Angebot nennt die
          Norm beim Namen, gibt je Größe eigene Werte an und nennt daneben Gewicht, Dicke und
          Material. Die vier Matten hier, die das tun, liegen alle zwischen 2,2 und 7,4 — ein
          Bereich, der sich mit dem deckt, was Hersteller mit Ruf zu verlieren angeben.
        </p>
        <Merksatz>
          Eine R-Wert-Angabe jenseits von 8 an einer Matte unter hundert Euro ist ein Grund für
          Misstrauen, nicht für Vorfreude.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── 7 ─────────────────────────── */}
      <Kapitel
        id="bauart"
        titel="Luft, selbstaufblasend oder Schaum"
        unterzeile="Drei Bauarten, drei verschiedene Arten zu scheitern."
      >
        <p>
          <strong>Luftmatten</strong> bieten das beste Verhältnis von Wärme zu Gewicht und packen
          sich am kleinsten. Die Isolierung kommt aus reflektierenden Innenlagen und einer
          Kammerstruktur, die die Luft am Zirkulieren hindert. Ihr Risiko ist das Loch: Eine undichte
          Luftmatte beendet die Nacht. Deshalb gehört ein Reparaturkit dazu, und bei den vier
          Modellen hier ist es jeweils dabei.
        </p>
        <p>
          <strong>Schaummatten</strong> können nicht kaputtgehen. Sie brauchen kein Aufblasen,
          kosten wenig und taugen unterwegs als Sitzunterlage. Dafür sind sie hart, isolieren pro
          Gramm schlechter und lassen sich nicht klein packen — sie wandern außen an den Rucksack.
          Als alleinige Matte sind sie eine Entscheidung gegen bequemen Schlaf, als Unterlage sind
          sie unschlagbar.
        </p>
        <p>
          <strong>Selbstaufblasende Matten</strong> kombinieren einen offenporigen Schaumkern mit
          Luft: Ventil auf, der Schaum zieht sich auseinander und saugt Luft an. Sie liegen bequemer
          als Schaum und sind robuster als reine Luftmatten, wiegen aber mehr als beide und packen
          sich größer. Für Autocamping und Hütten mit Anfahrt eine gute Wahl, fürs Trekking selten.
        </p>
        <p>
          Für Touren von einem Wanderparkplatz aus, also mit Anfahrt und dann zu Fuß weiter, sind
          Luftmatten die übliche Wahl — oft mit einer Faltmatte als Unterlage, siehe das{" "}
          <a href="#stapeln" className="underline hover:text-accent">Kapitel zum Stapeln</a>.
        </p>
      </Kapitel>

      {/* ─────────────────────────── 8 ─────────────────────────── */}
      <Kapitel
        id="vergleich"
        titel="Technische Daten im Vergleich"
        unterzeile="Alles aus den Angeboten. „nicht genannt“ heißt: Dort steht nichts."
        breit
      >
        <div className="overflow-x-auto rounded-2xl border border-line bg-card">
          <table className="w-full min-w-[52rem] text-left text-[0.93rem]">
            <thead className="border-b border-line bg-sand/60 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3">Modell</th>
                <th className="px-4 py-3">R-Wert</th>
                <th className="px-4 py-3">Norm genannt</th>
                <th className="px-4 py-3">Gewicht</th>
                <th className="px-4 py-3">Dicke</th>
                <th className="px-4 py-3">Bauart</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {MATTEN.map((m) => (
                <tr key={m.asin}>
                  <td className="px-4 py-3">
                    <a href={`#${m.asin}`} className="font-medium underline decoration-line hover:text-accent">
                      {m.marke} {m.name}
                    </a>
                  </td>
                  <td className="px-4 py-3 text-lg font-bold tabular-nums">
                    {m.rwert === null ? <span className="text-sm font-normal text-muted">nicht genannt</span> : komma(m.rwert)}
                  </td>
                  <td className={`px-4 py-3 ${m.nachAstm ? "text-muted" : "text-warn"}`}>
                    {m.nachAstm ? "ja, ASTM" : "nein"}
                  </td>
                  <td className="px-4 py-3 tabular-nums text-muted">{m.gramm ? `${m.gramm} g` : "—"}</td>
                  <td className="px-4 py-3 tabular-nums text-muted">{m.dickeCm ? `${komma(m.dickeCm)} cm` : "—"}</td>
                  <td className="px-4 py-3 text-muted">{m.bauart}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-3xl text-sm text-muted">
          Die Spalte „Norm genannt“ sagt nicht, ob gemessen wurde — nur, ob das Angebot die Norm
          erwähnt. Bei der XTherm steht der Wert 7,3 ohne diesen Zusatz da, obwohl derselbe
          Hersteller ihn bei zwei anderen Modellen nennt. Gewichte sind die Herstellerangaben aus
          dem Produkttext, nicht die Versandgewichte.
        </p>
      </Kapitel>

      {/* ─────────────────────────── 9 ─────────────────────────── */}
      <Kapitel
        id="modelle"
        titel="Die Matten einzeln"
        unterzeile="Sechs Modelle, je mit dem, was dagegen spricht."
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
        <p className="max-w-3xl text-muted">
          Vier der sechs Matten stammen von Therm-a-Rest, zwei von Sea to Summit. Das ist kein
          Markenbekenntnis, sondern das Ergebnis der Auswahl: Wir haben alle lieferbaren Modelle
          danach sortiert, ob ihr Angebot R-Wert, Gewicht, Maße und Bauart nennt — und am Ende
          blieben fast nur diese beiden Hersteller übrig. Geprüft und verworfen wurden unter anderem
          eine selbstaufblasende Matte für 80 Euro, deren Merkmalsliste fünfmal denselben Satz
          wiederholt, und mehrere Modelle, für die es kein kaufbares Angebot gab.
        </p>
      </Kapitel>

      {/* ─────────────────────────── 10 ─────────────────────────── */}
      <Kapitel
        id="gewicht"
        titel="Gewicht gegen Wärme"
        unterzeile="Die Rechnung, die man vor dem Preis anstellen sollte."
      >
        <p>
          Ein R-Wert allein sagt wenig, solange das Gewicht danebensteht. In diesem Vergleich reicht
          die Spanne von 340 bis 790 Gramm, und die Reihenfolge ist aufschlussreich: Die leichteste
          Matte ist nicht die am schlechtesten isolierende. Die NeoAir XLite bringt R 4,2 bei 340
          Gramm, die Venture nur R 2,2 bei 540 Gramm — 200 Gramm mehr für die halbe Isolierung.
        </p>
        <p>
          Am oberen Ende wird es ähnlich deutlich. Die Sea to Summit Ether Light XR Pro liefert 7,4
          bei 790 Gramm, die Therm-a-Rest XTherm 7,3 bei 652 Gramm. Für ein Zehntel R-Wert zahlt man
          138 Gramm und rund hundert Euro mehr. Dafür bekommt man zehn statt siebeneinhalb Zentimeter
          Dicke, und auf unebenem Boden ist das kein Nebeneffekt.
        </p>
        <p>
          Wer das Gewicht ernst nimmt, sollte außerdem das Packmaß mitdenken. Faltmatten wiegen
          wenig, lassen sich aber nicht komprimieren und hängen außen am Rucksack. Für eine Tour, bei
          der man durch dichten Wald oder über Klettersteige geht, ist das ein Nachteil, den keine
          Gewichtstabelle zeigt.
        </p>
      </Kapitel>

      {/* ─────────────────────────── 11 ─────────────────────────── */}
      <Kapitel id="pflege" titel="Lagern und reparieren">
        <p>
          Isomatten gehören offen gelagert, nicht zusammengerollt im Packsack. Bei
          selbstaufblasenden Matten setzt sich sonst der Schaumkern, und die Matte verliert über die
          Jahre an Dicke und Isolierung. Ventil auf, flach unters Bett oder locker gerollt in den
          Schrank — das ist die ganze Pflege.
        </p>
        <p>
          Wer mit dem Mund aufbläst, bringt Feuchtigkeit ins Innere, die dort bleibt und schimmeln
          kann. Genau dafür liegt den besseren Matten ein Pumpsack bei, und er ist kein Zubehör,
          sondern Teil der Konstruktion. Bei vier der sechs Matten hier ist er dabei.
        </p>
        <p>
          Ein Loch findet man, indem man die aufgeblasene Matte abschnittsweise in Wasser drückt
          oder mit Seifenlauge einstreicht und nach Blasen sucht. Reparaturflicken sind bei den
          Therm-a-Rest-Modellen im Lieferumfang. Unterwegs hilft Gewebeband als Notlösung — und die
          Faltmatte darunter, die genau deshalb mehr ist als nur Isolierung.
        </p>
      </Kapitel>

      <Entscheidung s={erste} preis={ep} url={partnerUrl(erste.asin)}>
        <p>
          Weil sie die beste Rechnung aus Wärme und Gewicht aufmacht und ihre Zahlen überprüfbar
          hinschreibt: R 4,2 nach ASTM bei 340 Gramm, dazu für jede Größe ein eigener Wert und eine
          Erklärung, was der R-Wert überhaupt ist. Kein anderes Angebot im Vergleich geht so
          sorgfältig mit der Zahl um, um die es hier geht.
        </p>
        <p className="mt-2 text-muted">
          Für Nächte auf Schnee nimm die{" "}
          <a href={`#${MATTEN[1].asin}`} className="underline hover:text-accent">
            NeoAir XTherm NXT MAX
          </a>{" "}
          — R 7,3 bei 652 Gramm und damit das bessere Geschäft als die teurere Sea to Summit. Wenn
          das Geld knapp ist und die Nächte kalt werden, ist der günstigste Weg nicht eine zweite
          Luftmatte, sondern die{" "}
          <a href={`#${faltmatte.asin}`} className="underline hover:text-accent">
            Z Lite Sol
          </a>{" "}
          für rund 50 Euro unter der vorhandenen Matte.
        </p>
      </Entscheidung>

      {/* ─────────────────────────── 12 ─────────────────────────── */}
      <Kapitel id="fragen" titel="Häufige Fragen">
        <div className="divide-y divide-line rounded-2xl border border-line bg-card">
          {FRAGEN.map((f) => (
            <details key={f.frage} className="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {f.frage}
                <span aria-hidden className="text-muted transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-muted">{f.antwort}</p>
            </details>
          ))}
        </div>
      </Kapitel>

      {/* ─────────────────────────── 13 ─────────────────────────── */}
      <Kapitel id="methode" titel="Woher die Angaben stammen">
        <p>
          Nummer, Titel, Gremium und Stand der Norm stammen vom Herausgeber selbst, also aus dem
          öffentlich einsehbaren Katalogeintrag von ASTM International. Der Normtext ist
          kostenpflichtig; wiedergegeben ist hier nur, was im frei sichtbaren Anwendungsbereich
          steht, und das sinngemäß. Was die Norm nicht enthält — Temperaturen, Jahreszeiten, eine
          Umrechnung — lässt sich dementsprechend nur für diesen frei einsehbaren Teil belegen, und
          genau so steht es oben.
        </p>
        <p>
          Die Einordnung der Jahreszeitentabellen, die Angaben zur Umstellung 2018 und die
          Darstellung zum Stapeln stützen sich auf eine deutschsprachige Zusammenstellung zur Norm,
          die ihre eigenen Quellen offenlegt und zwischen Norminhalt, Herstellerangabe und eigener
          Einschätzung unterscheidet. Das ist eine Sekundärquelle und als solche verlinkt — sie
          ersetzt den Normtext nicht.
        </p>
        <p>
          Alle technischen Angaben zu den sechs Matten stammen aus den Angeboten selbst. Wo dort
          nichts steht, steht hier „nicht genannt“. Einen aktuellen unabhängigen Test, der diese
          sechs Modelle gegeneinander gemessen hätte, haben wir nicht gefunden und geben deshalb
          auch keinen wieder.
        </p>
        <ul className="space-y-2 text-[0.95rem] text-muted">
          <li>
            <a href={QUELLEN.astm} className="underline hover:text-accent" rel="noopener" target="_blank">
              ASTM International: {NORM.nummer}
            </a>{" "}
            — Katalogeintrag mit Titel, Gremium und Stand ({NORM.stand}), Vorgängerfassung{" "}
            {NORM.vorgaenger}.
          </li>
          <li>
            <a href={QUELLEN.outdoorberater} className="underline hover:text-accent" rel="noopener" target="_blank">
              Outdoorberater: Der R-Wert nach ASTM F3340
            </a>{" "}
            — Sekundärquelle zur Umstellung 2018, zu den widersprüchlichen Jahreszeitentabellen und
            zum Stapeln.
          </li>
        </ul>
      </Kapitel>

      {/* ─────────────────────────── Passend dazu ─────────────────────────── */}
      <aside className="mt-14 rounded-3xl border border-line bg-sand px-6 py-7 sm:px-8">
        <h2 className="text-xl font-bold tracking-tight">Passend dazu</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            ["/ausruestung/huettenschlafsack", "Hüttenschlafsack", "Auf der Hütte Pflicht — und dort braucht es keine Matte."],
            ["/ausruestung/huettentour", "Hüttentour: die ganze Ausrüstung", "Was für mehrere Tage in den Rucksack gehört."],
            ["/ausruestung/wanderrucksack", "Wanderrucksack", "Wohin die Matte kommt — innen oder außen."],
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
