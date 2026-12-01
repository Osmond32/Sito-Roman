import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Train, Video, ExternalLink, Calendar, ArrowRight } from 'lucide-react';
import studioMainImg from '../assets/Studio.jpeg';
import studio1Img from '../assets/studio 1.jpeg';
import studio2Img from '../assets/studio 2.jpeg';
import { LeftSagePebble, RightPeachWave } from './OrganicDecor';
import Reveal from './Reveal';

const RESALIB_URL =
  'https://www.resalib.fr/praticien/138450-romane-de-fresnoye-sexotherapeute-lille';

const studioPhotos = [
  {
    src: studioMainImg,
    alt: "Espace d'accueil et consultation du cabinet de Romane de Fresnoye à Lille",
    caption: 'Espace de consultation',
  },
  {
    src: studio1Img,
    alt: 'Vue intérieure du cabinet de sexothérapie à Lille',
    caption: 'Cadre chaleureux et serein',
  },
  {
    src: studio2Img,
    alt: 'Coin écoute confidentielle et thérapie de couple à Lille',
    caption: 'Espace d’échange et d’écoute',
  },
];

const PricingAndCabinet = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % studioPhotos.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <section id="cabinet" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 bg-cream-50 relative overflow-hidden">
      {/* Organic edge accents */}
      <RightPeachWave className="hidden lg:block absolute right-0 top-[44%] w-36 xl:w-44 opacity-85" />
      <LeftSagePebble className="hidden lg:block absolute left-0 bottom-12 w-32 xl:w-40 opacity-80" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-16 sm:space-y-20">
        {/* Organic Olive Banner matching the design mockup */}
        <Reveal className="relative">
          {/* Soft peach organic glow peeking on the left */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -bottom-6 w-40 h-40 rounded-full bg-peach-200/55 blur-xl"
          />

          {/* Subtle botanical line-art branch on the left edge */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 180"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="hidden md:block pointer-events-none absolute -left-8 -top-8 w-24 h-36 text-olive-700/70 z-20 origin-bottom-left animate-sway-slow"
          >
            <path
              d="M22 170C36 125 46 80 56 16"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M46 72C26 60 14 44 12 24C28 30 40 46 46 72Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinejoin="round"
              fill="#F7DEC7"
              fillOpacity="0.45"
            />
            <path
              d="M49 54C68 42 84 30 92 14C74 18 58 32 49 54Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinejoin="round"
              fill="#F7DEC7"
              fillOpacity="0.45"
            />
            <path
              d="M38 112C18 102 6 88 4 70C20 76 32 90 38 112Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinejoin="round"
              fill="#F7DEC7"
              fillOpacity="0.4"
            />
            <path
              d="M41 96C62 86 78 72 86 56C68 60 52 74 41 96Z"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinejoin="round"
              fill="#F7DEC7"
              fillOpacity="0.4"
            />
          </svg>

          <div className="relative z-10 bg-olive-600 text-cream-50 px-7 py-10 sm:px-12 sm:py-12 lg:px-16 lg:py-14 rounded-[2.25rem] sm:rounded-tl-[5.5rem] sm:rounded-tr-[3.5rem] sm:rounded-br-[5.5rem] sm:rounded-bl-[3rem] shadow-[0_20px_44px_-20px_rgba(44,51,35,0.38)]">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-10 items-center">
              {/* Left title */}
              <div className="md:col-span-5 text-center md:text-right md:pr-2">
                <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] text-cream-50 font-normal leading-[1.2]">
                  Un cadre respectueux
                  <br />
                  de vos limites
                </h2>
              </div>

              {/* Right phrase + cream pill CTA */}
              <div className="md:col-span-7 md:border-l md:border-cream-50/35 md:pl-10 space-y-5 text-center md:text-left">
                <p className="text-cream-50/92 text-sm sm:text-[15.5px] leading-relaxed">
                  Je vous accueille dans un espace d&#8217;écoute bienveillant, où chacun peut
                  déposer librement ses questionnements et avancer à son rythme, selon ses besoins
                  et ses attentes.
                </p>

                <div>
                  <a
                    href={RESALIB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 bg-cream-50 hover:bg-peach-100 text-olive-900 px-6 py-2.5 rounded-full text-sm font-medium shadow-[0_6px_18px_-6px_rgba(0,0,0,0.2)] transition-all duration-300"
                  >
                    <span>Prendre rendez-vous</span>
                    <ArrowRight
                      size={15}
                      strokeWidth={2}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Studio Showcase: Foto dello studio + Dettagli */}
        <Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#F6E1CD]/80 p-6 sm:p-10 md:p-12 rounded-[2rem] sm:rounded-[2.5rem] border border-peach-200/70 shadow-[0_18px_42px_-24px_rgba(44,51,35,0.14)]">
          {/* Riquadro Foto a scorrimento automatico */}
          <div className="lg:col-span-7">
            <div
              className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-[0_18px_38px_-16px_rgba(44,51,35,0.25)] border-4 border-cream-50 select-none"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
            >
              {studioPhotos.map((photo, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 ease-in-out pointer-events-none ${
                    index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center"
                  />
                  {/* Gradiente inferiore decorativo */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-olive-900/60 via-olive-900/20 to-transparent" />
                </div>
              ))}

              {/* Didascalia e indicatore discreto del cambio foto */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between text-xs text-cream-50">
                <span className="font-medium bg-olive-900/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-cream-50/20">
                  {studioPhotos[currentSlide].caption}
                </span>

                {/* Barretta di progressione visiva cliccabile */}
                <div className="flex items-center gap-1.5 bg-olive-900/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-cream-50/20">
                  {studioPhotos.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setCurrentSlide(i)}
                      aria-current={i === currentSlide ? 'true' : undefined}
                      className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                        i === currentSlide ? 'w-5 bg-peach-200' : 'w-1.5 bg-cream-50/50 hover:bg-cream-50/80'
                      }`}
                      aria-label={`Voir photo ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Dettagli & Posizione dello studio */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-olive-700">
                Adresse &amp; Accès
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-normal text-olive-900 mt-1">
                Venir au Cabinet
              </h3>
            </div>

            <p className="text-olive-900/80 text-sm sm:text-base leading-relaxed">
              Idéalement situé au 55 rue Jeanne d&#8217;Arc, le cabinet offre un cadre calme et
              discret où vous serez accueilli(e) en toute sérénité.
            </p>

            <div className="space-y-3.5 pt-2 text-sm text-olive-900">
              <div className="flex items-start gap-3.5 p-3.5 bg-cream-50/90 rounded-xl border border-olive-line/80">
                <MapPin className="text-olive-600 shrink-0 mt-0.5" size={20} />
                <div>
                  <strong className="font-semibold text-olive-900 block">Adresse :</strong>
                  <span className="text-olive-muted">55 rue Jeanne d&#8217;Arc, 59000 Lille</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 bg-cream-50/90 rounded-xl border border-olive-line/80">
                <Train className="text-olive-600 shrink-0 mt-0.5" size={20} />
                <div>
                  <strong className="font-semibold text-olive-900 block">
                    Transports en commun :
                  </strong>
                  <span className="text-olive-muted">Métro République – Beaux-Arts (Ligne 1)</span>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-3.5 bg-cream-50/90 rounded-xl border border-olive-line/80">
                <Clock className="text-olive-600 shrink-0 mt-0.5" size={20} />
                <div>
                  <strong className="font-semibold text-olive-900 block">Disponibilités :</strong>
                  <span className="text-olive-muted">Sur rendez-vous du lundi au samedi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        </Reveal>

        {/* Tarifs & Modalités */}
        <Reveal>
        <div id="tarifs" className="pt-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-olive-700 bg-sage-100/90 px-3.5 py-1.5 rounded-full inline-block">
                Tarifs clairs &amp; transparents
              </span>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl text-olive-900 font-normal leading-tight">
                Consultations &amp; Réservation
              </h3>
              <p className="text-olive-900/80 text-sm sm:text-base leading-relaxed">
                Les consultations se déroulent au cabinet à Lille ou en visioconférence sécurisée
                selon votre préférence. La réservation s&#8217;effectue en quelques clics via
                Resalib.
              </p>

              <div className="flex items-center gap-3 p-4 bg-sage-100/70 rounded-2xl border border-olive-line text-xs sm:text-sm text-olive-900/85">
                <Video className="text-olive-700 shrink-0" size={20} />
                <span>
                  <strong>Téléconsultation disponible :</strong> Idéal si vous habitez loin ou
                  préférez échanger depuis votre domicile.
                </span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {/* Card 1 */}
              <div className="p-6 bg-white/80 rounded-2xl border border-olive-line shadow-[0_8px_24px_-14px_rgba(44,51,35,0.1)] flex justify-between items-center hover:border-olive-600/40 transition-colors">
                <div>
                  <span className="text-xs uppercase font-semibold tracking-wider text-olive-700">
                    Individuel
                  </span>
                  <p className="font-display font-medium text-olive-900 text-base sm:text-lg mt-0.5">
                    Séance individuelle
                  </p>
                  <p className="text-xs sm:text-sm text-olive-muted mt-0.5">
                    Au cabinet à Lille ou à distance en téléconsultation
                  </p>
                </div>
                <div className="text-right ml-4 shrink-0">
                  <span className="font-display font-medium text-olive-700 text-2xl sm:text-3xl">
                    60 €
                  </span>
                  <span className="block text-[11px] text-olive-muted">par séance</span>
                </div>
              </div>

              {/* Card 2 */}
              <div className="p-6 bg-white/80 rounded-2xl border border-olive-line shadow-[0_8px_24px_-14px_rgba(44,51,35,0.1)] flex justify-between items-center hover:border-olive-600/40 transition-colors">
                <div>
                  <span className="text-xs uppercase font-semibold tracking-wider text-olive-700">
                    En duo / Couple
                  </span>
                  <p className="font-display font-medium text-olive-900 text-base sm:text-lg mt-0.5">
                    Séance en duo
                  </p>
                  <p className="text-xs sm:text-sm text-olive-muted mt-0.5">
                    Accompagnement de l&#8217;intimité et de la dynamique relationnelle
                  </p>
                </div>
                <div className="text-right ml-4 shrink-0">
                  <span className="font-display font-medium text-olive-700 text-2xl sm:text-3xl">
                    85 €
                  </span>
                  <span className="block text-[11px] text-olive-muted">par séance</span>
                </div>
              </div>

              {/* CTA Resalib */}
              <div className="pt-2">
                <a
                  href={RESALIB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-olive-600 hover:bg-olive-700 text-cream-50 py-4 px-6 rounded-full font-medium shadow-[0_8px_22px_-8px_rgba(163,85,46,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(163,85,46,0.55)] transition-all duration-300 flex items-center justify-center gap-2 text-base"
                >
                  <Calendar size={18} />
                  <span>Prendre rendez-vous en ligne sur Resalib</span>
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
};

export default PricingAndCabinet;
