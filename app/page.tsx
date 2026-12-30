import type { Metadata } from "next";
import ProjekteSection from "@/components/sections/ProjekteSection";
import { HOME_PROJEKTE, getProjekte } from "@/lib/projekte";
import HomeProjectOverview from "@/components/sections/HomeProjectOverview";
import DisplayPurchaseSection from "@/components/sections/DisplayPurchaseSection";
import HomeHeroSection from "@/components/sections/HomeHeroSection";
import EditorialNewsSection from "@/components/sections/EditorialNewsSection";
import { getLatestPosts } from "@/lib/news";
import IndustriesSection from "@/components/sections/IndustriesSection";
import TrustProcessSection from "@/components/sections/TrustProcessSection";
import ModernFAQSection from "@/components/sections/ModernFAQSection";
import ContactSection from "@/components/sections/ContactSection";
import InternalLinksSection from "@/components/sections/InternalLinksSection";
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
      {/* Hero-Texte: content/site/homepage.json (CMS) */}
      <HomeHeroSection />
      <ProjekteSection
        white
        projekte={getProjekte(HOME_PROJEKTE)}
        title="Vom Hotel bis zum Gemeindehaus."
        subtitle="Originalaufnahmen aus einer mehrmonatigen Hotelmiete, einem Anlass und einer festen Installation."
      />
      <HomeProjectOverview />
      <DisplayPurchaseSection />
      <IndustriesSection />
      <SoftwareTeaserSection />
      <TrustProcessSection />

      <JsonLd schema={faqSchema(HOME_FAQS) as Record<string, unknown>} />
      <ModernFAQSection
        eyebrow="Häufige Fragen"
        title="Was Sie vor dem Start wissen sollten."
        subtitle="Die wichtigsten Antworten für Betriebe, die Digital Signage einfach und sinnvoll einsetzen möchten."
        faqs={HOME_FAQS}
      />

      <EditorialNewsSection posts={latestPosts} />

      <InternalLinksSection
        eyebrow="Weitere Seiten"
        links={[
          { label: "Projektplanung & Installation in der Schweiz",  href: "/digital-signage-schweiz" },
          { label: "Was ist Digital Signage?", href: "/wissen/was-ist-digital-signage/" },
          { label: "Digitale Infostele mit Touchscreen", href: "/loesungen/digitale-infostele/" },
          { label: "Digitale Kundenstopper mit Akku", href: "/loesungen/digitale-kundenstopper/" },
          { label: "Kosten & Preise",          href: "/was-kostet-digital-signage-schweiz" },
          { label: "Bildschirm mieten für Events und Unternehmen", href: "/digital-signage-mieten/" },
          { label: "Digitale Besucherleitsysteme", href: "/loesungen/digitale-leitsysteme/" },
          { label: "Digital Signage kaufen",  href: "/digital-signage-kaufen" },
          { label: "Gastronomie",              href: "/branchen/gastronomie" },
          { label: "Hotellerie",               href: "/branchen/hotellerie" },
          { label: "Retail",                   href: "/branchen/retail" },
          { label: "Unternehmen",              href: "/branchen/unternehmen" },
          { label: "Events",                   href: "/branchen/events" },
        ]}
      />

      <ContactSection
        eyebrow="Persönlicher Kontakt"
        title="Was möchten Sie zeigen?"
        subtitle="Beschreiben Sie kurz Ihren Betrieb und Ihr Ziel. Chris Meister antwortet persönlich, in der Regel innerhalb eines Werktages. Sie erreichen ihn auch direkt per Telefon, E-Mail oder WhatsApp."
        primaryCta={{ label: "Projekt besprechen", href: "/kontakt/#kontaktformular" }}
        role="Meister Signage"
        imageSrc="/images/Chris-Meister.webp"
      />
    </>
  );
}
