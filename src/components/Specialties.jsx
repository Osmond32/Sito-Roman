import React from 'react';
import coupleImg from '../assets/domaine-couple.jpg';
import adolescentsImg from '../assets/domaine-adolescents.jpg';
import sexualiteImg from '../assets/domaine-sexualite.jpg';
import { LeftPeachPebble, RightSageCluster } from './OrganicDecor';
import Reveal from './Reveal';

const domains = [
  {
    title: 'Couple',
    description:
      'Retrouver dialogue, complicité et équilibre dans votre vie intime et relationnelle à deux.',
    image: coupleImg,
    alt: 'Accompagnement de couple en sexothérapie',
  },
  {
    title: 'Adolescents',
    description:
      'Un espace d\u2019écoute bienveillant et confidentiel pour aborder les questions sur le corps et l\u2019intimité.',
    image: adolescentsImg,
    alt: 'Accompagnement des adolescents',
  },
  {
    title: 'Individuel',
    description:
      'Baisse de désir, blocages ou difficultés sexuelles : comprendre et avancer à votre rythme.',
    image: sexualiteImg,
    alt: 'Consultations en sexothérapie',
  },
];

const Specialties = () => {
  return (
    <section
      id="specialites"
      className="relative overflow-hidden bg-cream-50 py-16 sm:py-20 lg:py-24 px-6"
    >
      {/* Organic colored edge shapes matching the mockup */}
      <LeftPeachPebble className="hidden sm:block absolute left-0 top-8 w-24 md:w-32 lg:w-40" />
      <RightSageCluster className="hidden md:block absolute right-0 -top-6 w-36 lg:w-48 opacity-85" />

      <div className="relative max-w-7xl mx-auto space-y-12">
        {/* Heading flanked by delicate horizontal lines */}
        <Reveal className="flex items-center justify-center gap-5 sm:gap-8">
          <span
            aria-hidden="true"
            className="hidden sm:block h-px flex-1 max-w-[220px] bg-peach-200/90"
          />
          <h2 className="font-display text-3xl sm:text-4xl text-olive-900 font-normal text-center tracking-tight">
            Mes domaines d&#8217;intervention
          </h2>
          <span
            aria-hidden="true"
            className="hidden sm:block h-px flex-1 max-w-[220px] bg-peach-200/90"
          />
        </Reveal>

        {/* 3 photo + short explanation cards */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-7">
          {domains.map((domain, idx) => (
            <Reveal key={domain.title} delay={idx * 120} className="h-full">
              <article className="h-full group flex flex-col overflow-hidden rounded-[1.5rem] bg-[#F7E2CE]/90 border border-peach-200/70 shadow-[0_10px_28px_-14px_rgba(44,51,35,0.14)] hover:shadow-[0_18px_36px_-14px_rgba(44,51,35,0.2)] hover:-translate-y-1 transition-all duration-300">
                <div className="aspect-[16/11] w-full overflow-hidden bg-cream-100">
                  <img
                    src={domain.image}
                    alt={domain.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <div className="px-5 py-5 text-center flex-1 flex flex-col justify-start">
                  <h3 className="font-display text-xl text-olive-900 font-normal">
                    {domain.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-olive-900/75 leading-relaxed">
                    {domain.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specialties;
