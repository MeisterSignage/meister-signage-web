import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PricingQuickAnswerSection from "@/components/sections/PricingQuickAnswerSection";
import CostCalculatorSection from "@/components/sections/CostCalculatorSection";
import RentalPackagesSection from "@/components/sections/RentalPackagesSection";
import ComparisonSection from "@/components/sections/ComparisonSection";
import BuyVsRentSection from "@/components/sections/BuyVsRentSection";
import BenefitsSection from "@/components/sections/BenefitsSection";
import RecommendationSection from "@/components/sections/RecommendationSection";
import FAQSection from "@/components/sections/FAQSection";
import CTASection from "@/components/sections/CTASection";
import ContactSection from "@/components/sections/ContactSection";
import { Wrench, BadgeCheck, Truck, Palette, MapPin, Zap } from "lucide-react";
import InternalLinksSection from "@/components/sections/InternalLinksSection";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema/faq";
import { breadcrumbSchema } from "@/lib/schema/breadcrumb";
import { serviceSchema } from "@/lib/schema/service";
import kostenFaq from "@/content/site/kosten-faq.json";
import { RENTAL_PACKAGES as SPARK_RENTALS, RENTAL_FOOTNOTE, RENTAL_INCLUDED } from "@/lib/rental-pricing";


const BUY_PRICES = [
  {
    model: "Spark 3",
    size: '32" Full HD',
    price: "CHF 1'399",
    suitedFor: "Menüboards und Empfang",
  },
  {
    model: "Spark 4",
    size: '43" 4K UHD',
    price: "CHF 1'599",
    suitedFor: "Gastronomie und Retail",
  },
  {
    model: "Spark 5",
    size: '50" 4K UHD',
    price: "CHF 1'699",
    badge: "Empfehlung",
    suitedFor: "Grössere Innenflächen; Schaufenster nur nach Lichtprüfung",
  },
  {
    model: "Spark Q+",
    size: '33" quadratisch Full HD',
    price: "CHF 1'799",
    suitedFor: "Spezialinstallationen",
  },
];

const PAGE_FAQS = kostenFaq.items;

const EXAMPLE_CALCULATIONS = [
  {
    title: "Kleines Restaurant",
    setup: "1 × Spark 4 (43\") als digitales Menüboard",
    monthly: "CHF 129 pro Monat",
    once: "bei 12 Monaten Laufzeit",
    note: "Ein Display inklusive Standardeinrichtung, Softwarelizenz und Wandhalterung – Tagesmenüs jederzeit aktualisieren.",
  },
  {
    title: "Empfangsbereich",
    setup: "1 × Spark 5 (50\") als digitales Empfangsdisplay",
    monthly: "CHF 139 pro Monat",
    once: "bei 12 Monaten Laufzeit",
    note: "Ein Display inklusive Standardeinrichtung, Softwarelizenz und Wandhalterung. Begrüssung, Termine und Branding zentral steuerbar.",
  },
  {
    title: "Eventeinsatz",
    setup: "2 × Spark 5 (50\") für Agenda und Wegleitung",
    monthly: "Preis auf Anfrage",
    once: "passend zur Eventdauer",
    note: "Kurzzeiteinsätze unter einem Monat auf Anfrage. Individuelle Inhalte, Lieferung, Vor-Ort-Montage und Rückholung separat nach Absprache.",
  },
  {
    title: "Retailfläche",
    setup: "1 × Spark Q+ (33\" quadr.) + 1 × Spark 4 (43\")",
    monthly: "CHF 278 pro Monat für beide Displays",
    once: "bei 12 Monaten Laufzeit",
    note: "Je Display inklusive Standardeinrichtung, Softwarelizenz und Wandhalterung. Kampagnen zentral steuern.",
  },
];

const SITE_URL = "https://www.meister-signage.ch";
const PAGE_URL = `${SITE_URL}/was-kostet-digital-signage-schweiz`;

export const metadata: Metadata = {
  title: { absolute: "Was kostet Digital Signage in der Schweiz? | Meister Signage" },
  description:
    "Digital Signage ab CHF 119 pro Display und Monat bei 12 Monaten Laufzeit mieten. Kaufpreise, enthaltene Leistungen und Zusatzkosten für Schweizer KMU.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "de_CH",
    url: PAGE_URL,
    siteName: "Meister Signage",
    title: "Was kostet Digital Signage in der Schweiz? | Meister Signage",
    description: "Digital Signage Kosten in der Schweiz: Mietpreise, Kaufpreise, Lizenzkosten und Kostenfaktoren verständlich erklärt.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Was kostet Digital Signage in der Schweiz? | Meister Signage",
    description: "Mietpreise, Kaufpreise, Lizenzkosten und Kostenfaktoren für Digital Signage in der Schweiz.",
  },
};

const RENTAL_PACKAGES = SPARK_RENTALS.map((pkg) => ({
  name: pkg.model,
  size: `${pkg.size} ${pkg.spec}`,
  price: pkg.monthlyPrices[12],
  image: pkg.imageSrc,
  badge: pkg.badge,
  featured: pkg.model === "Spark 5",
  benefits: [...RENTAL_INCLUDED, "Persönliche Betreuung"],
}));

export default function WasKostetDigitalSignagePage() {
  return (
    <>
      {/* Structured data */}
      <JsonLd schema={faqSchema(PAGE_FAQS) as Record<string, unknown>} />
      <JsonLd schema={breadcrumbSchema([
        { name: "Home",         path: "/" },
        { name: "Kostenübersicht", path: "/was-kostet-digital-signage-schweiz" },
      ]) as Record<string, unknown>} />
      <JsonLd schema={serviceSchema({
        name: "Digital Signage Kosten Schweiz",
        description: "Transparente Kostenübersicht für Digital-Signage-Lösungen in der Schweiz – Kauf, Miete, Lizenz und Einrichtung.",
        url: "https://www.meister-signage.ch/was-kostet-digital-signage-schweiz",
        serviceType: "Digital Signage Beratung",
      }) as Record<string, unknown>} />

      {/* 1 — Cinematic fullbleed hero */}
      <section
        className="relative w-full overflow-hidden"
        style={{ minHeight: "clamp(500px, 62vh, 720px)" }}
      >
        {/* Background image */}
        <Image
          src="/images/products/Was-kostet-Hero-meister-signage.webp"
          alt="Digital Signage Kosten in der Schweiz – Übersicht und Beratung von Meister Signage"
          fill
          className="object-cover object-center"
          sizes="100vw"
          priority
        />

        {/* Cinematic overlay — dark left fade for text readability */}
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(90deg, rgba(4,8,20,0.92) 0%, rgba(4,8,20,0.78) 45%, rgba(4,8,20,0.35) 100%)",
          }}
        />

        {/* Vignette */}
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 120% 100% at 50% 50%, transparent 50%, rgba(4,8,20,0.5) 100%)",
          }}
        />

        {/* Magenta glow — right side accent */}
        <div
          className="pointer-events-none absolute -right-40 top-0 h-full w-[700px]"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 80% 40%, rgba(254,1,154,0.08) 0%, transparent 65%)",
          }}
        />

        {/* Bottom fade */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-48"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(4,8,20,0.6) 60%, rgba(4,8,20,0.85) 100%)",
          }}
        />

        <div className="relative mx-auto flex max-w-[1200px] flex-col justify-center px-6 py-24 md:px-10" style={{ minHeight: "clamp(500px, 62vh, 720px)" }}>
          <div className="z-10 max-w-3xl">
            <span
              className="mb-6 inline-block text-[11px] font-bold uppercase tracking-[0.18em]"
              style={{ color: "rgba(254,1,154,0.9)" }}
            >
              Digital Signage Kosten Schweiz
            </span>
            <h1
              className="mb-7 font-light leading-[0.95] tracking-tight"
              style={{
                fontSize: "clamp(2.2rem, 3.8vw, 3.6rem)",
                letterSpacing: "-0.035em",
                color: "#f3f4f6",
              }}
            >
              Was kostet Digital Signage in der Schweiz?
            </h1>
            <p
              className="mb-10 leading-relaxed"
              style={{
                maxWidth: "560px",
                fontSize: "clamp(1rem, 1.5vw, 1.15rem)",
                color: "rgba(209,213,219,0.9)",
              }}
            >
              Eine klare Übersicht zu Mietpreisen, Kaufpreisen, Lizenzkosten und möglichen Zusatzkosten – damit Sie die passende Lösung für Ihren Betrieb fundiert planen können.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/kontakt/#kontaktformular" className="btn-primary gap-2.5">
                Beratung anfragen
                <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} />
              </Link>
              <Link
                href="#kostenrechner"
                className="inline-flex items-center gap-2.5 rounded-[7px] px-6 py-3.5 text-[15px] font-semibold transition-all duration-200 hover:border-white/30 hover:text-white"
                style={{
                  border: "1px solid rgba(255,255,255,0.14)",
                  color: "#e5e7eb",
                  minHeight: "3.5rem",
                }}
              >
                Kosten berechnen
              </Link>
            </div>

            {/* Trust micro */}
            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
              {[
                "ab CHF 119/Display/Monat bei 12 Monaten Laufzeit",
                "ab CHF 1'399 kaufen",
                "transparent kalkuliert",
              ].map((t) => (
                <span
                  key={t}
                  className="flex items-center gap-2 text-[12px] font-medium tracking-wide"
                  style={{ color: "rgba(156,163,175,0.9)" }}
                >
                  <span
                    className="h-[5px] w-[5px] rounded-full"
                    style={{ backgroundColor: "rgba(254,1,154,0.7)" }}
                  />
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-40"
          aria-hidden="true"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.04) 60%, rgba(255,255,255,0.10) 100%)",
          }}
        />
      </section>

      {/* 2 — Kurzantwort */}
      <PricingQuickAnswerSection
        title="Digital Signage Kosten – die Kurzantwort"
        text="Ein Spark-Display mieten Sie ab CHF 119 pro Display und Monat bei 12 Monaten Laufzeit – inklusive Standardeinrichtung, Softwarelizenz und Wandhalterung. Beim Gerätekauf ab CHF 1'399 kommen Einrichtung und Lizenz separat hinzu. Lieferung auf Anfrage, Abholung möglich; Vor-Ort-Montage und individuelle Inhalte separat nach Absprache."
        facts={[
          {
            metric: "ab CHF 119",
            label: "Miete",
            description: "pro Display und Monat bei 12 Monaten Laufzeit; Einrichtung, Lizenz und Wandhalterung inklusive",
          },
          {
            metric: "ab CHF 1'399",
            label: "Kauf",
            description: "für professionelle Digital-Signage-Displays",
          },
          {
            metric: "ab CHF 149",
            label: "Einrichtung beim Kauf",
            description: "einmalig beim Kauf; in der Spark-Miete bereits inklusive",
          },
        ]}
      />

      <CostCalculatorSection />

      {/* 2b — Preisübersicht als semantische Tabelle (AI-parsebar) */}
      <section className="w-full bg-white">
        <div className="section-inner">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="eyebrow">Preisübersicht</span>
            <h2 className="mb-4 mt-2 text-[clamp(2rem,3.2vw,2.8rem)] font-light leading-[1.06] tracking-tight text-navy">
              Alle Modelle und Preise auf einen Blick
            </h2>
          </div>
          <div className="-mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
            <table className="mx-auto w-full max-w-3xl border-collapse text-left text-[14px]">
              <thead>
                <tr className="border-b border-navy/10">
                  <th className="py-3 pr-4 font-semibold text-navy">Modell</th>
                  <th className="py-3 pr-4 font-semibold text-navy">Grösse</th>
                  <th className="py-3 pr-4 font-semibold text-navy">Auflösung</th>
                  <th className="py-3 pr-4 font-semibold text-navy">Kaufpreis</th>
                  <th className="py-3 font-semibold text-navy">Miete/Mt. bei 12 Monaten</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { model: "Spark 3", size: '32"', res: "Full HD", buy: "CHF 1'399", rent: `CHF ${SPARK_RENTALS[0].monthlyPrices[12]}` },
                  { model: "Spark 4", size: '43"', res: "4K UHD", buy: "CHF 1'599", rent: `CHF ${SPARK_RENTALS[1].monthlyPrices[12]}` },
                  { model: "Spark 5", size: '50"', res: "4K UHD", buy: "CHF 1'699", rent: `CHF ${SPARK_RENTALS[2].monthlyPrices[12]}` },
                  { model: "Spark Q+", size: '33" quadr.', res: "Full HD", buy: "CHF 1'799", rent: `CHF ${SPARK_RENTALS[3].monthlyPrices[12]}` },
                ].map((r) => (
                  <tr key={r.model} className="border-b border-navy/5">
                    <td className="py-3 pr-4 font-semibold text-navy">{r.model}</td>
                    <td className="py-3 pr-4 text-cgray">{r.size}</td>
                    <td className="py-3 pr-4 text-cgray">{r.res}</td>
                    <td className="py-3 pr-4 font-bold text-navy">{r.buy}</td>
                    <td className="py-3 font-bold text-navy">{r.rent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-[13px] leading-relaxed text-cgray">
            {RENTAL_FOOTNOTE} Beim Kauf kommen einmalig CHF 149 Einrichtung und ab CHF 180 pro Jahr für die Softwarelizenz hinzu. Lieferung auf Anfrage, Abholung möglich.
          </p>
        </div>
      </section>

      {/* 3 — Kaufpreise (premium card grid statt klassischer Preistabelle) */}
      <section className="w-full bg-offwhite">
        <div className="section-inner">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="eyebrow">Kaufen</span>
            <h2 className="mb-4 mt-2 text-[clamp(2rem,3.2vw,2.8rem)] font-light leading-[1.06] tracking-tight text-navy">
              Digital Signage kaufen – Preisübersicht
            </h2>
            <p className="mx-auto max-w-lg text-[16px] leading-relaxed text-cgray">
              Beim Kauf gehört das Display Ihnen. Das lohnt sich vor allem bei langfristigem Einsatz, mehreren Standorten oder wenn Sie volle Eigentümerschaft bevorzugen.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUY_PRICES.map((p) => (
              <div
                key={p.model}
                className="relative flex flex-col overflow-hidden rounded-[20px] bg-white p-7 transition-all duration-200"
                style={{
                  boxShadow: "0 2px 20px rgba(26,39,68,0.07), 0 0 0 1px rgba(26,39,68,0.055)",
                }}
              >
                {p.badge && (
                  <span
                    className="absolute right-5 top-5 rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-white"
                    style={{ background: "var(--navy)" }}
                  >
                    {p.badge}
                  </span>
                )}

                <div className="h-px w-8 bg-gold/60" />

                <p className="mt-5 text-[22px] font-black tracking-tight text-navy">{p.model}</p>
                <p className="mt-1 text-[13px] text-cgray">{p.size}</p>

                <div className="mt-5">
                  <span className="text-[26px] font-light tracking-tight text-navy">{p.price}</span>
                  <span className="ml-2 text-[12px] text-cgray">einmalig</span>
                </div>

                <p className="mt-5 flex-1 text-[13px] leading-relaxed text-cgray">{p.suitedFor}</p>

                <Link
                  href="/kontakt/"
                  className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-magenta hover:text-navy transition-colors duration-150"
                >
                  Anfragen
                  <ArrowRight className="h-3 w-3" strokeWidth={2.5} />
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-[12px] text-cgray">
            Es wird keine MWST verrechnet. Einrichtung und Softwarelizenz beim Kauf separat. Lieferung auf Anfrage, Abholung möglich. Einen späteren Wechsel von Miete auf Kauf und eine mögliche Anrechnung vereinbaren wir individuell.
          </p>
        </div>
      </section>

      {/* 4 — Mietpreise */}
      <RentalPackagesSection
        eyebrow="Mieten"
        title="Digital Signage mieten – Preisübersicht"
        subtitle="Die folgenden Monatsraten gelten pro Display bei 12 Monaten Laufzeit. Weitere Laufzeiten von 1, 3 und 6 Monaten finden Sie auf der Mietseite; kürzere Events offerieren wir auf Anfrage."
        packages={RENTAL_PACKAGES}
        ctaLabel="Anfrage starten"
        ctaHref="/kontakt"
        note={`${RENTAL_FOOTNOTE} Bodenständer optional CHF 50 pro Monat. Lieferung auf Anfrage, Abholung möglich. Vor-Ort-Montage und Rückholung separat nach Absprache. Stelen und Battery-Boards: Preis auf Anfrage.`}
      />

      {/* 5 — Kaufen oder Mieten */}
      <ComparisonSection comparison={{
        title: "Spark 3: Kauf und Miete im ersten Jahr",
        intro: "Rechenbeispiel für ein 32-Zoll-Display mit Standardausstattung. Der genaue Leistungsumfang wird in der Offerte festgehalten.",
        columns: ["Kauf", "Miete mit 12 Monaten Laufzeit"],
        rows: [
          { label: "Gerät", values: ["CHF 1’399 einmalig", "CHF 119 pro Monat"] },
          { label: "Standardeinrichtung", values: ["CHF 149 einmalig", "Enthalten"] },
          { label: "Softwarelizenz", values: ["Ab CHF 180 pro Jahr", "Enthalten"] },
          { label: "Summe für 12 Monate", values: ["Ab CHF 1’728", `CHF ${SPARK_RENTALS[0].monthlyPrices[12] * 12}`] },
          { label: "Eigentum am Gerät", values: ["Gerät gehört Ihnen", "Gerät bleibt Mietgerät"] },
          { label: "Halterung und Betreuung", values: ["Umfang gemäss Offerte", "Wandhalterung und persönliche Betreuung enthalten"] },
        ],
        note: "Keine vollständige Gesamtkostenrechnung: Lieferung, Montage vor Ort, Zubehör und individuelle Inhalte kommen je nach Projekt hinzu. Beim Kauf fällt die Softwarelizenz auch in Folgejahren an. Alle Preise in CHF. Meister Signage ist nicht mehrwertsteuerpflichtig. Es wird keine MWST ausgewiesen oder verrechnet.",
        links: [{ label: "Spark-Modelle vergleichen", href: "/digital-signage-kaufen/#vergleich" }, { label: "Mietlaufzeiten vergleichen", href: "/digital-signage-mieten/" }],
      }} />

      <ComparisonSection comparison={{
        title: "Spark 3 über 12, 24 und 36 Monate: eine Planungsrechnung",
        intro: "Verglichen werden dieselbe Hardware und die zentrale Software. Zubehör, Betreuung und Projektleistungen müssen zusätzlich mit gleichem Umfang kalkuliert werden.",
        columns: ["Kauf: Gerät + Einrichtung + Lizenz", "Miete: Szenario mit CHF 119 pro Monat"],
        rows: [12, 24, 36].map((months) => ({
          label: `${months} Monate`,
          values: [`Ab CHF ${(1399 + 149 + 180 * months / 12).toLocaleString("de-CH")}`, `CHF ${(SPARK_RENTALS[0].monthlyPrices[12] * months).toLocaleString("de-CH")}`],
        })),
        note: "Annahmen: Kauf CHF 1’399, einmalige Einrichtung CHF 149 und Lizenz ab CHF 180 pro Jahr. Die Mietrate von CHF 119 gilt für 12 Monate; die Werte für 24 und 36 Monate unterstellen unveränderte Anschlusskonditionen und sind kein verbindliches Verlängerungsangebot. Miete enthält Wandhalterung und persönliche Betreuung; beim Kauf sind diese gemäss Offerte zusätzlich zu berücksichtigen. Lieferung, Montage, individuelle Inhalte, Reparaturen und Strom fehlen in beiden Summen. Daher kein pauschaler Amortisationszeitpunkt. Es wird keine MWST verrechnet.",
        links: [{ label: "Mietlaufzeiten und Umfang", href: "/digital-signage-mieten/" }, { label: "Strombedarf berechnen", href: "/wissen/digital-signage-nachhaltigkeit/" }],
      }} />
      <BuyVsRentSection
        eyebrow="Kaufen oder mieten"
        title="Welche Variante lohnt sich für Ihren Betrieb?"
        subtitle="Die richtige Entscheidung hängt vor allem von Nutzungsdauer, Anzahl Screens, Budget und gewünschter Flexibilität ab."
        buyLabel="Kaufen lohnt sich, wenn:"
        rentLabel="Mieten lohnt sich, wenn:"
        buyReasons={[
          "Sie langfristig planen und die Gesamtkosten bei gleichem Leistungsumfang verglichen haben",
          "mehrere Standorte ausgestattet werden sollen",
          "Sie Eigentum bevorzugen",
          "die Lösung langfristig fest eingeplant ist",
        ]}
        rentReasons={[
          "Sie flexibel bleiben möchten",
          "Sie Digital Signage zuerst testen wollen",
          "Sie geringe Anfangskosten bevorzugen",
          "die Kosten monatlich planbar bleiben sollen",
        ]}
      />

      {/* 6 — Kostenfaktoren */}
      <BenefitsSection
        eyebrow="Kostenfaktoren"
        title="Welche Zusatzkosten sollten Sie einplanen?"
        subtitle="Neben dem Displaypreis können je nach Projekt weitere Kosten entstehen. Wichtig ist, diese von Anfang an transparent zu betrachten."
        benefits={[
          {
            icon: Wrench,
            title: "Einrichtung",
            description:
              "Beim Kauf ab CHF 149 einmalig für Vorkonfiguration und Inbetriebnahme. In der Spark-Miete ist die Standardeinrichtung bereits enthalten – ohne separate Pauschale.",
          },
          {
            icon: BadgeCheck,
            title: "Softwarelizenz",
            description:
              "Beim Kauf können Lizenzkosten ab CHF 180 pro Jahr oder ab CHF 15 pro Monat anfallen. Im Mietmodell ist die Lizenz enthalten.",
          },
          {
            icon: Truck,
            title: "Versand",
            description:
              "Lieferung auf Anfrage, Abholung möglich. Lieferkosten richten sich nach Displaygrösse, Standort und Lieferumfang; Rückholung separat nach Absprache.",
          },
          {
            icon: Palette,
            title: "Content-Erstellung",
            description:
              "Falls keine eigenen Vorlagen vorhanden sind, können Inhalte oder Designvorlagen erstellt werden. Fragen Sie nach unserem Designservice.",
          },
          {
            icon: MapPin,
            title: "Installation",
            description:
              "Die Wandhalterung ist in der Spark-Miete enthalten. Montage und Inbetriebnahme vor Ort offerieren wir bei Bedarf separat.",
          },
          {
            icon: Zap,
            title: "Energieeffizient",
            description:
              "Die Stromkosten hängen von Leistungsaufnahme und Betriebszeiten ab. 24 V beschreibt die Versorgung am Display und ist allein kein Nachweis für einen niedrigeren Verbrauch.",
          },
        ]}
      />

      {/* 6.5 — Beispielrechnungen */}
      <section className="w-full bg-white">
        <div className="section-inner">
          <div className="section-header">
            <span className="eyebrow">Beispielrechnungen</span>
            <h2 className="heading-max-2 mb-3 text-navy">So setzen sich typische Setups zusammen.</h2>
            <p className="text-cgray">
              Vier illustrative Planungsszenarien – als Orientierung für Ihr eigenes Projekt.
            </p>
          </div>

          <div className="card-grid card-grid-2">
            {EXAMPLE_CALCULATIONS.map((ex) => (
              <div
                key={ex.title}
                className="flex flex-col gap-4 border border-navy/8 bg-offwhite p-6 transition-all duration-200 hover:border-navy/[0.14] hover:shadow-[0_4px_20px_rgba(26,39,68,0.06)]"
              >
                <div className="h-px w-8 bg-gold/50" />
                <p className="card-title">{ex.title}</p>
                <p className="text-[14px] leading-relaxed text-navy/75">{ex.setup}</p>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <span className="text-[20px] font-black tracking-tight text-navy">{ex.monthly}</span>
                  <span className="text-[12px] text-cgray">{ex.once}</span>
                </div>
                <p className="card-body">{ex.note}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-[13px] leading-relaxed text-cgray">
            Es wird keine MWST verrechnet. Lieferung auf Anfrage, Abholung möglich. Vor-Ort-Montage, Rückholung und individuelle Inhalte separat nach Absprache.
          </p>
        </div>
      </section>

      {/* 7 — Empfehlung */}
      <RecommendationSection
        title="Unsere Empfehlung für KMU"
        text="Für viele kleinere und mittlere Betriebe ist ein Mietmodell der einfachste Einstieg. Es reduziert die Anfangsinvestition, beinhaltet die wichtigsten Leistungen und erlaubt es, Digital Signage im Alltag zu testen. Wenn sich die Lösung bewährt, kann später erweitert oder ein Kauf geprüft werden."
        ctaLabel="Unverbindlich beraten lassen"
        ctaHref="/kontakt"
      />

      {/* 8 — FAQ */}
      <FAQSection
        eyebrow="Häufige Fragen"
        title="Häufige Fragen zu Digital Signage Kosten."
        subtitle="Klare Antworten zu Preisen, Modellen und Entscheidungshilfen."
        faqs={PAGE_FAQS}
      />

      <InternalLinksSection
        eyebrow="Weitere Seiten"
        links={[
          { label: "Digital Signage mieten",   href: "/digital-signage-mieten" },
          { label: "Digital Signage kaufen",   href: "/digital-signage-kaufen" },
          { label: "Software",                 href: "/loesungen/software" },
          { label: "Mieten oder Kaufen?",      href: "/wissen/digital-signage-mieten-oder-kaufen" },
          { label: "Digital Signage Schweiz",  href: "/digital-signage-schweiz" },
          { label: "Beratung anfragen",        href: "/kontakt" },
        ]}
      />

      {/* 9 — CTA */}
      <CTASection
        eyebrow="Kosten einschätzen"
        title="Sie möchten wissen, was Digital Signage für Ihren Betrieb kostet?"
        subtitle="Schildern Sie kurz Ihren Einsatz. Wir zeigen Ihnen, welche Variante sinnvoll ist und welche Kosten realistisch einzuplanen sind."
        primaryCta={{ label: "Beratung anfragen", href: "/kontakt" }}
        secondaryCta={{ label: "Mietpreise ansehen", href: "/digital-signage-mieten#sortiment" }}
      />

      {/* 10 — Contact */}
      <ContactSection
        eyebrow="Persönlicher Kontakt"
        title="Sie möchten die Kosten für Ihre konkrete Situation besprechen?"
        subtitle="Schreiben Sie kurz, was Sie vorhaben. Wir rechnen Ihnen transparent durch, was sinnvoll und was realistisch ist."
        imageSrc="/images/Chris-Meister.webp"
      />
    </>
  );
}
