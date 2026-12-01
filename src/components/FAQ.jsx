import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { RightBotanicalSprig, RightPeachWave } from './OrganicDecor';
import Reveal from './Reveal';

const faqs = [
  {
    question: 'Comment se déroule la première séance ?',
    answer:
      "La première séance est avant tout un espace de rencontre et d'écoute bienveillante. Nous faisons le point sur votre situation, vos questionnements ou vos difficultés actuelles. Il n'y a aucun examen médical ni jugement : vous partagez uniquement ce avec quoi vous êtes à l'aise.",
  },
  {
    question: 'Puis-je consulter seul-e si je suis en couple ?',
    answer:
      'Oui, il est possible de consulter individuellement pour aborder des difficultés qui concernent votre sexualité ou votre relation. La présence d’un partenaire n’est pas nécessaire pour commencer.',
  },
  {
    question: 'Dois-je savoir précisément ce qui ne va pas avant de consulter ?',
    answer:
      'Non, vous pouvez venir avec vos questions, un inconfort ou le sentiment que quelque chose a changé, sans nécessairement savoir l’expliquer.',
  },
  {
    question: 'La sexothérapie peut-elle aider en cas de douleurs sexuelles ?',
    answer:
      'La sexothérapie peut permettre d’aborder le vécu émotionnel et relationnel associé aux douleurs. Un avis médical est également important pour rechercher leurs causes et envisager une prise en charge adaptée.',
  },
  {
    question: 'Combien de séances sont généralement nécessaires ?',
    answer:
      'La sexothérapie est une thérapie brève. Le nombre de rendez-vous varie selon vos besoins et votre rythme, généralement de quelques séances à quelques mois avec des consultations espacées de 2 à 4 semaines.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section id="faq" className="relative overflow-hidden py-16 sm:py-20 lg:py-24 px-6 bg-cream-50">
      {/* Organic peach & botanical corner accents */}
      <RightPeachWave className="hidden md:block absolute right-0 bottom-4 w-32 lg:w-44 opacity-80" />
      <RightBotanicalSprig className="hidden lg:block absolute right-4 bottom-0 w-28 xl:w-36" />

      <div className="relative z-10 max-w-4xl mx-auto space-y-12">
        <Reveal className="text-center space-y-4">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-olive-700 bg-sage-100/90 px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5">
            <HelpCircle size={14} />
            <span>Questions Fréquentes</span>
          </span>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-olive-900 font-normal tracking-tight">
            Tout ce qu’il faut savoir
          </h2>
          <p className="text-sm sm:text-base text-olive-muted leading-relaxed max-w-2xl mx-auto">
            Des réponses claires pour aborder votre première consultation en toute sérénité.
          </p>
        </Reveal>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={faq.question} delay={index * 70}>
                <div
                  className={`bg-white/80 rounded-2xl border overflow-hidden transition-all duration-300 shadow-[0_8px_24px_-16px_rgba(44,51,35,0.1)] ${
                    isOpen ? 'border-olive-600/40' : 'border-olive-line hover:border-peach-200'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display font-medium text-olive-900 text-base sm:text-lg">
                      {faq.question}
                    </span>
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isOpen
                          ? 'bg-olive-600 text-cream-50 rotate-180'
                          : 'bg-peach-100/90 text-olive-700'
                      }`}
                    >
                      <ChevronDown size={18} />
                    </div>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-olive-900/80 text-sm sm:text-base leading-relaxed border-t border-olive-line/60 pt-4">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
