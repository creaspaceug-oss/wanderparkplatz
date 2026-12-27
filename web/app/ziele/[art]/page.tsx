import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Brotkrumen from "@/components/Brotkrumen";
import Block from "@/components/Block";
import ZielTabelle, { type ZielZeile } from "@/components/ZielTabelle";
import RegionListe from "@/components/RegionListe";
import AusruestungHinweis from "@/components/AusruestungHinweis";
import { zieleNachArt, anzahlZieleArt, zieleArtJeLand } from "@/lib/db";
import { ZIELART_SEITEN, zielartSeite } from "@/lib/zielart";
import { bruecke } from "@/lib/ausruestung/bruecke";
import { jsonLd, nf } from "@/lib/format";
import { titelVariante, beschreibung } from "@/lib/meta";
import { standMonat } from "@/lib/stand";
import { SITE } from "@/lib/site";
import { BETREIBER } from "@/lib/betreiber";

export const revalidate = 604800;
export const dynamicParams = false;

/**
 * So viele Zeilen stehen höchstens in der Tabelle.
 *
 * Bei vier der fünf Arten reicht das für alle. Nur die Gipfel liegen
 * darüber; dort zeigt die Seite die Ziele mit den meisten Ausgangspunkten
 * und verweist für den Rest auf das vollständige Verzeichnis.
 */
const MAX_ZEILEN = 1500;

export function generateStaticParams() {
  return ZIELART_SEITEN.map((z) => ({ art: z.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/ziele/[art]">): Promise<Metadata> {
  const { art } = await params;
  const s = zielartSeite(art);
  if (!s) return { title: "Seite nicht gefunden" };

  const n = await anzahlZieleArt(s.art);
  return {
    title: titelVariante(
      `${s.kurz} mit Wanderparkplatz: ${nf.format(n)} in Deutschland`,
      `${s.kurz} mit Wanderparkplatz (${nf.format(n)})`,
      `${s.kurz} mit Wanderparkplatz`,
    ),
    description: beschreibung(
      `${nf.format(n)} ${s.kurz} in Deutschland, zu denen mindestens zwei Wanderparkplätze` +
        ` erfasst sind — suchbar nach Name, Landkreis und Bundesland.`,
    ),
    alternates: { canonical: `/ziele/${s.slug}` },
  };
}

export default async function ZielartSeite({ params }: PageProps<"/ziele/[art]">) {
  const { art } = await params;
  const s = zielartSeite(art);
  if (!s) notFound();

  const [ziele, gesamt, laender] = await Promise.all([
    zieleNachArt(s.art, MAX_ZEILEN),
    anzahlZieleArt(s.art),
    zieleArtJeLand(s.art),
  ]);
  if (!ziele.length) notFound();

  const zeilen: ZielZeile[] = ziele.map((z) => ({
    name: z.name,
    slug: z.slug,
    kreis: z.kreis_name ?? z.bl_name ?? "—",
    kreis_slug: z.kreis_slug ?? "",
    land: z.bl_name ?? "",
    hoehe_m: z.hoehe_m,
    parkplatz_count: z.parkplatz_count,
  }));

  const gekuerzt = gesamt > zeilen.length;
  const spitze = laender[0];
  const summeOben = laender.slice(0, 3).reduce((a, l) => a + l.n, 0);
  const anteilOben = Math.round((summeOben / gesamt) * 100);
  const plaetzeGesamt = ziele.reduce((a, z) => a + z.parkplatz_count, 0);
  const andere = ZIELART_SEITEN.filter((z) => z.slug !== s.slug);
  const stand = standMonat(`/ziele/${s.slug}`);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: s.h1,
          url: `${SITE}/ziele/${s.slug}`,
          isBasedOn: "https://www.openstreetmap.org/",
          license: "https://opendatacommons.org/licenses/odbl/",
          publisher: { "@id": `${SITE}/#betreiber` },
          spatialCoverage: { "@type": "Place", name: "Deutschland" },
          mainEntity: { "@type": "ItemList", name: s.h1, numberOfItems: gesamt },
        })}
      />

      <Brotkrumen
        pfad={[
          { name: "Startseite", url: "/" },
          { name: "Wanderziele", url: "/ziele" },
        ]}
        aktuell={s.kurz}
      />

      <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">{s.h1}</h1>
      <p className="mt-3 text-lg text-muted">{s.einleitung}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { zahl: nf.format(gesamt), text: `${s.kurz} mit mindestens zwei Wanderparkplätzen` },
          {
            zahl: nf.format(plaetzeGesamt),
            text: gekuerzt
              ? "Ausgangspunkte an den hier gelisteten Zielen"
              : "Ausgangspunkte führen zu ihnen",
          },
          {
            zahl: spitze ? `${anteilOben} %` : "—",
            text: spitze
              ? `stehen in ${laender.slice(0, 3).map((l) => l.bl_name).join(", ")}`
              : "ohne Zuordnung",
          },
        ].map((k) => (
          <div key={k.text} className="rounded-xl border border-line bg-card p-5">
            <div className="text-3xl font-bold tabular-nums">{k.zahl}</div>
            <p className="mt-1 text-sm leading-relaxed text-muted">{k.text}</p>
          </div>
        ))}
      </div>

      <Block
        klasse="mt-8"
        titel={`Alle ${nf.format(gesamt)} ${s.kurz} durchsuchen`}
        einleitung={
          gekuerzt
            ? `Angezeigt sind die ${nf.format(zeilen.length)} mit den meisten Ausgangspunkten. Suchen lässt sich nach Name, Landkreis und Bundesland.`
            : "Suchen lässt sich nach Name, Landkreis und Bundesland; jede Spalte sortiert."
        }
      >
        <ZielTabelle zeilen={zeilen} einheit={s.kurz} hoehe={s.hoehe} />
        {gekuerzt && (
          <p className="mt-3 text-sm text-muted">
            Die übrigen {nf.format(gesamt - zeilen.length)} stehen im{" "}
            <Link href="/ziele/seite/1" className="underline hover:text-accent">
              vollständigen Zielverzeichnis
            </Link>
            .
          </p>
        )}
      </Block>

      {laender.length > 0 && (
        <Block
          klasse="mt-8"
          titel="Verteilung nach Bundesland"
          einleitung={`Wo ${s.kurz.toLowerCase()} stehen, ist keine Frage des Zufalls — und die Zahl sagt immer auch, wie gut eine Gegend in OpenStreetMap erfasst ist.`}
        >
          <RegionListe
            items={laender.map((l) => ({
              slug: l.bl_slug,
              name: l.bl_name,
              poi_count: l.n,
            }))}
            basis="bundesland"
            spalten={2}
          />
        </Block>
      )}

      <Block klasse="mt-8" titel="Was hier nicht steht">
        <p className="leading-relaxed">{s.vorbehalt}</p>
      </Block>

      <div className="mt-8">
        <AusruestungHinweis {...bruecke({})} />
      </div>

      <Block klasse="mt-8" titel="Woher die Angaben stammen" id="methode">
        <div className="space-y-4 leading-relaxed">
          <p>
            Die Ziele stammen aus{" "}
            <a
              href="https://www.openstreetmap.org/"
              className="underline hover:text-accent"
              rel="noopener"
              target="_blank"
            >
              OpenStreetMap
            </a>
            , erfasst als <code className="rounded bg-sand px-1 py-0.5 text-sm">{s.tag}</code>.
            Die Einteilung folgt damit der Verschlagwortung der Freiwilligen vor Ort, nicht
            einer eigenen Einschätzung.
          </p>
          <p>
            Eine eigene Seite bekommt ein Ziel, wenn mindestens zwei Wanderparkplätze als
            Ausgangspunkt in Frage kommen. Gemessen wird Luftlinie — bei Gipfeln bis fünf
            Kilometer, bei den übrigen Arten drei. Ein Platz in dieser Entfernung heißt
            nicht, dass von dort ein Weg hinführt; er heißt, dass es der nächste erfasste
            Ausgangspunkt ist.
          </p>
          <p className="text-sm text-muted">
            Daten © OpenStreetMap-Mitwirkende, ODbL. Zusammenstellung: {BETREIBER.name}
            {stand ? `, Stand ${stand}` : ""}.
          </p>
        </div>
      </Block>

      <Block klasse="mt-8" titel="Andere Wanderziele">
        <ul className="grid gap-x-6 sm:grid-cols-2">
          {andere.map((z) => (
            <li
              key={z.slug}
              className="flex items-baseline justify-between gap-2 border-b border-line py-2"
            >
              <Link href={`/ziele/${z.slug}`} className="truncate hover:text-accent">
                {z.kurz} mit Wanderparkplatz
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted">
          Alle Arten zusammen stehen auf der{" "}
          <Link href="/ziele" className="underline hover:text-accent">
            Übersicht der Wanderziele
          </Link>
          .
        </p>
      </Block>
    </div>
  );
}
