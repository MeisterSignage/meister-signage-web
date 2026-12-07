import DisplayFormat from "@/components/ui/DisplayFormat";
import { PURCHASE_PRODUCTS, formatCHF, purchaseInquiry } from "@/lib/purchase-products";
import Link from "next/link";

const displays = PURCHASE_PRODUCTS;

export default function DisplayPurchaseSection() {
  return (
    <section className="w-full bg-offwhite" aria-labelledby="display-kauf-title">
      <div className="section-inner">
        <span className="eyebrow">Displays kaufen</span>
        <h2 id="display-kauf-title" className="heading-max-2 mb-4 text-navy">Das passende Display für Ihren Betrieb</h2>
        <p className="mb-8 max-w-2xl text-cgray">Wählen Sie Grösse und Format passend zu Einsatzort und Inhalt. Hardware, Einrichtung und Software werden in Ihrer Offerte separat ausgewiesen.</p>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {displays.map((display) => (
            <article key={display.model} className="flex flex-col rounded-xl border border-navy/10 bg-white p-6">
              <div className="mb-5 aspect-[4/3]"><DisplayFormat model={display.model} size={display.size} /></div>
              <h3 className="text-xl font-bold text-navy">{display.model}</h3>
              <p className="mt-1 text-sm font-semibold text-navy">{`${display.size} · ${display.spec}`}</p>
              <p className="mb-5 mt-3 text-sm text-cgray">{display.desc}</p>
              <p className="mb-2 text-xl font-bold text-navy">{formatCHF(display.price)}</p>
              <p className="mb-5 text-sm text-cgray">Gerät zzgl. CHF 149 Einrichtung und Software ab CHF 180/Jahr. Lieferung, Montage und Zubehör separat. Keine MWST.</p>
              <Link data-cta={`home_purchase_${display.model}`} href={purchaseInquiry(display.model)} className="mt-auto font-semibold text-magenta underline underline-offset-4">{display.model} anfragen</Link>
            </article>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/digital-signage-kaufen" className="btn-primary">Alle Kaufdisplays vergleichen</Link>
          <Link href="/loesungen/displays" className="btn-secondary">Weitere Displaytypen</Link>
        </div>
      </div>
    </section>
  );
}
