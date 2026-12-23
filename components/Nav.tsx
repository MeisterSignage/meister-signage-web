"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import SearchBox from "@/components/SearchBox";

type DropdownItem = { label: string; href: string; desc?: string };
type DropdownGroup = { heading: string; items: DropdownItem[] };
type NavItem = {
  label: string;
  href: string;
  dropdown?: DropdownItem[];
  groups?: DropdownGroup[];
};

const navItems: NavItem[] = [
  {
    label: "Lösungen",
    href: "/loesungen",
    groups: [
      {
        heading: "Displays & Hardware",
        items: [
          { label: "Alle Displays",           href: "/loesungen/displays",                desc: "Alle Display-Typen im Überblick" },
          { label: "LED & Video Walls",       href: "/loesungen/led-walls",               desc: "Grossflächig – Hotels, Corporate, Events" },
          { label: "Displays kaufen",         href: "/digital-signage-kaufen",            desc: "Kauf & Komplettinstallation" },
          { label: "Displays mieten",         href: "/digital-signage-mieten",            desc: "Flexibel für Events & Temporär" },
          { label: "Mobile Displays",         href: "/loesungen/mobile-displays",         desc: "Kundenstopper & flexible Lösungen" },
          { label: "Doppelseitige Displays",  href: "/loesungen/doppelseitige-displays",  desc: "Sichtbarkeit aus zwei Richtungen" },
          { label: "Menüboards",              href: "/loesungen/digitale-menueboards",    desc: "Für Gastronomie & Retail" },
          { label: "Stretched Bar Display",   href: "/loesungen/stretched-display",       desc: "Ultrabreites Langformat" },
          { label: "Transparentes Display",   href: "/loesungen/transparentes-display",   desc: "Schaufenster & Vitrine" },
          { label: "High-Brightness-Display", href: "/loesungen/high-brightness-display", desc: "Hohe Helligkeit für Sonne & Outdoor" },
          { label: "Digitale Raumbeschilderung", href: "/loesungen/digitale-raumbeschilderung", desc: "Türschilder & Raumbelegung" },
        ],
      },
      {
        heading: "Software & Anwendungen",
        items: [
          { label: "Software",                href: "/loesungen/software",                desc: "Zentrale Inhaltssteuerung" },
          // Preise-Seite noch nicht öffentlich — zum Go-live einkommentieren:
          // { label: "Preise",               href: "/preise",                            desc: "Meister Signage Cloud – Pakete & Lizenzen" },
          { label: "Digitaler Empfang",       href: "/loesungen/digitaler-empfang",       desc: "Empfangs- und Lobbydisplays" },
          { label: "Digitale Leitsysteme",    href: "/loesungen/digitale-leitsysteme",    desc: "Besucherführung & Wegweisung" },
          { label: "Digitale Infostele",      href: "/loesungen/digitale-infostele",      desc: "Info-Stele für öffentliche Räume" },
          { label: "Interaktive Terminals",   href: "/loesungen/interaktive-terminals-kiosks", desc: "Touch, Kiosk & Self-Service" },
          { label: "Schaufensterwerbung",     href: "/loesungen/digitale-schaufensterwerbung", desc: "Werbung im Schaufenster, 24/7" },
        ],
      },
    ],
  },
  {
    label: "Branchen",
    href: "/branchen",
    dropdown: [
      { label: "Gastronomie",     href: "/branchen/gastronomie",  desc: "Restaurants, Cafés, Bistros" },
      { label: "Retail & Handel", href: "/branchen/retail",       desc: "Shops, Schaufenster, POS" },
      { label: "Events & Messen", href: "/branchen/events",       desc: "Tagungen, Messen, Anlässe" },
      { label: "Hotellerie",      href: "/branchen/hotellerie",   desc: "Hotels, Empfang, Lobby" },
      { label: "Unternehmen",     href: "/branchen/unternehmen",  desc: "KMU, Empfang, Kommunikation" },
      { label: "Gesundheit & Praxis", href: "/branchen/gesundheit", desc: "Praxen, Kliniken, Apotheken" },
    ],
  },
  { label: "Projekte", href: "/projekte" },
  { label: "Displays kaufen", href: "/digital-signage-kaufen" },
  {
    label: "Wissen",
    href: "/wissen",
    dropdown: [
      { label: "Ratgeber",         href: "/wissen",                              desc: "Grundlagen, Software, Anwendungen" },
      { label: "Kosten",           href: "/was-kostet-digital-signage-schweiz",  desc: "Mieten, Kaufen, Kostenfaktoren" },
      { label: "Nachhaltigkeit",   href: "/wissen/digital-signage-nachhaltigkeit", desc: "Energieeffizienz, Verpackung, Recycling" },
      { label: "Anbieter-Vergleich", href: "/digital-signage-anbieter-vergleich", desc: "Schweizer Anbieter im sachlichen Vergleich" },
      { label: "News & Blog",      href: "/news",                                desc: "Neuigkeiten & Hintergründe" },
    ],
  },
  { label: "Über uns",   href: "/ueber-uns" },
  { label: "Kontakt",    href: "/kontakt" },
];

export default function Nav() {
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState<string | null>(null);
  const [openMenu,   setOpenMenu]   = useState<string | null>(null);
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <header className="fixed top-0 z-50 w-full border-b border-navy/10 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[68px] max-w-content items-center justify-between px-4 md:px-10">

        {/* Logo */}
        <Link prefetch={false} href="/" className="flex shrink-0 items-center">
          <Image
            src="/logo.svg"
            alt="Meister Signage"
            width={1036}
            height={708}
            className="block h-[52px] w-auto"
          fetchPriority="high"
          />
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Hauptnavigation" className="hidden items-center gap-4 lg:flex xl:gap-6">
          {navItems.map((item) => {
            const hasMenu = !!(item.dropdown || item.groups);
            if (!hasMenu) {
              return (
                <Link prefetch={false}
                  key={item.href}
                  href={item.href}
                  className={`text-[14px] font-medium xl:text-[15px] xl:tracking-wide transition-colors duration-150 ${
                    isActive(item.href) ? "text-magenta" : "text-navy/80 hover:text-navy"
                  }`}
                >
                  {item.label}
                </Link>
              );
            }

            const isGrouped = !!item.groups;
            const simpleList = item.dropdown ?? [];
            const widthClass = isGrouped
              ? "w-[620px]"
              : simpleList.length > 5
              ? "w-[560px]"
              : "w-[260px]";

            return (
              <div
                key={item.href}
                className="group relative flex items-center"
                onKeyDown={(e) => { if (e.key === "Escape") setOpenMenu(null); }}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpenMenu(null); }}
              >
                <Link prefetch={false}
                  href={item.href}
                  className={`text-[14px] font-medium xl:text-[15px] xl:tracking-wide transition-colors duration-150 ${
                    isActive(item.href) ? "text-magenta" : "text-navy/80 hover:text-navy"
                  }`}
                >
                  {item.label}
                </Link>
                <button
                  type="button"
                  aria-expanded={openMenu === item.href}
                  aria-label={`Untermenü ${item.label}`}
                  onClick={() => setOpenMenu(openMenu === item.href ? null : item.href)}
                  className="-mr-2 flex h-11 w-7 items-center justify-center text-navy/60"
                >
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180 ${openMenu === item.href ? "rotate-180" : ""}`}
                    strokeWidth={2}
                  />
                </button>

                {/* Dropdown — grouped mega-menu, 2-col, or single column */}
                <div
                  className={`absolute left-0 top-full z-20 pt-2 transition-all duration-150 group-hover:visible group-hover:opacity-100 ${openMenu === item.href ? "visible opacity-100" : "invisible opacity-0"} ${widthClass}`}
                  onClick={() => setOpenMenu(null)}
                  style={{ filter: "drop-shadow(0 8px 32px rgba(26,39,68,0.13))" }}
                >
                  <div className="overflow-hidden rounded-[14px] border border-navy/8 bg-white p-3">
                    {isGrouped ? (
                      <div className="grid grid-cols-2 gap-4">
                        {item.groups!.map((group) => (
                          <div key={group.heading} className="flex flex-col">
                            <p className="mb-1 px-3 pt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-navy/70">
                              {group.heading}
                            </p>
                            {group.items.map((d) => (
                              <Link prefetch={false}
                                key={d.href}
                                href={d.href}
                                className="group/item flex flex-col rounded-[10px] px-3 py-2.5 transition-colors duration-100 hover:bg-offwhite"
                              >
                                <span className="text-[14px] font-semibold text-navy group-hover/item:text-magenta transition-colors duration-100">
                                  {d.label}
                                </span>
                                {d.desc && (
                                  <span className="mt-0.5 text-[12px] leading-snug text-navy/70">
                                    {d.desc}
                                  </span>
                                )}
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div
                        className={
                          simpleList.length > 5 ? "grid grid-cols-2 gap-0" : ""
                        }
                      >
                        {simpleList.map((d) => (
                          <Link prefetch={false}
                            key={d.href}
                            href={d.href}
                            className="group/item flex flex-col rounded-[10px] px-4 py-3 transition-colors duration-100 hover:bg-offwhite"
                          >
                            <span className="text-[14px] font-semibold text-navy group-hover/item:text-magenta transition-colors duration-100">
                              {d.label}
                            </span>
                            {d.desc && (
                              <span className="mt-0.5 text-[12px] leading-snug text-navy/70">
                                {d.desc}
                              </span>
                            )}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-2 lg:flex">
          <Link prefetch={false}
            href="/kontakt/#kontaktformular"
            className="inline-flex items-center rounded-[7px] border border-magenta bg-magenta px-4 py-2 text-[14px] font-semibold tracking-wide text-white transition-all duration-150 hover:border-[#c10070] hover:bg-[#c10070]"
          >
            Beratung anfragen
          </Link>
        </div>

        {/* Suche + Mobile-Toggle (rechts) */}
        <div className="flex items-center gap-0.5">
          <SearchBox />
          <button
            className="-mr-2 flex h-11 w-11 items-center justify-center text-navy lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Menü schliessen" : "Menü öffnen"}
            aria-expanded={menuOpen}
          >
            {menuOpen
              ? <X className="h-5 w-5" strokeWidth={1.75} />
              : <Menu className="h-5 w-5" strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-navy/10 bg-white lg:hidden">
          <div className="mx-auto max-h-[calc(100vh-68px)] max-w-content overflow-y-auto overscroll-contain px-4 pb-6 pt-2">
            <nav aria-label="Hauptnavigation mobil" className="flex flex-col divide-y divide-navy/8">
              {navItems.map((item) => {
                const itemActive = isActive(item.href);
                const hasMenu = !!(item.dropdown || item.groups);
                const renderItem = (d: DropdownItem) => {
                  const childActive = pathname === d.href;
                  return (
                    <Link prefetch={false}
                      key={d.href}
                      href={d.href}
                      className="flex flex-col py-3"
                      onClick={() => setMenuOpen(false)}
                    >
                      <span
                        className={`text-[15px] font-medium transition-colors ${
                          childActive
                            ? "text-magenta"
                            : "text-navy/80 active:text-magenta"
                        }`}
                      >
                        {d.label}
                      </span>
                      {d.desc && (
                        <span className="mt-0.5 text-[12px] leading-snug text-navy/70">
                          {d.desc}
                        </span>
                      )}
                    </Link>
                  );
                };

                return (
                  <div key={item.href}>
                    {hasMenu ? (
                      <>
                        <button
                          onClick={() =>
                            setMobileOpen(mobileOpen === item.href ? null : item.href)
                          }
                          className={`flex w-full items-center justify-between py-4 text-[16px] font-medium transition-colors ${
                            itemActive ? "text-magenta" : "text-navy/80 active:text-navy"
                          }`}
                          aria-expanded={mobileOpen === item.href}
                        >
                          {item.label}
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              mobileOpen === item.href ? "rotate-180 text-magenta" : "text-navy/40"
                            }`}
                            strokeWidth={2}
                          />
                        </button>
                        {mobileOpen === item.href && (
                          <div className="mb-3 ml-1 flex flex-col gap-0.5 border-l-2 border-magenta/40 pl-4">
                            {item.groups
                              ? item.groups.map((group) => (
                                  <div key={group.heading} className="flex flex-col">
                                    <p className="mt-2 mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-navy/70">
                                      {group.heading}
                                    </p>
                                    {group.items.map(renderItem)}
                                  </div>
                                ))
                              : item.dropdown!.map(renderItem)}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link prefetch={false}
                        href={item.href}
                        className={`block py-4 text-[16px] font-medium transition-colors ${
                          itemActive ? "text-magenta" : "text-navy/80 active:text-navy"
                        }`}
                        onClick={() => setMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="mt-5 border-t border-navy/10 pt-5">
              <Link prefetch={false}
                href="/kontakt/#kontaktformular"
                className="btn-primary w-full justify-center"
                onClick={() => setMenuOpen(false)}
              >
                Beratung anfragen
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
