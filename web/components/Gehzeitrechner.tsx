"use client";

import { useId, useState } from "react";
import { VERFAHREN, alsZeit, komma } from "@/lib/gehzeit";

/**
 * Ein beschrifteter Schieberegler.
 *
 * Steht bewusst AUSSERHALB der Rechnerkomponente: Innerhalb der Render-
 * Funktion definiert, wäre es bei jedem Durchlauf ein neuer Komponententyp —
 * React würde den Regler austauschen statt zu aktualisieren, und er verlöre
 * beim Ziehen den Fokus.
 */
function Regler({
  id, label, wert, setzen, min, max, schritt, einheit,
}: {
  id: string; label: string; wert: number; setzen: (n: number) => void;
  min: number; max: number; schritt: number; einheit: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-baseline justify-between text-sm">
        <span className="font-medium text-muted">{label}</span>
        <span className="tabular-nums font-semibold text-foreground">
          {wert.toLocaleString("de-DE")} {einheit}
        </span>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={schritt}
        value={wert}
        onChange={(e) => setzen(Number(e.target.value))}
        className="mt-1.5 w-full accent-accent"
      />
    </div>
  );
}

/**
 * Vier Verfahren, dieselbe Tour, vier Ergebnisse.
 *
 * Die anderen Gehzeitrechner im Netz geben eine Zahl aus und lassen offen,
 * woher sie kommt. Dieser gibt vier aus und schreibt die Quelle daneben —
 * nicht aus Unentschlossenheit, sondern weil die Spanne die eigentliche
 * Information ist. Wer sie kennt, plant anders als jemand, der eine einzelne
 * Zahl für amtlich hält.
 */
export default function Gehzeitrechner() {
  const id = useId();
  const [km, setKm] = useState(12);
  const [auf, setAuf] = useState(400);
  const [ab, setAb] = useState(400);
  const [rundweg, setRundweg] = useState(true);
  const [pausen, setPausen] = useState(false);

  const setzeAuf = (n: number) => {
    setAuf(n);
    if (rundweg) setAb(n);
  };
  const setzeRundweg = (an: boolean) => {
    setRundweg(an);
    if (an) setAb(auf);
  };

  const zeiten = VERFAHREN.map((v) => ({ v, h: v.rechne(km, auf, ab) }));
  const sortiert = [...zeiten].sort((a, b) => a.h - b.h);
  const kuerzeste = sortiert[0];
  const laengste = sortiert[sortiert.length - 1];
  const spanne = laengste.h - kuerzeste.h;
  const max = Math.max(...zeiten.map((z) => z.h), 0.1);

  /* Pausen nach dem Richtwert, den Wikipedia nennt: 5 bis 10 Minuten je
     Gehstunde. Bewusst als Spanne, nicht als eine Zahl. */
  const pauseVon = (h: number) => (h * 5) / 60;
  const pauseBis = (h: number) => (h * 10) / 60;

  return (
    <div className="rounded-2xl border border-line bg-sand p-5 sm:p-7">
      <div className="grid gap-4 sm:grid-cols-3">
        <Regler id={`${id}-km`} label="Strecke" wert={km} setzen={setKm} min={1} max={40} schritt={1} einheit="km" />
        <Regler id={`${id}-auf`} label="Aufstieg" wert={auf} setzen={setzeAuf} min={0} max={2000} schritt={50} einheit="Hm" />
        <div className={rundweg ? "opacity-50" : undefined}>
          <Regler id={`${id}-ab`} label="Abstieg" wert={ab} setzen={setAb} min={0} max={2000} schritt={50} einheit="Hm" />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={rundweg}
            onChange={(e) => setzeRundweg(e.target.checked)}
            className="size-4 accent-accent"
          />
          <span>Rundweg — Abstieg wie Aufstieg</span>
        </label>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={pausen}
            onChange={(e) => setPausen(e.target.checked)}
            className="size-4 accent-accent"
          />
          <span>Pausen dazurechnen</span>
        </label>
      </div>

      <ul className="mt-6 space-y-3" aria-live="polite">
        {zeiten.map(({ v, h }) => {
          const lang = h === laengste.h;
          return (
            <li key={v.k}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-sm">
                <span className="font-semibold">{v.titel}</span>
                <span className="text-xs text-muted">{v.kurz}</span>
              </div>
              <div className="mt-1 flex items-center gap-3">
                <div className="h-7 flex-1 overflow-hidden rounded-md bg-card">
                  {/* Deckkraft als eigene Klasse: bg-foreground/15 erzeugt in diesem
                      Projekt keinen sichtbaren Balken. Und nur die längste Zeit
                      wird hervorgehoben — die kürzeste grün zu färben hieße,
                      sie als die gute auszuweisen, während die Seite zur
                      langsamsten Rechnung rät. */}
                  <div
                    className={`h-full rounded-md transition-all ${
                      lang ? "bg-warn/35" : "bg-foreground opacity-20"
                    }`}
                    style={{ width: `${Math.max((h / max) * 100, 2)}%` }}
                  />
                </div>
                <span
                  className={`w-24 shrink-0 text-right tabular-nums font-semibold ${
                    lang ? "text-warn" : "text-foreground"
                  }`}
                >
                  {alsZeit(h)} h
                </span>
              </div>
              {pausen ? (
                <p className="mt-1 text-xs text-muted">
                  mit Pausen {alsZeit(h + pauseVon(h))} bis {alsZeit(h + pauseBis(h))} h
                </p>
              ) : null}
              {v.uebertragen ? (
                <p className="mt-1 text-xs text-muted">{v.uebertragen}</p>
              ) : null}
            </li>
          );
        })}
      </ul>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div
          className={`rounded-xl border p-4 ${
            spanne >= 1 ? "border-warn/40 bg-warn/5" : "border-line bg-card"
          }`}
        >
          <p className="text-xs text-muted">Spanne zwischen den Verfahren</p>
          <p className={`mt-1 text-3xl font-semibold tabular-nums ${spanne >= 1 ? "text-warn" : "text-foreground"}`}>
            {alsZeit(spanne)} h
          </p>
          <p className="mt-1 text-xs text-muted">
            {kuerzeste.v.titel} rechnet {alsZeit(kuerzeste.h)}, {laengste.v.titel} rechnet{" "}
            {alsZeit(laengste.h)}
            {kuerzeste.h > 0 ? ` — ${komma((spanne / kuerzeste.h) * 100, 0)} Prozent mehr` : ""}.
          </p>
        </div>
        <div className="rounded-xl border border-line bg-card p-4">
          <p className="text-xs text-muted">Womit planen?</p>
          <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground">
            {alsZeit(laengste.h + pauseBis(laengste.h) + 1)} h
          </p>
          <p className="mt-1 text-xs text-muted">
            Die langsamste Rechnung, zehn Minuten Pause je Gehstunde und eine Stunde Reserve — der
            Richtwert, den Wikipedia für Tagestouren nennt.
          </p>
        </div>
      </div>

      <p className="mt-4 text-xs text-muted">
        Alle Werte gerechnet, nicht gemessen. Keines der Verfahren kennt Gepäck, Wegoberfläche,
        Schnee, Tagesform oder Gruppengröße. Die Quelle jedes Verfahrens steht{" "}
        <a href="#verfahren" className="underline underline-offset-2 hover:text-accent">
          im Kapitel darunter
        </a>
        .
      </p>
    </div>
  );
}
