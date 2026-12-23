import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ProjektCard from "@/components/ui/ProjektCard";
import CTASection from "@/components/sections/CTASection";
import InternalLinksSection from "@/components/sections/InternalLinksSection";
import { breadcrumbSchema } from "@/lib/schema/breadcrumb";
import { itemListSchema } from "@/lib/schema/itemList";
import { PROJEKTE } from "@/lib/projekte";

const PAGE_URL = "https://www.meister-signage.ch/projekte/";
const TITLE = "Digital Signage Projekte Schweiz | Meister Signage";
const DESCRIPTION =
  "Projekte und Einsätze im The Chedi Andermatt, im Hotel Schweizerhof Luzern, im The Circle Zürich und in einem Gemeindehaus. Mit Originalfotos und Eckdaten.";
const OG = "/images/projekte/elevendance/display-wall.jpg";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: { type: "website", locale: "de_CH", url: PAGE_URL, siteName: "Meister Signage", title: TITLE, description: DESCRIPTION, images: [OG] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [OG] },
};

const VIDEOS = PROJEKTE.filter((p) => p.video);

export default function ProjektePage() {
  return (
    <>
      <JsonLd schema={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Projekte", path: "/projekte" }]) as Record<string, unknown>} />
      <JsonLd
        schema={itemListSchema("Digital-Signage-Projekte von Meister Signage", PROJEKTE.map((p) => ({ name: `${p.ort}: ${p.titel}`, path: `/news/${p.slug}/` }))) as Record<string, unknown>}
      />

      <section className="hero-dark on-dark">
        <div className="hero-photo" aria-hidden="true">
          <Image src="/images/projekte/culinary-heights/event.jpg" alt="" fill fetchPriority="high" sizes="(max-width: 1023px) 100vw, 60vw" className="object-cover" style={{ objectPosition: "70% 40%" }} />
        </div>
        <div className="section-inner relative">
          <div className="max-w-xl lg:max-w-[440px]">
            <span className="eyebrow">Projekte</span>
            <h1 className="hero-headline">Projekte mit Digital Signage</h1>
            <p className="mt-5 text-lg leading-relaxed text-white/85">
              Von der Konferenz bis zur festen Installation: Hier sehen Sie, wo unsere Displays zum Einsatz kamen, welche Aufgabe sie hatten und was wir übernommen haben.
            </p>
            <Link href="/kontakt/#kontaktformular" className="btn-primary mt-8" data-cta="projekte_hero">Projekt besprechen</Link>
          </div>
        </div>
      </section>

      <section className="w-full bg-offwhite" aria-labelledby="alle-projekte">
        <div className="section-inner">
          <h2 id="alle-projekte" className="sr-only">Alle Projekte</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROJEKTE.map((p, i) => (
              <div key={p.slug} className={i === 0 ? "md:col-span-2" : i === PROJEKTE.length - 1 && PROJEKTE.length % 2 === 0 ? "md:col-span-2" : ""}>
                <ProjektCard projekt={p} large={i === 0 || (i === PROJEKTE.length - 1 && PROJEKTE.length % 2 === 0)} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-white" aria-labelledby="projekt-videos">
        <div className="section-inner">
          <div className="mb-10 max-w-2xl">
            <span className="eyebrow">In Bewegung</span>
            <h2 id="projekt-videos" className="heading-max-2 text-navy">Kurze Originalaufnahmen.</h2>
            <p className="mt-3 text-cgray">Zwei Videos ohne Ton.</p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {VIDEOS.map((p) => (
              <figure key={p.slug}>
                <video controls playsInline muted preload="none" poster={p.bild.replace(/\.jpg$/, "-800w.webp")} aria-label={p.alt} className="aspect-[4/3] w-full rounded-[18px] bg-navy object-contain">
                  <source src={p.video} type="video/mp4" />
                </video>
                <figcaption className="mt-3 text-sm text-cgray"><strong className="text-navy">{p.ort}</strong> · {p.titel}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <InternalLinksSection
        eyebrow="Passende Lösungen"
        links={[
          { label: "Digital Signage Hotellerie", href: "/branchen/hotellerie/" },
          { label: "Digital Signage Events", href: "/branchen/events/" },
          { label: "Digitaler Empfang", href: "/loesungen/digitaler-empfang/" },
          { label: "Displays mieten", href: "/digital-signage-mieten/" },
          { label: "Displays kaufen", href: "/digital-signage-kaufen/" },
          { label: "Kosten berechnen", href: "/was-kostet-digital-signage-schweiz/#kostenrechner" },
        ]}
      />
      <CTASection
        eyebrow="Projekt besprechen"
        title="Was möchten Sie auf Ihren Displays zeigen?"
        subtitle="Einsatzort, Inhalt und ungefährer Starttermin genügen für eine erste Einschätzung. Chris Meister antwortet persönlich, in der Regel innerhalb eines Werktages."
        primaryCta={{ label: "Projekt besprechen", href: "/kontakt/#kontaktformular" }}
        secondaryCta={{ label: "Kosten berechnen", href: "/was-kostet-digital-signage-schweiz/#kostenrechner" }}
      />
    </>
  );
}
