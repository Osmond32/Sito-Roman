import React from 'react';
import { HeartHandshake, Award, ShieldCheck, ArrowRight } from 'lucide-react';
import Reveal from './Reveal';

const pillars = [
  {
    icon: HeartHandshake,
    title: 'Écoute active',
    text: 'Un échange centré sur votre vécu, vos ressentis et vos besoins, dans le respect de votre rythme.',
  },
  {
    icon: Award,
    title: 'Praticienne certifiée',
    text: 'Formation reconnue par l\u2019Institut CERFPA. Un cadre éthique et un accompagnement rigoureux.',
  },
  {
    icon: ShieldCheck,
    title: 'Secret professionnel',
    text: 'Confidentialité absolue dans un espace conçu pour vous libérer de tout tabou, sans jugement.',
  },
];

const Approach = () => {
  return (
    <section id="approche" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-cream-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Soft rounded framing box to break page monotony */}
        <Reveal>
        <div className="rounded-[2rem] sm:rounded-[2.5rem] bg-[#F6E1CD]/85 border border-peach-200/70 px-6 py-10 sm:px-10 sm:py-14 lg:px-14 lg:py-16 shadow-[0_18px_42px_-24px_rgba(44,51,35,0.14)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Mon Approche text — occupies 7 cols */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-olive-600">
                Mon approche
              </span>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-olive-900 font-normal tracking-tight leading-[1.2]">
                La sexualité ne se résume pas{' '}
                <span className="text-olive-600">au corps</span> ou aux rapports sexuels.
              </h2>
              <div className="w-12 h-1 bg-olive-600/80 rounded-full" />

              <div className="space-y-4 text-olive-900/80 font-normal leading-relaxed text-sm sm:text-base">
                <p>
                  Elle peut être influencée par les émotions, l&#8217;histoire personnelle, les
                  relations, les expériences vécues et la façon dont on se perçoit.
                </p>
                <p>
                  Mon approche intégrative vise à prendre en compte les différentes dimensions de votre
                  vécu afin de mieux comprendre vos difficultés, vos besoins et vos attentes.
                </p>
                <p>
                  Chaque personne est différente. L&#8217;accompagnement se construit à partir de votre
                  situation, de ce que vous souhaitez aborder et de votre rythme.
                </p>
              </div>

              {/* Reassuring callout */}
              <div className="p-4 sm:p-5 rounded-2xl bg-cream-50/90 border border-olive-line/90 shadow-[0_4px_16px_-8px_rgba(44,51,35,0.08)]">
                <p className="text-sm sm:text-base text-olive-900 font-medium italic">
                  « Vous n&#8217;avez pas besoin d&#8217;avoir toutes les réponses avant de consulter.
                  Vous pouvez venir simplement, avec vos questions. »
                </p>
              </div>

              <div>
                <a
                  href="#specialites"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-olive-700 hover:text-olive-900 transition-colors group pt-2"
                >
                  Voir les accompagnements
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>

            {/* Right: Pillars — occupies 5 cols with subtle divider on desktop */}
            <div className="lg:col-span-5 flex flex-col gap-4 lg:border-l lg:border-peach-200/90 lg:pl-10">
              {pillars.map((p, idx) => (
                <Reveal key={p.title} delay={120 + idx * 110}>
                  <div className="group flex gap-4 p-5 sm:p-6 bg-cream-50/90 rounded-2xl border border-olive-line/80 shadow-[0_6px_20px_-10px_rgba(44,51,35,0.08)] hover:shadow-[0_14px_28px_-12px_rgba(44,51,35,0.14)] hover:border-olive-600/35 hover:-translate-y-0.5 transition-all duration-300">
                    <div className="w-11 h-11 rounded-full bg-sage-100/90 group-hover:bg-sage-200/80 flex items-center justify-center text-olive-700 shrink-0 transition-colors">
                      <p.icon size={21} strokeWidth={1.65} />
                    </div>
                    <div>
                      <h3 className="font-display font-medium text-olive-900 text-base sm:text-lg mb-1">
                        {p.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-olive-muted leading-relaxed">
                        {p.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Approach;
