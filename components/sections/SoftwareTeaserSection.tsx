import Link from "next/link";
import { ArrowRight, CalendarClock, MonitorSmartphone, Zap } from "lucide-react";

const cards = [
  {
    icon: CalendarClock,
    title: "Content planen",
    desc: "Tagesmenü, Aktion oder Eventhinweis mit Bildern und Videos automatisch zur passenden Zeit ausspielen.",
  },
  {
    icon: MonitorSmartphone,
    title: "Player & Displays steuern",
    desc: "Alle Bildschirme und Player an einem Ort verwalten, ob ein Standort oder ein ganzes Filialnetz.",
  },
  {
    icon: Zap,
    title: "Sofort veröffentlichen",
    desc: "Änderung speichern, und das System spielt sie auf dem Player aus. Ganz ohne Druckerei.",
  },
];

export default function SoftwareTeaserSection() {
  return (
    <section className="w-full bg-white">
      <div className="section-inner">

        <div className="mx-auto mb-8 md:mb-10 max-w-xl text-center">
          <span className="eyebrow">Meister Signage Software</span>
          <h2
            className="heading-max-2 mt-2 text-navy"
          >
            Alles zentral gesteuert.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-cgray">
            Mit dem Meister Signage System verwalten Sie Inhalte, Zeitpläne und Displays
            an einem Ort. Dafür braucht es keine eigene IT.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {cards.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="grid grid-cols-[40px_1fr] gap-x-4 gap-y-1 rounded-[18px] border border-navy/8 bg-offwhite p-5 md:flex md:flex-col md:gap-4 md:p-7"
            >
              <div className="row-span-2 flex h-10 w-10 items-center justify-center rounded-xl bg-magenta/10">
                <Icon className="h-5 w-5 text-magenta" strokeWidth={1.75} />
              </div>
              <h3 className="text-navy">{title}</h3>
              <p className="text-[15px] leading-relaxed text-cgray">{desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Link prefetch={false}
            href="/loesungen/software/"
            className="btn-secondary gap-2"
          >
            Software entdecken
            <ArrowRight className="h-3.5 w-3.5 shrink-0" strokeWidth={2} />
          </Link>
        </div>

      </div>
    </section>
  );
}
