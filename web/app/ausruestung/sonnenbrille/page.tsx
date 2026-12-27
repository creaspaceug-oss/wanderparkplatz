import type { Metadata } from "next";
import Link from "next/link";
import Brotkrumen from "@/components/Brotkrumen";
import Filterrechner from "@/components/ausruestung/Filterrechner";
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
  BRILLEN,
  KATEGORIEN,
  GELAENDE,
  QUELLEN,
  FRAGEN,
  alsProdukt,
  darfFahren,
} from "@/lib/ausruestung/sonnenbrille";
import { stand as seitenstand, standMonat } from "@/lib/stand";
import { jsonLd } from "@/lib/format";
import { titel, beschreibung } from "@/lib/meta";
import { SITE } from "@/lib/site";

/*
 * Stündlich — wie auf allen Partnerseiten. Amazon erlaubt kein
 * Zwischenspeichern von Preisen über 24 Stunden.
 */
export const revalidate = 3600;

/*
 * Das Cluster: "gletscherbrille" (1.900 Suchen im Monat), "sonnenbrille
 * kategorie 4" (590), "sonnenbrille wandern" (590), "sonnenbrille bergsteigen"
 * (260), "filterkategorie sonnenbrille" (110). Die SERP zu "sonnenbrille
 * kategorie 4" mischt Shops mit echten Ratgebern — Mister Spex, Globetrotter,
 * Apollo — und dem Bundesamt für Strahlenschutz. Dort will Google Erklärung,
 * nicht nur Produkte, und darum geht diese Seite dorthin.
 *
 * "Schneeblindheit" (1.300) wird bewusst NICHT angesteuert: Diese SERP gehört
 * Krankenkassen, Augenkliniken und der Wikipedia. Medizinische Autorität haben
 * wir nicht und beanspruchen sie auch nicht — das Thema kommt nur als
 * Vorbeugung vor, dort, wo es zur Ausrüstung gehört.
 */
const TITEL =
  "Sonnenbrille zum Wandern: welche Filterkategorie du brauchst — und welche du am Steuer nicht tragen darfst";

export const metadata: Metadata = {
  title: titel("Sonnenbrille zum Wandern: Filterkategorie 2, 3 oder 4?"),
  description: beschreibung(
    "Welche Filterkategorie Wald, Fels und Gletscher verlangen, warum Kategorie 4 im Straßenverkehr nicht zugelassen ist und sechs Brillen im Vergleich — mit Berater.",
  ),
  alternates: { canonical: "/ausruestung/sonnenbrille" },
};

const KAPITEL: [string, string][] = [
  ["kategorien", "Die fünf Filterkategorien"],
  ["auto", "Kategorie 4 und das Steuer"],
  ["berater", "Welche Kategorie dein Gelände verlangt"],
  ["gletscher", "Was eine Gletscherbrille ausmacht"],
  ["uv", "Tönung und UV-Schutz sind zwei Dinge"],
  ["schnee", "Warum Schnee das Problem verdoppelt"],
  ["merkmale", "Woran du eine brauchbare Brille erkennst"],
  ["vergleich", "Technische Daten im Vergleich"],
  ["modelle", "Die Brillen einzeln"],
  ["polarisation", "Polarisiert — Vorteil oder Risiko?"],
  ["sehhilfe", "Wenn du eine Sehhilfe brauchst"],
  ["pflege", "Pflege und Haltbarkeit"],
  ["fragen", "Häufige Fragen"],
  ["methode", "Woher die Angaben stammen"],
];

export default async function Sonnenbrille() {
  const datum = seitenstand("/ausruestung/sonnenbrille");
  const p = await preise(BRILLEN.map((b) => b.asin));

  const PRODUKTE = BRILLEN.map(alsProdukt);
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
  const stand = standMonat("/ausruestung/sonnenbrille");

  const rechnerModelle = BRILLEN.map((b) => ({
    name: `${b.marke} ${b.name}`,
    anker: b.asin,
    kategorie: b.kategorie,
    kategorieBis: b.kategorieBis,
    seitenschutz: b.seitenschutz !== "nicht genannt",
    faehrt: darfFahren(b),
  }));

  /* Wie viele der sechs man laut BfS am Steuer tragen darf — eine Zahl, die
     die Seite im Einstieg nennt und die sich aus den Daten ergeben muss. */
  const amSteuer = BRILLEN.filter((b) => darfFahren(b) === "ja").length;

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: TITEL,
            url: `${SITE}/ausruestung/sonnenbrille`,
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
        aktuell="Sonnenbrille"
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
          Für Schnee im Hochgebirge verlangt das Bundesamt für Strahlenschutz ausdrücklich
          Filterkategorie 4 mit Seitenschutz. Dieselbe Behörde schreibt im selben Text, Kategorie 4
          sei im Straßenverkehr nicht zugelassen. Wer zum Wanderparkplatz fährt, hat damit ein
          Problem, das in keinem Produktangebot steht.
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Diese Seite löst es: Der{" "}
          <a href="#berater" className="underline hover:text-accent">Berater weiter unten</a> nennt
          dir die Kategorie für dein Gelände und sagt dazu, welche der sechs verglichenen Brillen du
          auch auf der Hinfahrt tragen darfst — das sind {amSteuer} von {BRILLEN.length}. Und warum
          zwei Modelle, die „Gletscherbrille“ heißen, nach ihren eigenen Zahlen keine sind, steht{" "}
          <a href="#gletscher" className="underline hover:text-accent">hier</a>.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2 text-sm">
          {[
            `${BRILLEN.length} Brillen verglichen`,
            "Berater für Kategorie und Gelände",
            "Was am Steuer erlaubt ist",
            "Quellen: BfS und Verbraucherportal",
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
          nichts. Welche Kategorie du brauchst, sagt dir der{" "}
          <a href="#berater" className="underline hover:text-accent">Berater</a>.
        </p>
        <div className="mt-5">
          <Uebersicht
            kennwertTitel="Kategorie"
            kennwertLeer="k. A."
            zeilen={PRODUKTE.map((s, i) => ({
              s,
              preis: p.get(s.asin),
              fuer: BRILLEN[i].abzeichen,
              url: partnerUrl(s.asin),
            }))}
          />
        </div>
        <p className="mt-2 text-xs text-muted">
          {PREISHINWEIS} „k. A.“: Das Angebot nennt keine Filterkategorie.
        </p>
      </section>

      <div className="mt-12">
        <Inhalt eintraege={KAPITEL} />
      </div>

      {/* ─────────────────────────── 1 ─────────────────────────── */}
      <Kapitel
        id="kategorien"
        titel="Die fünf Filterkategorien"
        unterzeile="Eine Zahl von 0 bis 4, die sagt, wie viel Licht durchkommt — und sonst nichts."
        breit
      >
        <div className="max-w-3xl space-y-5">
          <p>
            Jede Sonnenbrille, die in der EU verkauft wird, trägt eine Filterkategorie. Sie steht
            meist innen am Bügel und beschreibt genau eine Eigenschaft: wie stark das Glas das
            sichtbare Licht dämpft. Das Bayerische Verbraucherportal führt die fünf Stufen nach der
            Norm DIN EN ISO 12312-1:2022{" "}
            <a href={QUELLEN.vis} className="underline hover:text-accent" rel="noopener" target="_blank">
              in einer Tabelle
            </a>{" "}
            auf.
          </p>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-line bg-card">
          <table className="w-full min-w-[40rem] text-left text-[0.93rem]">
            <thead className="border-b border-line bg-sand/60 text-xs uppercase tracking-wide text-muted">
              <tr>
                <th className="px-4 py-3">Kategorie</th>
                <th className="px-4 py-3">Beschreibung</th>
                <th className="px-4 py-3">Verwendung</th>
                <th className="px-4 py-3">Licht</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {KATEGORIEN.map((k) => (
                <tr key={k.stufe} className={k.stufe === 4 ? "bg-sand/40" : undefined}>
                  <td className="px-4 py-3 text-lg font-bold tabular-nums">{k.stufe}</td>
                  <td className="px-4 py-3">{k.beschreibung}</td>
                  <td className="px-4 py-3 text-muted">{k.verwendung}</td>
                  <td className="px-4 py-3 tabular-nums text-muted">{k.prozent ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="max-w-3xl space-y-5">
          <p>
            Eine Lücke in dieser Tabelle ist ehrlich gesagt die interessanteste Stelle: Weder das
            Verbraucherportal noch das Bundesamt für Strahlenschutz nennen zu den Kategorien
            Prozentwerte. Die Zahlen in der letzten Spalte stammen deshalb aus den Angeboten der
            Hersteller selbst — Daisan gibt für Kategorie 4 „3 % bis 8 %“ an, uvex für Kategorie 3
            „9–18 %“. Beide decken sich, und zusammen ergeben sie den Maßstab, mit dem sich jede
            Brille auf dieser Seite nachprüfen lässt.
          </p>
          <Merksatz>
            Die Kategorie sagt, wie dunkel das Glas ist. Über den UV-Schutz sagt sie nichts — das
            sind zwei voneinander unabhängige Eigenschaften.
          </Merksatz>
        </div>
      </Kapitel>

      {/* ─────────────────────────── 2 ─────────────────────────── */}
      <Kapitel
        id="auto"
        titel="Kategorie 4 und das Steuer"
        unterzeile="Der Satz, der auf einer Seite über Wanderparkplätze nicht fehlen darf."
      >
        <p>
          Das Bundesamt für Strahlenschutz schreibt zu den Tönungsstufen einen Satz, der die
          Kaufentscheidung umdreht:{" "}
          <a href={QUELLEN.bfs} className="underline hover:text-accent" rel="noopener" target="_blank">
            „Tönungsstufe 4 ist für gutes Sehen zu dunkel und zum Beispiel im Straßenverkehr nicht
            zugelassen.“
          </a>{" "}
          Das Bayerische Verbraucherportal formuliert es als Folge der Tönung: Die Gläser
          verdunkelten so stark, dass man damit nicht im Straßenverkehr fahren dürfe. Beide Stellen
          sind Behörden, nicht Händler.
        </p>
        <p>
          Für fast jede andere Ratgeberseite ist das eine Fußnote. Hier ist es der Kern, denn jede
          Tour auf dieser Website beginnt an einem Parkplatz, zu dem man fährt. Wer eine echte
          Gletscherbrille kauft, kauft damit zugleich die Pflicht, sie bis zum Parkplatz
          abzunehmen — und braucht für die Fahrt eine zweite Brille oder gar keine.
        </p>
        <p>
          Aus dieser Zwickmühle führen drei Wege. <strong>Erstens:</strong> zwei Brillen, eine für
          die Fahrt, eine für oben. Das ist die ehrlichste und oft die günstigste Lösung, weil eine
          Kategorie-3-Brille für die Straße nicht teuer sein muss. <strong>Zweitens:</strong> eine
          selbsttönende Brille, die bei Kategorie 2 beginnt und am Berg nachdunkelt — im Vergleich
          hier macht das nur ein Modell. <strong>Drittens:</strong> bei Kategorie 3 bleiben und auf
          Gletscher verzichten. Für alles unterhalb der Schneegrenze ist das die Stufe, die das BfS
          ohnehin empfiehlt.
        </p>
        <p>
          Ein Hinweis zur zweiten Lösung, den die Angebote verschweigen: Selbsttönende Gläser
          reagieren auf UV-Licht, und eine Autoscheibe filtert UV-Licht heraus. Hinter der
          Windschutzscheibe dunkeln die meisten deshalb kaum nach. Für die Fahrt ist das praktisch
          genau richtig, für den Beifahrersitz als Sonnenschutz eher nicht.
        </p>
        <Merksatz>
          Die Brille, die du auf dem Firn brauchst, darfst du auf der Fahrt dorthin nicht tragen.
          Wer das vorher weiß, kauft zweimal statt zweimal falsch.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── 3 ─────────────────────────── */}
      <Kapitel
        id="berater"
        titel="Welche Kategorie dein Gelände verlangt"
        unterzeile="Gelände wählen, Auto ankreuzen — und sehen, welche der sechs Brillen übrig bleiben."
        breit
      >
        <div className="max-w-3xl space-y-5">
          <p>
            Die Empfehlungen stammen vom Bundesamt für Strahlenschutz: Für normale Verhältnisse
            nennt es die Tönungsstufen 2 oder 3, für Schnee im Hochgebirge ausdrücklich Stufe 4 mit
            ausgeprägtem Seitenschutz. Welche Modelle das laut ihren eigenen Angeboten erfüllen,
            ergänzt der Berater.
          </p>
        </div>
        <Filterrechner gelaende={GELAENDE} modelle={rechnerModelle} />
        <div className="max-w-3xl space-y-5">
          <p>
            Zwei Dinge, die der Berater nicht kann und die du selbst entscheiden musst. Er kennt
            <strong> keine Uhrzeit</strong>: In der Dämmerung ist auch Kategorie 3 am Steuer zu
            dunkel, und bei Nacht gehört überhaupt keine Sonnenbrille ans Lenkrad. Und er kennt{" "}
            <strong>deine Augen nicht</strong>: Wer lichtempfindlich ist oder nach einer
            Augenoperation unterwegs ist, braucht womöglich mehr Schutz, als das Gelände nahelegt —
            das ist eine Frage an Augenärztinnen und Augenärzte, nicht an eine Vergleichsseite.
          </p>
        </div>
      </Kapitel>

      {/* ─────────────────────────── 4 ─────────────────────────── */}
      <Kapitel
        id="gletscher"
        titel="Was eine Gletscherbrille ausmacht"
        unterzeile="Zwei Merkmale — und bei zwei Modellen hier stimmt nur eines davon."
      >
        <p>
          „Gletscherbrille“ ist kein geschützter Begriff. Jeder darf eine Brille so nennen, und
          genau das passiert. Sachlich sind es zwei Merkmale, die zusammenkommen müssen:
          Filterkategorie 4 und eine seitliche Abdeckung.
        </p>
        <p>
          Den Seitenschutz begründet das BfS nicht mit Blendung, sondern mit Physik: Weil
          UV-Strahlung sehr stark streut, kommt sie nicht nur von vorn. Deshalb sei auf guten
          Seitenschutz zu achten — entweder über die Größe der Gläser oder über die Form der Brille.
          Klassisch sind das die Lederteile an den Bügeln, die seit Generationen an
          Bergsteigerbrillen sitzen; moderne Modelle lösen es mit abnehmbaren Kunststoffschalen oder
          magnetischen Blenden.
        </p>
        <p>
          Beim Zusammenstellen dieses Vergleichs sind zwei Modelle aufgefallen, bei denen der Name
          mehr verspricht als die Daten:
        </p>
        <ul className="ml-5 list-disc space-y-2 text-muted marker:text-accent">
          <li>
            Die{" "}
            <a href={`#${BRILLEN[5].asin}`} className="underline hover:text-accent">
              Bertoni Cortina
            </a>{" "}
            heißt im Angebot „Bergbrille Gletscherbrille Bergsteigerbrille“ und zeigt die klassischen
            Lederseitenteile. Eine Filterkategorie nennt das Angebot nicht — wohl aber die
            Lichtdurchlässigkeit: 12,1 % bei den rauchfarbenen, 14,1 % bei den braunen Gläsern.
            Legt man die Spanne an, die uvex für Kategorie 3 angibt (9–18 %), liegt sie in Kategorie
            3. Für Schnee im Hochgebirge ist das nach den Hinweisen des BfS zu hell.
          </li>
          <li>
            Die{" "}
            <a href={`#${BRILLEN[4].asin}`} className="underline hover:text-accent">
              uvex sportstyle 312 CV
            </a>{" "}
            nennt ihre Kategorie 3 offen und macht daraus kein Geheimnis. Sie ist hier trotzdem
            dabei, weil sie für alles unterhalb des Gletschers die richtige Wahl ist — und als
            einzige im Vergleich am Tag ans Steuer darf.
          </li>
        </ul>
        <Merksatz>
          Prüfe nicht den Namen, sondern zwei Zahlen: die Kategorie und, wenn das Angebot sie nennt,
          die Lichtdurchlässigkeit. Unter 8 Prozent ist Kategorie 4, darüber nicht.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── 5 ─────────────────────────── */}
      <Kapitel
        id="uv"
        titel="Tönung und UV-Schutz sind zwei Dinge"
        unterzeile="Die Verwechslung, die eine dunkle Brille gefährlicher macht als gar keine."
      >
        <p>
          Eine dunkle Brille ist nicht automatisch eine schützende. Tönung dämpft sichtbares Licht,
          der UV-Filter hält Strahlung ab, die man ohnehin nicht sieht — und beides ist technisch
          unabhängig voneinander. Eine tief getönte Brille ohne UV-Filter ist deshalb schlechter als
          keine: Im Dunkeln hinter dem Glas öffnet sich die Pupille weit, und durch diese weite
          Pupille fällt dann ungefilterte UV-Strahlung ins Auge.
        </p>
        <p>
          Woran man es erkennt, ist zum Glück einfach. Das Bundesamt für Strahlenschutz schreibt,
          Messungen hätten gezeigt, dass auf die Kennzeichnung „UV 400“ relativ gut Verlass sei —
          so gekennzeichnete Brillen filterten die gesamte UV-Strahlung bis 400 Nanometer
          ausreichend heraus. Alle sechs Brillen in diesem Vergleich geben 100 Prozent UV-Schutz
          an; die uvex nennt zusätzlich UVC.
        </p>
        <p>
          Das Bayerische Verbraucherportal führt darüber hinaus auf, was eine Sonnenbrille an
          Kennzeichnung überhaupt mitbringen muss, und empfiehlt, beim Kauf von Kategorie-4-Brillen
          gezielt nach dem Warnhinweis „Nicht geeignet im Straßenverkehr und beim Autofahren“ oder
          einem entsprechenden Symbol zu suchen. Wer den Hinweis an einer als Gletscherbrille
          verkauften Brille nicht findet, sollte misstrauisch werden — entweder fehlt die
          Kennzeichnung, oder es ist gar keine Kategorie 4.
        </p>
        <Merksatz>
          UV 400 ist das Zeichen, auf das es ankommt. Die Kategorie entscheidet über Blendung, nicht
          über Schutz.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── 6 ─────────────────────────── */}
      <Kapitel
        id="schnee"
        titel="Warum Schnee das Problem verdoppelt"
        unterzeile="Licht von oben und von unten — und eine Verzögerung, die trügt."
      >
        <p>
          Auf einer Sommerwanderung kommt das Licht von oben und wird vom Boden geschluckt. Auf
          Schnee kommt es von oben und von unten, weil frischer Schnee einen großen Teil der
          Strahlung zurückwirft. Deshalb nennt das BfS ausgerechnet „Schnee im Hochgebirge“ als das
          Beispiel für extreme Strahlungsverhältnisse, bei denen Stufe 4 mit ausgeprägtem
          Seitenschutz getragen werden sollte. Eine normale Sonnenbrille lässt genau die Richtung
          offen, aus der die zusätzliche Strahlung kommt.
        </p>
        <p>
          Dazu kommt ein zweiter Effekt, der an Höhe gebunden ist: Je höher du steigst, desto
          weniger Atmosphäre liegt über dir, die filtern könnte. Dass die Einstrahlung mit der Höhe
          zunimmt, ist unstrittig; eine belastbare Prozentzahl je tausend Höhenmeter haben wir in den
          hier verwendeten behördlichen Quellen nicht gefunden und erfinden sie auch nicht. Dass
          Schneefelder, Hochgebirge und Wüsten zusammen in der Zeile für Kategorie 4 stehen, sagt
          genug.
        </p>
        <p>
          Die Folge davon trägt den Namen Schneeblindheit: ein Sonnenbrand auf der Hornhaut. Das
          Tückische daran ist die Verzögerung — die Beschwerden setzen Stunden später ein. Am Berg
          merkt man nichts, abends brennen die Augen. Diese Seite ist keine medizinische Auskunft,
          und für Beschwerden sind Augenärztinnen und Augenärzte zuständig. Was zur Ausrüstung
          gehört, ist allein die Vorbeugung, und die ist in einem Satz gesagt: Kategorie 4, seitlich
          geschlossen, von Anfang an auf.
        </p>
        <Merksatz>
          Es gibt keine Vorwarnung. Wer die Brille erst aufsetzt, wenn die Augen anfangen zu
          brennen, ist Stunden zu spät dran.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── 7 ─────────────────────────── */}
      <Kapitel
        id="merkmale"
        titel="Woran du eine brauchbare Brille erkennst"
        unterzeile="Fünf Merkmale, die im Angebot stehen können — und oft fehlen."
      >
        <p>
          <strong>Die Kategorie, ausgeschrieben.</strong> Sie gehört in den Produkttext, nicht nur
          aufs Bügelinnere. Zwei der sechs Brillen hier nennen sie schon im Titel, eine nennt sie
          überhaupt nicht.
        </p>
        <p>
          <strong>Die Lichtdurchlässigkeit in Prozent.</strong> Das ist die Angabe, mit der sich die
          Kategorie überprüfen lässt, und sie ist selten. Drei der sechs nennen sie; eine davon
          widerlegt damit ihren eigenen Produktnamen.
        </p>
        <p>
          <strong>Seitenschutz — und ob er abnehmbar ist.</strong> Feste Lederteile sind
          authentisch und schützen zuverlässig, machen die Brille aber zum Spezialgerät. Abnehmbare
          Schalen oder magnetische Blenden lassen aus derselben Brille eine normale Sportbrille
          werden. Für wen das zählt, hängt daran, ob die Brille nur für Hochtouren gekauft wird.
        </p>
        <p>
          <strong>Beschlagschutz und Belüftung.</strong> Eine beschlagene Brille wird abgenommen,
          und eine abgenommene Brille schützt nichts. Beim Aufstieg mit schwerem Atem, kalter Luft
          und einem Buff über Mund und Nase ist das kein theoretisches Problem. Antibeschlag­
          beschichtung, Belüftungsschlitze oder — wie bei der Julbo Explorer — eine Aussparung an
          den Gläsern sind hier mehr wert als jede Verspiegelung.
        </p>
        <p>
          <strong>Halt unter der Mütze.</strong> Im Winter sitzt über der Brille eine Mütze oder ein
          Helm, und beides schiebt Bügel nach außen. Julbo löst das mit Bügelenden, die sich um 360
          Grad biegen lassen; andere Hersteller mit Gummibändern. Ohne das rutscht die Brille bei
          jedem zweiten Schritt.
        </p>
        <Merksatz>
          Das verlässlichste Kaufkriterium ist auch hier, ob der Hersteller Kategorie und
          Lichtdurchlässigkeit überhaupt angibt. Wer die Zahlen nennt, hat sie meist nicht zu
          verbergen.
        </Merksatz>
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
                <th className="px-4 py-3">Kategorie</th>
                <th className="px-4 py-3">Licht</th>
                <th className="px-4 py-3">Seitenschutz</th>
                <th className="px-4 py-3">Glas</th>
                <th className="px-4 py-3">Am Steuer</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {BRILLEN.map((b) => {
                const f = darfFahren(b);
                return (
                  <tr key={b.asin}>
                    <td className="px-4 py-3">
                      <a href={`#${b.asin}`} className="font-medium underline decoration-line hover:text-accent">
                        {b.marke} {b.name}
                      </a>
                    </td>
                    <td className="px-4 py-3 font-semibold tabular-nums">
                      {b.kategorie === null
                        ? "nicht genannt"
                        : b.kategorieBis
                          ? `${b.kategorie}–${b.kategorieBis}`
                          : b.kategorie}
                    </td>
                    <td className="px-4 py-3 tabular-nums text-muted">
                      {b.vlt ? `${b.vlt[0]}–${b.vlt[1]} %` : "—"}
                    </td>
                    <td className="px-4 py-3 text-muted">{b.seitenschutz}</td>
                    <td className="px-4 py-3 text-muted">{b.glas}</td>
                    <td className={`px-4 py-3 ${f === "nein" ? "text-warn" : "text-muted"}`}>
                      {f === "ja" ? "am Tag erlaubt" : f === "nein" ? "nicht zugelassen" : "unklar"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="max-w-3xl text-sm text-muted">
          Die Spalte „Am Steuer“ ist keine Herstellerangabe, sondern die Folge aus der Kategorie:
          Kategorie 4 ist laut Bundesamt für Strahlenschutz im Straßenverkehr nicht zugelassen. Wo
          das Angebot keine Kategorie nennt, steht „unklar“ — auch wenn die Lichtdurchlässigkeit
          eine Einordnung nahelegt.
        </p>
      </Kapitel>

      {/* ─────────────────────────── 9 ─────────────────────────── */}
      <Kapitel
        id="modelle"
        titel="Die Brillen einzeln"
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
          Nicht dabei, obwohl naheliegend: Von den Modellen, nach denen wir zuerst gesucht haben,
          hatten mehrere kein kaufbares Angebot — darunter die Julbo Shield, die Alpina Glace, die
          Alpina Sibiria und mehrere uvex-sportstyle-Varianten. Die Alpland Bergbrille (Kategorie 4,
          rund 30 Euro) wäre die günstigste gewesen, nennt aber außer „Filter 4“ und „kompletter
          seitlicher Sonnenschutz mit Ledereinsatz“ kaum etwas, woran sich ein Vergleich festmachen
          ließe. Zwei weitere Daisan-Modelle gleicher Bauart sind zugunsten der beiden hier
          gezeigten entfallen.
        </p>
      </Kapitel>

      {/* ─────────────────────────── 10 ─────────────────────────── */}
      <Kapitel
        id="polarisation"
        titel="Polarisiert — Vorteil oder Risiko?"
        unterzeile="Auf Wasser ein Gewinn, auf Eis ein Argument dagegen."
      >
        <p>
          Polarisierte Gläser filtern Licht, das an glatten Flächen gespiegelt wurde. Auf einem See,
          auf nassem Fels und auf einer regennassen Straße nimmt das genau die Blendung weg, die
          stört. Für Wanderungen am Wasser ist Polarisation deshalb ein echter Gewinn, und die
          Bertoni Cortina ist die einzige polarisierte Brille in diesem Vergleich.
        </p>
        <p>
          Im Winter dreht sich das Argument. Eine vereiste Stelle im Weg erkennt man daran, dass sie
          glänzt — und genau diesen Glanz nimmt ein Polarisationsfilter weg. Wer auf gefrorenen
          Wegen unterwegs ist, nimmt sich damit ein Warnsignal. Dazu kommt, dass polarisierte Gläser
          Displays schlecht lesbar machen: Wer am Handy navigiert, kennt das Problem, dass die Karte
          bei einer bestimmten Kopfhaltung schwarz wird.
        </p>
        <p>
          Für Schnee und Firn ist Polarisation also Geschmackssache und keine Anforderung. Die
          Merkmale, auf die es dort ankommt, sind Kategorie und Seitenschutz —{" "}
          <a href="#gletscher" className="underline hover:text-accent">beide weiter oben erklärt</a>.
        </p>
      </Kapitel>

      {/* ─────────────────────────── 11 ─────────────────────────── */}
      <Kapitel
        id="sehhilfe"
        titel="Wenn du eine Sehhilfe brauchst"
        unterzeile="Der Punkt, an dem eine Vergleichsseite an ihre Grenze kommt."
      >
        <p>
          Keine der sechs Brillen hier gibt es mit Sehstärke. Wer eine Brille trägt, hat drei
          Möglichkeiten: Kontaktlinsen unter der Sonnenbrille, eine Überbrille, die über die eigene
          passt, oder eine verglaste Sportbrille vom Optiker. Die dritte Lösung ist die teuerste und
          im Hochgebirge oft die einzige praktikable, weil Überbrillen selten seitlich abschließen.
        </p>
        <p>
          Ein Detail, das dabei leicht untergeht und das das BfS ausdrücklich erwähnt: Werden
          Korrektionsgläser getönt oder verspiegelt, muss die Filterwirkung für UV-Strahlung bis 400
          Nanometer weiterhin gegeben sein. Das ist eine Frage an den Optiker, und sie ist es wert,
          gestellt zu werden — Tönung und UV-Filter werden auch bei verglasten Brillen getrennt
          hergestellt.
        </p>
      </Kapitel>

      {/* ─────────────────────────── 12 ─────────────────────────── */}
      <Kapitel id="pflege" titel="Pflege und Haltbarkeit">
        <p>
          Bei Kategorie-4-Gläsern sitzt jeder Kratzer mitten im Blickfeld, und verspiegelte
          Beschichtungen sind besonders empfindlich. Deshalb: nie trocken abwischen, wenn Sand oder
          Schneekristalle drauf sind — erst mit Wasser abspülen, dann mit dem Mikrofasertuch. Ein
          Hartschalenetui ist bei diesen Gläsern keine Beigabe, sondern Teil der Ausrüstung; von den
          sechs Modellen hier legt es eines bei.
        </p>
        <p>
          Die Lederteile an den klassischen Modellen vertragen Nässe, trocknen aber steif. Nach
          einer Tour im Schneetreiben lässt man sie bei Zimmertemperatur trocknen, nicht auf der
          Heizung. Und die Stelle, an der diese Brillen aufgeben, sind nicht die Gläser, sondern die
          Nieten und Scharniere — die lohnen vor jeder Saison einen Blick.
        </p>
      </Kapitel>

      <Entscheidung s={erste} preis={ep} url={partnerUrl(erste.asin)}>
        <p>
          Weil sie beide Anforderungen ohne Umschweife erfüllt und das auch so hinschreibt:
          Kategorie 4 steht im Produktnamen, die Leder-Seitenteile liefern genau den Seitenschutz,
          den das Bundesamt für Strahlenschutz für Schnee im Hochgebirge verlangt, und die um 360
          Grad verstellbaren Bügel lösen das Problem, dass eine Brille unter der Mütze wandert. Das
          ist kein Testsieg — einen Test gibt es hier nicht —, sondern die Wahl für das Modell, das
          seine Eignung nachprüfbar macht.
        </p>
        <p className="mt-2 text-muted">
          Wenn du nur eine Brille kaufen willst und auch damit fahren musst, nimm die{" "}
          <a href={`#${BRILLEN[1].asin}`} className="underline hover:text-accent">
            Julbo Explorer 2.0
          </a>{" "}
          — sie beginnt bei Kategorie 2 und dunkelt bis 4 nach. Bleibst du unterhalb der
          Schneegrenze, ist die{" "}
          <a href={`#${BRILLEN[4].asin}`} className="underline hover:text-accent">
            uvex sportstyle 312 CV
          </a>{" "}
          die richtige und am Tag die einzige hier, die ans Steuer darf. Und wer Kategorie 4 mit
          Seitenschutz zum kleinen Preis sucht, findet sie bei der{" "}
          <a href={`#${BRILLEN[3].asin}`} className="underline hover:text-accent">
            Daisan Everest
          </a>
          .
        </p>
      </Entscheidung>

      {/* ─────────────────────────── 13 ─────────────────────────── */}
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

      {/* ─────────────────────────── 14 ─────────────────────────── */}
      <Kapitel id="methode" titel="Woher die Angaben stammen">
        <p>
          Die Empfehlungen zu den Filterkategorien stammen aus zwei behördlichen Quellen, nicht von
          Händlern: vom Bundesamt für Strahlenschutz und vom Verbraucherinformationssystem Bayern
          des dortigen Umweltministeriums. Beide sind unten verlinkt und jeweils mit ihrem Stand
          angegeben. Einen aktuellen unabhängigen Test von Gletscherbrillen haben wir nicht
          gefunden und geben deshalb auch keinen wieder.
        </p>
        <p>
          Alle technischen Angaben zu den sechs Brillen stammen aus den Angeboten selbst. Wo dort
          nichts steht, steht hier „nicht genannt“ — wir haben nichts ergänzt, was sich nicht
          belegen lässt. Die Einordnung der Bertoni Cortina in Kategorie 3 ist ausdrücklich eine
          Schlussfolgerung aus zwei Angaben und keine Herstellerangabe: Das Angebot nennt 12,1 %
          bzw. 14,1 % Lichtdurchlässigkeit, uvex nennt für Kategorie 3 die Spanne 9–18 %.
        </p>
        <ul className="space-y-2 text-[0.95rem] text-muted">
          <li>
            <a href={QUELLEN.bfs} className="underline hover:text-accent" rel="noopener" target="_blank">
              Bundesamt für Strahlenschutz: UV-Schutz für die Augen
            </a>{" "}
            — Tönungsstufen, Seitenschutz, UV 400. Stand 4. August 2026.
          </li>
          <li>
            <a href={QUELLEN.vis} className="underline hover:text-accent" rel="noopener" target="_blank">
              Verbraucherinformationssystem Bayern: Sichere Sonnenbrillen
            </a>{" "}
            — Tabelle der Filterkategorien nach DIN EN ISO 12312-1:2022, Kennzeichnung,
            Warnhinweise. Stand 7. Januar 2026.
          </li>
          <li>
            <a href={QUELLEN.winterwandern} className="underline hover:text-accent" rel="noopener" target="_blank">
              Deutscher Alpenverein: Sicher Winterwandern
            </a>{" "}
            — Hinweise zu Touren im Schnee.
          </li>
        </ul>
        <p className="text-sm text-muted">
          Diese Seite ist ein Vergleich auf Grundlage von Herstellerangaben und behördlichen
          Empfehlungen, keine medizinische Beratung. Bei Augenbeschwerden nach einer Tour gehört die
          Frage zu Augenärztinnen und Augenärzten.
        </p>
      </Kapitel>

      {/* ─────────────────────────── Passend dazu ─────────────────────────── */}
      <aside className="mt-14 rounded-3xl border border-line bg-sand px-6 py-7 sm:px-8">
        <h2 className="text-xl font-bold tracking-tight">Passend dazu</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            ["/ausruestung/winterwandern", "Winterwandern: die ganze Ausrüstung", "Was außer der Brille in den Rucksack gehört."],
            ["/ausruestung/schneeschuhe", "Schneeschuhe im Vergleich", "Sechs Modelle und der Rechner für die Decklänge."],
            ["/ausruestung/groedel", "Grödel gegen Rutschen", "Für gefrorene Wege, auf denen Schneeschuhe zu viel sind."],
            ["/ausruestung/fernglas", "Fernglas zur Naturbeobachtung", "Die andere Optik: was 8x42 bedeutet und wie man es nachrechnet."],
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
