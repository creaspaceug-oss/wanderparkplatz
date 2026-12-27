"use client";

import { useId, useState } from "react";

type Glas = { name: string; marke: string; anker: string; v: number; o: number };

/**
 * Was die zwei Zahlen im Namen bedeuten — ausgerechnet statt behauptet.
 *
 * Jedes Fernglas trägt seine wichtigsten Eigenschaften im Namen: 8x42 heißt
 * achtfache Vergrößerung, 42 Millimeter Frontlinse. Aus diesen beiden Zahlen
 * folgen Austrittspupille, Lichtstärke und Dämmerungszahl zwingend — und
 * trotzdem führt kaum ein Angebot sie vor. Dieser Rechner tut es, und er legt
 * daneben, was der NABU in seinem Kaufratgeber empfiehlt.
 *
 * Das Feld rechts ist der eigentliche Punkt: Es zeigt beide Zahlen zugleich,
 * mit den vom NABU genannten Bereichen als Flächen und den verglichenen
 * Gläsern als Punkten. Man sieht auf einen Blick, dass ein Glas mit kleiner
 * Frontlinse keine Dämmerungsoptik wird, wie gut die Vergütung auch sei.
 */
export default function Fernglasrechner({
  glaeser,
  nabu,
}: {
  glaeser: Glas[];
  nabu: {
    vergroesserung: [number, number];
    tag: [number, number];
    daemmerung: [number, number];
    daemmerungszahl: [number, number];
    url: string;
    quelle: string;
  };
}) {
  const id = useId();
  const [v, setV] = useState(8);
  const [o, setO] = useState(42);

  const VERGROESSERUNGEN = [6, 7, 8, 10, 12];
  const OBJEKTIVE = [25, 32, 42, 50, 56];

  const ap = Math.round((o / v) * 100) / 100;
  const ls = Math.round(ap * ap * 10) / 10;
  const dz = Math.round(Math.sqrt(v * o) * 100) / 100;

  const zahl = (n: number, s = 1) =>
    n.toLocaleString("de-DE", { minimumFractionDigits: s, maximumFractionDigits: s });

  const vOk = v >= nabu.vergroesserung[0] && v <= nabu.vergroesserung[1];
  const dzOk = dz >= nabu.daemmerungszahl[0] && dz <= nabu.daemmerungszahl[1];
  const tag = o >= nabu.tag[0] && o <= nabu.tag[1];
  const dunkel = o >= nabu.daemmerung[0];

  /* Welche der verglichenen Gläser haben genau dieses Format? */
  const treffer = glaeser.filter((g) => g.v === v && g.o === o);

  /* Das Feld: Vergrößerung waagerecht, Frontlinse senkrecht. */
  const VMIN = 6, VMAX = 12, OMIN = 20, OMAX = 60;
  const L = 44, R = 226, T = 22, B = 290;
  const x = (vv: number) => L + ((vv - VMIN) / (VMAX - VMIN)) * (R - L);
  const y = (oo: number) => B - ((oo - OMIN) / (OMAX - OMIN)) * (B - T);

  return (
    <div className="grid gap-6 rounded-2xl border border-line bg-sand p-5 sm:grid-cols-[1fr_auto] sm:p-7">
      <div>
        <fieldset>
          <legend className="text-sm font-medium text-muted">Vergrößerung</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {VERGROESSERUNGEN.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={v === n}
                onClick={() => setV(n)}
                className={`rounded-lg border px-3 py-2 text-left text-sm transition ${
                  v === n
                    ? "border-accent bg-card font-semibold text-accent"
                    : "border-line bg-card/60 hover:border-accent"
                }`}
              >
                {n}×
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-4">
          <legend className="text-sm font-medium text-muted">Frontlinse</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {OBJEKTIVE.map((n) => (
              <button
                key={n}
                type="button"
                aria-pressed={o === n}
                onClick={() => setO(n)}
                className={`rounded-lg border px-3 py-2 text-left text-sm transition ${
                  o === n
                    ? "border-accent bg-card font-semibold text-accent"
                    : "border-line bg-card/60 hover:border-accent"
                }`}
              >
                {n} mm
              </button>
            ))}
          </div>
        </fieldset>

        <p className="mt-4 text-sm text-muted">
          Gewähltes Format:{" "}
          <strong className="text-foreground">
            {v}×{o}
          </strong>
        </p>

        <dl className="mt-3 grid gap-3 sm:grid-cols-3" aria-live="polite">
          <div className="rounded-xl border border-line bg-card p-4 text-center">
            <dt className="text-xs text-muted">Austrittspupille</dt>
            <dd className="mt-1 text-3xl font-semibold tabular-nums text-foreground">{zahl(ap, 2)}</dd>
            <dd className="text-xs text-muted">Millimeter</dd>
          </div>
          <div className="rounded-xl border border-line bg-card p-4 text-center">
            <dt className="text-xs text-muted">Lichtstärke</dt>
            <dd className="mt-1 text-3xl font-semibold tabular-nums text-foreground">{zahl(ls)}</dd>
            <dd className="text-xs text-muted">nach NABU-Formel</dd>
          </div>
          <div
            className={`rounded-xl border p-4 text-center ${
              dzOk ? "border-line bg-card" : "border-warn/40 bg-warn/5"
            }`}
          >
            <dt className="text-xs text-muted">Dämmerungszahl</dt>
            <dd className={`mt-1 text-3xl font-semibold tabular-nums ${dzOk ? "text-foreground" : "text-warn"}`}>
              {zahl(dz, 2)}
            </dd>
            <dd className="text-xs text-muted">
              {dzOk ? "im Bereich 12 bis 25" : dz < nabu.daemmerungszahl[0] ? "unter 12" : "über 25"}
            </dd>
          </div>
        </dl>

        <ul className="mt-4 space-y-1.5 text-sm">
          <li>
            <strong className={vOk ? "text-foreground" : "text-warn"}>
              {vOk ? "Vergrößerung passt" : v < nabu.vergroesserung[0] ? "Schwächer als empfohlen" : "Stärker als empfohlen"}
            </strong>{" "}
            <span className="text-muted">
              — der NABU nennt {nabu.vergroesserung[0]}- bis {nabu.vergroesserung[1]}fach als ideal und begründet die
              Obergrenze damit, dass sich stärkere Gläser nicht ruhig halten lassen.
            </span>
          </li>
          <li>
            <strong className="text-foreground">
              {tag ? "Frontlinse für den Tag" : dunkel ? "Frontlinse auch für schwaches Licht" : "Frontlinse dazwischen"}
            </strong>{" "}
            <span className="text-muted">
              — er nennt {nabu.tag[0]} bis {nabu.tag[1]} Millimeter für Tagbeobachtungen und {nabu.daemmerung[0]} bis{" "}
              {nabu.daemmerung[1]} und mehr für ungünstige Lichtverhältnisse.
            </span>
          </li>
        </ul>

        {treffer.length > 0 ? (
          <p className="mt-4 rounded-xl border border-accent/30 bg-accent/5 p-3 text-sm">
            <strong className="text-foreground">Dieses Format gibt es im Vergleich:</strong>{" "}
            {treffer.map((g, i) => (
              <span key={g.anker}>
                {i > 0 ? ", " : ""}
                <a href={`#${g.anker}`} className="underline underline-offset-2 hover:text-accent">
                  {g.marke} {g.name}
                </a>
              </span>
            ))}
            .
          </p>
        ) : (
          <p className="mt-4 rounded-xl border border-line bg-card p-3 text-sm text-muted">
            Kein Glas im Vergleich hat genau dieses Format. Die Punkte im Feld zeigen, welche es gibt.
          </p>
        )}

        <p className="mt-4 text-xs text-muted">
          Gerechnet, nicht gemessen: Austrittspupille ist Frontlinse geteilt durch Vergrößerung, die Lichtstärke ihr
          Quadrat, die Dämmerungszahl die Wurzel aus Vergrößerung mal Frontlinse. Die Bereiche stammen aus dem{" "}
          <a href={nabu.url} rel="nofollow noopener" target="_blank" className="underline underline-offset-2 hover:text-accent">
            Kaufratgeber des NABU
          </a>{" "}
          ({nabu.quelle}). Was diese Zahlen nicht erfassen: Vergütung, Prismenqualität und Verarbeitung.
        </p>
      </div>

      <figure className="sm:w-[250px]">
        <svg
          viewBox="0 0 250 330"
          className="w-full"
          role="img"
          aria-labelledby={`${id}-t`}
        >
          <title id={`${id}-t`}>
            Feld aus Vergrößerung und Frontlinse mit den vom NABU genannten Bereichen und den verglichenen Gläsern
          </title>

          {/* Vom NABU genannter Bereich der Frontlinse für schwaches Licht */}
          <rect x={L} y={y(OMAX)} width={R - L} height={y(nabu.daemmerung[0]) - y(OMAX)}
            className="fill-accent" fillOpacity={0.14} />
          {/* ... und für Tagbeobachtungen */}
          <rect x={L} y={y(nabu.tag[1])} width={R - L} height={y(nabu.tag[0]) - y(nabu.tag[1])}
            className="fill-foreground" fillOpacity={0.07} />
          {/* Empfohlene Vergrößerung, als senkrechtes Band */}
          <rect x={x(nabu.vergroesserung[0])} y={T} width={x(nabu.vergroesserung[1]) - x(nabu.vergroesserung[0])}
            height={B - T} className="fill-accent stroke-accent" fillOpacity={0.07} strokeOpacity={0.45}
            strokeDasharray="3 3" />

          {/* Achsen */}
          <line x1={L} y1={B} x2={R} y2={B} className="stroke-line" strokeWidth="1" />
          <line x1={L} y1={T} x2={L} y2={B} className="stroke-line" strokeWidth="1" />

          {[20, 32, 42, 50, 60].map((n) => (
            <g key={n}>
              <text x={L - 6} y={y(n) + 4} textAnchor="end" className="fill-muted" fontSize="9">
                {n}
              </text>
            </g>
          ))}
          {[6, 8, 10, 12].map((n) => (
            <text key={n} x={x(n)} y={B + 14} textAnchor="middle" className="fill-muted" fontSize="9">
              {n}×
            </text>
          ))}

          <text x={L - 30} y={12} className="fill-muted" fontSize="9">
            mm
          </text>
          <text x={R} y={B + 28} textAnchor="end" className="fill-muted" fontSize="9">
            Vergrößerung
          </text>

          {/* Die verglichenen Gläser */}
          {glaeser.map((g) => (
            <circle key={g.anker} cx={x(g.v)} cy={y(g.o)} r="4" className="fill-foreground" fillOpacity={0.38} />
          ))}

          {/* Das gewählte Format */}
          <circle cx={x(v)} cy={y(o)} r="9" className="fill-card stroke-accent" strokeWidth="2.5" />
          <text x={x(v)} y={y(o) - 14} textAnchor="middle" className="fill-accent" fontSize="10" fontWeight="600">
            {v}×{o}
          </text>

          <text x={L + 5} y={y(OMAX) + 13} className="fill-muted" fontSize="8">
            schwaches Licht
          </text>
          <text x={L + 5} y={y(nabu.tag[1]) + 13} className="fill-muted" fontSize="8">
            Tag
          </text>
        </svg>
        <figcaption className="mt-2 text-xs text-muted">
          Die Flächen sind die vom NABU genannten Bereiche, die grauen Punkte die verglichenen Gläser.
          Gläser mit gleichem Format liegen auf demselben Punkt — drei der sechs sind 8×32.
        </figcaption>
      </figure>
    </div>
  );
}
