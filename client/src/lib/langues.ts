import { useLocation } from 'wouter';
import type { Language } from './translations';

/**
 * Correspondance entre les adresses francaises et leurs equivalents anglais.
 *
 * Constat du 10 decembre 2026 : jusqu'a cette date, la langue du site etait
 * choisie par le navigateur, conservee dans localStorage, et l'adresse ne
 * changeait jamais. Consequence, ?lang=en renvoyait le titre francais et le
 * canonical francais : les pages anglaises n'existaient pour aucun moteur de
 * recherche, et aucun lien vers une page anglaise n'etait partageable.
 *
 * Seules figurent ici les pages dont la totalite du contenu est traduite.
 * Les pages Marbre, Pierre de Taza, Carreaux Beldi, Classement Hotelier et
 * Temps et Cycles sont ecrites directement en francais dans leur composant :
 * leur donner une adresse en /en/ publierait du francais sous une adresse
 * anglaise, ce que Google traite comme du contenu trompeur.
 *
 * Les libelles anglais sont choisis pour la recherche, pas traduits mot a mot :
 * un directeur d'hotel cherche "bejmat cleaning marrakech", pas "nettoyage".
 */
export const EN_VERS_FR: Record<string, string> = {
  '/en/about': '/a-propos',
  '/en/why-choose-us': '/pourquoi-nous-choisir',
  '/en/our-method': '/notre-methode',
  '/en/materials-expertise': '/materiaux-expertises',
  '/en/bejmat-cleaning-marrakech': '/nettoyage-bejmat-marrakech',
  '/en/showroom': '/showroom',
  '/en/projects-in-figures': '/chantiers-en-chiffres',
  '/en/contact': '/contact',
};

export const FR_VERS_EN: Record<string, string> = Object.fromEntries(
  Object.entries(EN_VERS_FR).map(([en, fr]) => [fr, en]),
);

/**
 * Page servant de point d'entree anglais.
 *
 * La page d'accueil n'a pas de version anglaise : mesuree le 10 dec. 2026, elle
 * ne rend que 66 mots quand la langue n'est pas le francais, le reste de son
 * contenu etant ecrit en dur en francais dans le composant. Une adresse /en/
 * afficherait donc une coquille vide.
 *
 * Le logo et toute navigation vers la racine depuis une page anglaise visent
 * donc cette page plutot que l'accueil francais : sans cela, un visiteur
 * anglophone basculait en francais au premier clic sur le logo.
 */
export const ACCUEIL_EN = '/en/about';

/** Retire le ou les slashs finaux. La racine reste "/". */
export function normalise(chemin: string): string {
  return chemin.replace(/\/+$/, '') || '/';
}

/**
 * Langue imposee par l'adresse, ou null si l'adresse ne l'impose pas.
 *
 * Appelee aussi bien pendant le pre-rendu que dans le navigateur : wouter
 * fournit le chemin des deux cotes, ce qui evite de deviner la langue apres
 * l'hydratation et donc tout desaccord entre le HTML servi et le HTML rendu.
 */
export function langueDuChemin(chemin: string): Language | null {
  const c = normalise(chemin);
  return c === '/en' || c.startsWith('/en/') ? 'en' : null;
}

/** Adresse equivalente dans l'autre langue, ou null si elle n'existe pas. */
export function equivalent(chemin: string, vers: Language): string | null {
  const c = normalise(chemin);
  if (vers === 'en') return FR_VERS_EN[c] ?? null;
  return EN_VERS_FR[c] ?? null;
}

/**
 * Convertit un lien interne vers la version anglaise quand elle existe.
 *
 * Mesure du 10 dec. 2026 : depuis /en/bejmat-cleaning-marrakech/, les boutons
 * menaient a /contact et /showroom, c'est-a-dire aux pages francaises, alors
 * que les deux existent en anglais. Le visiteur anglophone sortait de l'anglais
 * au premier clic.
 *
 * Les pages sans version anglaise (Marbre, Taza, Beldi, Classement, Temps et
 * Cycles) gardent leur lien francais : equivalent() renvoie null et le lien
 * d'origine est conserve. Mieux vaut un lien utile en francais qu'un lien mort.
 */
export function useLienLocalise() {
  const [chemin] = useLocation();
  const enAnglais = normalise(chemin).startsWith('/en');
  return (href: string): string =>
    (enAnglais ? equivalent(href.replace(/\/+$/, '') || '/', 'en') : null) ?? href;
}
