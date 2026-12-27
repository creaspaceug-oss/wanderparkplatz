"use client";

import { useId, useState } from "react";

/**
 * Welche Filterkategorie das Gelände verlangt — und was das fürs Autofahren heißt.
 *
 * Die Empfehlung selbst ist unstrittig und stammt vom Bundesamt für
 * Strahlenschutz: Stufe 2 oder 3 für normale Verhältnisse, Stufe 4 mit
 * ausgeprägtem Seitenschutz für Schnee im Hochgebirge. Das steht so auch im
 * Fließtext der Seite; Rechner und Text dürfen sich nicht widersprechen,
 * deshalb kommen die Stufen als Eigenschaft herein.
 *
 * Der Teil, den sonst niemand zusammenbringt: Dieselbe Behörde schreibt, Stufe
 * 4 sei im Straßenverkehr nicht zugelassen. Wer zum Wanderparkplatz fährt und
 * oben auf Schnee läuft, braucht also zwei Brillen — und genau diese Folgerung
 * zieht der Rechner, sobald das Auto im Spiel ist.
 */
export default function Filterrechner({
  gelaende,
  modelle,
}: {
  gelaende: { k: string; titel: string; stufe: number; seitenschutz: boolean; text: string }[];
  /** Je Modell die Kategorie laut Angebot; `null` heißt, das Angebot nennt keine. */
  modelle: {
    name: string;
    anker: string;
    kategorie: number | null;
    kategorieBis?: number;
    seitenschutz: boolean;
    faehrt: "ja" | "nein" | "unklar";
  }[];
}) {
  const id = useId();
  const [wo, setWo] = useState(gelaende[gelaende.length - 1].k);
  const [auto, setAuto] = useState(true);

  const ziel = gelaende.find((g) => g.k === wo) ?? gelaende[0];

  /*
   * Eine Brille passt, wenn sie die verlangte Stufe erreicht — bei
   * selbsttönenden Gläsern zählt das obere Ende — und, wo Schnee im Spiel ist,
   * auch seitlich abdeckt. Alles andere ist hier zu hell oder zu offen.
   */
  const passt = modelle.filter((m) => {
    const oben = m.kategorieBis ?? m.kategorie;
    if (oben === null || oben === undefined) return false;
    if (oben < ziel.stufe) return false;
    if (ziel.seitenschutz && !m.seitenschutz) return false;
    return true;
  });
  const zuHell = modelle.filter((m) => {
    const oben = m.kategorieBis ?? m.kategorie;
    return oben !== null && oben !== undefined && oben < ziel.stufe;
  });
  const offen = modelle.filter((m) => {
    const oben = m.kategorieBis ?? m.kategorie;
    return ziel.seitenschutz && !m.seitenschutz && oben !== null && oben !== undefined && oben >= ziel.stufe;
  });
  const unklar = modelle.filter((m) => m.kategorie === null && m.kategorieBis === undefined);

  /* Von den passenden die, mit denen man auch hinfahren darf. */
  const fahrbar = passt.filter((m) => m.faehrt === "ja");
  const konflikt = auto && ziel.stufe === 4;

  return (
    <div className="grid gap-6 rounded-2xl border border-line bg-sand p-5 sm:grid-cols-[1fr_auto] sm:p-7">
      <div>
        <fieldset>
          <legend className="text-sm font-medium text-muted">Wo bist du unterwegs?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {gelaende.map((g) => (
              <button
                key={g.k}
                type="button"
                aria-pressed={wo === g.k}
                onClick={() => setWo(g.k)}
                className={`rounded-lg border px-3 py-1.5 text-sm transition ${
                  wo === g.k
                    ? "border-accent bg-card font-semibold text-accent"
                    : "border-line bg-card/60 hover:border-accent"
                }`}
              >
                {g.titel}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-5 flex items-start gap-3">
          <input
            id={`${id}-auto`}
            type="checkbox"
            checked={auto}
            onChange={(e) => setAuto(e.target.checked)}
            className="mt-1 size-4 accent-[var(--accent)]"
          />
          <label htmlFor={`${id}-auto`} className="text-sm leading-relaxed text-muted">
            Ich fahre mit dem Auto zum Wanderparkplatz und will die Brille{" "}
            <span className="text-foreground">auch am Steuer</span> tragen.
          </label>
        </div>

        <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
          {[
            ["Filterkategorie", `${ziel.stufe}`, ziel.stufe === 4 ? "sehr dunkel" : ziel.stufe === 3 ? "stark getönt" : "mittel getönt"],
            ["Seitenschutz", ziel.seitenschutz ? "nötig" : "nicht nötig", ziel.seitenschutz ? "Licht von unten" : "nur von vorn"],
            ["Am Steuer", ziel.stufe === 4 ? "verboten" : "erlaubt", ziel.stufe === 4 ? "laut BfS" : "am Tag"],
          ].map(([k, v, z]) => (
            <div
              key={k}
              className={`rounded-xl border p-3 ${
                k === "Filterkategorie"
                  ? "border-accent bg-card"
                  : k === "Am Steuer" && ziel.stufe === 4
                    ? "border-warn bg-card/60"
                    : "border-line bg-card/60"
              }`}
            >
              <dt className="text-xs text-muted">{k}</dt>
              <dd className={`mt-1 text-2xl font-semibold tabular-nums ${k === "Am Steuer" && ziel.stufe === 4 ? "text-warn" : ""}`}>
                {v}
              </dd>
              <dd className="text-xs text-muted">{z}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-4 text-sm leading-relaxed text-muted">{ziel.text}</p>

        {konflikt && (
          <p className="mt-3 rounded-xl border border-warn bg-card/60 p-3 text-sm leading-relaxed">
            <span className="font-semibold text-warn">Du brauchst zwei Brillen.</span> Für Schnee
            im Hochgebirge verlangt das Bundesamt für Strahlenschutz Stufe 4 — und schreibt
            zugleich, diese Stufe sei im Straßenverkehr nicht zugelassen. Die Brille, die du oben
            brauchst, darfst du auf der Fahrt nicht tragen. Entweder du wechselst am Parkplatz,
            oder du nimmst eine selbsttönende Brille, die hell losfährt und oben nachdunkelt.
          </p>
        )}

        <div className="mt-4 text-sm leading-relaxed" aria-live="polite">
          {passt.length > 0 ? (
            <p>
              <span className="font-medium">Reicht laut Angebot: </span>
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
            <p>Keines der Modelle hier erfüllt beides — Kategorie {ziel.stufe} und Seitenschutz.</p>
          )}

          {auto && (
            <p className="mt-1">
              {fahrbar.length > 0 ? (
                <>
                  <span className="font-medium">Davon auch am Steuer erlaubt: </span>
                  {fahrbar.map((m) => m.name).join(", ")}.
                </>
              ) : (
                <span className="text-warn">
                  Keine davon darfst du am Steuer tragen — alle sind Kategorie 4.
                </span>
              )}
            </p>
          )}

          {zuHell.length > 0 && (
            <p className="mt-1 text-muted">
              Zu hell für dieses Gelände: {zuHell.map((m) => m.name).join(", ")}.
            </p>
          )}
          {offen.length > 0 && (
            <p className="mt-1 text-muted">
              Dunkel genug, aber ohne Seitenschutz im Angebot: {offen.map((m) => m.name).join(", ")}.
            </p>
          )}
          {unklar.length > 0 && (
            <p className="mt-1 text-muted">
              Ohne Kategorieangabe im Angebot: {unklar.map((m) => m.name).join(", ")}.
            </p>
          )}
        </div>
      </div>

      {/* Die Skala als Bild: fünf Stufen von hell nach dunkel, mit der Grenze
          des Straßenverkehrs zwischen 3 und 4 — der Punkt, um den es geht. */}
      <svg
        viewBox="0 0 150 336"
        className="mx-auto h-72 w-auto text-foreground sm:h-80"
        role="img"
        aria-label={`Die fünf Filterkategorien von hell nach dunkel. Für ${ziel.titel} ist Kategorie ${ziel.stufe} markiert. Zwischen Kategorie 3 und 4 verläuft die Grenze, ab der eine Brille im Straßenverkehr nicht mehr zugelassen ist.`}
      >
        {[0, 1, 2, 3, 4].map((stufe) => {
          /* Stufe 4 rückt ab: Dazwischen verläuft die Grenze, ab der
             eine Brille im Straßenverkehr nicht mehr zugelassen ist. */
          const y = 30 + stufe * 52 + (stufe === 4 ? 20 : 0);
          const aktiv = stufe === ziel.stufe;
          /* Die Tönung als Fläche: je höher die Stufe, desto weniger Licht. */
          const deckung = 0.08 + stufe * 0.2;
          return (
            <g key={stufe}>
              <rect
                x="26"
                y={y}
                width="76"
                height="40"
                rx="8"
                fill="currentColor"
                fillOpacity={deckung}
                stroke={aktiv ? "var(--accent)" : "currentColor"}
                strokeOpacity={aktiv ? 1 : 0.2}
                strokeWidth={aktiv ? 2.5 : 1}
              />
              <text
                x="64"
                y={y + 25}
                fontSize="16"
                fontWeight={aktiv ? 700 : 500}
                fill={aktiv ? "var(--accent)" : "currentColor"}
                fillOpacity={aktiv ? 1 : 0.65}
                textAnchor="middle"
              >
                {stufe}
              </text>
              {aktiv && (
                <text x="110" y={y + 25} fontSize="11" fontWeight="600" fill="var(--accent)">
                  hier
                </text>
              )}
            </g>
          );
        })}

        {/* Die Grenze: unterhalb davon darf man fahren, darüber nicht. */}
        <g>
          <line
            x1="8"
            y1="246"
            x2="142"
            y2="246"
            stroke="var(--warn, currentColor)"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
          <text x="8" y="241" fontSize="9.5" fill="currentColor" fillOpacity=".7">
            darunter noch fahrtauglich
          </text>
        </g>

        <text x="12" y="20" fontSize="10" fill="currentColor" fillOpacity=".55">
          hell
        </text>
        <text x="12" y="320" fontSize="10" fill="currentColor" fillOpacity=".55">
          dunkel
        </text>
      </svg>
    </div>
  );
}
