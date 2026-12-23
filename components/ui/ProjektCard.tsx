import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Projekt } from "@/lib/projekte";

/**
 * ProjektCard — reales Kundenprojekt mit Foto, Ort und Eckdaten.
 * Props: projekt, large (breite Variante: Bild neben Text ab Desktop),
 *        kompakt (Eckdaten auf Mobile ausblenden)
 */
export default function ProjektCard({ projekt, large = false, kompakt = false }: { projekt: Projekt; large?: boolean; kompakt?: boolean }) {
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-[18px] border border-navy/10 bg-white transition-colors duration-200 hover:border-navy/25 ${
        large ? "md:flex-row" : ""
      }`}
    >
      <div className={`relative shrink-0 overflow-hidden bg-navy ${large ? "aspect-[4/3] md:aspect-auto md:min-h-[360px] md:w-[55%]" : "aspect-[4/3]"}`}>
        <Image
          src={projekt.bild}
          alt={projekt.alt}
          fill
          sizes={large ? "(max-width: 768px) 100vw, 620px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          style={{ objectPosition: projekt.fokus }}
        />
      </div>
      <div className={`flex flex-1 flex-col p-6 ${large ? "md:justify-center md:p-10" : ""}`}>
        <p className="text-sm font-bold text-magenta">{projekt.ort}</p>
        <h3 className="mt-1 text-navy">{projekt.titel}</h3>
        <p className={`mt-3 text-[15px] leading-relaxed text-cgray ${kompakt && !projekt.zitat ? "mb-5 sm:mb-0" : ""}`}>{projekt.text}</p>
        {projekt.zitat && (
          <blockquote className="mb-5 mt-4 sm:mb-0 border-l-2 border-gold pl-4 text-[15px] leading-relaxed text-navy">
            «{projekt.zitat}»
            <footer className="mt-1 text-sm text-cgray">Aus der Kundenrückmeldung</footer>
          </blockquote>
        )}
        <dl className={`mb-5 mt-5 flex-col gap-2 border-t border-navy/10 pt-4 text-sm ${kompakt ? "hidden sm:flex" : "flex"}`}>
          {projekt.fakten.map((f) => (
            <div key={f.label} className="flex gap-3">
              <dt className="w-[72px] shrink-0 text-cgray">{f.label}</dt>
              <dd className="font-bold text-navy">{f.wert}</dd>
            </div>
          ))}
        </dl>
        <Link prefetch={false}
          href={`/news/${projekt.slug}/`}
          className={`inline-flex items-center gap-2 text-[15px] font-bold text-navy transition-colors duration-150 after:absolute after:inset-0 group-hover:text-magenta ${large ? "" : "mt-auto pt-1"}`}
        >
          Projektbericht lesen
          <span className="sr-only">: {projekt.ort}, {projekt.titel}</span>
          <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
