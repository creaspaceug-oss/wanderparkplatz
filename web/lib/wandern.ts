import type { Wanderprofil } from "./db";
import { nf } from "./format";

/**
 * Die Sätze für den Abschnitt „Wandern in …“ einer Region.
 *
 * Gesucht wird nach „wandern wetterau“ und „wanderungen wetteraukreis“, und
 * die Kreisseite rankt dafür auf Position 26, ohne das Wort je zu benutzen.
 * Die Daten für eine Antwort liegen längst da — Wege, Ziele, Gipfel —, nur
 * standen sie bisher als Listen in der Seitenspalte und nicht als Aussage.
 *
 * Einzahl und Mehrzahl an jeder Stelle: Auf einer Kreisseite mit einem
 * einzigen Weg stünde sonst „führen 1 markierte Wanderwege weiter“.
 */
const ARTEN: [keyof Wanderprofil, string, string][] = [
  ["gipfel", "ein Gipfel", "Gipfel"],
  ["burg", "eine Burg oder Ruine", "Burgen und Ruinen"],
  ["turm", "ein Aussichtsturm", "Aussichtstürme"],
  ["hoehle", "eine Höhle", "Höhlen"],
  ["wasserfall", "ein Wasserfall", "Wasserfälle"],
];

/** Ab dieser Gesamtlänge liegt ein Weg sicher nicht mehr ganz in einer Region. */
const FERN_AB_KM = 50;

/** Aufzählung mit „und“ vor dem letzten Glied. */
function undListe(teile: string[]): string {
  if (teile.length <= 1) return teile[0] ?? "";
  return `${teile.slice(0, -1).join(", ")} und ${teile[teile.length - 1]}`;
}

export function wanderSaetze(
  p: Wanderprofil | null,
  plaetze: number,
  /** Ortsangabe im Dativ, etwa „im Landkreis Tuttlingen“. */
  dativ: string,
): string[] {
  if (!p || (p.wege === 0 && p.ziele === 0)) return [];
  const saetze: string[] = [];

  if (p.wege > 0) {
    const fern =
      p.fernwege === 0
        ? ""
        : p.fernwege === 1
          ? ", darunter ein Fernwanderweg"
          : `, darunter ${nf.format(p.fernwege)} Fernwanderwege`;
    saetze.push(
      (plaetze === 1
        ? `Vom einzigen Wanderparkplatz ${dativ}`
        : `Von den ${nf.format(plaetze)} Wanderparkplätzen ${dativ}`) +
        (p.wege === 1
          ? " führt ein markierter Wanderweg weiter"
          : ` führen ${nf.format(p.wege)} markierte Wanderwege weiter`) +
        `${fern}.`,
    );
  }

  if (p.laengster_name && p.laengster_km) {
    saetze.push(
      `Der längste ist „${p.laengster_name}“ mit ${nf.format(p.laengster_km)} Kilometern` +
        (p.laengster_km >= FERN_AB_KM
          ? " Gesamtlänge; davon liegt hier nur ein Abschnitt."
          : "."),
    );
  }

  if (p.ziele > 0) {
    const teile = ARTEN.filter(([k]) => (p[k] as number) > 0).map(([k, ein, viele]) =>
      (p[k] as number) === 1 ? ein : `${nf.format(p[k] as number)} ${viele}`,
    );
    const einzig = teile.length === 1;
    saetze.push(
      einzig
        ? `In Reichweite ${p.ziele === 1 ? "liegt" : "liegen"} ${teile[0]}.`
        : (p.ziele === 1
            ? "In Reichweite liegt ein Wanderziel"
            : `In Reichweite liegen ${nf.format(p.ziele)} Wanderziele`) +
          (teile.length ? `: ${undListe(teile)}.` : "."),
    );
  }

  if (p.hoechster_name && p.hoechster_m) {
    saetze.push(
      `Der höchste erfasste Gipfel misst ${nf.format(p.hoechster_m)} Meter: ${p.hoechster_name}.`,
    );
  }

  return saetze;
}

/**
 * Was die Zahlen oben nicht hergeben.
 *
 * Zugeordnet wird über die Luftlinie vom Parkplatz, nicht über einen
 * tatsächlich begangenen Zugang — das gehört dazu, wo eine Seite behauptet,
 * vom Wandern zu handeln.
 */
export const WANDERN_VORBEHALT =
  "Zugeordnet wird über die Luftlinie ab dem Parkplatz. Ein Weg in Reichweite" +
  " beginnt deshalb nicht zwingend am Platz, und ein Ziel in Reichweite ist nicht" +
  " zwingend über einen markierten Weg erschlossen.";
