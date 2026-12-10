import { useLocation } from 'wouter';

/**
 * Bouton de contact direct, present sur les pages du site.
 *
 * Mesure du 10 decembre 2026 : la page d'accueil et la page contact ne
 * contenaient aucun lien WhatsApp, aucun numero cliquable et aucune adresse
 * cliquable. Zero. Alors que WhatsApp est le canal d'entree principal de
 * l'entreprise et que la majorite des visiteurs sont sur telephone.
 *
 * Le declencheur GTM "Click - WhatsApp" surveille les clics dont l'adresse
 * contient wa.me : il ne pouvait donc rien mesurer sur ces pages.
 *
 * L'adresse vient de useLocation plutot que de window : wouter la fournit des
 * deux cotes, par memoryLocation au rendu serveur et par la barre d'adresse
 * dans le navigateur. Le HTML produit est donc identique, sans effet ni
 * divergence d'hydratation.
 */

const NUMERO = '212675971971';

/**
 * Le message est pre-rempli selon la page d'ou part le visiteur. Il arrive
 * tel quel cote NanoProtects, ce qui indique le sujet sans avoir a le
 * demander, et sans dependre d'un outil de mesure.
 */
const SUJETS: Record<string, string> = {
  '/nettoyage-bejmat-marrakech': 'au sujet du bejmat',
  '/renovation-pierre-de-taza-marrakech': 'au sujet de la pierre de Taza',
  '/renovation-carreaux-ciment-beldi-marrakech': 'au sujet des carreaux de ciment beldi',
  '/renovation-marbre-marrakech': 'au sujet du marbre',
  '/materiaux-expertises': 'au sujet de vos expertises',
  '/showroom': 'apres avoir vu vos realisations',
  '/nos-realisations': 'apres avoir vu vos realisations',
  '/classement-hotelier-maroc-etat-des-sols': 'au sujet du classement hotelier',
  '/temps-cycles-entretien-sols-hotellerie': 'au sujet des cycles d entretien',
  '/chantiers-en-chiffres': 'apres avoir lu vos deux chantiers de reference',
};

/**
 * Pages ou le bouton flottant n'a rien a apporter : la page contact propose
 * deja WhatsApp, le telephone et l'email en grand, et le bouton y couvrirait
 * le bouton d'envoi du formulaire. Les pages de confirmation n'ont pas
 * vocation a relancer une conversation.
 */
const SANS_BOUTON = ['/contact', '/confirmation', '/merci'];

/**
 * Sujets des pages anglaises, et message d'ouverture par langue.
 *
 * Mesure du 10 decembre 2026 : depuis /en/about/, le message pre-rempli partait
 * en francais. Un directeur d'exploitation anglophone envoyait donc un message
 * qu'il ne comprenait pas lui-meme, au moment precis ou il prend contact.
 */
const SUJETS_EN: Record<string, string> = {
  '/en/bejmat-cleaning-marrakech': 'about bejmat',
  '/en/materials-expertise': 'about your expertise',
  '/en/showroom': 'after seeing your work',
  '/en/projects-in-figures': 'after reading about your two reference projects',
  '/en/about': 'after reading about your company',
  '/en/why-choose-us': 'after reading why hotels work with you',
  '/en/our-method': 'about your method',
};

const BASE_FR = 'Bonjour, je vous contacte depuis votre site';
const BASE_EN = 'Hello, I am contacting you from your website';

export default function ContactDirect() {
  const [location] = useLocation();
  const chemin = location.replace(/\/+$/, '') || '/';

  if (SANS_BOUTON.includes(chemin)) return null;

  const anglais = chemin === '/en' || chemin.startsWith('/en/');
  const base = anglais ? BASE_EN : BASE_FR;
  const sujet = anglais ? SUJETS_EN[chemin] : SUJETS[chemin];
  const texte = encodeURIComponent(sujet ? `${base} ${sujet}.` : `${base}.`);

  return (
    <a
      href={`https://wa.me/${NUMERO}?text=${texte}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={anglais ? "Message us on WhatsApp" : "Nous écrire sur WhatsApp"}
      className="np-wa"
    >
      {/* Bulle de message pleine, dessinee ici. Ce n'est pas la marque
          deposee de WhatsApp : le vert et la forme ronde portent la
          reconnaissance, le libelle accessible porte le sens. */}
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 3C6.94 3 2.84 6.54 2.84 10.9c0 2.34 1.19 4.44 3.07 5.89-.1 1.08-.53 2.4-1.3 3.48-.17.24.03.56.32.5 1.74-.36 3.3-1.1 4.35-1.92.86.2 1.78.31 2.72.31 5.06 0 9.16-3.54 9.16-7.9S17.06 3 12 3Z" />
      </svg>
    </a>
  );
}
