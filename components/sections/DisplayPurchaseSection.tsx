import DisplayFormat from "@/components/ui/DisplayFormat";
import { PURCHASE_PRODUCTS, formatCHF, purchaseInquiry } from "@/lib/purchase-products";
import Link from "next/link";

/** DisplayPurchaseSection — Kaufmodelle im gleichen Massstab nebeneinander. */
export default function DisplayPurchaseSection() {
  return (
    <section className="w-full bg-white" aria-labelledby="display-kauf-title">
      <div className="section-inner">
        <div className="mb-8 max-w-2xl md:mb-10">
          <span className="eyebrow">Displays kaufen</span>
          <h2 id="display-kauf-title" className="heading-max-2 text-navy">Das passende Display für Ihren Betrieb</h2>
          <p className="mt-3 text-cgray">Alle vier Modelle im gleichen Massstab. So sehen Sie direkt, wie viel Fläche Sie gewinnen.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {PURCHASE_PRODUCTS.map((display) => (
            <article key={display.model} className="grid grid-cols-[42%_1fr] items-center gap-x-5 rounded-[18px] border border-navy/10 bg-white p-4 sm:flex sm:flex-col sm:items-stretch sm:p-6">
              <div className="sm:mb-5"><DisplayFormat model={display.model} size={display.size} /></div>
              <div className="flex flex-1 flex-col">
                <h3 className="text-navy">{display.model}</h3>
                <p className="mt-0.5 text-sm text-cgray">{`${display.size} · ${display.spec}`}</p>
                <p className="mt-3 hidden text-[15px] leading-relaxed text-cgray sm:block">{display.desc}</p>
                <p className="mt-2 text-xl font-bold text-navy sm:mb-4 sm:mt-4">{formatCHF(display.price)}</p>
                <Link prefetch={false} data-cta={`home_purchase_${display.model}`} href={purchaseInquiry(display.model)} className="mt-1 inline-flex min-h-9 items-center text-[15px] font-bold text-magenta underline underline-offset-4 sm:mt-auto">{display.model} anfragen</Link>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-cgray">Gerätepreise. Dazu kommen einmalig CHF 149 Einrichtung und Software ab CHF 180 pro Jahr. Lieferung, Montage und Zubehör separat. Es wird keine MWST verrechnet.</p>
        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
          <Link prefetch={false} href="/digital-signage-kaufen/" className="btn-secondary">Alle Kaufdisplays vergleichen</Link>
          <Link prefetch={false} href="/loesungen/displays/" className="font-bold text-navy underline underline-offset-4 hover:text-magenta">Weitere Displaytypen</Link>
        </div>
      </div>
    </section>
  );
}
