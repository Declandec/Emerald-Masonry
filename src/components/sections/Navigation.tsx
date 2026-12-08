"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

type NavItem = { label: string; href: string };
type NavGroup = { heading: string; items: NavItem[] };
type Menu = { key: string; label: string; groups: NavGroup[]; wide?: boolean };

const serviceGroups: NavGroup[] = [
  {
    heading: "Masonry Repair",
    items: [
      { label: "Tuckpointing & Repointing", href: "/services/tuckpointing" },
      { label: "Spot Tuckpointing", href: "/services/spot-tuckpointing" },
      { label: "Mortar Joint Repair", href: "/services/mortar-joint-repair" },
      { label: "Brick Repair", href: "/services/brick-repair" },
      { label: "Loose Brick Repair", href: "/services/loose-brick-repair" },
      { label: "Brick Replacement", href: "/services/brick-replacement" },
      { label: "Lintel Repair", href: "/services/lintel-repair" },
      { label: "Limestone & Sill Repair", href: "/services/limestone-sill-repair" },
      { label: "Foundation Masonry Repair", href: "/services/foundation-masonry-repair" },
    ],
  },
  {
    heading: "Chimney",
    items: [
      { label: "Chimney Repair & Rebuilds", href: "/services/chimney-repair" },
      { label: "Chimney Crown Repair", href: "/services/chimney-crown-repair" },
      { label: "Chimney Flashing Repair", href: "/services/chimney-flashing-repair" },
      { label: "Chimney Cap Repair", href: "/services/chimney-cap-repair" },
    ],
  },
  {
    heading: "Restoration & Protection",
    items: [
      { label: "Residential Masonry Restoration", href: "/services/residential-masonry-restoration" },
      { label: "Historic Masonry Restoration", href: "/services/historic-masonry-restoration" },
      { label: "Parapet Wall Repair", href: "/services/parapet-wall-repair" },
      { label: "Masonry Sealing", href: "/services/masonry-sealing" },
      { label: "Caulking & Joint Sealant", href: "/services/caulking" },
    ],
  },
];

const commercialGroups: NavGroup[] = [
  {
    heading: "Commercial Masonry",
    items: [
      { label: "Commercial Masonry Overview", href: "/commercial" },
      { label: "Commercial Masonry Restoration", href: "/services/commercial-masonry-restoration" },
      { label: "For Property Managers", href: "/property-managers" },
      { label: "For HOAs & Condo Boards", href: "/hoa-condo-associations" },
      { label: "For Churches & Schools", href: "/churches-schools" },
      { label: "Insurance Restoration", href: "/insurance-restoration" },
      { label: "For General Contractors", href: "/general-contractors" },
    ],
  },
];

const menus: Menu[] = [
  { key: "services", label: "Services", groups: serviceGroups, wide: true },
  { key: "commercial", label: "Commercial", groups: commercialGroups },
];

const navLinks: NavItem[] = [
  { label: "Service Areas", href: "/locations" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/#contact" },
];

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      className={`w-3 h-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
      fill="none"
      viewBox="0 0 10 6"
      aria-hidden="true"
    >
      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenMenu(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function open(key: string) {
    clearTimeout(timeoutRef.current);
    setOpenMenu(key);
  }

  function close() {
    timeoutRef.current = setTimeout(() => setOpenMenu(null), 140);
  }

  function closeMobile() {
    setMobileOpen(false);
    setMobileMenu(null);
  }

  const linkCls =
    "whitespace-nowrap text-[13px] font-semibold uppercase tracking-wide text-white/80 hover:text-[var(--color-emerald)] transition-colors duration-200";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-[var(--color-charcoal)] transition-shadow duration-300 ${
          scrolled ? "shadow-lg shadow-black/40" : "shadow-md shadow-black/20"
        }`}
      >
        <div className="px-6 md:px-10 xl:px-20 py-3 flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0" onClick={closeMobile}>
            <Image
              src="/logo.png"
              alt="Emerald Masonry LLC"
              width={46}
              height={46}
              className="object-contain"
              priority
            />
            <div className="hidden sm:block">
              <p className="text-[15px] font-bold tracking-wide text-white leading-tight">
                Emerald Masonry
              </p>
              <p className="text-[10px] text-[var(--color-emerald)] font-semibold tracking-[0.3em] uppercase">
                LLC
              </p>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Main">
            {menus.map((menu) => {
              const isOpen = openMenu === menu.key;
              return (
                <div
                  key={menu.key}
                  className="relative"
                  onMouseEnter={() => open(menu.key)}
                  onMouseLeave={close}
                >
                  <button
                    type="button"
                    className={`${linkCls} flex items-center gap-1.5`}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenMenu(menu.key)}
                  >
                    {menu.label}
                    <Chevron open={isOpen} />
                  </button>

                  <div
                    className={`absolute top-full mt-3 bg-[var(--color-charcoal)] border border-white/10 shadow-2xl transition-all duration-200 origin-top ${
                      menu.wide ? "left-0 w-[760px]" : "left-1/2 -translate-x-1/2 w-72"
                    } ${isOpen ? "opacity-100 scale-y-100 pointer-events-auto" : "opacity-0 scale-y-95 pointer-events-none"}`}
                  >
                    <div className="h-[3px] w-full bg-[var(--color-emerald)]" />
                    <div className={menu.wide ? "grid grid-cols-3 gap-x-6 p-6" : "py-2"}>
                      {menu.groups.map((group) => (
                        <div key={group.heading}>
                          {menu.wide && (
                            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--color-emerald)] mb-3">
                              {group.heading}
                            </p>
                          )}
                          {group.items.map(({ label, href }) => (
                            <Link
                              key={href}
                              href={href}
                              onClick={() => setOpenMenu(null)}
                              className={`block text-[13px] font-medium text-white/70 hover:text-white transition-colors duration-150 ${
                                menu.wide ? "py-1.5" : "px-5 py-3 hover:bg-white/5 border-b border-white/5 last:border-0"
                              }`}
                            >
                              {label}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                    {menu.wide && (
                      <div className="border-t border-white/10 px-6 py-3 flex items-center justify-between">
                        <span className="text-[12px] text-white/50">Not sure what you need?</span>
                        <a href="/#contact" className="text-[12px] font-bold uppercase tracking-wider text-[var(--color-emerald)] hover:text-white">
                          Free on-site assessment →
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {navLinks.map(({ label, href }) => (
              <Link key={label} href={href} className={linkCls}>
                {label}
              </Link>
            ))}
          </nav>

          {/* Desktop: phone + CTA */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            {/* phone shown from xl up so the menu never wraps */}
            <a
              href="tel:7082881696"
              className="hidden xl:inline whitespace-nowrap text-[13px] font-bold text-white/80 hover:text-[var(--color-emerald)] transition-colors duration-200 tracking-wide"
            >
              (708) 288-1696
            </a>
            <a
              href="/#contact"
              className="px-5 py-2.5 bg-[var(--color-emerald)] text-white text-[12px] font-bold uppercase tracking-wider hover:opacity-90 transition-opacity duration-200 shadow-sm"
            >
              Free Estimate
            </a>
          </div>

          {/* Mobile: hamburger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="flex lg:hidden flex-col justify-center items-center w-10 h-10 gap-1.5"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          mobileOpen ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${mobileOpen ? "opacity-100" : "opacity-0"}`}
          onClick={closeMobile}
        />
        <div
          className={`absolute top-0 right-0 h-full w-80 max-w-[85vw] bg-[var(--color-charcoal)] shadow-2xl flex flex-col transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="h-[64px]" />
          <div className="h-[3px] bg-[var(--color-emerald)]" />
          <nav className="flex flex-col px-6 py-4 flex-1 overflow-y-auto" aria-label="Mobile">
            <Link
              href="/"
              onClick={closeMobile}
              className="py-4 text-[13px] font-semibold uppercase tracking-wide text-white/80 hover:text-[var(--color-emerald)] border-b border-white/10 transition-colors"
            >
              Home
            </Link>

            {menus.map((menu) => {
              const isOpen = mobileMenu === menu.key;
              return (
                <div key={menu.key} className="border-b border-white/10">
                  <button
                    type="button"
                    onClick={() => setMobileMenu(isOpen ? null : menu.key)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between py-4 text-[13px] font-semibold uppercase tracking-wide text-white/80 hover:text-[var(--color-emerald)] transition-colors"
                  >
                    {menu.label}
                    <Chevron open={isOpen} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-[1200px]" : "max-h-0"}`}>
                    {menu.groups.map((group) => (
                      <div key={group.heading} className="pb-2">
                        {menu.groups.length > 1 && (
                          <p className="pl-4 pt-2 pb-1 text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--color-emerald)]">
                            {group.heading}
                          </p>
                        )}
                        {group.items.map(({ label, href }) => (
                          <Link
                            key={href}
                            href={href}
                            onClick={closeMobile}
                            className="block pl-4 py-2.5 text-[13px] font-medium text-white/60 hover:text-[var(--color-emerald)] transition-colors"
                          >
                            {label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {navLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                onClick={closeMobile}
                className="py-4 text-[13px] font-semibold uppercase tracking-wide text-white/80 hover:text-[var(--color-emerald)] border-b border-white/10 transition-colors"
              >
                {label}
              </Link>
            ))}

            <div className="mt-6 flex flex-col gap-3">
              <a
                href="tel:7082881696"
                onClick={closeMobile}
                className="block w-full py-3 text-center text-[13px] font-bold uppercase tracking-wide border-2 border-white/20 text-white hover:border-[var(--color-emerald)] hover:text-[var(--color-emerald)] transition-colors"
              >
                (708) 288-1696
              </a>
              <a
                href="/#contact"
                onClick={closeMobile}
                className="block w-full py-3 text-center text-[13px] font-bold uppercase tracking-wide bg-[var(--color-emerald)] text-white hover:opacity-90 transition-opacity"
              >
                Free Estimate
              </a>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
