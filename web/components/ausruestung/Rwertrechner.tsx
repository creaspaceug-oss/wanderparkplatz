"use client";

import { useId, useState } from "react";

type Band = { k: string; titel: string; von: number; bis: number | null };
type Lesart = { k: string; quelle: string; art: string; baender: Band[] };

/**
 * Was dein R-Wert wert ist — und warum zwei Quellen ihn verschieden lesen.
 *
 * Fast jeder Isomatten-Ratgeber zeigt eine Tabelle "R-Wert zu Jahreszeit", als
 * wäre die Zuordnung amtlich. Sie ist es nicht: Der frei einsehbare Teil der
 * Norm ASTM F3340-22 ordnet keine Außentemperaturen zu, und die kursierenden
 * Einteilungen widersprechen sich. Dieser Rechner tut deshalb das Gegenteil
 * einer Tabelle — er stellt zwei Lesarten nebeneinander und zeigt, wo sie
 * auseinandergehen. Genau in dieser Lücke liegen die meisten Kaufberatungen.
 *
 * Dazu die zweite Rechnung, die kein Angebot vorführt: Was eine Faltmatte
 * unter der Luftmatte rechnerisch bringt. Dass sich R-Werte addieren, ist eine
 * Herstelleraussage ohne veröffentlichte Messung am Stapel; der Rechner sagt
 * das an Ort und Stelle dazu, statt es im Kleingedruckten zu verstecken.
 */
export default function Rwertrechner({
  matten,
  lesarten,
  faltmatte,
}: {
  matten: { name: string; anker: string; rwert: number | null; gramm: number | null }[];
  lesarten: Lesart[];
  /** Die Faltmatte zum Unterlegen, mit der Herkunft ihrer Zahl. */
  faltmatte: { name: string; rwert: number; gramm: number; herkunft: string };
}) {
  const id = useId();
  const nutzbar = matten.filter((m) => m.rwert !== null);
  const [gewaehlt, setGewaehlt] = useState(nutzbar[0].anker);
  const [stapeln, setStapeln] = useState(false);

  const matte = nutzbar.find((m) => m.anker === gewaehlt) ?? nutzbar[0];
  const basis = matte.rwert as number;
  const summe = stapeln ? Math.round((basis + faltmatte.rwert) * 10) / 10 : basis;
  const gramm = (matte.gramm ?? 0) + (stapeln ? faltmatte.gramm : 0);

  const bandFuer = (l: Lesart) =>
    l.baender.find((b) => summe >= b.von && (b.bis === null || summe < b.bis)) ?? l.baender[l.baender.length - 1];

  const urteile = lesarten.map((l) => ({ l, b: bandFuer(l) }));
  const einig = urteile.every((u) => u.b.k === urteile[0].b.k);

  const zahl = (n: number) => n.toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  /* Die Skala reicht bis 9 — darüber liegt keine der verglichenen Matten. */
  const MAX = 9;
  const H = 300;
  const y = (r: number) => 20 + (1 - Math.min(r, MAX) / MAX) * H;

  return (
    <div className="grid gap-6 rounded-2xl border border-line bg-sand p-5 sm:grid-cols-[1fr_auto] sm:p-7">
      <div>
        <fieldset>
          <legend className="text-sm font-medium text-muted">Welche Matte?</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {nutzbar.map((m) => (
              <button
                key={m.anker}
                type="button"
                aria-pressed={gewaehlt === m.anker}
                onClick={() => setGewaehlt(m.anker)}
                className={`rounded-lg border px-3 py-1.5 text-sm transition ${
                  gewaehlt === m.anker
                    ? "border-accent bg-card font-semibold text-accent"
                    : "border-line bg-card/60 hover:border-accent"
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-5 flex items-start gap-3">
          <input
            id={`${id}-stapel`}
            type="checkbox"
            checked={stapeln}
            onChange={(e) => setStapeln(e.target.checked)}
            className="mt-1 size-4 accent-[var(--accent)]"
          />
          <label htmlFor={`${id}-stapel`} className="text-sm leading-relaxed text-muted">
            <span className="text-foreground">{faltmatte.name}</span> darunterlegen
            {" "}(+{zahl(faltmatte.rwert)}, {faltmatte.gramm} g)
          </label>
        </div>

        <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
          <div className="rounded-xl border border-accent bg-card p-3">
            <dt className="text-xs text-muted">R-Wert</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums">{zahl(summe)}</dd>
            <dd className="text-xs text-muted">{stapeln ? "rechnerisch addiert" : "laut Angebot"}</dd>
          </div>
          <div className="rounded-xl border border-line bg-card/60 p-3">
            <dt className="text-xs text-muted">Gewicht</dt>
            <dd className="mt-1 text-2xl font-semibold tabular-nums">{gramm || "?"}</dd>
            <dd className="text-xs text-muted">Gramm</dd>
          </div>
          <div className={`rounded-xl border p-3 ${einig ? "border-line bg-card/60" : "border-warn bg-card/60"}`}>
            <dt className="text-xs text-muted">Die Quellen</dt>
            <dd className={`mt-1 text-2xl font-semibold ${einig ? "" : "text-warn"}`}>
              {einig ? "einig" : "uneins"}
            </dd>
            <dd className="text-xs text-muted">{einig ? "gleiche Einstufung" : "zwei Urteile"}</dd>
          </div>
        </dl>

        <div className="mt-5 space-y-2 text-sm leading-relaxed" aria-live="polite">
          {urteile.map(({ l, b }) => (
            <p key={l.k} className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-medium">{b.titel}</span>
              <span className="text-muted">
                laut {l.quelle} ({l.art}) — Band {zahl(b.von)}
                {b.bis === null ? " und darüber" : ` bis ${zahl(b.bis)}`}
              </span>
            </p>
          ))}
        </div>

        {!einig && (
          <p className="mt-3 rounded-xl border border-warn bg-card/60 p-3 text-sm leading-relaxed">
            <span className="font-semibold text-warn">Hier gehen die Quellen auseinander.</span> Bei
            R {zahl(summe)} stuft die eine Einteilung die Matte eine Stufe höher ein als die andere.
            Eine amtliche Zuordnung, die das entscheiden würde, gibt es nicht — die Norm ordnet dem
            R-Wert keine Außentemperaturen zu. Im Zweifel die vorsichtigere Lesart nehmen.
          </p>
        )}

        {stapeln && (
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Die {zahl(summe)} sind <strong className="text-foreground">gerechnet, nicht gemessen</strong>.
            Dass sich R-Werte beim Stapeln addieren, sagen die Hersteller; eine veröffentlichte
            Messung an einem Stapel gibt es nicht, und die Norm misst eine Matte ohne abnehmbare
            Zusatzisolierung. Der Wert der Faltmatte stammt {faltmatte.herkunft}.
          </p>
        )}
      </div>

      {/* Zwei Spalten, zwei Lesarten — und ein Strich, der zeigt, wo deine
          Matte in beiden landet. Das Bild ist die Aussage der Seite. */}
      <svg
        viewBox="0 0 210 350"
        className="mx-auto h-80 w-auto text-foreground sm:h-96"
        role="img"
        aria-label={`Zwei Einteilungen des R-Werts im Vergleich. Bei R ${zahl(summe)} gilt die Matte laut ${urteile.map((u) => `${u.l.quelle} als ${u.b.titel}`).join(" und laut ")}.`}
      >
        {lesarten.map((l, spalte) => {
          const x = 36 + spalte * 84;
          return (
            <g key={l.k}>
              <text x={x + 30} y="14" fontSize="10" fontWeight="600" fill="currentColor" fillOpacity=".75" textAnchor="middle">
                {l.quelle}
              </text>
              {l.baender.map((b, i) => {
                const oben = y(b.bis === null ? MAX : b.bis);
                const unten = y(b.von);
                const aktiv = summe >= b.von && (b.bis === null || summe < b.bis);
                return (
                  <g key={b.k}>
                    <rect
                      x={x}
                      y={oben}
                      width="60"
                      height={Math.max(unten - oben, 2)}
                      rx="5"
                      fill="currentColor"
                      fillOpacity={aktiv ? 0.02 : 0.05 + i * 0.05}
                      stroke={aktiv ? "var(--accent)" : "currentColor"}
                      strokeOpacity={aktiv ? 1 : 0.18}
                      strokeWidth={aktiv ? 2.5 : 1}
                    />
                    <text
                      x={x + 30}
                      y={(oben + unten) / 2 + 4}
                      fontSize="9.5"
                      fontWeight={aktiv ? 700 : 400}
                      fill={aktiv ? "var(--accent)" : "currentColor"}
                      fillOpacity={aktiv ? 1 : 0.6}
                      textAnchor="middle"
                    >
                      {b.titel === "Drei Jahreszeiten" ? "3 Jahresz." : b.titel}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Die Achse links */}
        {[0, 2, 4, 6, 8].map((r) => (
          <text key={r} x="26" y={y(r) + 3} fontSize="9" fill="currentColor" fillOpacity=".5" textAnchor="end">
            {r}
          </text>
        ))}

        {/* Der Messstrich: quer durch beide Spalten */}
        <line
          x1="30"
          y1={y(summe)}
          x2="186"
          y2={y(summe)}
          stroke="var(--accent)"
          strokeWidth="2.5"
          strokeDasharray="4 3"
        />
        <circle cx="30" cy={y(summe)} r="4" fill="var(--accent)" />
        <text x="190" y={y(summe) + 4} fontSize="11" fontWeight="700" fill="var(--accent)">
          {zahl(summe)}
        </text>
      </svg>
    </div>
  );
}
