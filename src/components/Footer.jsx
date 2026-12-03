import React, { useState } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import LegalModal from './LegalModal';

const RESALIB_URL =
  'https://www.resalib.fr/praticien/138450-romane-de-fresnoye-sexotherapeute-lille';

const CURRENT_YEAR = new Date().getFullYear();

const BotanicalLogo = () => (
  <svg
    viewBox="0 0 48 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-9 h-9 shrink-0 text-olive-700"
    aria-hidden="true"
  >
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
    <path
      d="M24 35.5V38.5"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
    />
  </svg>
);

const Footer = () => {
  const [legalModal, setLegalModal] = useState(null);

  return (
    <>
    <footer className="mt-auto">
      {/* Upper soft band */}
      <div className="bg-[#F6E1CD]/75 border-t border-peach-200/70 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <a href="#" className="flex items-center gap-3 group">
            <span className="transition-transform duration-300 group-hover:scale-105">
              <BotanicalLogo />
            </span>
            <div>
              <span className="font-display text-lg font-normal text-olive-900 block leading-tight">
                Romane de Fresnoye
              </span>
              <span className="text-[11.5px] text-olive-muted block mt-0.5">
                Sexothérapeute certifiée • Lille &amp; Téléconsultation
              </span>
            </div>
          </a>

          {/* Location + CTA */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] text-olive-900/80">
              <MapPin size={14} className="text-olive-600 shrink-0" />
              <span>55 rue Jeanne d&#8217;Arc, 59000 Lille</span>
            </span>

            <a
              href={RESALIB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-olive-600 hover:bg-olive-700 text-cream-50 text-xs sm:text-[13px] font-medium px-5 py-2.5 rounded-full transition-colors shrink-0 shadow-[0_6px_16px_-6px_rgba(163,85,46,0.45)]"
            >
              <Calendar size={14} strokeWidth={1.9} />
              <span>Prendre rendez-vous</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom olive bar */}
      <div className="bg-olive-600 text-cream-50/90 py-3.5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 text-xs">
          <p>© {CURRENT_YEAR} Romane de Fresnoye — Tous droits réservés.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-cream-50/90">
            <button
              type="button"
              onClick={() => setLegalModal('mentions')}
              className="hover:text-cream-50 underline underline-offset-4 transition-colors cursor-pointer"
            >
              Mentions légales
            </button>
            <span aria-hidden="true" className="opacity-50">
              |
            </span>
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="hover:text-cream-50 underline underline-offset-4 transition-colors cursor-pointer"
            >
              Politique de confidentialité
            </button>
            <span aria-hidden="true" className="opacity-50">
              |
            </span>
            <a
              href={RESALIB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cream-50 underline underline-offset-4 transition-colors"
            >
              Fiche officielle Resalib
            </a>
          </div>
        </div>
      </div>
    </footer>

    <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
    </>
  );
};

export default Footer;
