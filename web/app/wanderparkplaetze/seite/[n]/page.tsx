import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Brotkrumen from "@/components/Brotkrumen";
import Blaetterung from "@/components/Blaetterung";
import { parkplaetzeBlatt, anzahlParkplaetze } from "@/lib/db";
import { titel, beschreibung } from "@/lib/meta";
import { nf } from "@/lib/format";

export const revalidate = 604800;
export const dynamicParams = true;

/** Genug, um die Seitenzahl klein zu halten, wenig genug für 60 kB HTML. */
const PRO_SEITE = 250;

const nummer = (roh: string) => (/^\d+$/.test(roh) ? Number(roh) : 0);

export async function generateStaticParams() {
  const seiten = Math.ceil((await anzahlParkplaetze()) / PRO_SEITE);
  return Array.from({ length: seiten }, (_, i) => ({ n: String(i + 1) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/wanderparkplaetze/seite/[n]">): Promise<Metadata> {
  const { n } = await params;
  const seite = nummer(n);
  const seiten = Math.ceil((await anzahlParkplaetze()) / PRO_SEITE);
  if (seite < 1 || seite > seiten) return { title: "Seite nicht gefunden" };

  return {
    title: titel(`Wanderparkplätze – Seite ${seite} von ${nf.format(seiten)}`),
    description: beschreibung(
      `Wander- und Waldparkplätze in Deutschland, alphabetisch geordnet, mit Landkreis` +
        ` und der Zahl der Wanderwege ab dem Platz. Seite ${seite} von ${nf.format(seiten)}.`,
    ),
    alternates: { canonical: `/wanderparkplaetze/seite/${seite}` },
  };
}

export default async function VerzeichnisBlattSeite({
  params,
}: PageProps<"/wanderparkplaetze/seite/[n]">) {
  const { n } = await params;
  const seite = nummer(n);
  const gesamt = await anzahlParkplaetze();
  const seiten = Math.ceil(gesamt / PRO_SEITE);
  if (seite < 1 || seite > seiten) notFound();

  const plaetze = await parkplaetzeBlatt((seite - 1) * PRO_SEITE, PRO_SEITE);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Brotkrumen
        pfad={[
          { name: "Startseite", url: "/" },
          { name: "Wanderparkplätze", url: "/wanderparkplaetze" },
        ]}
        aktuell={`Seite ${seite}`}
      />
      <h1 className="mt-3 text-3xl font-bold tracking-tight">Wanderparkplätze</h1>
      <p className="mt-4 text-lg text-muted">
        Alle {nf.format(gesamt)} Plätze mit eigener Seite, nach Namen geordnet. Seite {seite}{" "}
        von {nf.format(seiten)}.
      </p>

      <ul className="mt-8 divide-y divide-line">
        {plaetze.map((p) => (
          <li key={p.slug} className="flex items-baseline justify-between gap-3 py-2.5">
            <span className="min-w-0">
              <Link
                href={`/wanderparkplatz/${p.slug}`}
                className="font-medium hover:text-accent"
              >
                {p.name}
              </Link>
              <span className="block text-sm text-muted">
                {[p.kreis_name, p.bl_name].filter(Boolean).join(" · ")}
              </span>
            </span>{" "}
            <span className="shrink-0 text-sm tabular-nums text-muted">
              {p.wege > 0 ? p.wege : "—"}
            </span>
          </li>
        ))}
      </ul>

      <Blaetterung basis="/wanderparkplaetze/seite" seite={seite} seiten={seiten} />

      <p className="mt-6 text-sm text-muted">
        Die Zahl rechts nennt die erfassten Wanderwege, die am Platz beginnen oder ihn
        berühren; ein Strich heißt, dass dort keiner erfasst ist. Nach Bundesland geordnet
        steht das Verzeichnis auf der{" "}
        <Link href="/wanderparkplaetze" className="underline hover:text-accent">
          Übersicht
        </Link>
        .
      </p>
    </div>
  );
}
