import { ArrowRight, MapPin, Award } from 'lucide-react';
import profileImg from '../assets/profilo.jpeg';
import { RightSageCluster } from './OrganicDecor';
import Reveal from './Reveal';

const Profile = () => {
  return (
    <section
      id="profil"
      className="relative overflow-hidden bg-cream-50 py-16 sm:py-20 lg:py-24 px-6"
    >
      {/* Organic layered sage shapes peeking from the right edge */}
      <RightSageCluster className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-44 lg:w-56 xl:w-64 opacity-90" />

      <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left: Profile portrait with soft organic framing */}
        <Reveal className="md:col-span-5 flex justify-center md:justify-start">
          <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
            {/* Soft peach & sage organic accents behind the portrait */}
            <div
              aria-hidden="true"
              className="absolute -top-4 -left-4 w-36 h-36 rounded-full bg-peach-200/55 pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 w-44 h-44 rounded-full bg-sage-200/60 pointer-events-none"
            />

            <div className="relative aspect-[4/5] overflow-hidden rounded-tl-[3rem] rounded-tr-[1.75rem] rounded-br-[3rem] rounded-bl-[1.75rem] bg-cream-100 shadow-[0_18px_40px_-16px_rgba(44,51,35,0.18)] ring-4 ring-cream-50">
              <img
                src={profileImg}
                alt="Romane de Fresnoye – Sexothérapeute certifiée à Lille"
                loading="lazy"
                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out hover:scale-[1.03]"
              />
            </div>
          </div>
        </Reveal>

        {/* Right: Brief presentation */}
        <Reveal delay={140} className="md:col-span-7 space-y-5 text-center md:text-left">
          

          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] text-olive-900 font-normal leading-[1.15]">
              Salut, moi c'est Romane.
            </h2>
            
          </div>

          <div className="space-y-3.5 text-[15px] sm:text-base text-olive-900/80 leading-relaxed max-w-xl mx-auto md:mx-0">
            <p>
              
              J'accompagne les adultes en individuel, les couples ainsi que les adolescents
              sur des thématiques qui couvrent la sexualité, l'intimité, la confiance en soi
              et l'équilibre relationnel.
            </p>
        
            <p>
              Mon envie est avant tout de vous écouter, de comprendre ensemble ce que vous vivez
              et de vous aider à avancer à votre rythme vers une vie intime plus sereine.
            </p>
          </div>

          {/* Subtle factual badges */}
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
            <span className="inline-flex items-center gap-2 rounded-full bg-sage-100/80 px-4 py-1.5 text-xs sm:text-[13px] font-medium text-olive-900">
              <Award size={14} className="text-olive-700 shrink-0" />
              Certifiée Institut CERFPA
            </span>
            <span className="inline-flex items-center gap-2 rounded-full bg-peach-100/90 px-4 py-1.5 text-xs sm:text-[13px] font-medium text-olive-900">
              <MapPin size={14} className="text-olive-700 shrink-0" />
              Cabinet à Lille &amp; Téléconsultation
            </span>
          </div>

          {/* Outline pill CTA matching the design mockup */}
          <div className="pt-3">
            <a
              href="#approche"
              className="group inline-flex items-center gap-2.5 rounded-full border border-olive-700/65 px-6 py-2.5 text-sm font-medium text-olive-900 hover:bg-olive-600 hover:border-olive-600 hover:text-cream-50 transition-all duration-300"
            >
              <span>Découvrir mon approche</span>
              <ArrowRight
                size={15}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Profile;
