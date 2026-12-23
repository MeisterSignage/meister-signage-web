import Image from "next/image";
import Link from "next/link";
import { CONTACT } from "@/lib/contact";
import { PURCHASE_PRODUCTS, formatCHF } from "@/lib/purchase-products";
import { EINRICHTUNG, LIZENZ_PRO_JAHR, berechne } from "@/lib/kostenrechner";
import { RENTAL_PACKAGES } from "@/lib/rental-pricing";

/** HomeProjectOverview — Einstieg und Kosten: Kauf und Miete auf einen Blick. */
export default function HomeProjectOverview() {
  const kauf = PURCHASE_PRODUCTS[0];
  const miete = RENTAL_PACKAGES[0];
  const erstesJahr = berechne(kauf.model, 1, 12).kaufTotal;

  return (
    <section className="bg-offwhite" aria-labelledby="project-overview-heading">
      <div className="section-inner grid gap-10 lg:grid-cols-[1fr_1.25fr] lg:items-center lg:gap-16">
        <div>
          <span className="eyebrow">Ihr Einstieg</span>
          <h2 id="project-overview-heading" className="heading-max-2 text-navy">Eine Lösung, die Ihr Team im Alltag bedienen kann.</h2>
          <p className="mt-4 leading-relaxed text-cgray">
            Ob Tagesmenü, Besucherinformation oder Schaufensterwerbung: Wir klären zuerst Ihre Aufgabe. Darauf stimmen wir Display, Player und Software ab und bereiten die Einrichtung vor.
          </p>
          <div className="mt-6 flex items-center gap-4">
            <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full bg-navy/10">
              <Image src="/images/Chris-Meister.webp" alt="" width={600} height={720} className="absolute left-1/2 top-0 w-[92px] max-w-none -translate-x-1/2" />
            </span>
            <p className="text-[15px] leading-relaxed text-cgray">
              <strong className="text-navy">Sie sprechen direkt mit {CONTACT.name}.</strong><br />
              <a href={`tel:${CONTACT.phone}`} className="inline-block py-1 font-bold text-navy underline underline-offset-4">{CONTACT.phoneDisplay}</a>
            </p>
          </div>
          <Link prefetch={false} href="/digital-signage-schweiz/" className="mt-5 inline-block font-bold text-navy underline underline-offset-4 hover:text-magenta">
            Checkliste für Planung und Installation
          </Link>
        </div>

        <div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[18px] border border-navy/10 bg-white p-6 md:p-7">
              <h3 className="text-navy">Kaufen</h3>
              <p className="mt-3 text-[2rem] font-light leading-none tracking-tight text-navy">ab {formatCHF(erstesJahr)}</p>
              <p className="mt-2 text-sm text-cgray">im ersten Jahr, {kauf.model} mit {kauf.size}</p>
              <dl className="mt-5 flex flex-col gap-2 border-t border-navy/10 pt-4 text-sm">
                <Zeile label="Gerät" wert={formatCHF(kauf.price)} />
                <Zeile label="Standardeinrichtung" wert={formatCHF(EINRICHTUNG)} />
                <Zeile label="Software pro Jahr" wert={`ab ${formatCHF(LIZENZ_PRO_JAHR)}`} />
                <Zeile label="Wandhalterung" wert="separat" />
              </dl>
            </div>
            <div className="rounded-[18px] border border-navy/10 bg-white p-6 md:p-7">
              <h3 className="text-navy">Mieten</h3>
              <p className="mt-3 text-[2rem] font-light leading-none tracking-tight text-navy">ab {formatCHF(miete.monthlyPrices[12])}</p>
              <p className="mt-2 text-sm text-cgray">pro Display und Monat bei 12 Monaten</p>
              <dl className="mt-5 flex flex-col gap-2 border-t border-navy/10 pt-4 text-sm">
                <Zeile label="Standardeinrichtung" wert="enthalten" />
                <Zeile label="Software" wert="enthalten" />
                <Zeile label="Wandhalterung" wert="enthalten" />
              </dl>
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Link prefetch={false} href="/was-kostet-digital-signage-schweiz/#kostenrechner" data-cta="home_cost_calculator" className="btn-secondary shrink-0">Kosten berechnen</Link>
            <p className="text-sm leading-relaxed text-cgray">Lieferung, Montage vor Ort, Zubehör und individuelle Inhalte offerieren wir separat. Es wird keine MWST verrechnet.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Zeile({ label, wert }: { label: string; wert: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-cgray">{label}</dt>
      <dd className="text-right font-bold text-navy">{wert}</dd>
    </div>
  );
}
