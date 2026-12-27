import type { Metadata } from "next";
import Link from "next/link";
import Brotkrumen from "@/components/Brotkrumen";
import Gehzeitrechner from "@/components/Gehzeitrechner";
// Kapitel, Merksatz und Inhalt sind reine Layoutbausteine für lange Texte.
// Sie liegen aus historischen Gründen unter ausruestung/, haben aber nichts
// mit Produkten zu tun — diese Seite trägt keinen einzigen Partnerlink.
import { Kapitel, Merksatz, Inhalt } from "@/components/ausruestung/Bausteine";
import {
  VERFAHREN,
  SCHWEIZER_FORMEL,
  NORM,
  WEGEHANDBUCH,
  GETEILT,
  GLEICHE_WERTE,
  FRAGEN,
  alsZeit,
} from "@/lib/gehzeit";
import { stand as seitenstand, standMonat } from "@/lib/stand";
import { jsonLd } from "@/lib/format";
import { titel, beschreibung } from "@/lib/meta";
import { SITE } from "@/lib/site";

/*
 * Ziel ist "gehzeit" (480 Suchen im Monat), dazu "höhenmeter pro stunde" (50),
 * "din 33466" (40), "wie viele km am tag wandern" (20), "marschzeitberechnung"
 * und "wanderzeit formel" (je 10).
 *
 * Diese Trefferliste war der Grund, die Seite zu bauen: Vier der zehn Treffer
 * gehen am Thema vorbei — DWDS und Duden als Wörterbücher, ein Facebook-Beitrag
 * über Teigruhe und ein Artikel über Hefedosierung. Echte Konkurrenz sind nur
 * Bergfreunde, der Österreichische Alpenverein und Bergwelten.
 *
 * Was diese Seite anders macht: Sie gibt nicht eine Zahl aus, sondern vier,
 * und behandelt die Spanne als die eigentliche Information. Dazu zwei Befunde,
 * die in keinem der bestehenden Ratgeber stehen — dass die Halbierungsregel
 * nicht additiv ist, und dass sich die Schweizer Faustregel vom SAC in keiner
 * einzigen Geschwindigkeit unterscheidet, sondern nur in dieser Regel.
 *
 * Keine Partnerlinks. Das ist Absicht.
 */
const TITEL = "Gehzeit berechnen: vier Formeln, vier Ergebnisse — und was davon auf dem Schild steht";

export const metadata: Metadata = {
  title: titel("Gehzeit berechnen: 4 Formeln im Vergleich"),
  description: beschreibung(
    "Wie die Zeit auf dem Wanderschild zustande kommt: die Formel der Alpenvereine, der SAC, die Schweizer Regel und Naismith — nebeneinander gerechnet, mit Quellen und Rechner.",
  ),
  alternates: { canonical: "/gehzeit-berechnen" },
};

const KAPITEL: [string, string][] = [
  ["schild", "Woher die Zahl auf dem Schild kommt"],
  ["rechner", "Der Rechner: vier Verfahren nebeneinander"],
  ["verfahren", "Die vier Verfahren und ihre Quellen"],
  ["norm", "Was in DIN 33466 steht — und was nicht"],
  ["halbierung", "Die Halbierungsregel, isoliert"],
  ["geteilt", "Warum die Summe der Teile nicht das Ganze ist"],
  ["schweiz", "Wie die Schweiz das Problem gelöst hat"],
  ["naismith", "Die Regel von 1892"],
  ["pausen", "Was in keiner Formel steckt"],
  ["planen", "Was das für die Tourenplanung heißt"],
  ["fragen", "Häufige Fragen"],
  ["methode", "Woher die Angaben stammen"],
];

export default function GehzeitBerechnen() {
  const datum = seitenstand("/gehzeit-berechnen");
  const stand = standMonat("/gehzeit-berechnen");

  const av = VERFAHREN.find((v) => v.k === "alpenverein")!;
  const sac = VERFAHREN.find((v) => v.k === "sac")!;
  const ch = VERFAHREN.find((v) => v.k === "schweiz")!;
  const nai = VERFAHREN.find((v) => v.k === "naismith")!;

  /* Das Beispiel des DAV, nachgerechnet statt abgeschrieben. */
  const davBeispiel = av.rechne(8, 1200, 0);

  /* Die geteilte Strecke: beide Abschnitte einzeln, dann als Ganzes. */
  const { a, b } = GETEILT;
  const zeitA = av.rechne(a.km, a.auf, a.ab);
  const zeitB = av.rechne(b.km, b.auf, b.ab);
  const zusammen = av.rechne(a.km + b.km, a.auf + b.auf, a.ab + b.ab);
  const luecke = zeitA + zeitB - zusammen;

  /* Eine Beispieltour, an der sich die Spanne zeigt. */
  const BSP = { km: 12, auf: 600, ab: 600 };
  const bspZeiten = VERFAHREN.map((v) => ({ v, h: v.rechne(BSP.km, BSP.auf, BSP.ab) }));
  const bspMin = Math.min(...bspZeiten.map((z) => z.h));
  const bspMax = Math.max(...bspZeiten.map((z) => z.h));

  /* Derselbe Fall nach den beiden Verfahren mit identischen Stundenwerten. */
  const chZeit = ch.rechne(BSP.km, BSP.auf, BSP.ab);
  const sacZeit = sac.rechne(BSP.km, BSP.auf, BSP.ab);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: TITEL,
            url: `${SITE}/gehzeit-berechnen`,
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

      <Brotkrumen pfad={[{ name: "Startseite", url: "/" }]} aktuell="Gehzeit berechnen" />

      {/* ─────────────────────────── Einstieg ─────────────────────────── */}
      <header className="mt-4 overflow-hidden rounded-3xl bg-sand px-6 py-8 sm:px-10 sm:py-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">
          Wanderwissen · Stand {stand}
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem]">
          {TITEL}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed sm:text-xl">
          Auf dem Schild steht „2 Std. 15 Min.“, und kaum jemand weiß, woher diese Zahl kommt. Sie
          ist berechnet, nicht geschätzt — aber es gibt nicht eine Rechnung, sondern mehrere, und
          sie kommen zu verschiedenen Ergebnissen.
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Für eine Tour von {BSP.km} Kilometern mit {BSP.auf} Höhenmetern liegen die vier gängigen
          Verfahren zwischen {alsZeit(bspMin)} und {alsZeit(bspMax)} Stunden — ein Unterschied von{" "}
          {alsZeit(bspMax - bspMin)}. Der{" "}
          <a href="#rechner" className="underline hover:text-accent">Rechner weiter unten</a> zeigt
          alle vier nebeneinander, statt sich für eine zu entscheiden.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2 text-sm">
          {[
            "4 Verfahren mit Quelle",
            "Rechner für jede Tour",
            "Was DIN 33466 wirklich hergibt",
            "Ohne Werbung, ohne Partnerlinks",
          ].map((t) => (
            <li key={t} className="rounded-full border border-line bg-card px-3 py-1">
              {t}
            </li>
          ))}
        </ul>
      </header>

      <div className="mt-10">
        <Inhalt eintraege={KAPITEL} />
      </div>

      {/* ─────────────────────────── Schild ─────────────────────────── */}
      <Kapitel
        id="schild"
        titel="Woher die Zahl auf dem Schild kommt"
        unterzeile="Drei Stundenwerte und eine Rechenregel, die kaum jemand kennt."
      >
        <p>
          Der Deutsche Alpenverein formuliert es knapp: Gehzeiten werden nicht nach Gefühl
          angeschrieben, sondern berechnet. Dahinter stehen drei Stundenwerte, die seit Jahrzehnten
          dieselben sind:
        </p>
        <ul className="mt-3 space-y-1.5">
          <li>
            <strong>300 Höhenmeter bergauf</strong> — eine Stunde
          </li>
          <li>
            <strong>500 Höhenmeter bergab</strong> — eine Stunde
          </li>
          <li>
            <strong>4 Kilometer in der Ebene</strong> — eine Stunde
          </li>
        </ul>
        <p className="mt-4">
          Man rechnet beide Zeiten getrennt aus, eine für die Strecke und eine für die Höhenmeter,
          und addiert sie dann <em>nicht</em>. Stattdessen wird die kleinere der beiden halbiert und
          zur größeren addiert. Der Gedanke dahinter: Man steigt
          und geht gleichzeitig, also zählt der kleinere Anteil nur zur Hälfte.
        </p>
        <p>
          Das Rechenbeispiel des Alpenvereins: Bei 1.200 Höhenmetern Aufstieg kommt man auf vier
          Stunden, die 8 Kilometer Horizontalentfernung ergeben zwei. Die kleinere Zahl wird
          halbiert und addiert — vier plus eins sind{" "}
          <strong>{alsZeit(davBeispiel)} Stunden</strong>. Nachgerechnet geht das Beispiel auf.
        </p>
        <Merksatz>
          Die Gehzeit ist kein Versprechen, sondern eine Orientierung. Der Alpenverein zählt selbst
          auf, was das Verfahren bewusst nicht kennt: Pausen, Tagesform, Wetter, Gepäck, Fotostopps
          und die Dynamik in einer Gruppe.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── Rechner ─────────────────────────── */}
      <Kapitel
        id="rechner"
        titel="Der Rechner: vier Verfahren nebeneinander"
        unterzeile="Strecke und Höhenmeter einstellen — und sehen, wie weit die Verfahren auseinanderliegen."
        breit
      >
        <p>
          Die meisten Gehzeitrechner geben eine Zahl aus. Dieser gibt vier aus, denn die Spanne
          zwischen ihnen sagt, wie genau solche Vorhersagen überhaupt sind.
        </p>
        <div className="mt-5">
          <Gehzeitrechner />
        </div>
      </Kapitel>

      {/* ─────────────────────────── Verfahren ─────────────────────────── */}
      <Kapitel
        id="verfahren"
        titel="Die vier Verfahren und ihre Quellen"
        unterzeile="Wer so rechnet, woher die Zahlen stammen und wo die Quelle schweigt."
        breit
      >
        <div className="space-y-5">
          {VERFAHREN.map((v) => (
            <div key={v.k} className="rounded-2xl border border-line bg-card p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg font-semibold">{v.titel}</h3>
                <span className="text-sm text-muted">{v.kurz}</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed">{v.herkunft}</p>
              <p className="mt-2 text-sm leading-relaxed">
                <strong>Rechenvorschrift:</strong> {v.regel}
              </p>
              <p className="mt-2 text-sm text-muted">
                <strong>Abstieg:</strong>{" "}
                {v.abstieg ? "wird mitgerechnet" : "nicht Teil der ursprünglichen Regel"}
              </p>
              {v.uebertragen ? (
                <p className="mt-2 rounded-lg border border-warn/40 bg-warn/5 p-3 text-sm">
                  {v.uebertragen}
                </p>
              ) : null}
              <p className="mt-3 text-xs text-muted">
                Quelle:{" "}
                <a
                  href={v.quelle.url}
                  rel="nofollow noopener"
                  target="_blank"
                  className="underline hover:text-accent"
                >
                  {v.quelle.text}
                </a>
              </p>
            </div>
          ))}
        </div>
      </Kapitel>

      {/* ─────────────────────────── Norm ─────────────────────────── */}
      <Kapitel
        id="norm"
        titel="Was in DIN 33466 steht — und was nicht"
        unterzeile="Alle berufen sich darauf. Von außen lässt sich nicht prüfen, ob zu Recht."
      >
        <p>
          Fast jede Quelle zur Gehzeit nennt dieselbe Norm. Der Alpenverein schreibt, das System sei
          offiziell geregelt — in der Norm DIN 33466 für Wanderwegweiser. Wikipedia datiert die
          Aufnahme der Erfahrungswerte auf 2004 und ergänzt, die Norm werde auch in Österreich und
          Slowenien zugrunde gelegt.
        </p>
        <p>
          Der Katalogeintrag des Herausgebers nennt:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-sm">
            <tbody>
              {[
                ["Nummer und Ausgabe", `${NORM.nummer}:${NORM.ausgabe}`],
                ["Titel", `„${NORM.titel}“ (englisch: „${NORM.titelEnglisch}“)`],
                ["Status", NORM.status],
                ["Umfang", `${NORM.seiten} Seiten`],
                ["Preis", `ab ${NORM.preis} als PDF`],
                ["DOI", NORM.doi],
                ["ICS", NORM.ics],
              ].map(([k, w]) => (
                <tr key={k} className="border-b border-line/60">
                  <td className="w-52 py-2 pr-3 font-medium">{k}</td>
                  <td className="py-2 text-muted">{w}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          Mehr steht dort nicht: Die Katalogseite zeigt{" "}
          {NORM.ohne.slice(0, -1).join(", ")} und {NORM.ohne[NORM.ohne.length - 1]}. Der Titel
          spricht von Wegweisern, nicht von Gehzeiten. Ob die Stundenwerte 300, 500 und 4 wirklich
          in dieser Norm stehen und in welcher Form, lässt sich ohne Kauf nicht feststellen — und
          der Normtext ist kostenpflichtig, weshalb er hier auch nicht wiedergegeben wird.
        </p>
        <p>
          Nachprüfbar belegt sind die Werte an anderer Stelle. Wikipedia führt sie auf das{" "}
          <strong>{WEGEHANDBUCH.titel}</strong> zurück, herausgegeben vom{" "}
          {WEGEHANDBUCH.herausgeber} im {WEGEHANDBUCH.datum}, Abschnitt „{WEGEHANDBUCH.abschnitt}“
          auf Seite {WEGEHANDBUCH.seite}.
        </p>
        <Merksatz>
          Die Werte hinter jeder Zeitangabe auf einem Wanderschild stehen in einem Dokument für
          67,70 Euro, dessen frei einsehbarer Teil nicht verrät, ob sie darin vorkommen. Wer sie
          nachlesen will, landet beim Wegehandbuch der Alpenvereine, nicht bei der Norm.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── Halbierung ─────────────────────────── */}
      <Kapitel
        id="halbierung"
        titel="Die Halbierungsregel, isoliert"
        unterzeile="Zwei Verfahren, identische Geschwindigkeiten, verschiedene Ergebnisse."
      >
        <p>
          Die <strong>Schweizer Faustregel</strong> und der <strong>Schweizer Alpen-Club</strong>{" "}
          rechnen mit <em>exakt denselben</em> Geschwindigkeiten:
        </p>
        <ul className="mt-3 space-y-1.5">
          <li>{GLEICHE_WERTE.kmh} Kilometer pro Stunde in der Ebene</li>
          <li>{GLEICHE_WERTE.auf} Höhenmeter pro Stunde im Aufstieg</li>
          <li>{GLEICHE_WERTE.ab} Höhenmeter pro Stunde im Abstieg</li>
        </ul>
        <p className="mt-4">
          Die Schweizer Regel formuliert das als Viertelstunden — eine je Kilometer, eine je 100
          Höhenmeter aufwärts, eine je 200 Meter abwärts. Rechnet man das in Stundenwerte um, kommen
          genau die Zahlen des SAC heraus. Die beiden Verfahren unterscheiden sich in keiner
          einzigen Geschwindigkeit.
        </p>
        <p>
          Sie unterscheiden sich nur in der letzten Rechenoperation: Die Schweizer Regel addiert,
          der SAC halbiert die kleinere Teilzeit. Für unsere Beispieltour mit {BSP.km} Kilometern
          und {BSP.auf} Höhenmetern auf und ab bedeutet das:
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-line bg-card p-4 text-center">
            <p className="text-xs text-muted">Schweizer Faustregel — addiert</p>
            <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground">{alsZeit(chZeit)} h</p>
          </div>
          <div className="rounded-xl border border-line bg-card p-4 text-center">
            <p className="text-xs text-muted">SAC — halbiert die kleinere Zeit</p>
            <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground">{alsZeit(sacZeit)} h</p>
          </div>
        </div>
        <p className="mt-4">
          <strong>{alsZeit(chZeit - sacZeit)} Stunden Unterschied</strong>, allein durch diese eine
          Regel.
        </p>
      </Kapitel>

      {/* ─────────────────────────── Geteilt ─────────────────────────── */}
      <Kapitel
        id="geteilt"
        titel="Warum die Summe der Teile nicht das Ganze ist"
        unterzeile="Ein Eigenleben der Halbierungsregel, das kaum ein Ratgeber erwähnt."
      >
        <p>
          Die Halbierungsregel hat eine Eigenschaft, die man erst bemerkt, wenn man sie zweimal
          anwendet: Sie ist nicht additiv. Rechnet man eine Strecke in einem Stück, kommt etwas
          anderes heraus, als wenn man sie in Abschnitte teilt und die Zeiten addiert.
        </p>
        <p>
          Nehmen wir einen Weg, der erst flach durchs Tal führt und dann steil zur Hütte steigt:
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[32rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-line text-left">
                <th className="py-2 pr-3 font-semibold">Abschnitt</th>
                <th className="py-2 pr-3 font-semibold">Strecke</th>
                <th className="py-2 pr-3 font-semibold">Aufstieg</th>
                <th className="py-2 font-semibold">Gehzeit</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-line/60">
                <td className="py-2 pr-3">{a.name}</td>
                <td className="py-2 pr-3 tabular-nums text-muted">{a.km} km</td>
                <td className="py-2 pr-3 tabular-nums text-muted">{a.auf} Hm</td>
                <td className="py-2 tabular-nums">{alsZeit(zeitA)} h</td>
              </tr>
              <tr className="border-b border-line/60">
                <td className="py-2 pr-3">{b.name}</td>
                <td className="py-2 pr-3 tabular-nums text-muted">{b.km} km</td>
                <td className="py-2 pr-3 tabular-nums text-muted">{b.auf} Hm</td>
                <td className="py-2 tabular-nums">{alsZeit(zeitB)} h</td>
              </tr>
              <tr className="border-b border-line/60 font-semibold">
                <td className="py-2 pr-3">Beide addiert</td>
                <td className="py-2 pr-3 tabular-nums text-muted">{a.km + b.km} km</td>
                <td className="py-2 pr-3 tabular-nums text-muted">{a.auf + b.auf} Hm</td>
                <td className="py-2 tabular-nums">{alsZeit(zeitA + zeitB)} h</td>
              </tr>
              <tr className="font-semibold text-accent">
                <td className="py-2 pr-3">Dieselbe Strecke in einem Stück</td>
                <td className="py-2 pr-3 tabular-nums">{a.km + b.km} km</td>
                <td className="py-2 pr-3 tabular-nums">{a.auf + b.auf} Hm</td>
                <td className="py-2 tabular-nums">{alsZeit(zusammen)} h</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4">
          Derselbe Weg, dasselbe Verfahren, <strong>{Math.round(luecke * 60)} Minuten
          Unterschied</strong>. Der Grund ist die Halbierung: Sie greift immer nur auf die kleinere
          der beiden Teilzeiten. Im Talstück ist die Vertikalzeit null, es gibt also nichts zu
          halbieren; im Anstieg ist die Horizontalzeit winzig. Betrachtet man beides zusammen, ist
          plötzlich eine volle Stunde halbierbar.
        </p>
        <Merksatz>
          Praktisch heißt das: Ein Schild im Tal und zwei Schilder entlang des Wegs können
          verschiedene Gesamtzeiten ergeben — und beide sind nach demselben Verfahren korrekt. Die
          Zahl auf dem Schild hängt auch davon ab, wo die Schilder stehen.
        </Merksatz>
        <p>
          Wikipedia benennt diesen Nachteil in einem Nebensatz, ohne ihn auszurechnen: Die
          Gesamtzeit könne geringer ausfallen als die Summe der Zeiten für die beiden Einzelstrecken.
          Genau das zeigt die Tabelle.
        </p>
      </Kapitel>

      {/* ─────────────────────────── Schweiz ─────────────────────────── */}
      <Kapitel
        id="schweiz"
        titel="Wie die Schweiz das Problem gelöst hat"
        unterzeile="Faustformel abgeschafft, Software eingeführt — mit einer Formel, die niemand nachrechnen kann."
      >
        <p>
          In der Schweiz wurden die Zeiten früher von Gemeinde zu Gemeinde unterschiedlich
          gehandhabt. Heute rechnet eine Software, und zwar nach einer Formel, die{" "}
          {SCHWEIZER_FORMEL.urheber} {SCHWEIZER_FORMEL.hergeleitet} hergeleitet hat — nach Angabe
          der Schweizer Wanderwege der Sohn eines Mitarbeiters des Bundesamtes für Landestopografie.
          Seit {SCHWEIZER_FORMEL.seit} wird sie schweizweit offiziell für die einheitliche
          Berechnung eingesetzt.
        </p>
        <p>Der Aufbau sieht so aus:</p>
        <p className="mt-3 overflow-x-auto rounded-xl border border-line bg-card p-4 text-center font-mono text-sm">
          {SCHWEIZER_FORMEL.aufbau}
        </p>
        <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
          {SCHWEIZER_FORMEL.groessen.map(([z, w]) => (
            <div key={z} className="flex gap-2">
              <dt className="w-20 shrink-0 font-mono font-semibold">{z}</dt>
              <dd className="text-muted">{w}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4">
          Eine Steigung in der fünfzehnten Potenz rechnet niemand im Kopf nach; das ist eine Kurve,
          die an gemessene Gehzeiten angepasst wurde. Die Zahlenwerte der Konstanten C₀ bis C₁₅ sind
          allerdings nicht veröffentlicht. <strong>Das einzige Verfahren, das für ein ganzes Land
          verbindlich im Einsatz ist, lässt sich von außen nicht nachrechnen.</strong> Deshalb steht
          es auch nicht im Rechner oben.
        </p>
        <p>
          Zwei Einschränkungen nennt die Seite selbst. Bei sehr steilen oder schwer begehbaren
          Wegen führen die Schweizer Wanderwege nach wie vor individuelle Begehungen durch — die
          Software ersetzt das Abschreiten nicht. Und bei Wegweisern, deren Ziel eine Bergstation
          ist, wird zum Teil leicht aufgerundet, damit niemand die letzte Bahn ins Tal verpasst.
        </p>
      </Kapitel>

      {/* ─────────────────────────── Naismith ─────────────────────────── */}
      <Kapitel
        id="naismith"
        titel="Die Regel von 1892"
        unterzeile="Die älteste der vier — und bis heute die optimistischste."
      >
        <p>
          Lange bevor eine Norm existierte, notierte der schottische Bergsteiger William W. Naismith
          im September 1892 im letzten Satz eines Tourenberichts für das Journal des Scottish
          Mountaineering Club eine Faustregel: eine Stunde je drei Meilen auf der Karte, plus eine
          Stunde je 2.000 Fuß Aufstieg. Metrisch sind das rund 5 Kilometer und 600 Höhenmeter.
        </p>
        <p>
          Die Regel ist damit deutlich schneller als alles, was die Alpenvereine ansetzen — 600
          Höhenmeter pro Stunde statt 300. Sie gilt, wie die englische Wikipedia festhält, für
          Wanderer von vernünftiger Kondition auf typischem Gelände unter normalen Bedingungen, und
          ihr Ergebnis wird in der Praxis meist als Mindestzeit verstanden, nicht als Erwartung.
        </p>
        <p>
          <strong>Der Abstieg kommt in der ursprünglichen Regel nicht vor.</strong> Erst Langmuir
          ergänzte 1984 eine Korrektur, und die fällt in beide Richtungen aus: bei sanftem Gefälle zwischen 5 und 12 Grad zieht man zehn Minuten je 300 Höhenmeter ab,
          bei steilerem Gefälle legt man zehn Minuten je 300 Höhenmeter <em>drauf</em>. Steiler
          Abstieg kostet also Zeit, statt welche zu sparen. Die englische Wikipedia vermerkt
          allerdings, dass gerade die Geschwindigkeit beim sanften Abstieg umstritten ist.
        </p>
        <p>
          Seit 130 Jahren lagern sich Korrekturen an die Regel an: Aitken 1977 für verschiedene
          Untergründe, Langmuir 1984 für den Abstieg und für Gruppen, Scarf mit einem
          Äquivalenzfaktor von 7,92. Die englische Wikipedia zieht daraus den Schluss, keine
          einfache Formel könne die ganze Vielfalt von Bergbedingungen und individuellen Fähigkeiten
          erfassen.
        </p>
      </Kapitel>

      {/* ─────────────────────────── Pausen ─────────────────────────── */}
      <Kapitel
        id="pausen"
        titel="Was in keiner Formel steckt"
        unterzeile="Pausen, Gepäck, Gruppe, Untergrund — die Gründe, warum man später ankommt."
      >
        <p>
          Alle vier Verfahren rechnen reine Gehzeit. Die Schweizer Wanderwege schreiben es
          ausdrücklich hin: Die Zeitangaben auf den Wegweisern beziehen sich auf die reine
          Wanderzeit, Pausen sind nicht eingerechnet. Beim Alpenverein steht die Liste dessen, was
          das System bewusst nicht berücksichtigt — Pausen, Tagesform, Wetter, Gepäck, Fotostopps
          und die Dynamik in einer Gruppe.
        </p>
        <p>Was man obendrauf rechnen sollte, nennt Wikipedia als Richtwerte:</p>
        <ul className="mt-3 space-y-1.5">
          <li>
            <strong>5 bis 10 Minuten Pause je Gehstunde</strong>, bei größeren Gruppen tendenziell
            mehr.
          </li>
          <li>
            <strong>Mindestens eine Stunde Zeitreserve</strong> für eine eintägige Tour.
          </li>
          <li>
            Bei Gruppen zählt <strong>das schwächste Mitglied</strong>, nicht der Schnitt.
          </li>
          <li>
            Umrüsten kostet eigene Zeit — Anseilen oder Steigeisen anlegen kann eine halbe Stunde
            dauern.
          </li>
        </ul>
        <p className="mt-4">
          Wie groß der Abstand zwischen Rechnung und Wirklichkeit werden kann, zeigt ein historisches
          Beispiel, das Wikipedia aus einer Quelle von 1868 zitiert: Nominelle zehn Wegstunden
          entsprachen real vierzehn bis fünfzehn — die Rechnung traf etwa zwei Drittel der
          tatsächlichen Dauer.
        </p>
        <p>
          Die Schweizer Formel kennt immerhin Weglänge und Steigung, aber ausdrücklich nicht die
          Wegoberfläche und nicht die Kondition. Nasses Laub, Geröll, Schnee und ein schwerer
          Rucksack kommen in keinem der vier Verfahren vor.
        </p>
      </Kapitel>

      {/* ─────────────────────────── Planen ─────────────────────────── */}
      <Kapitel
        id="planen"
        titel="Was das für die Tourenplanung heißt"
        unterzeile="Drei Schlüsse, die sich aus den Zahlen ziehen lassen."
      >
        <p>
          <strong>Erstens: Höhenmeter schlagen Kilometer.</strong> Sechs Gehstunden reichen in der
          Ebene für 24 bis 30 Kilometer. Kommen 1.000 Höhenmeter dazu, bleiben nach der
          Alpenvereinsformel in derselben Zeit nur noch gut 17 Kilometer. Wer eine Tour nach
          Streckenlänge aussucht, verschätzt sich systematisch.
        </p>
        <p>
          <strong>Zweitens: Mit der langsamsten Rechnung planen.</strong> Für unsere Beispieltour
          liegen die Verfahren {alsZeit(bspMax - bspMin)} Stunden auseinander. Wer die optimistische
          Zahl nimmt und sich irrt, steigt im Dunkeln ab. Der Rechner oben zeigt deshalb neben den
          vier Zeiten auch die langsamste plus Pausen plus eine Stunde Reserve.
        </p>
        <p>
          <strong>Drittens: Die Zahl auf dem Schild ist ein Anfang, kein Ende.</strong> Sie kennt
          weder den Rucksack noch das Wetter noch die Gruppe. Zwischen zwei Schildern desselben
          Wegs kann sie sich sogar widersprechen, wie das{" "}
          <a href="#geteilt" className="underline hover:text-accent">Kapitel zur geteilten Strecke</a>{" "}
          zeigt.
        </p>
        <p>
          Für die Planung ab einem Wanderparkplatz heißt das ganz praktisch: Länge und Höhenmeter
          der Tour stehen auf den{" "}
          <Link href="/wanderwege" className="underline hover:text-accent">
            Wegeseiten
          </Link>
          , der Ausgangspunkt mit Anfahrt auf den{" "}
          <Link href="/wanderparkplaetze" className="underline hover:text-accent">
            Parkplatzseiten
          </Link>
          . Beides zusammen in den Rechner — und dann die langsamste Zahl nehmen.
        </p>
      </Kapitel>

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
        unterzeile="Was gerechnet ist, was zitiert ist und was wir nicht wissen."
      >
        <p>
          Alle Zeiten auf dieser Seite sind <strong>gerechnet</strong>, nicht aus anderen Rechnern
          übernommen. Die Rechenvorschriften stammen aus den unten genannten Quellen; wo eine Quelle
          nur Stundenwerte nennt und keine Verrechnungsregel — das betrifft den Schweizer
          Alpen-Club —, steht die Übertragung ausdrücklich dabei.
        </p>
        <p>
          Die Rechenbeispiele der Quellen haben wir nachgerechnet. Das Beispiel des Alpenvereins
          (1.200 Höhenmeter und 8 Kilometer ergeben fünf Stunden) geht auf, und auch das Beispiel
          der Schweizer Wanderwege (12 Kilometer und 400 Höhenmeter ergeben vier Stunden) stimmt mit
          ihrer eigenen Faustregel überein.
        </p>
        <p>
          <strong>Was wir nicht wissen.</strong> Den Text von DIN 33466 haben wir nicht gelesen — er
          kostet {NORM.preis} und wird hier weder wiedergegeben noch zusammengefasst. Was oben über
          die Norm steht, stammt ausschließlich aus dem öffentlichen Katalogeintrag. Das{" "}
          {WEGEHANDBUCH.titel} konnten wir nicht abrufen; es wird hier so zitiert, wie Wikipedia es
          als Fundstelle angibt. Die Konstanten der Schweizer Formel sind nicht veröffentlicht,
          weshalb dieses Verfahren im Rechner fehlt.
        </p>
        <p>
          <strong>Keine eigenen Messungen.</strong> Wir haben keine Gehzeiten gestoppt. Diese Seite
          vergleicht Verfahren und rechnet sie nach — sie sagt nicht, wie schnell du gehst.
        </p>
        <h3 className="mt-5 text-lg font-semibold">Quellen</h3>
        <ul className="mt-2 space-y-2 text-sm">
          <li>
            <a href={av.quelle.url} rel="nofollow noopener" target="_blank" className="underline hover:text-accent">
              {av.quelle.text}
            </a>{" "}
            — Stundenwerte, Halbierungsregel, Rechenbeispiel und die Liste dessen, was das Verfahren
            nicht berücksichtigt.
          </li>
          <li>
            <a href={ch.quelle.url} rel="nofollow noopener" target="_blank" className="underline hover:text-accent">
              {ch.quelle.text}
            </a>{" "}
            — Schweizer Faustregel, die Software-Formel samt ihrer Größen, Pausenhinweis und die
            Aufrundung bei Bergstationen.
          </li>
          <li>
            <a href={sac.quelle.url} rel="nofollow noopener" target="_blank" className="underline hover:text-accent">
              {sac.quelle.text}
            </a>{" "}
            — SAC-Werte, die Fundstelle im Wegehandbuch, die Pausenrichtwerte, der Hinweis auf die
            fehlende Additivität und das historische Beispiel von 1868.
          </li>
          <li>
            <a href={nai.quelle.url} rel="nofollow noopener" target="_blank" className="underline hover:text-accent">
              {nai.quelle.text}
            </a>{" "}
            — Ursprung der Regel von 1892, die Korrekturen von Aitken, Langmuir und Scarf sowie die
            Einschränkungen.
          </li>
          <li>
            <a href={NORM.url} rel="nofollow noopener" target="_blank" className="underline hover:text-accent">
              DIN Media: Katalogeintrag zu {NORM.nummer}
            </a>{" "}
            — Titel, Ausgabe, Umfang, Preis und DOI. Mehr gibt die Seite nicht her.
          </li>
        </ul>
      </Kapitel>

      {/* ─────────────────────────── Passend dazu ─────────────────────────── */}
      <aside className="mt-14 rounded-3xl border border-line bg-sand px-6 py-7 sm:px-8">
        <h2 className="text-xl font-bold tracking-tight">Passend dazu</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            ["/wanderwege", "Wanderwege", "Länge und Höhenmeter für den Rechner — und wo sie beginnen."],
            ["/wanderparkplaetze", "Wanderparkplätze", "Der Ausgangspunkt, von dem die Zeit zu laufen beginnt."],
            ["/wandern-ohne-auto", "Wandern ohne Auto", "Welche Parkplätze sich mit Bus und Bahn erreichen lassen."],
            ["/toilette-am-wanderparkplatz", "Toilette am Wanderparkplatz", "Die zweite Frage, die sich vor dem Loslaufen stellt."],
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
    </div>
  );
}
