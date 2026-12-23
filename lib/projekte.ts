import data from "@/content/site/projekte.json";

/**
 * Kundenprojekte — einzige Quelle für Startseite, /projekte/ und Landingpages.
 * Jeder Eintrag verweist über `slug` auf den bestehenden Projektbericht unter /news/.
 * Nur Angaben aufnehmen, die im Projektbericht veröffentlicht sind.
 */
export type Projekt = {
  slug: string;
  ort: string;
  titel: string;
  text: string;
  fakten: { label: string; wert: string }[];
  bild: string;
  alt: string;
  /** object-position des Bildausschnitts */
  fokus?: string;
  video?: string;
  /** Wörtliches Zitat aus der veröffentlichten Kundenrückmeldung */
  zitat?: string;
};

export const PROJEKTE: Projekt[] = data.items;

const CHEDI = "chedi-andermatt-regionale-angebote";
const SCHWEIZERHOF = "elevendance-hotel-session-schweizerhof";
const GEMEINDE = "gemeindehaus-besucherinformation";
const CIRCLE = "ai-in-marketing-event-displays";
const CULINARY = "culinary-heights-chedi-displays";
const CONNECT = "connect-com-energieversorger-symposium";

export const HOME_PROJEKTE = [CHEDI, SCHWEIZERHOF, GEMEINDE];
export const UEBER_UNS_PROJEKTE = [GEMEINDE, CIRCLE, CULINARY];

/** Passende Projekte je Landingpage (`typ/slug`). Ohne Eintrag erscheint keine Sektion. */
const SEITEN: Record<string, string[]> = {
  "branchen/hotellerie": [SCHWEIZERHOF, CULINARY, CHEDI],
  "branchen/events": [CIRCLE, SCHWEIZERHOF, CONNECT],
  "branchen/unternehmen": [GEMEINDE, CONNECT, CIRCLE],
  "loesungen/digitaler-empfang": [GEMEINDE, CONNECT, CHEDI],
  "loesungen/empfangsdisplays": [GEMEINDE, CONNECT, CHEDI],
  "loesungen/digitale-leitsysteme": [GEMEINDE, CIRCLE, CONNECT],
  "loesungen/event-displays": [CIRCLE, SCHWEIZERHOF, CONNECT],
  "loesungen/indoor-signage": [CHEDI, GEMEINDE, CIRCLE],
  "staedte/zuerich": [CIRCLE],
  "staedte/luzern": [SCHWEIZERHOF],
};

export function getProjekte(slugs: string[]): Projekt[] {
  return slugs.flatMap((slug) => PROJEKTE.filter((p) => p.slug === slug));
}

export function getProjekteFuerSeite(typ: string, slug: string): Projekt[] {
  return getProjekte(SEITEN[`${typ}/${slug}`] ?? []);
}
