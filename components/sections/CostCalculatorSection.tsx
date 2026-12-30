"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Minus, Plus } from "lucide-react";
import { PURCHASE_PRODUCTS, formatCHF } from "@/lib/purchase-products";
import { LAUFZEITEN, berechne, type Laufzeit } from "@/lib/kostenrechner";

const MAX = 50;
const dauer = (m: number) => (m === 1 ? "1 Monat" : `${m} Monate`);

/**
 * CostCalculatorSection — Kauf und Miete für denselben Zeitraum vergleichen.
 * Preise stammen aus lib/purchase-products und lib/rental-pricing.
 */
export default function CostCalculatorSection() {
  const [model, setModel] = useState("Spark 4");
  const [anzahl, setAnzahl] = useState(1);
  const [monate, setMonate] = useState<Laufzeit>(12);
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("modell");
    const product = PURCHASE_PRODUCTS.find(p => p.model === requested);
    if (product) setModel(product.model);
  }, []);
  const r = berechne(model, anzahl, monate);
  const anfrage = (art: "kauf" | "miete") =>
    `/kontakt/?modell=${encodeURIComponent(model)}&anzahl=${anzahl}&monate=${monate}&art=${art}#kontaktformular`;

  const option = "relative cursor-pointer rounded-[7px] border border-navy/20 bg-white px-4 py-3 text-center text-navy transition-colors duration-150 hover:border-navy/50 has-[:checked]:border-navy has-[:checked]:bg-navy has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-magenta";

  return (
    <section id="kostenrechner" className="w-full scroll-mt-20 bg-offwhite" aria-labelledby="kostenrechner-title">
      <div className="section-inner">
        <div className="section-header">
          <span className="eyebrow">Kostenrechner</span>
          <h2 id="kostenrechner-title" className="heading-max-2 mb-3 text-navy">Kauf und Miete für Ihren Fall vergleichen</h2>
          <p className="text-cgray">Modell, Anzahl und Dauer wählen. Sie sehen sofort, was im gewählten Zeitraum zusammenkommt.</p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-12">
          <div className="flex min-w-0 flex-col gap-7">
            <fieldset>
              <legend className="mb-3 font-bold text-navy">Display</legend>
              <div className="grid grid-cols-2 gap-3">
                {PURCHASE_PRODUCTS.map((p) => (
                  <label key={p.model} className={option}>
                    <input type="radio" name="rechner-modell" className="sr-only" checked={model === p.model} onChange={() => setModel(p.model)} />
                    <span className="block font-bold">{p.model}</span>
                    <span className="block text-sm">{p.size}{p.model === "Spark Q+" ? " quadratisch" : ""}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <p id="rechner-anzahl" className="mb-3 font-bold text-navy">Anzahl Displays</p>
              <div className="inline-flex items-center rounded-[7px] border border-navy/20 bg-white" role="group" aria-labelledby="rechner-anzahl">
                <button type="button" aria-label="Ein Display weniger" disabled={anzahl === 1} onClick={() => setAnzahl((n) => Math.max(1, n - 1))} className="flex h-12 w-12 items-center justify-center text-navy disabled:opacity-30">
                  <Minus className="h-4 w-4" strokeWidth={2} />
                </button>
                <output className="w-12 text-center text-lg font-bold text-navy" aria-live="polite">{anzahl}</output>
                <button type="button" aria-label="Ein Display mehr" disabled={anzahl === MAX} onClick={() => setAnzahl((n) => Math.min(MAX, n + 1))} className="flex h-12 w-12 items-center justify-center text-navy disabled:opacity-30">
                  <Plus className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>
            </div>

            <fieldset>
              <legend className="mb-3 font-bold text-navy">Dauer</legend>
              <div className="grid grid-cols-3 gap-3">
                {LAUFZEITEN.map((m) => (
                  <label key={m} className={option}>
                    <input type="radio" name="rechner-dauer" className="sr-only" checked={monate === m} onChange={() => setMonate(m)} />
                    <span className="block text-[15px] font-bold">{dauer(m)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="min-w-0">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2" aria-live="polite">
              <div className="flex flex-col rounded-[18px] border border-navy/10 bg-white p-6">
                <h3 className="text-navy">Kaufen</h3>
                <p className="mt-3 text-[2rem] font-light leading-none tracking-tight text-navy">ab {formatCHF(r.kaufTotal)}</p>
                <p className="mt-2 text-sm text-cgray">für {dauer(monate)}, {anzahl} × {model}</p>
                <dl className="mb-6 mt-5 flex flex-col gap-2 border-t border-navy/10 pt-4 text-sm">
                  <Zeile label="Geräte, einmalig" wert={formatCHF(r.geraete)} />
                  <Zeile label="Einrichtung, einmalig" wert={formatCHF(r.einrichtung)} />
                  <Zeile label={`Software, ${r.jahre === 1 ? "1 Jahr" : `${r.jahre} Jahre`}`} wert={`ab ${formatCHF(r.lizenz)}`} />
                  <Zeile label="Wandhalterung" wert="separat" />
                  <Zeile label="Betreuung" wert="gemäss Offerte" />
                </dl>
                <Link prefetch={false} href={anfrage("kauf")} data-cta="rechner_kauf" className="btn-secondary mt-auto">Kauf anfragen</Link>
              </div>
              <div className="flex flex-col rounded-[18px] border border-navy/10 bg-white p-6">
                <h3 className="text-navy">Mieten</h3>
                <p className="mt-3 text-[2rem] font-light leading-none tracking-tight text-navy">{formatCHF(r.mieteTotal)}</p>
                <p className="mt-2 text-sm text-cgray">für {dauer(monate)}, {anzahl} × {model}</p>
                <dl className="mb-6 mt-5 flex flex-col gap-2 border-t border-navy/10 pt-4 text-sm">
                  <Zeile label="Pro Monat" wert={formatCHF(r.mieteMonat)} />
                  <Zeile label="Einrichtung" wert="enthalten" />
                  <Zeile label="Software" wert="enthalten" />
                  <Zeile label="Wandhalterung" wert="enthalten" />
                  <Zeile label="Betreuung" wert="enthalten" />
                </dl>
                <Link prefetch={false} href={anfrage("miete")} data-cta="rechner_miete" className="btn-secondary mt-auto">Miete anfragen</Link>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-cgray">
              Die beiden Summen enthalten nicht denselben Umfang: Beim Kauf kommen Wandhalterung und Betreuung gemäss Offerte dazu. Lieferung, Montage vor Ort und individuelle Inhalte sind in keiner Summe enthalten.
              {monate > 12 && " Für mehr als 12 Monate rechnen wir mit der unveränderten 12-Monats-Rate. Das ist eine Annahme, kein Verlängerungsangebot."}
              {" "}Orientierungswerte in CHF, es wird keine MWST verrechnet. Verbindlich ist Ihre Offerte.
            </p>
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
