import Link from "next/link";
import CTASection from "@/components/sections/CTASection";
import FAQSection from "@/components/sections/FAQSection";
import ContactSection from "@/components/sections/ContactSection";
import ComparisonSection from "@/components/sections/ComparisonSection";
import JsonLd from "@/components/JsonLd";
import { faqSchema } from "@/lib/schema/faq";
import { breadcrumbSchema } from "@/lib/schema/breadcrumb";
import { serviceSchema } from "@/lib/schema/service";

const PAGE_FAQS = [
  { question: "Welche Angaben braucht es für eine erste Offerte?", answer: "Hilfreich sind die Adresse des Einsatzorts, ein Foto der vorgesehenen Fläche, die gewünschten Inhalte, die Anzahl Displays und der Starttermin. Falls Grösse, Montage oder Software noch offen sind, klären wir diese Punkte gemeinsam. Ein ungefähres Budget hilft, passende Varianten zu vergleichen." },
  { question: "Sind Lieferung und Montage in der Schweiz immer enthalten?", answer: "Nein. Lieferung, Montage vor Ort, Verkabelung und individuelle Inhalte werden je nach Projekt separat vereinbart. Bei der Spark-Miete sind Standardeinrichtung, Softwarelizenz, Wandhalterung und persönlicher Support enthalten; die Wandhalterung umfasst nicht automatisch die Montage vor Ort. Abholung ist möglich, Lieferung auf Anfrage." },
  { question: "Was muss vor der Installation am Standort bereitstehen?", answer: "Vorab klären wir Stromversorgung, Netzwerk, Platz, Befestigung und Zugänglichkeit. Bei Wandmontage sind Wandaufbau und zulässige Last zu prüfen. Schaufenster benötigen zusätzlich eine Prüfung von Sonne, Reflexionen, Belüftung und Betriebstemperatur. Erforderliche Elektro- oder Bauarbeiten müssen gesondert organisiert werden." },
  { question: "Wie planen wir mehrere Standorte oder mehrsprachige Inhalte?", answer: "Legen Sie pro Standort fest, wer Inhalte freigibt, welche Sprache benötigt wird und welche Hinweise gemeinsam gelten. Danach prüfen wir Displaygruppen, Benutzerrechte und Lizenzumfang mit der gewählten Software. Übersetzungen, Schnittstellen und individuelle Vorlagen sind separat abzustimmen." },
  { question: "Wie werden Schulung und Support vereinbart?", answer: "Vor der Übergabe legen wir fest, wer Inhalte pflegt und welche Einweisung benötigt wird. Supportumfang, Kontaktweg und allfällige Vor-Ort-Leistungen gehören in die Vereinbarung. Eine feste Reaktionszeit oder ein Bereitschaftsdienst ist nur geschuldet, wenn dies ausdrücklich vereinbart wurde." },
];

export default function DigitalSignageSchweizPage() {
  return (
    <>
      <JsonLd schema={faqSchema(PAGE_FAQS) as Record<string, unknown>} />
      <JsonLd schema={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Projektplanung in der Schweiz", path: "/digital-signage-schweiz" }]) as Record<string, unknown>} />
      <JsonLd schema={serviceSchema({ name: "Digital-Signage-Projektplanung und Installation", description: "Standort, Einrichtung und Betreuung für Digital-Signage-Projekte in der Schweiz planen. Leistungen werden individuell vereinbart.", url: "https://www.meister-signage.ch/digital-signage-schweiz/" }) as Record<string, unknown>} />
      <section className="bg-navy text-white">
        <div className="section-inner py-20 md:py-28">
          <span className="eyebrow text-white/80">Projektplanung · Schweiz</span>
          <h1 className="mt-4 max-w-4xl text-4xl font-light leading-tight tracking-tight md:text-5xl">Digital Signage planen und installieren: vom Standort bis zur Übergabe.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/85">Ein funktionierendes Display beginnt mit klaren Absprachen. Diese Planungshilfe zeigt, welche Angaben wir für Ihr Projekt in der Schweiz benötigen und wie Sie Lieferung, Montage, Inhaltspflege und Support vorbereiten.</p>
          <div className="mt-8 flex flex-wrap gap-5">
            <Link href="/kontakt/#kontaktformular" className="btn-primary">Projekt besprechen</Link>
            <Link href="/" className="inline-flex items-center font-semibold underline underline-offset-4">Digital Signage Schweiz – unser Angebot</Link>
          </div>
          <p className="mt-5 text-sm text-white/80">Persönliche Beratung aus Baar · Umfang und Termine nach Vereinbarung</p>
        </div>
      </section>
      <ComparisonSection comparison={{
        title: "Was wir vor einer Offerte gemeinsam klären",
        intro: "Sie müssen noch keine technischen Details kennen. Mit diesen Angaben können wir Anforderungen, offene Fragen und mögliche Zusatzleistungen früh eingrenzen.",
        columns: ["Ihre Angaben", "Was daraus folgt"],
        rows: [
          { label: "Aufgabe & Inhalt", values: ["Menü, Werbung, Wegweisung oder interaktive Auswahl?", "Anzeige allein oder Touch-Anwendung; benötigte Vorlagen und Softwarefunktionen."] },
          { label: "Standort", values: ["Adresse, Innenraum oder Schaufenster, Foto und ungefährer Sichtabstand.", "Displaygrösse, Helligkeit, Ausrichtung, Temperatur und Platzbedarf prüfen."] },
          { label: "Montage & Strom", values: ["Wand, Bodenständer oder mobile Nutzung; vorhandene Anschlüsse.", "Halterung, Befestigung, Kabelweg und allfällige Elektroarbeiten abstimmen."] },
          { label: "Netzwerk & Rechte", values: ["Verfügbare Verbindung und zuständige IT- oder Verwaltungsperson.", "Player-Anbindung, Benutzerrechte, Freigaben und Netzausfall-Verhalten klären."] },
          { label: "Zeit & Betrieb", values: ["Starttermin, Betriebsstunden, Anzahl Standorte und verantwortliche Person.", "Lieferung, Einrichtung, Einweisung und laufende Betreuung planen."] },
        ],
        links: [{ label: "Kosten für Kauf und Miete vergleichen", href: "/was-kostet-digital-signage-schweiz/" }, { label: "Passende Displaytypen ansehen", href: "/loesungen/displays/" }],
      }} />
      <section className="bg-white">
        <div className="section-inner">
          <span className="eyebrow">Leistungsumfang</span>
          <h2 className="mt-3 text-3xl font-light leading-tight text-navy">Einrichtung, Montage und Betreuung getrennt vereinbaren.</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <div><h3 className="text-xl font-semibold text-navy">Vorbereiten</h3><p className="mt-3 leading-relaxed text-cgray">Wir stimmen Display, Player und Software auf die Aufgabe ab. Halten Sie fest, welche ersten Inhalte vorbereitet werden und welche Einstellungen zur Standardeinrichtung gehören.</p></div>
            <div><h3 className="text-xl font-semibold text-navy">Vor Ort umsetzen</h3><p className="mt-3 leading-relaxed text-cgray">Lieferung, Zugang zum Gebäude, Befestigung und Verkabelung brauchen eigene Absprachen. Termine und Vor-Ort-Leistungen bestätigen wir nach Klärung des Standorts und der Verfügbarkeit.</p></div>
            <div><h3 className="text-xl font-semibold text-navy">Im Alltag betreiben</h3><p className="mt-3 leading-relaxed text-cgray">Eine verantwortliche Person übernimmt Inhalte und Aktualisierungen. Gemeinsam klären wir Einweisung, Supportkontakt und den Umgang mit Ausfällen. Zusätzliche Inhaltspflege wird separat vereinbart.</p></div>
          </div>
          <p className="mt-8 max-w-3xl leading-relaxed text-cgray">Ein Beispiel aus der Praxis: Eine Gemeinde prüfte unsere Lösung über die Sommerferien und kaufte anschliessend ein 50-Zoll-Display zur Besucherinformation. <Link href="/news/gemeindehaus-besucherinformation/" className="font-semibold text-magenta underline underline-offset-4">Der Projektbericht zeigt Aufgabe, Vorgehen und Kundenfeedback.</Link> Testphasen und deren Konditionen werden individuell vereinbart.</p>
        </div>
      </section>
      <FAQSection eyebrow="Vorbereitung" title="Fragen zur Planung und Übergabe" subtitle="So werden aus offenen Punkten klare Vereinbarungen." faqs={PAGE_FAQS} />
      <CTASection eyebrow="Nächster Schritt" title="Schildern Sie uns den geplanten Einsatz." subtitle="Einsatzort, Inhalt und ungefährer Starttermin reichen für den Einstieg. Wir klären mit Ihnen, welche Lösung und welche Leistungen benötigt werden." primaryCta={{ label: "Projekt besprechen", href: "/kontakt/#kontaktformular" }} secondaryCta={{ label: "Angebot im Überblick", href: "/" }} />
      <ContactSection eyebrow="Persönlicher Kontakt" title="Noch Fragen zur Vorbereitung?" subtitle="Chris Meister ist Ihr Ansprechpartner für die Planung Ihres Projekts." imageSrc="/images/Chris-Meister.webp" />
    </>
  );
}
