import Image from "next/image";
import Link from "next/link";

export default function HomeProjectOverview() {
  return (
    <section className="bg-white" aria-labelledby="project-overview-heading">
      <div className="section-inner grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <span className="eyebrow">Ihr Einstieg</span>
          <h2 id="project-overview-heading" className="mt-3 text-3xl font-light leading-tight tracking-tight text-navy sm:text-4xl">Eine Lösung, die Ihr Team im Alltag bedienen kann.</h2>
          <p className="mt-5 leading-relaxed text-cgray">Ob Tagesmenü, Besucherinformation oder Schaufensterwerbung: Wir klären zuerst Ihre Aufgabe. Darauf stimmen wir Display, Player und Software ab und bereiten die Einrichtung vor. Lieferung, Montage vor Ort und individuelle Inhalte vereinbaren wir passend zum Projekt.</p>
          <p className="mt-4 leading-relaxed text-cgray"><strong className="text-navy">Kosten transparent planen:</strong> Ein Spark 3 startet beim Kauf bei CHF 1’399, dazu kommen CHF 149 Standardeinrichtung und eine Softwarelizenz ab CHF 180 pro Jahr. Das sind ab CHF 1’728 im ersten Jahr, vor Zubehör, Lieferung, Montage und individuellen Inhalten. Es wird keine MWST verrechnet.</p>
          <p className="mt-4 leading-relaxed text-cgray">Alternativ beginnt die Spark-Miete bei CHF 119 pro Display und Monat bei zwölf Monaten Laufzeit, inklusive Standardeinrichtung, Softwarelizenz, Wandhalterung und persönlichem Support.</p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link href="/kontakt/#kontaktformular" className="btn-primary">Projekt besprechen</Link>
            <Link href="/was-kostet-digital-signage-schweiz/" className="inline-flex items-center font-semibold text-navy underline underline-offset-4">Kosten & Leistungsumfang vergleichen</Link>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-cgray">Für die erste Einschätzung genügen Einsatzort, gewünschter Inhalt und ungefährer Starttermin. Sie müssen noch kein Display ausgewählt haben.</p>
          <Link href="/digital-signage-schweiz/" className="mt-4 inline-block text-sm font-semibold text-magenta underline underline-offset-4">Checkliste für Planung und Installation</Link>
        </div>
        <figure className="overflow-hidden rounded-2xl border border-navy/10 bg-offwhite">
          <Image src="/images/projekte/gemeinde/etagenuebersicht.jpg" alt="Reales Gemeindeprojekt: Display mit Übersicht der Abteilungen und Stockwerke" width={1152} height={1536} sizes="(max-width: 1024px) 100vw, 50vw" className="h-auto max-h-[480px] w-full object-contain" />
          <figcaption className="p-6 text-sm leading-relaxed text-cgray"><strong className="block text-base text-navy">Im Einsatz: Besucherinformation einer Gemeinde</strong>Nach einem Alltagstest entschied sich die Gemeinde für ein Spark 5 mit 50 Zoll. Mitarbeitende können die Etagenübersicht selbst aktualisieren. <Link href="/news/gemeindehaus-besucherinformation/" className="mt-3 block font-semibold text-magenta underline underline-offset-4">Projekt und Kundenfeedback ansehen</Link></figcaption>
        </figure>
      </div>
    </section>
  );
}
