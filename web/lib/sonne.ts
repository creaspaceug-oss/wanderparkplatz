/**
 * Sonnenuntergang und Ende der bürgerlichen Dämmerung an einem Ort.
 *
 * Stand bisher im Dunkelrechner der Stirnlampenseite und wird jetzt auch
 * serverseitig gebraucht: Die Verzeichnisseiten nennen im Winter, wann an
 * genau diesem Ausgangspunkt die Sonne untergeht. Zwischen Görlitz und Aachen
 * liegen darin vierzig Minuten — eine Zahl, die je Seite eine andere ist und
 * den Hinweis auf die Winterausrüstung trägt.
 */

/** Letzter Sonntag eines Monats (UTC-Datum). */
const letzterSonntag = (jahr: number, monat: number) => {
  const d = new Date(Date.UTC(jahr, monat + 1, 0));
  return d.getUTCDate() - d.getUTCDay();
};

/**
 * Sonnenuntergang und Ende der bürgerlichen Dämmerung in Ortszeit, in
 * Minuten nach Mitternacht.
 *
 * Nach den Näherungsformeln der NOAA (Gleichung der Zeit und Deklination als
 * Fourier-Reihe), genau auf wenige Minuten — für eine Tourplanung mehr als
 * genug. Sonnenuntergang bei 90,833° Zenitdistanz (Refraktion und
 * Sonnenradius), Ende der bürgerlichen Dämmerung bei 96°. Sommerzeit vom
 * letzten Sonntag im März bis zum letzten Sonntag im Oktober.
 */
export function sonne(jahr: number, monat: number, tag: number, lat: number, lon: number) {
  const n = Math.round((Date.UTC(jahr, monat, tag) - Date.UTC(jahr, 0, 0)) / 864e5);
  const g = ((2 * Math.PI) / 365) * (n - 1);
  const eqt =
    229.18 *
    (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl =
    0.006918 - 0.399912 * Math.cos(g) + 0.070257 * Math.sin(g) - 0.006758 * Math.cos(2 * g) +
    0.000907 * Math.sin(2 * g) - 0.002697 * Math.cos(3 * g) + 0.00148 * Math.sin(3 * g);
  const phi = (lat * Math.PI) / 180;
  const stundenwinkel = (zenit: number) =>
    (Math.acos(Math.cos((zenit * Math.PI) / 180) / (Math.cos(phi) * Math.cos(decl)) - Math.tan(phi) * Math.tan(decl)) * 180) / Math.PI;
  const sommer =
    (monat > 2 && monat < 9) ||
    (monat === 2 && tag >= letzterSonntag(jahr, 2)) ||
    (monat === 9 && tag < letzterSonntag(jahr, 9));
  const versatz = sommer ? 120 : 60;
  const utc = (zenit: number) => 720 - 4 * (lon - stundenwinkel(zenit)) - eqt;
  return { unter: utc(90.833) + versatz, dunkel: utc(96) + versatz, sommer };
}

export const uhr = (min: number) => {
  const m = Math.round(min);
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
};

