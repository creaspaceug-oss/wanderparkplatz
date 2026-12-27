"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { nf } from "@/lib/format";

export interface ZielZeile {
  name: string;
  slug: string;
  kreis: string;
  kreis_slug: string;
  land: string;
  hoehe_m: number | null;
  parkplatz_count: number;
}

type Spalte = "name" | "kreis" | "land" | "hoehe_m" | "parkplatz_count";

/**
 * Außerhalb des Renderkörpers: Eine Komponente, die bei jedem Durchlauf neu
 * entsteht, wirft React samt Zustand weg und baut sie neu auf.
 */
function Kopfzelle({
  s,
  text,
  rechts,
  aktiv,
  absteigend,
  sortieren,
}: {
  s: Spalte;
  text: string;
  rechts?: boolean;
  aktiv: boolean;
  absteigend: boolean;
  sortieren: (s: Spalte) => void;
}) {
  return (
    <th
      scope="col"
      aria-sort={aktiv ? (absteigend ? "descending" : "ascending") : "none"}
      className={`py-2 pr-3 font-medium ${rechts ? "text-right" : "text-left"}`}
    >
      <button
        type="button"
        onClick={() => sortieren(s)}
        className="inline-flex items-center gap-1 hover:text-accent"
      >
        {text}
        <span aria-hidden className={aktiv ? "" : "opacity-30"}>
          {aktiv && !absteigend ? "▲" : "▼"}
        </span>
      </button>
    </th>
  );
}

/**
 * Durchsuchbare Liste von Wanderzielen einer Art.
 *
 * Wie bei den Parkplätzen kommen die Zeilen fertig vom Server und stehen
 * vollständig im Quelltext; Suchen und Sortieren ordnen nur um, was ohnehin
 * da ist. Ohne JavaScript bleibt die Liste lesbar, nur eben unsortierbar.
 *
 * Sortiert wird anfangs nach der Zahl der Parkplätze, absteigend: Ein Ziel
 * mit zwölf Ausgangspunkten ist in aller Regel das bekanntere.
 */
export default function ZielTabelle({
  zeilen,
  einheit,
  hoehe = false,
  platzhalter = "Name, Landkreis oder Bundesland …",
}: {
  zeilen: ZielZeile[];
  /** Wie die Einträge im Zähler heißen — „Burgen“, „Höhlen“, „Gipfel“. */
  einheit: string;
  /** Höhenspalte zeigen. Außer bei Gipfeln ist sie fast immer leer. */
  hoehe?: boolean;
  platzhalter?: string;
}) {
  const [suche, setSuche] = useState("");
  const [spalte, setSpalte] = useState<Spalte>("parkplatz_count");
  const [absteigend, setAbsteigend] = useState(true);

  const gefiltert = useMemo(() => {
    const f = suche.trim().toLowerCase();
    const liste = f
      ? zeilen.filter(
          (z) =>
            z.name.toLowerCase().includes(f) ||
            z.kreis.toLowerCase().includes(f) ||
            z.land.toLowerCase().includes(f),
        )
      : zeilen;

    return [...liste].sort((a, b) => {
      const v = (z: ZielZeile) =>
        spalte === "hoehe_m"
          ? (z.hoehe_m ?? -1)
          : spalte === "parkplatz_count"
            ? z.parkplatz_count
            : (z[spalte] ?? "");
      const x = v(a);
      const y = v(b);
      const r =
        typeof x === "string" ? x.localeCompare(y as string, "de") : (x as number) - (y as number);
      // Bei gleichem Wert nach Namen, sonst springt die Liste bei jedem Tippen.
      return (absteigend ? -r : r) || a.name.localeCompare(b.name, "de");
    });
  }, [zeilen, suche, spalte, absteigend]);

  const sortieren = (s: Spalte) => {
    if (s === spalte) return setAbsteigend((a) => !a);
    setSpalte(s);
    // Text von A an, Zahlen von groß nach klein — beides die erwartete Richtung.
    setAbsteigend(s === "hoehe_m" || s === "parkplatz_count");
  };

  return (
    <div>
      <label className="block">
        <span className="sr-only">{platzhalter.replace(" …", " suchen")}</span>
        <input
          type="search"
          value={suche}
          onChange={(e) => setSuche(e.target.value)}
          placeholder={platzhalter}
          className="w-full rounded-lg border border-line bg-background px-3 py-2 text-sm outline-none placeholder:text-muted focus:border-accent sm:w-80"
        />
      </label>

      <p className="mt-2 text-sm text-muted" aria-live="polite">
        {gefiltert.length === zeilen.length
          ? `${nf.format(zeilen.length)} ${einheit}`
          : `${nf.format(gefiltert.length)} von ${nf.format(zeilen.length)} ${einheit}`}
      </p>

      <div className="mt-3 max-h-[36rem] overflow-auto rounded-lg border border-line">
        <table className="w-full text-sm">
          <thead className="sticky top-0 bg-card">
            <tr className="border-b-2 border-line text-sm text-muted">
              <Kopfzelle
                s="name"
                text="Ziel"
                aktiv={spalte === "name"}
                absteigend={absteigend}
                sortieren={sortieren}
              />
              <Kopfzelle
                s="kreis"
                text="Landkreis"
                aktiv={spalte === "kreis"}
                absteigend={absteigend}
                sortieren={sortieren}
              />
              {hoehe && (
                <Kopfzelle
                  s="hoehe_m"
                  text="Höhe"
                  rechts
                  aktiv={spalte === "hoehe_m"}
                  absteigend={absteigend}
                  sortieren={sortieren}
                />
              )}
              <Kopfzelle
                s="parkplatz_count"
                text="Parkplätze"
                rechts
                aktiv={spalte === "parkplatz_count"}
                absteigend={absteigend}
                sortieren={sortieren}
              />
            </tr>
          </thead>
          <tbody>
            {gefiltert.map((z) => (
              <tr key={z.slug} className="border-b border-line last:border-0">
                <td className="py-2 pl-3 pr-3">
                  <Link href={`/ziel/${z.slug}`} className="hover:text-accent">
                    {z.name}
                  </Link>
                </td>
                <td className="py-2 pr-3 text-muted">
                  {z.kreis_slug ? (
                    <Link href={`/kreis/${z.kreis_slug}`} className="hover:text-accent">
                      {z.kreis}
                    </Link>
                  ) : (
                    z.land
                  )}
                </td>
                {hoehe && (
                  <td className="py-2 pr-3 text-right tabular-nums">
                    {z.hoehe_m == null ? "—" : `${nf.format(z.hoehe_m)} m`}
                  </td>
                )}
                <td className="py-2 pr-3 text-right tabular-nums">
                  {nf.format(z.parkplatz_count)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {gefiltert.length === 0 && (
        <p className="mt-4 text-sm text-muted">
          Nichts gefunden. Landkreise stehen unter ihrem amtlichen Namen, also etwa
          „Breisgau-Hochschwarzwald“ und nicht „Freiburg“.
        </p>
      )}
    </div>
  );
}
