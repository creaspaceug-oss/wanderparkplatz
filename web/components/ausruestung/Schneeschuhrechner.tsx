"use client";

import { useId, useState } from "react";

/**
 * Decklänge aus dem Gesamtgewicht — die Rechnung, die kaum ein Angebot erklärt.
 *
 * Schneeschuhe werden nach Körpergewicht samt Gepäck ausgesucht, nicht nach
 * Schuhgröße. Die Stufen kommen als Eigenschaft herein und stehen auf der
 * Seite auch als Tabelle; Rechner und Tabelle dürfen sich nicht widersprechen,
 * deshalb gibt es die Werte nur an einer Stelle.
 *
 * Der Teil, den sonst niemand hat: welche Modelle aus dem Vergleich dieses
 * Gewicht laut ihrem Angebot überhaupt tragen. Ein Schneeschuh für 50 bis 120
 * Kilogramm ist bei 125 Kilogramm der falsche, und das steht auf keiner
 * Produktseite so deutlich da.
 */
export default function Schneeschuhrechner({
  stufen,
  modelle,
}: {
  stufen: { bis: number; cm: number; zoll: number; text: string }[];
  /** Traglast je Modell laut Angebot; `null` heißt, das Angebot nennt keine. */
  modelle: { name: string; anker: string; min: number | null; max: number | null }[];
}) {
  const id = useId();
  const [koerper, setKoerper] = useState(75);
  const [gepaeck, setGepaeck] = useState(8);
  const [schnee, setSchnee] = useState<"fest" | "locker" | "tief">("locker");

  const gesamt = koerper + gepaeck;

  /*
   * Tiefer Pulverschnee verlangt eine Stufe mehr Fläche, festgetretener Schnee
   * eine weniger — die Faustregel, die hinter jeder Herstellertabelle steht.
   */
  const grund = stufen.findIndex((s) => gesamt <= s.bis);
  const roh = grund === -1 ? stufen.length - 1 : grund;
  const versatz = schnee === "tief" ? 1 : schnee === "fest" ? -1 : 0;
  const i = Math.min(stufen.length - 1, Math.max(0, roh + versatz));
  const stufe = stufen[i];

  const passt = modelle.filter((m) => m.max !== null && gesamt <= m.max && (m.min === null || gesamt >= m.min));
  const zuSchwer = modelle.filter((m) => m.max !== null && gesamt > m.max);
  const zuLeicht = modelle.filter((m) => m.min !== null && gesamt < m.min);
  const ohne = modelle.filter((m) => m.max === null);

  /* Einsinktiefe nur als Bild: mehr Fläche, weniger tief. Keine Messgröße. */
  const tiefe = Math.round(96 - (stufe.cm - 53) * 1.6);

  return (
    <div className="grid gap-6 rounded-2xl border border-line bg-sand p-5 sm:grid-cols-[1fr_auto] sm:p-7">
      <div>
        <label htmlFor={id} className="block text-sm font-medium text-muted">
          Dein Körpergewicht
        </label>
        <div className="mt-2 flex items-baseline gap-2">
          <output htmlFor={id} className="text-4xl font-bold tabular-nums tracking-tight">
            {koerper}
          </output>
          <span className="text-lg text-muted">kg</span>
        </div>
        <input
          id={id}
          type="range"
          min={40}
          max={130}
          step={1}
          value={koerper}
          onChange={(e) => setKoerper(Number(e.target.value))}
          className="mt-3 w-full accent-[var(--accent)]"
        />
        <div className="mt-1 flex justify-between text-xs text-muted" aria-hidden>
          <span>40</span>
          <span>85</span>
          <span>130</span>
        </div>

        <label htmlFor={`${id}-g`} className="mt-5 block text-sm font-medium text-muted">
          Rucksack und Winterkleidung —{" "}
          <span className="tabular-nums text-foreground">{gepaeck} kg</span>
        </label>
        <input
          id={`${id}-g`}
          type="range"
          min={0}
          max={25}
          step={1}
          value={gepaeck}
          onChange={(e) => setGepaeck(Number(e.target.value))}
          className="mt-2 w-full accent-[var(--accent)]"
        />

        <fieldset className="mt-5">
          <legend className="text-sm font-medium text-muted">Wie ist der Schnee?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {(
              [
                ["fest", "festgetreten"],
                ["locker", "locker"],
                ["tief", "tief und pulvrig"],
              ] as const
            ).map(([k, t]) => (
              <button
                key={k}
                type="button"
                aria-pressed={schnee === k}
                onClick={() => setSchnee(k)}
                className={`rounded-lg border px-3 py-1.5 text-sm transition ${
                  schnee === k
                    ? "border-accent bg-card font-semibold text-accent"
                    : "border-line bg-card/60 hover:border-accent"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>

        <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
          {[
            ["Gesamtgewicht", `${gesamt} kg`, "Körper und Gepäck"],
            ["Decklänge", `${stufe.cm} cm`, `rund ${stufe.zoll} Zoll`],
            ["Stufe", i === 0 ? "klein" : i === 1 ? "mittel" : "groß", schnee === "tief" ? "wegen Tiefschnee" : schnee === "fest" ? "fester Untergrund" : "normaler Schnee"],
          ].map(([k, v, z]) => (
            <div
              key={k}
              className={`rounded-xl border p-3 ${k === "Decklänge" ? "border-accent bg-card" : "border-line bg-card/60"}`}
            >
              <dt className="text-xs text-muted">{k}</dt>
              <dd className="mt-1 text-2xl font-semibold tabular-nums">{v}</dd>
              <dd className="text-xs text-muted">{z}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-sm leading-relaxed text-muted">{stufe.text}</p>

        <div className="mt-4 text-sm leading-relaxed" aria-live="polite">
          {passt.length > 0 ? (
            <p>
              <span className="font-medium">Tragen {gesamt} kg laut Angebot: </span>
              {passt.map((m, n) => (
                <span key={m.anker}>
                  <a href={`#${m.anker}`} className="underline decoration-line hover:text-accent">
                    {m.name}
                  </a>
                  {n < passt.length - 1 ? ", " : ""}
                </span>
              ))}
              .
            </p>
          ) : (
            <p>Keines der Modelle hier nennt eine Traglast, die {gesamt} kg einschließt.</p>
          )}
          {zuSchwer.length > 0 && (
            <p className="mt-1 text-warn">
              Über der angegebenen Grenze: {zuSchwer.map((m) => `${m.name} (bis ${m.max} kg)`).join(", ")}.
            </p>
          )}
          {zuLeicht.length > 0 && (
            <p className="mt-1 text-muted">
              Unter der angegebenen Spanne: {zuLeicht.map((m) => `${m.name} (ab ${m.min} kg)`).join(", ")}.
            </p>
          )}
          {ohne.length > 0 && (
            <p className="mt-1 text-muted">
              Ohne Traglastangabe im Angebot: {ohne.map((m) => m.name).join(", ")}.
            </p>
          )}
        </div>
      </div>

      {/* Die Regel als Bild: links der Stiefel, rechts dieselbe Last auf Fläche. */}
      <svg
        viewBox="0 0 220 300"
        className="mx-auto h-64 w-auto text-foreground sm:h-72"
        role="img"
        aria-label={`Querschnitt durch die Schneedecke: Ohne Schneeschuh sinkt der Stiefel tief ein, mit einem Deck von ${stufe.cm} Zentimetern bleibt der Fuß nahe der Oberfläche.`}
      >
        {/* Schneedecke */}
        <rect x="0" y="96" width="220" height="204" fill="currentColor" fillOpacity=".07" />
        <line x1="0" y1="96" x2="220" y2="96" stroke="currentColor" strokeOpacity=".3" strokeWidth="2" />
        <text x="6" y="88" fontSize="11" fill="currentColor" fillOpacity=".55">
          Schneeoberfläche
        </text>

        {/* Links: Stiefel ohne Schneeschuh, sinkt bis fast zum Knie */}
        <g stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none">
          <line x1="58" y1="20" x2="58" y2="200" />
        </g>
        <rect x="46" y="196" width="26" height="18" rx="5" fill="currentColor" fillOpacity=".8" />
        <path d="M34 214 h200" stroke="currentColor" strokeOpacity=".12" strokeWidth="1.5" strokeDasharray="3 4" />
        <g stroke="currentColor" strokeOpacity=".45" strokeWidth="1.5">
          <line x1="22" y1="96" x2="22" y2="214" />
          <line x1="16" y1="96" x2="28" y2="96" />
          <line x1="16" y1="214" x2="28" y2="214" />
        </g>
        <text x="14" y="155" fontSize="11" fill="currentColor" fillOpacity=".7" transform="rotate(-90 14 155)" textAnchor="middle">
          ohne
        </text>

        {/* Rechts: mit Schneeschuh, Einsinktiefe nach Decklänge */}
        <g stroke="currentColor" strokeWidth="5" strokeLinecap="round" fill="none">
          <line x1="150" y1="20" x2="150" y2={tiefe - 4} />
        </g>
        <rect x="138" y={tiefe - 8} width="26" height="16" rx="5" fill="currentColor" fillOpacity=".8" />
        <rect x="106" y={tiefe + 8} width="90" height="9" rx="4" fill="var(--accent)" />
        <g stroke="var(--accent)" strokeWidth="1.5">
          <line x1="106" y1={tiefe + 30} x2="196" y2={tiefe + 30} />
          <line x1="106" y1={tiefe + 24} x2="106" y2={tiefe + 36} />
          <line x1="196" y1={tiefe + 24} x2="196" y2={tiefe + 36} />
        </g>
        <text x="151" y={tiefe + 48} fontSize="13" fontWeight="600" fill="var(--accent)" textAnchor="middle">
          {stufe.cm} cm
        </text>
      </svg>
    </div>
  );
}
