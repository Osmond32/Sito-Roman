import React, { useEffect, useState } from 'react';
import { Calendar, Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#', label: 'Accueil' },
  { href: '#approche', label: 'Mon approche' },
  { href: '#specialites', label: 'Accompagnements' },
  { href: '#cabinet', label: 'Le cabinet' },
  { href: '#tarifs', label: 'Tarifs' },
  { href: '#faq', label: 'FAQ' },
];

const RESALIB_URL =
  'https://www.resalib.fr/praticien/138450-romane-de-fresnoye-sexotherapeute-lille';

const BotanicalLogo = () => (
  <svg
    viewBox="0 0 48 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-10 h-10 shrink-0 text-olive-700"
    aria-hidden="true"
  >
    {/* Soft organic fill accents */}
    <path
      d="M24 6C20 13 18.5 22 24 35C29.5 22 28 13 24 6Z"
      fill="#F7DEC7"
      fillOpacity="0.65"
    />
    <path
      d="M24 35C16.5 31 11 24 9.5 14.5C15.5 17 20.5 23.5 24 35Z"
      fill="#F7DEC7"
      fillOpacity="0.45"
    />
    <path
      d="M24 35C31.5 31 37 24 38.5 14.5C32.5 17 27.5 23.5 24 35Z"
      fill="#F7DEC7"
      fillOpacity="0.45"
    />

    {/* Center lotus petal */}
    <path
      d="M24 5.5C19.5 13 18.5 22.5 24 35.5C29.5 22.5 28.5 13 24 5.5Z"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M24 12.5V35.5"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeOpacity="0.7"
    />

    {/* Inner side petals */}
    <path
      d="M24 35.5C17 31 11.5 23.5 10.5 13.5C16.5 16.5 21 23 24 35.5Z"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M24 35.5C31 31 36.5 23.5 37.5 13.5C31.5 16.5 27 23 24 35.5Z"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Outer lower leaves */}
    <path
      d="M24 35.5C15.5 35.5 8 31.5 5 24C10.5 24.5 16 27.5 21 33"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M24 35.5C32.5 35.5 40 31.5 43 24C37.5 24.5 32 27.5 27 33"
      stroke="currentColor"
      strokeWidth="1.35"
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Subtle stem base */}
    <path
      d="M24 35.5V38.5"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
    />
  </svg>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const sectionIds = navLinks
      .map((l) => l.href)
      .filter((href) => href.startsWith('#') && href.length > 1)
      .map((href) => href.slice(1));

    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      const scrollOffset = window.scrollY + 180;
      let current = '#';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollOffset >= top) {
            current = `#${id}`;
          }
        }
      }

      setActiveHref(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream-50/92 backdrop-blur-md border-b border-olive-line/80 shadow-[0_6px_24px_-12px_rgba(44,51,35,0.12)]'
          : 'bg-cream-50/95 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-22 flex items-center justify-between gap-6">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-3 group shrink-0"
          onClick={() => {
            setActiveHref('#');
            setOpen(false);
          }}
        >
          <span className="transition-transform duration-300 group-hover:scale-105">
            <BotanicalLogo />
          </span>
          <div className="text-center sm:text-left">
            <span className="font-display text-[21px] font-normal tracking-[-0.01em] text-olive-900 block leading-tight">
              Romane de Fresnoye
            </span>
            <span className="text-[11.5px] font-normal tracking-[0.02em] text-olive-muted block mt-0.5 text-center">
              Sexothérapeute • Lille
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-1.5 text-[14px] text-olive-900/80"
        >
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActiveHref(link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative px-3.5 py-1.5 rounded-full transition-all duration-300 ease-out hover:-translate-y-[1px] hover:bg-peach-100/80 hover:text-olive-700 after:content-[''] after:absolute after:bottom-0.5 after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:rounded-full after:bg-olive-600 after:transition-all after:duration-300 ${
                  isActive
                    ? 'font-semibold text-olive-900 bg-sage-100/70 after:w-1/2'
                    : 'font-normal after:w-0 hover:after:w-1/2'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* CTA + Mobile hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={RESALIB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2.5 bg-olive-600 hover:bg-olive-700 hover:-translate-y-0.5 active:translate-y-0 text-cream-50 px-5 py-2.5 rounded-full text-[13.5px] font-medium shadow-[0_6px_18px_-6px_rgba(163,85,46,0.45)] hover:shadow-[0_10px_22px_-6px_rgba(163,85,46,0.55)] transition-all duration-300"
          >
            <Calendar size={15} strokeWidth={1.9} className="shrink-0" />
            <span>Prendre rendez-vous</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="lg:hidden text-olive-900 p-2 rounded-full hover:bg-sage-100/70 transition-colors"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={open}
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          open ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav
          aria-label="Navigation mobile"
          className="bg-cream-50 border-t border-olive-line/80 px-6 py-5 flex flex-col gap-2 text-[15px] text-olive-900/85"
        >
          {navLinks.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => {
                  setActiveHref(link.href);
                  setOpen(false);
                }}
                className={`py-2 px-3 rounded-xl transition-colors hover:bg-sage-100/50 hover:text-olive-700 ${
                  isActive ? 'font-semibold text-olive-900 bg-sage-100/40' : 'font-normal'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <div className="pt-3 mt-1 border-t border-olive-line/70">
            <a
              href={RESALIB_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2.5 w-full bg-olive-600 hover:bg-olive-700 text-cream-50 py-3 rounded-full text-sm font-medium transition-colors"
            >
              <Calendar size={16} strokeWidth={1.9} />
              <span>Prendre rendez-vous</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
