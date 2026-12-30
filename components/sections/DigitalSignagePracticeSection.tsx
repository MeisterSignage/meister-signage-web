import Image from "next/image";
import Link from "next/link";

const STEPS = [
  { title: "Inhalt vorbereiten", text: "Eine zuständige Person aktualisiert Abteilung, Stockwerk und gegebenenfalls Öffnungszeiten in einer Vorlage. Kurze Bezeichnungen, grosse Schrift und deutliche Kontraste helfen beim Lesen aus der Entfernung." },
  { title: "Im CMS zuweisen", text: "Die fertige Ansicht wird in der Inhaltsverwaltung dem passenden Display zugeordnet. Bei wechselnden Hinweisen wird zusätzlich festgelegt, ab wann und wie lange der Inhalt erscheinen soll." },
  { title: "Über den Player ausgeben", text: "Der integrierte oder externe Player erhält den freigegebenen Inhalt und gibt ihn auf dem Bildschirm wieder. Unterstützte Formate, Verbindung und Verhalten bei Netzausfall hängen vom eingesetzten System ab." },
  { title: "Am Einsatzort kontrollieren", text: "Zum Abschluss prüft die verantwortliche Person die tatsächliche Anzeige: Ist das richtige Stockwerk zu sehen? Ist der Text vom Eingang aus lesbar? Sind veraltete Hinweise entfernt?" },
];

export default function DigitalSignagePracticeSection() {
  return (
    <section className="bg-white" aria-labelledby="signage-practice-heading">
      <div className="section-inner">
        <span className="eyebrow">Vom Inhalt zum Bildschirm</span>
        <h2 id="signage-practice-heading" className="mt-3 text-3xl font-light leading-tight text-navy sm:text-4xl">So wird eine Besucherinformation aktualisiert.</h2>
        <Link href="/loesungen/digitale-leitsysteme/" className="mt-4 inline-block font-semibold text-magenta underline underline-offset-4">Digitale Besucherleitsysteme und Praxisbeispiele ansehen</Link>
        <p className="mt-5 max-w-3xl leading-relaxed text-cgray">Unser Gemeindeprojekt zeigt einen konkreten Einsatz: Ein Spark 5 mit 50 Zoll stellt Abteilungen nach Stockwerken dar. Die Gemeinde testete die Lösung zunächst im Alltag und entschied sich danach für den Kauf.</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-start">
          <div>
            <p className="mb-6 text-sm leading-relaxed text-cgray">Der folgende Ablauf erklärt beispielhaft die Inhaltspflege. Er ist keine Aufzeichnung der eingesetzten Verwaltungsoberfläche und kein Nachweis einer bestimmten Softwarefunktion im Gemeindeprojekt.</p>
            <ol className="space-y-6">
              {STEPS.map((step, i) => <li key={step.title} className="flex gap-4"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy font-semibold text-white">{i + 1}</span><div><h3 className="text-lg font-semibold text-navy">{step.title}</h3><p className="mt-2 leading-relaxed text-cgray">{step.text}</p></div></li>)}
            </ol>
          </div>
          <figure className="overflow-hidden rounded-xl border border-navy/10 bg-offwhite">
            <Image src="/images/projekte/gemeinde/etagenuebersicht.jpg" alt="Gemeinde: Digital-Signage-Display mit Abteilungen nach Stockwerk" width={1152} height={1536} sizes="(max-width: 1024px) 100vw, 40vw" className="h-auto max-h-[540px] w-full object-contain" />
            <figcaption className="p-5 text-sm leading-relaxed text-cgray">Originalaufnahme aus dem Gemeindeprojekt: Das Display zeigt die Besucherinformation. Eine Touchbedienung oder ein automatischer Check-in ist für dieses Projekt nicht dokumentiert. <Link href="/news/gemeindehaus-besucherinformation/" className="mt-3 block font-semibold text-magenta underline underline-offset-4">Den vollständigen Projektbericht lesen</Link></figcaption>
          </figure>
        </div>
        <p className="mt-8 max-w-3xl leading-relaxed text-cgray">Sie möchten einen ähnlichen Ablauf für Ihren Betrieb einrichten? Unser <Link href="/" className="font-semibold text-magenta underline underline-offset-4">Digital-Signage-Angebot für die Schweiz</Link> verbindet die Auswahl von Display und Software mit persönlicher Beratung. Für die Vorbereitung hilft die <Link href="/digital-signage-schweiz/" className="font-semibold text-magenta underline underline-offset-4">Checkliste zu Standort, Installation und Betreuung</Link>.</p>
      </div>
    </section>
  );
}
