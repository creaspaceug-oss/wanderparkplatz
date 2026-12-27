import type { Metadata } from "next";
import Link from "next/link";
import Brotkrumen from "@/components/Brotkrumen";
import Schneeschuhrechner from "@/components/ausruestung/Schneeschuhrechner";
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
import { preise, partnerUrl, PREISHINWEIS, HERKUNFT, PARTNER } from "@/lib/amazon";
import {
  SCHNEESCHUHE,
  TESTS,
  QUELLEN,
  STUFEN,
  FRAGEN,
  alsProdukt,
} from "@/lib/ausruestung/schneeschuhe";
import { sichtbar } from "@/lib/ausruestung/freigabe";
import { stand as seitenstand, standMonat } from "@/lib/stand";
import { jsonLd } from "@/lib/format";
import { titel, beschreibung } from "@/lib/meta";
import { SITE } from "@/lib/site";

/*
 * Stündlich. Amazon erlaubt kein Zwischenspeichern von Preisen über 24
 * Stunden; eine Stunde liegt weit darunter und hält die Last klein.
 */
export const revalidate = 3600;

/*
 * Gesucht wird zweigleisig: "schneeschuhwandern ausrüstung" (320 Suchen im
 * Monat) führt auf eine SERP aus Packlisten von Alpenverein, Bergzeit und
 * Markenblogs — dort ist Platz. "schneeschuhe test" (260) führt auf eine SERP
 * aus Testpublishern, die wir nicht schlagen; die Anfrage wird trotzdem
 * bedient, weil die ehrliche Antwort darauf — es gibt keinen aktuellen Test —
 * sonst nirgends steht.
 */
const TITEL = "Schneeschuhe im Vergleich: sechs Modelle, die richtige Größe und der Test, den es nicht gibt";

export const metadata: Metadata = {
  title: titel("Schneeschuhe im Vergleich: 6 Modelle, Größe, Tests"),
  description: beschreibung(
    "Sechs Schneeschuhe im Vergleich: welche Decklänge dein Gewicht braucht, was Steighilfe und Bindung taugen — und warum der letzte Warentest von 2002 stammt.",
  ),
  alternates: { canonical: "/ausruestung/schneeschuhe" },
};

const KAPITEL: [string, string][] = [
  ["was", "Was Schneeschuhe bringen"],
  ["test", "Schneeschuhe im Test: Gibt es einen Testsieger?"],
  ["groesse", "Die richtige Größe — nach Gewicht, nicht nach Schuh"],
  ["oder", "Schneeschuhe, Grödel oder Steigeisen"],
  ["merkmale", "Woran du einen brauchbaren Schneeschuh erkennst"],
  ["vergleich", "Technische Daten im Vergleich"],
  ["modelle", "Die Schneeschuhe einzeln"],
  ["gehen", "Anlegen und gehen"],
  ["dazu", "Was du außerdem brauchst"],
  ["natur", "Wo du nicht gehen darfst"],
  ["pflege", "Nach der Tour"],
  ["fragen", "Häufige Fragen"],
  ["methode", "Woher die Angaben stammen"],
];

const FUER: Record<string, string> = {
  "Evo Trail": "Unsere erste Wahl",
  "325 Elevation": "Für lange Anstiege",
  "Freestep Light": "Für wechselnde Füße",
  "Schneeschuh-Set 4-in-1": "Für den Einstieg",
  "Schneeschuhe Gr. 38–45": "Zum Ausprobieren",
  "Schneeschuhe 25″ Holzoptik": "Wenn die Decklänge zählt",
};

export default async function Schneeschuhe() {
  const datum = seitenstand("/ausruestung/schneeschuhe");
  const p = await preise(SCHNEESCHUHE.map((s) => s.asin));

  const PRODUKTE = SCHNEESCHUHE.map(alsProdukt);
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
  // Preise tragen ihren eigenen Zeitpunkt.
  const stand = standMonat("/ausruestung/schneeschuhe");

  const rechnerModelle = SCHNEESCHUHE.map((s) => ({
    name: `${s.marke} ${s.name}`,
    anker: s.asin,
    min: s.traglast?.[0] ?? null,
    max: s.traglast?.[1] ?? null,
  }));

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd([
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: TITEL,
            url: `${SITE}/ausruestung/schneeschuhe`,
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
        aktuell="Schneeschuhe"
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
          Schneeschuhe lösen genau ein Problem: Sie halten dich im lockeren Schnee oben, statt bei
          jedem Schritt bis zum Knie einzusinken. Welche du brauchst, entscheidet deshalb nicht
          deine Schuhgröße, sondern dein Gesamtgewicht samt Rucksack — und das steht in kaum einem
          Angebot dabei.
        </p>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Der <a href="#groesse" className="underline hover:text-accent">Rechner weiter unten</a>{" "}
          nennt dir die Decklänge und sagt dazu, welches der sechs Modelle dein Gewicht laut seinem
          Angebot überhaupt trägt. Und falls du nach einem Testsieger suchst: Den gibt es nicht —{" "}
          <a href="#test" className="underline hover:text-accent">warum, steht hier</a>.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2 text-sm">
          {[
            `${SCHNEESCHUHE.length} Schneeschuhe verglichen`,
            "Größenrechner nach Gewicht",
            "Was die Tests wirklich hergeben",
            "Schneeschuhe oder Grödel?",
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
          <h2 className="text-2xl font-bold tracking-tight sm:text-[1.75rem]">Alle sechs auf einen Blick</h2>
          <a href="#modelle" className="text-sm text-muted underline hover:text-accent">
            Zu den ausführlichen Einschätzungen
          </a>
        </div>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          <strong className="text-foreground">Anzeige:</strong> Bilder, Namen und grüne Knöpfe
          führen zu Amazon und tragen eine Partnerkennung. {PARTNER} Für dich ändert sich am Preis
          nichts. Welche Größe du brauchst, rechnet der{" "}
          <a href="#groesse" className="underline hover:text-accent">Größenrechner</a> aus.
        </p>
        <div className="mt-5">
          <Uebersicht
            kennwertTitel="Deck und Traglast"
            kennwertLeer="k. A."
            zeilen={PRODUKTE.map((s, i) => ({
              s,
              preis: p.get(s.asin),
              fuer: FUER[SCHNEESCHUHE[i].name],
              url: partnerUrl(s.asin),
            }))}
          />
        </div>
        <p className="mt-2 text-xs text-muted">
          {PREISHINWEIS} „k. A.“: Der Hersteller nennt die Zahl im Angebot nicht.
        </p>
      </section>

      <div className="mt-12">
        <Inhalt eintraege={KAPITEL} />
      </div>

      {/* ─────────────────────────── 1 ─────────────────────────── */}
      <Kapitel
        id="was"
        titel="Was Schneeschuhe bringen"
        unterzeile="Auftrieb, sonst nichts — und genau deshalb sind sie so einfach zu beurteilen."
      >
        <p>
          Ein Schneeschuh ist eine Fläche unter dem Fuß. Er verteilt dein Gewicht auf 50 bis 80
          Zentimeter Länge statt auf die 30 Zentimeter deiner Sohle, und damit sinkst du im
          lockeren Schnee knöcheltief ein statt bis zum Knie. Das ist sein ganzer Zweck.
        </p>
        <p>
          Daraus folgt alles Weitere. Je schwerer du samt Rucksack bist und je lockerer der Schnee,
          desto mehr Fläche brauchst du. Zu kleine Schneeschuhe sind anstrengend, weil du trotzdem
          einsinkst; zu große sind anstrengend, weil du breitbeinig gehen musst und bei jedem
          Schritt mehr Gewicht hebst.
        </p>
        <p>
          Was Schneeschuhe <strong>nicht</strong> können: Halt auf Eis geben. Die Zacken unter dem
          Deck helfen am Hang, aber auf einem vereisten, festgetretenen Winterwanderweg sind
          Schneeschuhe das falsche Werkzeug — dort gehören{" "}
          <Link href="/ausruestung/groedel" className="underline hover:text-accent">Grödel</Link>{" "}
          an den Schuh.
        </p>
        <Merksatz>
          Schneeschuhe gegen Einsinken, Grödel gegen Rutschen. Wer das auseinanderhält, kauft nicht
          am Problem vorbei.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── 2 ─────────────────────────── */}
      <Kapitel
        id="test"
        titel="Schneeschuhe im Test: Gibt es einen Testsieger?"
        unterzeile="Der letzte eigene Test der Stiftung Warentest ist 24 Jahre alt."
        breit
      >
        <div className="max-w-3xl space-y-5">
          <p>
            Wer „Schneeschuhe Test“ sucht, landet bei Seiten, die einen Testsieger nennen. Die
            Grundlage dafür ist dünner, als es dort aussieht. Belegt sind genau zwei unabhängige
            Untersuchungen im deutschsprachigen Raum — und die ältere davon stammt aus einer Zeit,
            in der keines der heutigen Modelle existierte.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {TESTS.map((t) => (
            <div key={t.datum} className="rounded-xl border border-line bg-card p-5">
              <p className="text-sm font-semibold text-accent">
                {t.quelle} · {t.datum}
              </p>
              <h3 className="mt-1 font-semibold">{t.was}</h3>
              <p className="mt-3 text-[0.97rem] leading-relaxed text-muted">{t.ergebnis}</p>
              <p className="mt-3 border-t border-line pt-3 text-sm leading-relaxed text-muted">
                <strong className="text-foreground">Einschränkung:</strong> {t.vorbehalt}
              </p>
            </div>
          ))}
        </div>
        <div className="max-w-3xl space-y-5">
          <Merksatz>
            Die drei Modelle, die 2013 vorn lagen, sind heute nicht lieferbar. Wer jetzt kauft,
            kauft ein ungetestetes Modell — bei jedem Händler, in jedem Vergleich.
          </Merksatz>
          <p>
            Es gibt daneben Übersichten von Händlern und Magazinen. Der Händler Bergzeit hat am
            1. Dezember 2026 acht Modelle zusammengestellt, allerdings{" "}
            <a href={QUELLEN.bergzeit} className="underline hover:text-accent" rel="noopener" target="_blank">
              nach eigener Angabe
            </a>{" "}
            überwiegend auf Grundlage fremder Magazintests und beschränkt auf das eigene Sortiment.
            Beim Nachlesen fielen uns dort Datumsangaben auf, die in der Zukunft liegen. Wir
            übernehmen die Urteile deshalb nicht als Fakten. Das{" "}
            <a href={QUELLEN.outdoor} className="underline hover:text-accent" rel="noopener" target="_blank">
              OUTDOOR Magazin
            </a>{" "}
            gewichtet in seinem Ratgeber vom Dezember 2025 Gehkomfort mit 40, Traktion mit 30 und
            Ausstattung mit 30 Prozent — eine Einteilung, die wir für vernünftig halten und die
            auch diesem Vergleich zugrunde liegt.
          </p>
        </div>
      </Kapitel>

      {/* ─────────────────────────── 3 ─────────────────────────── */}
      <Kapitel
        id="groesse"
        titel="Die richtige Größe — nach Gewicht, nicht nach Schuh"
        unterzeile="Die einzige Rechnung, die vor dem Kauf wirklich zählt."
        breit
      >
        <div className="max-w-3xl space-y-5">
          <p>
            Schneeschuhe werden nach dem Gesamtgewicht ausgesucht: Körper plus Winterkleidung plus
            Rucksack. Die Schuhgröße entscheidet nur, ob die Bindung passt. Trotzdem steht in den
            meisten Angeboten die Schuhgröße groß im Titel und die Traglast gar nicht — in diesem
            Vergleich nennen nur vier von sechs Modellen überhaupt eine.
          </p>
        </div>
        <Schneeschuhrechner stufen={STUFEN} modelle={rechnerModelle} />
        <div className="max-w-3xl space-y-5">
          <p>
            Die Stufen stammen aus der Größeneinteilung des Odoland-Sets, dem einzigen Angebot hier,
            das Decklänge und Gewicht ausdrücklich aneinander koppelt:
          </p>
          <div className="overflow-hidden rounded-2xl border border-line bg-card">
            <table className="w-full text-left text-[0.95rem]">
              <thead className="bg-sand text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th scope="col" className="px-5 py-2.5 font-semibold">Gesamtgewicht</th>
                  <th scope="col" className="px-5 py-2.5 font-semibold">Decklänge</th>
                  <th scope="col" className="px-5 py-2.5 font-semibold">Wofür</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {STUFEN.map((s, i) => (
                  <tr key={s.cm}>
                    <td className="px-5 py-3 tabular-nums">
                      {i === 0 ? "28" : `${STUFEN[i - 1].bis}`}–{s.bis} kg
                    </td>
                    <td className="px-5 py-3 font-semibold tabular-nums">
                      {s.cm} cm <span className="font-normal text-muted">(rund {s.zoll}″)</span>
                    </td>
                    <td className="px-5 py-3 text-muted">{s.text}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Merksatz>
            Im tiefen Pulverschnee eine Stufe größer, auf festgetretenem Untergrund eine kleiner.
            Die Tabelle gilt für normalen Winterschnee.
          </Merksatz>
        </div>
      </Kapitel>

      {/* ─────────────────────────── 4 ─────────────────────────── */}
      <Kapitel
        id="oder"
        titel="Schneeschuhe, Grödel oder Steigeisen"
        unterzeile="Drei Werkzeuge für drei verschiedene Untergründe."
      >
        <p>
          <strong>Lockerer, tiefer Schnee abseits der Spur:</strong> Schneeschuhe. Grödel bringen
          dort nichts, weil die Zacken ins Leere greifen und du trotzdem einsinkst.
        </p>
        <p>
          <strong>Festgetretener oder vereister Winterwanderweg:</strong>{" "}
          <Link href="/ausruestung/groedel" className="underline hover:text-accent">Grödel</Link>.
          Schneeschuhe wären hier unnötig breit und unbequem; auf einer harten Spur gehst du mit
          ihnen schlechter als ohne.
        </p>
        <p>
          <strong>Hartes, steiles Altschneefeld oder Firn:</strong> Steigeisen. Der Deutsche
          Alpenverein schreibt in seinen Hinweisen zu{" "}
          <a href={QUELLEN.schneefelder} className="underline hover:text-accent" rel="noopener" target="_blank">
            Schneefeldern
          </a>
          , dass dort ohne Steigeisen meistens nichts mehr geht, und erklärt separat, was{" "}
          <a href={QUELLEN.steigeisen} className="underline hover:text-accent" rel="noopener" target="_blank">
            Leichtsteigeisen
          </a>{" "}
          leisten. Weder Schneeschuhe noch Grödel ersetzen sie.
        </p>
        <p>
          In der Praxis kommt auf einer Wintertour oft beides in den Rucksack: Schneeschuhe für den
          Aufstieg durch den unberührten Hang, Grödel für den vereisten Forstweg am Ende. Die
          Kombination ist kein Luxus, sondern die ehrliche Antwort darauf, dass Winterwege
          abschnittsweise völlig verschieden sind.
        </p>
      </Kapitel>

      {/* ─────────────────────────── 5 ─────────────────────────── */}
      <Kapitel
        id="merkmale"
        titel="Woran du einen brauchbaren Schneeschuh erkennst"
        unterzeile="Vier Merkmale — und die Frage, ob der Hersteller sie überhaupt nennt."
      >
        <p>
          <strong>Die Bindung.</strong> Sie muss sich mit Handschuhen bedienen lassen, denn du
          stellst sie im Kalten nach. Ratschensysteme sind robust und laut, Gummizüge schnell und
          weniger haltbar. Wichtig ist, dass der Fersenriemen nicht verrutscht — sonst verdreht sich
          der Schuh auf dem Deck, und das ist auf einem Hang unangenehm.
        </p>
        <p>
          <strong>Die Steighilfe.</strong> Ein kleiner Bügel, der unter die Ferse klappt und sie bei
          langen Anstiegen anhebt. Er nimmt der Wade die Dauerspannung — auf einer Tour mit 600
          Höhenmetern ist das der Unterschied zwischen Ankommen und Abbrechen. Von den sechs
          Modellen hier nennt nur eines eine Höhe dazu (19 Grad), zwei nennen sie gar nicht.
        </p>
        <p>
          <strong>Die Traktion.</strong> Zacken unter dem Ballen reichen für flaches Gelände. Am
          Hang zählen durchgehende Längsschienen, die auch quer greifen, wenn du den Hang querst.
          MSR und Alpidex nennen solche Schienen ausdrücklich, TSL arbeitet mit Frontspikes und einer
          Griffstange.
        </p>
        <p>
          <strong>Das Deck.</strong> Kunststoff aus einem Stück ist leichter zu reinigen und
          unempfindlich gegen Steinkontakt; Aluminiumrahmen mit bespanntem Deck sind klassisch und
          oft etwas leichter. Im Alltag merkt man den Unterschied weniger als die Länge.
        </p>
        <Merksatz>
          Das ehrlichste Kaufkriterium in dieser Produktgruppe ist, ob der Hersteller Decklänge,
          Gewicht und Traglast überhaupt angibt. Wer sie verschweigt, hat selten die besseren Werte.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── 6 ─────────────────────────── */}
      <Kapitel
        id="vergleich"
        titel="Technische Daten im Vergleich"
        unterzeile="Alles aus den Angeboten der Hersteller. Leere Felder heißen: Es steht dort nichts."
        breit
      >
        <div className="overflow-x-auto rounded-2xl border border-line bg-card">
          <table className="w-full min-w-[46rem] text-left text-[0.93rem]">
            <thead className="bg-sand text-xs uppercase tracking-wider text-muted">
              <tr>
                <th scope="col" className="px-4 py-2.5 font-semibold">Modell</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Deck</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Gewicht</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Traglast</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Schuh</th>
                <th scope="col" className="px-4 py-2.5 font-semibold">Steighilfe</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {SCHNEESCHUHE.map((s) => (
                <tr key={s.asin}>
                  <th scope="row" className="px-4 py-3 text-left font-semibold">
                    <a href={`#${s.asin}`} className="underline decoration-line hover:text-accent">
                      {s.marke} {s.name}
                    </a>
                  </th>
                  <td className="px-4 py-3 tabular-nums">{s.deckCm ? `${s.deckCm} cm` : "—"}</td>
                  <td className="px-4 py-3 tabular-nums">
                    {s.grammPaar ? `${s.grammPaar.toLocaleString("de-DE")} g` : "—"}
                  </td>
                  <td className="px-4 py-3 tabular-nums">
                    {s.traglast
                      ? s.traglast[0] !== null
                        ? `${s.traglast[0]}–${s.traglast[1]} kg`
                        : `bis ${s.traglast[1]} kg`
                      : "—"}
                  </td>
                  <td className="px-4 py-3 tabular-nums">
                    {s.schuh ? `${s.schuh[0]}–${s.schuh[1]}` : "—"}
                  </td>
                  <td className="px-4 py-3 text-muted">
                    {s.steighilfe === "nicht genannt" ? "—" : s.steighilfe}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-3xl text-sm text-muted">
          Von achtzehn Feldern in den ersten drei Spalten sind neun leer. Das ist kein Versehen
          unsererseits — es ist der Zustand dieser Produktgruppe. Ein Versandgewicht steht bei
          Amazon zwar oft dabei, es beschreibt aber das Paket und nicht das Paar; wir führen es
          deshalb nicht auf.
        </p>
      </Kapitel>

      {/* ─────────────────────────── 7 ─────────────────────────── */}
      <Kapitel
        id="modelle"
        titel="Die Schneeschuhe einzeln"
        unterzeile="Zu jedem steht, wogegen er spricht und wer ihn nicht kaufen sollte."
        breit
      >
        <div className="space-y-8">
          {PRODUKTE.map((s, i) => (
            <Produktbericht key={s.asin} s={s} preis={p.get(s.asin)} nummer={i + 1} urlErsatz={partnerUrl(s.asin)} />
          ))}
        </div>
        <p className="max-w-3xl text-muted">
          Nicht dabei, obwohl naheliegend: das TSL Symbioz Elite und das Inook Odalys. Beide sind
          lieferbar, aber ihre Angebote nennen praktisch keine technischen Daten — beim Symbioz
          steht als einziges Merkmal das Wort „Schneeschuhe“. Darüber ließe sich nichts schreiben,
          was einem Vergleich standhält. Ebenfalls nicht dabei sind MSR Lightning Ascent und Tubbs
          Flex, die beiden im VKI-Test ausgezeichneten Reihen: Für keine der neun Varianten, die wir
          geprüft haben, gab es ein kaufbares Angebot.
        </p>
      </Kapitel>

      {/* ─────────────────────────── 8 ─────────────────────────── */}
      <Kapitel id="gehen" titel="Anlegen und gehen" unterzeile="Zwei Minuten Übung im Flachen sparen eine Stunde Ärger am Hang.">
        <p>
          Anlegen im Stehen, bevor der Schnee tief wird: Schuh mittig auf das Deck, Zehenbereich
          über dem Gelenk, Fersenriemen zuerst, dann die vorderen Riemen. Alles einmal nachziehen,
          nachdem du zwanzig Schritte gegangen bist — Bindungen setzen sich.
        </p>
        <p>
          Beim Gehen wirst du automatisch etwas breitbeiniger, weil die Decks breiter sind als deine
          Spur. Das ermüdet die Hüfte, wenn du es übertreibst. Bergauf im Zickzack statt direkt, und
          die Steighilfe rechtzeitig ausklappen, nicht erst, wenn die Waden brennen.
        </p>
        <p>
          Bergab Gewicht nach hinten und die Ferse zuerst aufsetzen, damit die Zacken unter der
          Ferse greifen. Der häufigste Fehler ist, bergab zu klein zu treten: Dann rutscht das Deck
          vorn weg.
        </p>
        <Merksatz>
          Zeit einplanen. Im Schnee sind zwei Kilometer pro Stunde ein normales Tempo — ein Drittel
          dessen, was du im Sommer gehst.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── 9 ─────────────────────────── */}
      <Kapitel id="dazu" titel="Was du außerdem brauchst" unterzeile="Drei Dinge, ohne die die Schneeschuhe allein wenig nützen.">
        <p>
          <strong>Stöcke mit großen Tellern.</strong> Im Tiefschnee fehlt der Fußspitze die
          Rückmeldung, und unter der Decke liegen Wurzeln und Steine. Sommerteller rutschen durch;
          es braucht Winterteller.{" "}
          <Link href="/ausruestung/wanderstoecke" className="underline hover:text-accent">
            Welche Länge zu dir passt
          </Link>
          , rechnet unser Stöckevergleich aus.
        </p>
        <p>
          <strong>Gamaschen.</strong> Ohne sie läuft der Schnee von oben in den Schuh, und zwar
          sofort. Beim Odoland-Set sind welche dabei; sonst{" "}
          <Link href="/ausruestung/gamaschen" className="underline hover:text-accent">
            gibt es sie einzeln
          </Link>
          .
        </p>
        <p>
          <strong>Winterfeste Schuhe.</strong> Hoch, wasserdicht und warm genug, um stundenlang im
          Schnee zu stehen. Welche Kategorie dafür taugt, steht im{" "}
          <Link href="/ausruestung/wanderschuhe" className="underline hover:text-accent">
            Schuhvergleich
          </Link>
          .
        </p>
        <p>
          Und je nach Gelände: Lawinenwissen. Sobald du abseits markierter Wege in Hänge ab etwa 30
          Grad gehst, ist das kein Ausrüstungs-, sondern ein Ausbildungsthema. Der Deutsche
          Alpenverein fasst die Grundlagen in seinen Hinweisen zum{" "}
          <a href={QUELLEN.winterwandern} className="underline hover:text-accent" rel="noopener" target="_blank">
            sicheren Winterwandern
          </a>{" "}
          zusammen.
        </p>
      </Kapitel>

      {/* ─────────────────────────── 10 ─────────────────────────── */}
      <Kapitel id="natur" titel="Wo du nicht gehen darfst" unterzeile="Schneeschuhe bringen dich dorthin, wo im Winter sonst niemand ist.">
        <p>
          Genau das ist das Problem. Rehe, Gämsen und Auerhühner überstehen den Winter, indem sie
          ihren Verbrauch herunterfahren. Wer sie aufscheucht, kostet sie Reserven, die sie nicht
          nachladen können — eine Flucht durch Tiefschnee kann über den Winter entscheiden.
        </p>
        <p>
          Deshalb: Wildruhezonen und markierte Schutzgebiete bleiben tabu, auch wenn kein Zaun da
          ist. Waldränder und Aufforstungen meiden, auf Wegen bleiben, wo es welche gibt, und in der
          Dämmerung nicht unterwegs sein. Viele Regionen weisen eigens Schneeschuhrouten aus; sie
          sind so gelegt, dass sie die Ruhezonen umgehen.
        </p>
        <Merksatz>
          Die Regel ist einfach: Wenn außer dir niemand dort war, hat das meistens einen Grund.
        </Merksatz>
      </Kapitel>

      {/* ─────────────────────────── 11 ─────────────────────────── */}
      <Kapitel id="pflege" titel="Nach der Tour">
        <p>
          Schnee abklopfen, Bindungen öffnen und alles bei Zimmertemperatur trocknen lassen — nicht
          auf der Heizung, das macht Kunststoffdecks spröde. Streusalz vom Parkplatz mit klarem
          Wasser abspülen, besonders an den Metallteilen.
        </p>
        <p>
          Vor dem Einlagern einmal durchsehen: Sind Riemen eingerissen? Sitzen die Nieten, an denen
          die Bindung am Deck hängt? Haben die Zacken noch Spitzen? Bindung und Nieten sind die
          Stellen, an denen Schneeschuhe aufgeben, und zwar meistens mitten auf der Tour.
        </p>
      </Kapitel>

      <Entscheidung s={erste} preis={ep} url={partnerUrl(erste.asin)}>
        <p>
          Weil er als Einziger sagt, was man vor dem Kauf wissen muss: 56 × 20 Zentimeter, 1,64
          Kilogramm je Paar, Schuhgrößen 36 bis 47. Dazu durchgehende Traktionsschienen statt nur
          Zacken an der Spitze. Das ist kein Testsieg — den gibt es nicht —, sondern die Entscheidung
          für den Hersteller, der sich überprüfbar macht.
        </p>
        <p className="mt-2 text-muted">
          Wenn du lange Anstiege vorhast, nimm den{" "}
          <a href={`#${SCHNEESCHUHE[1].asin}`} className="underline hover:text-accent">
            TSL 325 Elevation
          </a>{" "}
          mit benanntem Fersenheber und klarer Traglastangabe. Für den ersten Winter, in dem noch
          offen ist, ob es ein zweiter wird, reicht das{" "}
          <a href={`#${SCHNEESCHUHE[3].asin}`} className="underline hover:text-accent">
            Odoland-Set
          </a>{" "}
          samt Stöcken und Gamaschen.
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
          Was hier steht, ist eine Zusammenstellung aus Herstellerangaben, zwei unabhängigen
          Verbrauchertests und den Empfehlungen des Deutschen Alpenvereins — plus die Einschätzung,
          welche Merkmale im Alltag zählen. Die Herstellerseiten von TSL und Inook waren beim
          Zusammenstellen nicht erreichbar; die technischen Angaben stammen deshalb aus den
          Angeboten selbst.
        </p>
        <ul className="space-y-2 text-[0.95rem] text-muted">
          <li>
            Stiftung Warentest,{" "}
            <a href={QUELLEN.warentest2002} className="underline hover:text-accent" rel="noopener" target="_blank">
              Schneeschuhe: Sohlen für tiefen Schnee
            </a>
            , 24. Oktober 2002: sechs Modelle, 102 bis 245 Euro, ohne Noten.
          </li>
          <li>
            VKI, veröffentlicht auf test.de als{" "}
            <a href={QUELLEN.vki2013} className="underline hover:text-accent" rel="noopener" target="_blank">
              Schneeschuhe im Test: Einer spurt sehr gut
            </a>
            , 23. Dezember 2013: vier Modelle, Labor und Praxis am Schneeberg.
          </li>
          <li>
            OUTDOOR Magazin,{" "}
            <a href={QUELLEN.outdoor} className="underline hover:text-accent" rel="noopener" target="_blank">
              Die besten Schneeschuhe für Wintertouren
            </a>
            , 4. Dezember 2025: Gewichtung der Prüfkriterien.
          </li>
          <li>
            Bergzeit,{" "}
            <a href={QUELLEN.bergzeit} className="underline hover:text-accent" rel="noopener" target="_blank">
              Testsieger: Die besten Schneeschuhe
            </a>
            , 1. Dezember 2026: Übersicht auf Grundlage fremder Tests, beschränkt aufs eigene Sortiment.
          </li>
          <li>
            Deutscher Alpenverein,{" "}
            <a href={QUELLEN.winterwandern} className="underline hover:text-accent" rel="noopener" target="_blank">
              Sicher Winterwandern
            </a>{" "}
            und{" "}
            <a href={QUELLEN.schneefelder} className="underline hover:text-accent" rel="noopener" target="_blank">
              Vorsicht Rutschgefahr: Schneefelder
            </a>
            .
          </li>
          <li>
            Technische Angaben: Herstellerangaben zum jeweiligen Artikel. Das Versandgewicht aus den
            Artikeldaten bleibt bewusst unberücksichtigt — es beschreibt das Paket. Preise und
            Bilder: Amazon, stündlich abgerufen. {PREISHINWEIS}
          </li>
          <li>
            {PARTNER} {HERKUNFT}
          </li>
        </ul>
      </Kapitel>

      <Merkleiste
        name={`${erste.marke} ${erste.name}`}
        preis={ep?.anzeige}
        zeit={zeitVon(erste.asin)}
        bild={ep?.bildKlein}
        url={ep?.url ?? partnerUrl(erste.asin)}
        oben="uebersicht"
        unten="methode"
      />

      <aside className="mt-14 rounded-2xl bg-sand p-6 sm:p-8">
        <h2 className="text-lg font-semibold">Passend dazu</h2>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {sichtbar("/ausruestung/winterwandern") && (
            <li>
              <Link href="/ausruestung/winterwandern" className="font-medium hover:text-accent">
                Winterwandern: die Ausrüstung
              </Link>
              <p className="text-sm text-muted">Was der Alpenverein für Wintertouren nennt — und wie viel Zeitpuffer.</p>
            </li>
          )}
          <li>
            <Link href="/ausruestung/groedel" className="font-medium hover:text-accent">Grödel im Vergleich</Link>
            <p className="text-sm text-muted">Für den vereisten Weg, auf dem Schneeschuhe nichts bringen.</p>
          </li>
          <li>
            <Link href="/ausruestung/wanderstoecke" className="font-medium hover:text-accent">Wanderstöcke im Vergleich</Link>
            <p className="text-sm text-muted">Im Tiefschnee unverzichtbar — mit Wintertellern.</p>
          </li>
          <li>
            <Link href="/ausruestung/gamaschen" className="font-medium hover:text-accent">Gamaschen im Vergleich</Link>
            <p className="text-sm text-muted">Damit der Schnee nicht von oben in den Schuh läuft.</p>
          </li>
        </ul>
      </aside>
    </div>
  );
}
