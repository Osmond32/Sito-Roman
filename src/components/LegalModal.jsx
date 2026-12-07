import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const RESALIB_URL =
  'https://www.resalib.fr/praticien/138450-romane-de-fresnoye-sexotherapeute-lille';
const CONTACT_EMAIL = 'sexotherapeute@romanedefresnoye.fr';

const LegalModal = ({ type, onClose }) => {
  useEffect(() => {
    if (!type) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [type, onClose]);

  if (!type) return null;

  const isMentions = type === 'mentions';
  const title = isMentions ? 'Mentions légales' : 'Politique de confidentialité';

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 bg-olive-900/55 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[85vh] flex flex-col rounded-[1.75rem] bg-cream-50 border border-peach-200/80 shadow-[0_24px_60px_-16px_rgba(59,40,30,0.35)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-5 sm:px-8 border-b border-olive-line bg-[#F6E1CD]/60">
          <h2
            id="legal-modal-title"
            className="font-display text-2xl sm:text-[1.65rem] text-olive-900 font-normal"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fenêtre"
            className="w-9 h-9 rounded-full bg-cream-50 hover:bg-sage-100 text-olive-900 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-7 space-y-6 text-sm text-olive-900/85 leading-relaxed">
          {isMentions ? (
            <>
              <section className="space-y-1.5">
                <h3 className="font-display text-lg text-olive-900 font-medium">
                  1. Éditrice du site
                </h3>
                <p>
                  <strong>Romane de Fresnoye</strong> — Sexothérapeute certifiée (Institut CERFPA)
                  <br />
                  Directrice de la publication : Romane de Fresnoye
                  <br />
                  Statut juridique : Entrepreneur individuel (EI)
                  <br />
                  SIRET : <strong>109 545 962 00010</strong> — Code NAF / APE : 9609Z (Autres
                  services personnels n.c.a.)
                  <br />
                  Adresse professionnelle : 55 rue Jeanne d&#8217;Arc, 59000 Lille, France
                  <br />
                  Email :{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-olive-700 underline underline-offset-4 hover:text-olive-900"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <br />
                  Contact &amp; rendez-vous : via la{' '}
                  <a
                    href={RESALIB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-olive-700 underline underline-offset-4 hover:text-olive-900"
                  >
                    messagerie sécurisée Resalib
                  </a>
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-display text-lg text-olive-900 font-medium">
                  2. Hébergement
                </h3>
                <p>
                  Ce site est hébergé par <strong>GitHub, Inc.</strong> (GitHub Pages), 88 Colin P
                  Kelly Jr St, San Francisco, CA 94107, États-Unis.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-display text-lg text-olive-900 font-medium">
                  3. Nature de l&#8217;accompagnement
                </h3>
                <p>
                  La sexothérapie est un accompagnement relationnel et émotionnel non médical. Les
                  séances proposées ne constituent pas un acte médical, ne se substituent en aucun
                  cas à une consultation chez un médecin, un gynécologue, un urologue ou un
                  psychiatre, et ne sauraient interrompre un traitement médical en cours.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-display text-lg text-olive-900 font-medium">
                  4. Médiation de la consommation
                </h3>
                <p>
                  Conformément aux articles L.616-1 et R.616-1 du Code de la consommation, tout
                  client consommateur a le droit de recourir gratuitement à un médiateur de la
                  consommation en vue de la résolution amiable d&#8217;un litige éventuel. Les
                  coordonnées de l&#8217;organisme de médiation compétent sont communiquées sur
                  simple demande ou sur la fiche professionnelle Resalib.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-display text-lg text-olive-900 font-medium">
                  5. Propriété intellectuelle
                </h3>
                <p>
                  L&#8217;ensemble des contenus présents sur ce site (textes, photographies,
                  illustrations et identité visuelle) est la propriété exclusive de Romane de
                  Fresnoye ou fait l&#8217;objet d&#8217;une autorisation d&#8217;utilisation. Toute
                  reproduction ou représentation sans accord préalable est interdite.
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-1.5">
                <h3 className="font-display text-lg text-olive-900 font-medium">
                  1. Collecte des données personnelles
                </h3>
                <p>
                  Ce site vitrine est conçu dans le respect strict de votre vie privée et du
                  Règlement Général sur la Protection des Données (RGPD). Aucun formulaire de
                  collecte de données personnelles n&#8217;est hébergé directement sur ce site.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-display text-lg text-olive-900 font-medium">
                  2. Cookies et traceurs
                </h3>
                <p>
                  Ce site n&#8217;utilise aucun cookie publicitaire, aucun outil de suivi marketing
                  et aucun traceur d&#8217;audience tiers. Aucune donnée de navigation n&#8217;est
                  vendue ou partagée à des fins commerciales.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-display text-lg text-olive-900 font-medium">
                  3. Prise de rendez-vous via Resalib
                </h3>
                <p>
                  La réservation des séances et les échanges par messagerie s&#8217;effectuent via
                  la plateforme spécialisée{' '}
                  <a
                    href={RESALIB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-olive-700 underline underline-offset-4 hover:text-olive-900"
                  >
                    Resalib
                  </a>
                  , qui applique sa propre politique de protection des données conforme au RGPD.
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="font-display text-lg text-olive-900 font-medium">
                  4. Vos droits
                </h3>
                <p>
                  Conformément à la réglementation en vigueur, vous disposez d&#8217;un droit
                  d&#8217;accès, de rectification, d&#8217;effacement et d&#8217;opposition
                  concernant les données vous concernant. Vous pouvez exercer ces droits en
                  contactant Romane de Fresnoye par email à{' '}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-olive-700 underline underline-offset-4 hover:text-olive-900"
                  >
                    {CONTACT_EMAIL}
                  </a>{' '}
                  ou via sa fiche Resalib, ou introduire une réclamation auprès de la{' '}
                  <a
                    href="https://www.cnil.fr/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-olive-700 underline underline-offset-4 hover:text-olive-900"
                  >
                    CNIL
                  </a>
                  .
                </p>
              </section>
            </>
          )}
        </div>

        {/* Footer action */}
        <div className="px-6 py-4 sm:px-8 border-t border-olive-line bg-cream-50 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="bg-olive-600 hover:bg-olive-700 text-cream-50 text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
};

export default LegalModal;
