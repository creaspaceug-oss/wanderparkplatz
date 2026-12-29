import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Block from "@/components/Block";
import Brotkrumen from "@/components/Brotkrumen";
import SammlungLd from "@/components/SammlungLd";
import { rundwegeImKreis, type Rundweg } from "@/lib/db";
import { kreisBySlug } from "@/lib/queries";
import { nf } from "@/lib/format";
import { kreisDativ, kreisTitel } from "@/lib/regionen";
import { titelVariante, beschreibung } from "@/lib/meta";
import { VERSUCH, KLASSEN, klasseFuer } from "@/lib/rundwege";

/*
 * Wie die Kreisseiten: eine Woche. Der Bestand ändert sich nur mit einem
 * Import, und der läuft seltener.
 */
export const revalidate = 604800;

/*
 * Keine weiteren Slugs. Es gibt 56 Kreise mit mindestens zehn Rundwegen;
 * ohne diese Sperre stünden sie alle offen, sobald jemand eine URL rät, und
 * aus dem Versuch mit drei Seiten würde unbemerkt ein Schwung von 56.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return VERSUCH.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/rundwanderwege/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const k = await kreisBySlug(slug);
  if (!k) return { title: "Nicht gefunden" };
  const wege = await rundwegeImKreis(k.id);
  const wo = kreisDativ(k.name, k.typ);

  /*
   * Gesucht wird "rundwanderweg" (1.900 im Monat) und regional davon
   * abgeleitet. Der Begriff steht deshalb vorn, die Zahl dahinter, und der
   * Parkplatz als das, was die Trefferliste sonst nicht bietet: Die
   * Tourismusportale auf den vorderen Plätzen nennen Runden ohne
   * Ausgangspunkt.
   */
  return {
    title: titelVariante(
      `Rundwanderwege ${wo}: ${nf.format(wege.length)} mit Parkplatz`,
      `Rundwanderwege ${wo}: ${nf.format(wege.length)} Runden`,
      `Rundwanderwege ${wo}`,
    ),
    description: beschreibung(
      `${nf.format(wege.length)} Rundwanderwege ${wo}, jeder mit dem Parkplatz zum Start — ` +
        `geordnet nach Länge, von der kurzen Feierabendrunde bis zur Tagestour. ` +
        `Bei einer Runde steht das Auto am Ende wieder da, wo man losging.`,
    ),
    alternates: { canonical: `/rundwanderwege/${k.slug}` },
  };
}

const meter = (m: number) => (m <= 30 ? "direkt am Platz" : `${nf.format(m)} m entfernt`);

function Zeile({ w }: { w: Rundweg }) {
  const km = w.laenge_km ? `${Number(w.laenge_km).toLocaleString("de-DE")} km` : null;
  const unten = [km, w.markierung].filter(Boolean).join(" · ");

  return (
    <li className="border-b border-line/60 py-3 last:border-0">
      <p className="font-medium">
        {w.ref && (
          <span className="mr-2 rounded border border-line px-1.5 py-0.5 align-[0.1em] text-xs font-normal tabular-nums text-muted">
            {w.ref}
          </span>
        )}
        {w.eigene_seite ? (
          <Link href={`/wanderweg/${w.slug}`} className="hover:text-accent">
            {w.name}
          </Link>
        ) : (
          w.name
        )}
      </p>
      {unten && <p className="mt-0.5 text-sm text-muted">{unten}</p>}
      <p className="mt-1 text-sm">
        <span className="text-muted">Start: </span>
        <Link href={`/wanderparkplatz/${w.parkplatz_slug}`} className="underline hover:text-accent">
          {w.parkplatz_name}
        </Link>
        <span className="text-muted">
          {" "}
          ({meter(w.distanz_m)}
          {w.gebuehr === false ? ", kostenfrei" : w.gebuehr === true ? ", gebührenpflichtig" : ""})
        </span>
      </p>
    </li>
  );
}

export default async function RundwegeSeite({ params }: PageProps<"/rundwanderwege/[slug]">) {
  const { slug } = await params;
  const k = await kreisBySlug(slug);
  if (!k) notFound();

  const wege = await rundwegeImKreis(k.id);
  if (wege.length === 0) notFound();

  const wo = kreisDativ(k.name, k.typ);
  const gruppen = KLASSEN.map((c) => ({
    c,
    wege: wege.filter((w) => klasseFuer(w.laenge_km)?.k === c.k),
  })).filter((g) => g.wege.length > 0);
  const ohneLaenge = wege.filter((w) => klasseFuer(w.laenge_km) === null);
  const mitLaenge = wege.length - ohneLaenge.length;
  const kostenfrei = wege.filter((w) => w.gebuehr === false).length;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <SammlungLd
        name={`Rundwanderwege ${wo}`}
        pfad={`/rundwanderwege/${k.slug}`}
        art="AdministrativeArea"
        ueber={kreisTitel(k.name, k.typ)}
        anzahl={wege.length}
      />

      <Brotkrumen
        pfad={[
          { name: "Startseite", url: "/" },
          { name: k.bl_name!, url: `/bundesland/${k.bl_slug}` },
          { name: k.name, url: `/kreis/${k.slug}` },
        ]}
        aktuell="Rundwanderwege"
      />

      <h1 className="mt-3 text-3xl font-bold tracking-tight">Rundwanderwege {wo}</h1>

      <div className="mt-4 space-y-4 text-lg text-muted">
        <p>
          {`${nf.format(wege.length)} Wanderwege ${wo} tragen eine Runde im Namen. ` +
            `Zu jedem steht hier der Parkplatz, der ihm am nächsten liegt` +
            (kostenfrei > 0
              ? `; bei ${nf.format(kostenfrei)} davon ist er nachweislich kostenfrei.`
              : ".")}
        </p>
        <p>
          Wer mit dem Auto kommt, hat bei einer geschlossenen Route ein Problem weniger: Am Ende
          steht der Wagen dort, wo man losgegangen ist. Kein Rückweg mit dem Bus, keine zweite
          Anfahrt, kein Umplanen, wenn die Verbindung abends nicht mehr fährt.
        </p>
      </div>

      {gruppen.map(({ c, wege: liste }) => (
        <Block
          key={c.k}
          id={c.k}
          titel={`${c.titel} (${nf.format(liste.length)})`}
          einleitung={c.hinweis}
        >
          <ul>
            {liste.map((w) => (
              <Zeile key={w.slug ?? w.name} w={w} />
            ))}
          </ul>
        </Block>
      ))}

      {ohneLaenge.length > 0 && (
        <Block
          id="ohne-laenge"
          titel={`Ohne Längenangabe (${nf.format(ohneLaenge.length)})`}
          einleitung="Für diese Runden nennt OpenStreetMap keine Länge. Sie stehen trotzdem hier, statt stillschweigend zu fehlen."
        >
          <ul>
            {ohneLaenge.map((w) => (
              <Zeile key={w.slug ?? w.name} w={w} />
            ))}
          </ul>
        </Block>
      )}

      <Block titel="Woher die Angaben stammen" id="herkunft">
        <div className="space-y-3 text-muted">
          <p>
            Namen, Längen, Markierungen und die Lage der Parkplätze kommen aus OpenStreetMap, der
            Abstand zwischen Parkplatz und Weg ist aus den Koordinaten gerechnet. Von{" "}
            {nf.format(wege.length)} Runden nennen {nf.format(mitLaenge)} eine Länge; die übrigen
            stehen in der letzten Gruppe.
          </p>
          <p>
            Eine Einschränkung, die man kennen sollte: Erfasst ist, was sich im Namen Rundweg,
            Rundwanderweg, Runde oder ähnlich nennt. OpenStreetMap kennt zwar ein eigenes Merkmal
            für geschlossene Routen, dieses Verzeichnis wertet es aber noch nicht aus. Eine
            tatsächliche Runde, die schlicht „Panoramaweg“ heißt, fehlt deshalb hier. Diese Liste
            ist also belastbar in dem, was sie zeigt, aber nicht vollständig.
          </p>
          <p>
            Wie lange eine Runde dauert, steht nirgends in diesen Daten — Länge allein sagt es
            nicht. Dafür gibt es den{" "}
            <Link href="/gehzeit-berechnen" className="underline hover:text-accent">
              Gehzeitrechner
            </Link>
            , der Strecke und Höhenmeter nach vier Verfahren gegeneinander rechnet.
          </p>
        </div>
      </Block>

      <Block titel="Weiter in der Umgebung">
        <ul className="space-y-2">
          <li>
            <Link href={`/kreis/${k.slug}`} className="underline hover:text-accent">
              Alle Wanderparkplätze {wo}
            </Link>{" "}
            <span className="text-muted">— {nf.format(k.poi_count)} Plätze mit Anfahrt und Gebühren</span>
          </li>
          <li>
            <Link href={`/bundesland/${k.bl_slug}`} className="underline hover:text-accent">
              Wanderparkplätze in {k.bl_name}
            </Link>
          </li>
          <li>
            <Link href="/wanderparkplaetze" className="underline hover:text-accent">
              Alle Wanderparkplätze in Deutschland
            </Link>
          </li>
        </ul>
      </Block>
    </div>
  );
}
