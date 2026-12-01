import { Compass, HeartHandshake, MessageCircleHeart } from 'lucide-react';
import Reveal from './Reveal';

const values = [
  {
    icon: HeartHandshake,
    line1: 'Comprendre',
    line2: 'et accompagner',
  },
  {
    icon: Compass,
    line1: 'Explorer',
    line2: 'et remédier',
  },
  {
    icon: MessageCircleHeart,
    line1: 'Écouter',
    line2: 'et partager',
  },
];

const ValuesStrip = () => {
  return (
    <section
      aria-label="Mes valeurs d'accompagnement"
      className="bg-cream-50 py-10 sm:py-14 px-6"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-0 items-center">
          {values.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.line1}
                delay={idx * 120}
                className="relative flex flex-col items-center text-center px-6 py-2 group"
              >
                {/* Vertical hairline divider on tablet/desktop */}
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 h-16 w-px bg-peach-200/80"
                  />
                )}

                {/* Soft circular peach medallion with olive line-art icon */}
                <div className="w-15 h-15 sm:w-16 sm:h-16 rounded-full bg-peach-100/95 flex items-center justify-center text-olive-700 mb-3.5 transition-transform duration-300 group-hover:scale-105">
                  <Icon size={26} strokeWidth={1.55} />
                </div>

                {/* Two-line serif caption */}
                <p className="font-display text-[17px] sm:text-[19px] text-olive-900 font-normal leading-snug">
                  <span className="block">{item.line1}</span>
                  <span className="block">{item.line2}</span>
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ValuesStrip;
