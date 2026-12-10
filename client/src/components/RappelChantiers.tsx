import { useLocation } from 'wouter';
import { Link } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { normalise } from '@/lib/langues';

/**
 * Rappel des deux chantiers de reference, en bas des pages de lecture.
 *
 * Premiere version du 10 decembre 2026 : une ligne de texte gris au bas de la
 * page. Jugee "bien trop timide, pratiquement invisible" a l'usage, et elle
 * renvoyait vers /#chantiers, c'est-a-dire en haut de la page d'accueil, le
 * visiteur devant ensuite faire defiler pour trouver l'information. Deux
 * defauts corriges ici : le bloc se voit, et le lien mene a une page dediee
 * qui s'ouvre directement sur le contenu attendu.
 *
 * Pages exclues :
 *   /                        la section figure deja sur l'accueil
 *   /chantiers-en-chiffres   et sa version anglaise : on y est
 *   /contact                 le visiteur convertit, rien ne doit le detourner
 *   /confirmation, /merci, /404
 */
const EXCLUES = [
  '/',
  '/contact',
  '/confirmation',
  '/merci',
  '/404',
  '/chantiers-en-chiffres',
  '/en/contact',
  '/en/projects-in-figures',
];

const T = {
  fr: {
    chiffre: '5 500 m²',
    tete: 'en cinq matériaux, en deux mois',
    corps: 'dans un établissement resté ouvert. Et 4 300 m² de textile traités en 21 jours dans un palace en exploitation.',
    lien: 'Les deux chantiers en chiffres',
    href: '/chantiers-en-chiffres',
  },
  en: {
    chiffre: '5,500 m²',
    tete: 'across five materials, in two months',
    corps: 'in an establishment that stayed open. And 4,300 m² of textiles treated in 21 days in a working palace hotel.',
    lien: 'Both projects, in figures',
    href: '/en/projects-in-figures',
  },
};

export default function RappelChantiers() {
  const [location] = useLocation();
  const { language } = useLanguage();
  const chemin = normalise(location);

  if (EXCLUES.includes(chemin)) return null;
  // L'arabe et l'espagnol n'ont pas d'adresse propre : les y envoyer afficherait
  // la page francaise. On s'abstient plutot que de casser leur langue.
  if (language !== 'fr' && language !== 'en') return null;

  const t = language === 'en' ? T.en : T.fr;

  return (
    <aside className="np-rappel">
      <div className="np-rappel-boite">
        <p className="np-rappel-chiffre">{t.chiffre}</p>
        <p className="np-rappel-texte">
          <strong>{t.tete}</strong>, {t.corps}
        </p>
        <Link href={t.href} className="np-rappel-lien">
          {t.lien}
        </Link>
      </div>
    </aside>
  );
}
