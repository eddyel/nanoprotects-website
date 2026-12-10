import { useLocation } from 'wouter';
import { useLanguage } from '@/contexts/LanguageContext';
import { normalise } from '@/lib/langues';

/**
 * Rappel chiffre des deux chantiers, avec lien vers la section de l'accueil.
 *
 * Mesure du 10 decembre 2026 : la section "Deux chantiers, en chiffres" etait
 * 6e sur 8 et n'avait aucun identifiant d'ancrage. Aucune autre page n'y
 * renvoyait, et personne ne la trouvait.
 *
 * Une ligne et non un encadre : treize pages portant le meme bloc visuel
 * deviendraient du remplissage. La phrase porte le fait meme si personne ne
 * clique, ce qui est l'essentiel.
 *
 * Pages exclues :
 *   /              la section y est deja
 *   /contact       le visiteur est en train de convertir, rien ne doit le detourner
 *   /confirmation  et /merci, qui ne sont pas des pages de lecture
 *   /404
 *   /en/*          la section n'existe que sur l'accueil francais : y renvoyer
 *                  ferait sortir de l'anglais un visiteur anglophone, ce que
 *                  l'ensemble du travail de ce jour visait justement a eviter.
 *
 * Le lien est une navigation complete et non un Link de wouter : le site n'a
 * aucune gestion d'ancre, et seul le navigateur sait positionner /#chantiers.
 */
const EXCLUES = ['/', '/contact', '/confirmation', '/merci', '/404'];

const TEXTES = {
  phrase:
    'Nous avons traité 5 500 m² en cinq matériaux en deux mois, dans un établissement resté ouvert.',
  phraseExpertises:
    'Cinq de ces matériaux ont été traités sur un même chantier : 5 500 m² en deux mois, dans un établissement resté ouvert.',
  lien: 'Les deux chantiers en chiffres',
};

export default function RappelChantiers() {
  const [location] = useLocation();
  const { language } = useLanguage();
  const chemin = normalise(location);

  if (language !== 'fr') return null;
  if (EXCLUES.includes(chemin)) return null;
  if (chemin.startsWith('/en')) return null;

  const surExpertises = chemin === '/materiaux-expertises';

  return (
    <aside className="np-rappel">
      <p>
        {surExpertises ? TEXTES.phraseExpertises : TEXTES.phrase}{' '}
        <a href="/#chantiers">{TEXTES.lien}</a>
      </p>
    </aside>
  );
}
