import Link from "next/link";
import ProjektCard from "@/components/ui/ProjektCard";
import type { Projekt } from "@/lib/projekte";

type Props = {
  projekte: Projekt[];
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  white?: boolean;
};

/**
 * ProjekteSection — echte Projekte mit Originalfotos statt Symbolbildern.
 * Varianten: ein Projekt (breite Karte) / mehrere Projekte (Raster).
 * Ohne Projekte wird nichts gerendert.
 */
export default function ProjekteSection({
  projekte,
  eyebrow = "Projekte",
  title = "So sieht das im Einsatz aus.",
  subtitle = "Originalaufnahmen aus unseren Projekten, keine Symbolbilder.",
  white = false,
}: Props) {
  if (projekte.length === 0) return null;
  const single = projekte.length === 1;

  return (
    <section className={`w-full ${white ? "bg-white" : "bg-offwhite"}`} aria-label={title}>
      <div className="section-inner">
        <div className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="heading-max-2 text-navy">{title}</h2>
            <p className="mt-3 text-cgray">{subtitle}</p>
          </div>
          <Link prefetch={false} href="/projekte/" className="shrink-0 font-bold text-navy underline underline-offset-4 hover:text-magenta">
            Alle Projekte ansehen
          </Link>
        </div>
        <div className={single ? "" : "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"}>
          {projekte.map((p) => (
            <ProjektCard key={p.slug} projekt={p} large={single} kompakt={!single} />
          ))}
        </div>
      </div>
    </section>
  );
}
