import type { Metadata } from "next";
import HomeProjectOverview from "@/components/sections/HomeProjectOverview";
import DisplayPurchaseSection from "@/components/sections/DisplayPurchaseSection";
import HomeHeroSection from "@/components/sections/HomeHeroSection";
import LinkedInPostSection from "@/components/sections/LinkedInPostSection";
import EditorialNewsSection from "@/components/sections/EditorialNewsSection";
import { getLatestPosts } from "@/lib/news";
import PremiumBenefitGrid from "@/components/sections/PremiumBenefitGrid";
import IndustriesSection from "@/components/sections/IndustriesSection";
import TrustProcessSection from "@/components/sections/TrustProcessSection";
import ModernFAQSection from "@/components/sections/ModernFAQSection";
import CTASection from "@/components/sections/CTASection";
import ContactSection from "@/components/sections/ContactSection";
import InternalLinksSection from "@/components/sections/InternalLinksSection";
import ParallaxShowcaseSection from "@/components/sections/ParallaxShowcaseSection";
import SoftwareTeaserSection from "@/components/sections/SoftwareTeaserSection";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema/faq";

const SITE_URL = "https://www.meister-signage.ch";
const PAGE_URL = SITE_URL;

export const metadata: Metadata = {
  title: { absolute: "Digital Signage Schweiz: Displays & Software | Meister Signage" },
  description: "Digital Signage für Schweizer Betriebe: Displays, Software und Einrichtung aus einer Hand. Kaufen oder mieten mit persönlicher Betreuung aus Baar.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    locale: "de_CH",
    url: PAGE_URL,
    siteName: "Meister Signage",
    title: "Digital Signage Schweiz: Displays & Software | Meister Signage",
    description: "Digital Signage für Schweizer Betriebe: Displays, Software und Einrichtung aus einer Hand. Kaufen oder mieten mit persönlicher Betreuung aus Baar.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Signage Schweiz: Displays & Software | Meister Signage",
    description: "Digital Signage für Schweizer Betriebe: Displays, Software und Einrichtung aus einer Hand. Kaufen oder mieten mit persönlicher Betreuung aus Baar.",
  },
};

const HOME_FAQS = [
  {
    question: "Was gehört zu einem Digital-Signage-System?",
    answer: "Ein Digital-Signage-System verbindet Bildschirm, Media-Player, Software und Inhalte. Das Display zeigt Informationen an, der integrierte oder externe Player gibt sie wieder und das CMS verwaltet Medien und Zeitpläne. Meister Signage stimmt diese Bestandteile auf Einsatzort, Betriebsdauer und die Pflege durch Ihr Team ab.",
  },
  {
    question: "Was kostet eine Digital-Signage-Lösung?",
    answer: "Ein Spark 3 mit 32 Zoll kostet ab CHF 1’399 für das Gerät, zuzüglich CHF 149 Standardeinrichtung und einer Softwarelizenz ab CHF 180 pro Jahr. Die Miete beginnt bei CHF 119 pro Display und Monat bei 12 Monaten Laufzeit, inklusive Standardeinrichtung, Softwarelizenz und Wandhalterung. Lieferung, Montage vor Ort und individuelle Inhalte werden separat offeriert. Es wird keine MWST verrechnet.",
  },
  {
    question: "Kann ich Inhalte selbst ändern?",
    answer: "Ja. Inhalte können so vorbereitet werden, dass Sie Menüs, Preise, Angebote oder Hinweise selbst und einfach aktualisieren können. Auf Wunsch übernehmen wir auch die laufende Inhaltspflege.",
  },
  {
    question: "Brauche ich dafür eine eigene IT-Abteilung?",
    answer: "Nein. Die Lösung wird so geplant und eingerichtet, dass sie im Alltag verständlich funktioniert und keine unnötige technische Komplexität entsteht. Wir schulen bei der Übergabe und bleiben erreichbar.",
  },
  {
    question: "Kann ich mit einem Bildschirm starten?",
    answer: "Ja. Viele Projekte starten bewusst klein – ein Display, ein Standort – und werden später nach Bedarf erweitert. Der Einstieg ist so konzipiert, dass er wächst, wenn Sie bereit sind.",
  },
  {
    question: "Für welche Branchen eignet sich Digital Signage?",
    answer: "Besonders sinnvoll ist es für Gastronomie, Hotellerie, Retail, Events, Empfangsbereiche und überall dort, wo Informationen regelmässig sichtbar aktualisiert werden müssen.",
  },
  {
    question: "Was passiert, wenn ein Display einen Fehler hat?",
    answer: "Wir sind direkter Ansprechpartner. In vielen Fällen lässt sich ein Problem per Fernzugriff lösen. Bei Bedarf kommen wir auch vor Ort – als lokaler Anbieter aus der Zentralschweiz schnell erreichbar.",
  },
];

export default function Home() {
  const latestPosts = getLatestPosts(3);

  return (
    <>
      {/* 1 — Hero with trust bar */}
      {/* Inhalte gepflegt im CMS: Globale Daten → Homepage-Hero
          (content/site/homepage.json). Hier keine Props mehr nötig. */}
      <HomeHeroSection />
      <HomeProjectOverview />
      <DisplayPurchaseSection />
      <IndustriesSection />


      {/* 3 — Premium benefit grid */}
      <PremiumBenefitGrid />

      {/* 3.5 — Atmospheric brand parallax */}
      <ParallaxShowcaseSection
        eyebrow="Premium Digital Signage"
        title="Digitale Kommunikation mit Tiefenwirkung."
        text="Subtile Bewegung, starke Bilder und klare Inhalte schaffen ein digitales Erlebnis, das Räume hochwertig ergänzt."
        image="/images/products/meister-signage-parallax-bg.webp"
        imageAlt="Meister Signage – Premium Digital Signage Stimmungsbild"
        ctaLabel="Lösungen ansehen"
        ctaHref="/loesungen"
      />

      {/* 3.6 — Software teaser */}
      <SoftwareTeaserSection />

      {/* Branchen stehen direkt nach dem Display-Sortiment. */}


      {/* 6 — Trust & process */}
      <TrustProcessSection />

      <CTASection
        eyebrow="Displays kaufen"
        title="Einmal investieren. Langfristig profitieren."
        subtitle="Mit einem eigenen Digital-Signage-Display vermeiden Sie dauerhafte Hardware-Mietkosten und behalten die volle Kontrolle über Ihre digitale Kommunikation. Software und laufende Betreuung können individuell ergänzt werden."
        primaryCta={{ label: "Displayangebot anfordern", href: "/kontakt" }}
      />
      <LinkedInPostSection />
      <CTASection
        eyebrow="Für zeitlich begrenzte Einsätze"
        title="Displays für Events und Projekte mieten"
        subtitle="Für Veranstaltungen und temporäre Einsätze bieten wir auch Mietdisplays. Geräte, Leistungen und vereinbarte Laufzeiten finden Sie in der Mietübersicht."
        primaryCta={{ label: "Mietmöglichkeiten ansehen", href: "/digital-signage-mieten" }}
      />
      {/* 7 — FAQ */}
      <JsonLd schema={faqSchema(HOME_FAQS) as Record<string, unknown>} />
      <ModernFAQSection
        eyebrow="Häufige Fragen"
        title="Was Sie vor dem Start wissen sollten."
        subtitle="Die wichtigsten Antworten für Betriebe, die Digital Signage einfach und sinnvoll einsetzen möchten."
        faqs={HOME_FAQS}
      />

      {/* 7 — Editorial news */}
      <EditorialNewsSection posts={latestPosts} />

      {/* 8 — Internal links */}
      <InternalLinksSection
        eyebrow="Weitere Seiten"
        links={[
          { label: "Projektplanung & Installation in der Schweiz",  href: "/digital-signage-schweiz" },
          { label: "Was ist Digital Signage?", href: "/wissen/was-ist-digital-signage/" },
          { label: "Digitale Infostele mit Touchscreen", href: "/loesungen/digitale-infostele/" },
          { label: "Digitale Kundenstopper mit Akku", href: "/loesungen/digitale-kundenstopper/" },
          { label: "Kosten & Preise",          href: "/was-kostet-digital-signage-schweiz" },
          { label: "Digital Signage mieten",   href: "/digital-signage-mieten" },
          { label: "Digital Signage kaufen",  href: "/digital-signage-kaufen" },
          { label: "Gastronomie",              href: "/branchen/gastronomie" },
          { label: "Hotellerie",               href: "/branchen/hotellerie" },
          { label: "Retail",                   href: "/branchen/retail" },
          { label: "Unternehmen",              href: "/branchen/unternehmen" },
          { label: "Events",                   href: "/branchen/events" },
        ]}
      />

      {/* 9 — CTA */}
      <CTASection
        eyebrow="Projekt besprechen"
        title="Bereit für den ersten Schritt? Wir machen es einfach."
        subtitle="Beschreiben Sie kurz Ihren Betrieb und Ihr Ziel – wir antworten persönlich innert 24h mit einer konkreten Einschätzung."
        primaryCta={{ label: "Displayangebot anfordern", href: "/kontakt" }}
        secondaryCta={{ label: "Kosten & Preise ansehen", href: "/was-kostet-digital-signage-schweiz" }}
      />

      {/* 10 — Contact */}
      <ContactSection
        eyebrow="Persönlicher Kontakt"
        title="Lieber direkt? Kein Problem."
        subtitle="Rufen Sie an, schreiben Sie eine E-Mail oder nutzen Sie WhatsApp. Chris Meister antwortet persönlich – ohne Warteschleife."
        role="Meister Signage"
        imageSrc="/images/Chris-Meister.webp"
      />
    </>
  );
}
