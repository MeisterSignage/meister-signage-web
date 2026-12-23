import { PURCHASE_PRODUCTS } from "@/lib/purchase-products";
import { RENTAL_PACKAGES, type RentalTerm } from "@/lib/rental-pricing";

export const EINRICHTUNG = 149;
export const LIZENZ_PRO_JAHR = 180;
export const LAUFZEITEN = [1, 3, 6, 12, 24, 36] as const;
export type Laufzeit = (typeof LAUFZEITEN)[number];

/**
 * Kauf und Miete im gleichen Zeitraum.
 * Kauf: Gerät + Einrichtung + Lizenz je angefangenes Jahr.
 * Miete: Monatsrate der Laufzeit; ab 12 Monaten gilt die 12-Monats-Rate als Annahme.
 */
export function berechne(model: string, anzahl: number, monate: Laufzeit) {
  const kauf = PURCHASE_PRODUCTS.find((p) => p.model === model)!;
  const miete = RENTAL_PACKAGES.find((p) => p.model === model)!;
  const rate = miete.monthlyPrices[Math.min(monate, 12) as RentalTerm];
  const jahre = Math.ceil(monate / 12);
  const geraete = kauf.price * anzahl;
  const einrichtung = EINRICHTUNG * anzahl;
  const lizenz = LIZENZ_PRO_JAHR * jahre * anzahl;
  return {
    geraete, einrichtung, lizenz, jahre,
    kaufTotal: geraete + einrichtung + lizenz,
    rate,
    mieteMonat: rate * anzahl,
    mieteTotal: rate * anzahl * monate,
  };
}
