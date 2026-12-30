import { PURCHASE_PRODUCTS, formatCHF } from "@/lib/purchase-products";
import { RENTAL_PACKAGES } from "@/lib/rental-pricing";
import { berechne } from "@/lib/kostenrechner";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import homepage from "@/content/site/homepage.json";

/** Einsatzorte mit Projektbericht. Teils abgeschlossene Anlässe und Mieten, deshalb nicht als laufende Installationen bezeichnen. */
const EINSATZORTE = [
  { label: "The Chedi Andermatt", href: "/news/chedi-andermatt-regionale-angebote/" },
  { label: "Hotel Schweizerhof Luzern", href: "/news/elevendance-hotel-session-schweizerhof/" },
  { label: "The Circle Zürich", href: "/news/ai-in-marketing-event-displays/" },
  { label: "Gemeindehaus", href: "/news/gemeindehaus-besucherinformation/" },
];

/**
 * HomeHeroSection — Einstieg der Startseite mit Originalfoto aus einem Projekt.
 * Texte und CTAs: content/site/homepage.json (CMS: Globale Daten → Homepage-Hero).
 */
export default function HomeHeroSection() {
  return (
    <>
      <section className="hero-dark on-dark">
        <div className="hero-photo">
          <Image
            src="/images/projekte/elevendance/display-wall.jpg"
            alt="Drei Displays zeigen gemeinsam ein Bergpanorama an der elevendance Hotel Session im Hotel Schweizerhof Luzern"
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 1023px) 100vw, 60vw"
            className="object-cover"
            style={{ objectPosition: "50% 45%" }}
          />
        </div>

        <div className="section-inner relative">
          <div className="max-w-[600px] lg:max-w-[440px] xl:max-w-[600px]">
            <h1 className="hero-headline">
              {homepage.titleLine1} {homepage.titleLine2}
            </h1>
            <p className="mt-5 max-w-[500px] text-[17px] leading-relaxed text-white/85 md:text-lg">
              {homepage.subtitle}
            </p>
            <p className="mt-4 text-base leading-relaxed text-white">
              Kauf ab <strong>{formatCHF(berechne(PURCHASE_PRODUCTS[0].model, 1, 12).kaufTotal)}</strong> im ersten Jahr<br />
              Miete ab <strong>{formatCHF(RENTAL_PACKAGES[0].monthlyPrices[12])} pro Monat</strong> bei 12 Monaten Laufzeit
            </p>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              Preise für Spark 3. Lieferung und Montage vor Ort offerieren wir separat.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
              <Link prefetch={false} data-cta="home_hero_consultation" href={homepage.primaryHref} className="btn-primary gap-2.5">
                {homepage.primaryLabel}
                <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              </Link>
              {homepage.secondaryLabel && homepage.secondaryHref && (
                <Link prefetch={false}
                  data-cta="home_hero_solutions"
                  href={homepage.secondaryHref}
                  className="inline-flex min-h-11 items-center justify-center font-bold text-white underline underline-offset-4 hover:no-underline"
                >
                  {homepage.secondaryLabel}
                </Link>
              )}
            </div>
          </div>
        </div>

        <p className="pointer-events-none absolute bottom-5 right-10 hidden text-sm text-white/75 lg:block">
          elevendance Hotel Session im Hotel Schweizerhof Luzern, Oktober 2025
        </p>
      </section>

      <div className="on-dark w-full bg-navy text-white">
        <div className="mx-auto flex max-w-content flex-col gap-x-10 gap-y-3 px-4 py-6 md:px-10 lg:flex-row lg:items-center">
          <p className="shrink-0 text-sm text-white/80">Projekte und Einsätze</p>
          <ul className="grid flex-1 grid-cols-2 gap-x-6 gap-y-2 lg:flex lg:justify-between">
            {EINSATZORTE.map(({ label, href }) => (
              <li key={href}>
                <Link prefetch={false} href={href} className="inline-block py-1 text-[15px] font-bold text-white underline-offset-4 hover:underline md:text-base">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
