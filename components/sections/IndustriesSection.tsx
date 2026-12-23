import Image from "next/image";
import Link from "next/link";
/* Branchen-Kacheln aus content/site/homepage-industries.json — via CMS editierbar. */
import industriesData from "@/content/site/homepage-industries.json";

type Industry = { title: string; description: string; href: string; imageSrc?: string; fokus?: string; visualisierung?: boolean };
const industries: Industry[] = industriesData.items;

function IndustryCard({ title, description, href, imageSrc, fokus, visualisierung, className = "", large = false }: Industry & { className?: string; large?: boolean }) {
  return (
    <div className={`group relative overflow-hidden rounded-[18px] bg-[#111d38] ${className}`}>
      {imageSrc && (
        <Image
          src={imageSrc}
          alt=""
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          style={{ objectPosition: fokus }}
          sizes={large ? "(max-width: 1024px) 100vw, 700px" : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"}
        />
      )}
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(4,8,20,0.94)_0%,rgba(4,8,20,0.72)_38%,rgba(4,8,20,0.05)_75%)]" aria-hidden="true" />
      {visualisierung && <span className="absolute right-4 top-4 rounded-full bg-navy px-3 py-1 text-xs text-white">Visualisierung</span>}
      <div className={`absolute inset-x-0 bottom-0 ${large ? "p-6 md:p-8" : "p-6"}`}>
        <h3 className="text-white">
          <Link prefetch={false} href={href} className="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4">{title}</Link>
        </h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-white/85">{description}</p>
      </div>
    </div>
  );
}

/** IndustriesSection — Einstieg nach Branche, ruhig und ohne Dauer-Animation. */
export default function IndustriesSection() {
  return (
    <section className="on-dark w-full bg-[linear-gradient(180deg,#111d38_0%,#0d1628_100%)]">
      <div className="section-inner">
        <div className="mb-8 max-w-2xl md:mb-10">
          <span className="eyebrow">Branchen</span>
          <h2 className="heading-max-2 text-white">Digital Signage für Räume mit Charakter.</h2>
          <p className="mt-3 text-white/80">Von der Theke bis zur Hotellobby, abgestimmt auf Ihre Umgebung und Ihre Marke.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {industries.map((item, i) => (
            <IndustryCard
              key={item.href}
              {...item}
              large={i < 2}
              className={`h-[210px] sm:h-[300px] ${i === 0 ? "lg:col-span-7 lg:h-[420px]" : i === 1 ? "lg:col-span-5 lg:h-[420px]" : "lg:col-span-4"} ${i === 4 ? "sm:col-span-2 lg:col-span-4" : ""}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
