import type { Metadata } from "next";
import Link from "next/link";
import Brotkrumen from "@/components/Brotkrumen";
import RegionListe from "@/components/RegionListe";
import { anzahlParkplaetze, parkplaetzeJeLand } from "@/lib/db";
import { titel, beschreibung } from "@/lib/meta";
import { standMonat } from "@/lib/stand";
import { nf } from "@/lib/format";

export const revalidate = 604800;

/** Dieselbe Blattgröße wie bei Wegen und Zielen. */
const PRO_SEITE = 250;

export async function generateMetadata(): Promise<Metadata> {
  const n = await anzahlParkplaetze();
  return {
    title: titel(`Wanderparkplätze in Deutschland: alle ${nf.format(n)} im Verzeichnis`),
    description: beschreibung(
      `Das vollständige Verzeichnis aller ${nf.format(n)} Wander- und Waldparkplätze:` +
        ` Wanderwege ab dem Platz, Stellplätze, Gebühren und Anfahrt — nach Bundesland` +
        ` und Namen.`,
    ),
    alternates: { canonical: "/wanderparkplaetze" },
  };
}

export default async function VerzeichnisSeite() {
  const [gesamt, laender] = await Promise.all([anzahlParkplaetze(), parkplaetzeJeLand()]);
  const seiten = Math.ceil(gesamt / PRO_SEITE);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Brotkrumen pfad={[{ name: "Startseite", url: "/" }]} aktuell="Wanderparkplätze" />
      <h1 className="mt-3 text-3xl font-bold tracking-tight">
        Wanderparkplätze in Deutschland
      </h1>
      <p className="mt-4 text-lg text-muted">
        {nf.format(gesamt)} Wander- und Waldparkplätze mit eigener Seite — jeweils mit den
        Wanderwegen, die am Platz beginnen, den erfassten Stellplätzen, der Gebühr und der
        Anfahrt. Aufgenommen ist ein Platz, sobald über seine Lage hinaus mindestens drei
        Angaben vorliegen.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Nach Bundesland</h2>
        <div className="mt-4">
          <RegionListe
            items={laender.map((l) => ({ slug: l.bl_slug, name: l.bl_name, poi_count: l.n }))}
            basis="bundesland"
          />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Alphabetisch</h2>
        <p className="mt-3 text-muted">
          Das ganze Verzeichnis nach Namen, {nf.format(PRO_SEITE)} Plätze je Seite. Alle{" "}
          {seiten} Seiten stehen hier, damit keine nur über die Sitemap erreichbar ist.
        </p>
        <nav aria-label="Seiten des Verzeichnisses" className="mt-4 flex flex-wrap gap-2">
          {Array.from({ length: seiten }, (_, i) => i + 1).map((n) => (
            <Link
              key={n}
              href={`/wanderparkplaetze/seite/${n}`}
              className="rounded-lg border border-line px-3 py-2 text-sm hover:border-accent"
            >
              {n}
            </Link>
          ))}
        </nav>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Woher die Angaben stammen</h2>
        <p className="mt-3 text-muted">
          Grundlage ist OpenStreetMap: Flächen und Punkte, die dort als Parkplatz erfasst
          und als Ausgangspunkt für Wanderungen verschlagwortet sind. Wanderwege und Ziele
          kommen aus denselben Daten und werden über die Entfernung zum Platz zugeordnet.
          Was dort fehlt, fehlt auch hier — eine Gebühr ohne Eintrag heißt nicht, dass der
          Platz kostenlos ist. Stand der Auswertung: {standMonat("/wanderparkplaetze")}.
        </p>
        <p className="mt-3 text-sm text-muted">
          Daten von{" "}
          <a
            href="https://www.openstreetmap.org/copyright"
            className="underline hover:text-accent"
            rel="noopener"
          >
            OpenStreetMap
          </a>
          , Lizenz ODbL. Wege und Ziele stehen in eigenen Verzeichnissen:{" "}
          <Link href="/wanderwege" className="underline hover:text-accent">
            Wanderwege
          </Link>{" "}
          und{" "}
          <Link href="/ziele" className="underline hover:text-accent">
            Wanderziele
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
