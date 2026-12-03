import { ArrowRight } from 'lucide-react';
import heroImg from '../assets/hero.jpg';

const RESALIB_URL =
  'https://www.resalib.fr/praticien/138450-romane-de-fresnoye-sexotherapeute-lille';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-cream-50">
      {/* Full-bleed hero illustration aligned to the right */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src={heroImg}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="w-full h-full object-cover object-right"
        />
        {/* Soft readability veil on smaller viewports where text overlaps illustration */}
        <div className="absolute inset-0 bg-gradient-to-r from-cream-50/92 via-cream-50/75 to-cream-50/25 md:from-transparent md:via-transparent md:to-transparent" />
      </div>

      {/* Hero content */}
      <div className="relative max-w-7xl mx-auto px-6 py-20 sm:py-24 lg:py-28 min-h-[460px] lg:min-h-[540px] flex items-center">
        <div className="max-w-xl space-y-6">
          <h1 className="animate-fade-up font-display text-4xl sm:text-5xl lg:text-[3.6rem] text-olive-900 font-normal leading-[1.12] tracking-[-0.02em]">
            La sexualité peut parfois soulever des questions, 
            <br />
             des doutes ou des difficultés que l'on ne sait pas toujours comment exprimer.
          </h1>

          <p className="animate-fade-up animation-delay-100 text-base sm:text-lg lg:text-[1.2rem] text-olive-900/85 font-normal leading-relaxed max-w-md">
            La sexothérapie permet d’aborder ces difficultés dans un cadre d’écoute, 
            <br />
            de dialogue et de respect, sans jugement ni idées préconçues.
          </p>

          <div className="pt-2 animate-fade-up animation-delay-200">
            <a
              href={RESALIB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-olive-600 hover:bg-olive-700 hover:-translate-y-0.5 active:translate-y-0 text-cream-50 px-7 py-3.5 rounded-full text-sm sm:text-[15px] font-medium shadow-[0_8px_22px_-8px_rgba(163,85,46,0.5)] hover:shadow-[0_12px_26px_-8px_rgba(163,85,46,0.6)] transition-all duration-300"
            >
              <span>Prendre rendez-vous</span>
              <ArrowRight
                size={16}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
