import { Link } from 'wouter';
import Navigation from '@/components/Navigation';

// Page dediee a la renovation et a la protection des carreaux de ciment beldi.
// Page en francais uniquement, comme les pages materiau precedentes.
// Le titre et la description sont geres par SEOUpdater (App.tsx) et par
// scripts/prerender.mjs, qui doivent rester identiques.

const PAGE_URL = 'https://nanoprotects.com/renovation-carreaux-ciment-beldi-marrakech/';
const SITE_URL = 'https://nanoprotects.com/';
const PHONE_DISPLAY = '+212 675 971 971';
const PHONE_TEL = '+212675971971';
// Message pre-rempli : sans lui, le visiteur arrive sur une conversation
// WhatsApp vide et doit rediger lui-meme, au moment precis ou il se decide.
const WHATSAPP_URL =
  'https://wa.me/212675971971?text=' +
  encodeURIComponent('Bonjour, je vous contacte depuis votre page sur les carreaux beldi.');

// Image de tete de la page : un sol de restaurant en carreaux de ciment beldi
// borde de zellige, photographie avant et apres. C'est l'element le plus grand
// affiche au premier ecran, donc l'element qui determine le LCP de la page :
// d'ou loading="eager" et fetchPriority="high", qui disent au navigateur de la
// chercher en premier au lieu de la mettre dans la file d'attente.
const IMG_TETE = '/images/showroom/carreaux-beldi-zellige-restaurant-avant-apres.webp';
const IMG_AVANT_APRES = '/images/showroom/carreaux-beldi-echantillon-avant-apres.webp';
const IMG_PERLAGE = '/images/showroom/carreaux-beldi-perlage-macro.webp';
const IMG_CHANTIER = '/images/showroom/carreaux-beldi-motif-etoile-chantier.webp';

const PUBLISHED = '2026-12-03';

const H1_FR = "Carreaux de ciment beldi : rénover sans traverser le motif";
const DESCRIPTION = "Décapage, ponçage humide et protection des carreaux de ciment beldi à Marrakech. Le motif est dans l’épaisseur : l’abrasion se dose. Hôtels et riads.";

type Item = { title: string; text: string };
type Faq = { q: string; a: string };
type Finition = { nom: string; rendu: string; chimie: string; cov: string; odeur: string };

const facts: string[] = [
  'Le motif est dans la matière, pas imprimé dessus',
  'Un carreau non cuit : aucun acide, jamais',
  'Préparation mécanique à l’eau, sans décapant chimique',
];

const PERIMETRE =
  'Nous intervenons sur le sol en place : décapage des traitements et dépôts anciens, ponçage humide, reprise des joints, puis nettoyage et protection. Nous ne posons pas de sols neufs et nous ne remplaçons pas les carreaux.';

const degradations: Item[] = [
  {
    title: 'Le motif qui s’efface dans les passages',
    text:
      'C’est la dégradation la plus caractéristique, et la plus mal comprise. Le dessin n’est pas imprimé en surface, il est coulé dans l’épaisseur de la couche colorée. Il ne s’efface donc pas d’un coup : il s’use par le dessus, millimètre après millimètre, dans les lignes de marche. Tant qu’il reste de la couche colorée, le motif est récupérable. Une fois traversée, plus rien ne la rend.',
  },
  {
    title: 'Le voile blanc et les taches grasses',
    text:
      'Un carreau de ciment est poreux. Il boit l’huile, le vin, le café et l’eau chargée, et il laisse remonter les sels du support sous forme d’un voile blanchâtre. Beaucoup tentent alors un produit acide pour faire partir le voile. C’est la pire décision possible, et nous y revenons plus bas.',
  },
  {
    title: 'Les joints creusés et le calepinage qui bouge',
    text:
      'Le joint prend l’eau, les produits de lavage et le passage. Quand il se creuse, les arêtes des carreaux se trouvent exposées et commencent à s’ébrécher. Sur un calepinage à motifs, une arête abimée se voit immédiatement parce qu’elle casse la continuité du dessin d’un carreau à l’autre.',
  },
];

const preparation: Item[] = [
  {
    title: 'Un abrasif qui enlève le strict nécessaire',
    text:
      'Sur ce matériau, tout le métier tient dans le dosage. La préparation se fait par abrasion diamantée progressive, en plusieurs étages de plus en plus fins, et l’objectif n’est jamais de descendre le plus bas possible : c’est d’atteindre une surface saine en retirant le moins de matière colorée possible. Sur un carreau dont la couche de motif est déjà entamée, nous préférons un résultat honnête à un résultat profond.',
  },
  {
    title: 'De l’eau, et aucun produit',
    text:
      'L’eau lubrifie la coupe et évacue les particules. Elle est renouvelée entre les étages, parce qu’une eau chargée fait recirculer l’abrasif usé et dégrade le résultat. Pour le dégraissage, nous utilisons une solution aqueuse à base de tensio-actifs d’origine végétale, sans soude ni potasse, qui ne demande aucune neutralisation après rinçage.',
  },
  {
    title: 'Pourquoi l’acide est à proscrire',
    text:
      'Le carreau de ciment est un produit non cuit, pressé à froid, dont le liant est du ciment. Un détartrant, du vinaigre ou un nettoyant anticalcaire attaquent ce liant. Le voile blanc part, et le carreau avec : la surface devient mate, poudreuse et plus poreuse qu’avant, donc elle se tache plus vite. Le voile se retire mécaniquement, pas chimiquement.',
  },
  {
    title: 'Les joints, avant la protection',
    text:
      'Reprendre les joints n’est pas une finition cosmétique, c’est ce qui protège les arêtes. Un sol protégé dont les joints restent creusés continue de se dégrader par les bords, là où la protection ne peut rien.',
  },
];

const finitions: Finition[] = [
  {
    nom: 'Protection invisible',
    rendu: 'Ne change rien à l’aspect. Les couleurs du motif restent exactement telles qu’elles sont après nettoyage.',
    chimie: 'Copolymère acrylique fluoré en phase aqueuse, sans solvant pétrolier et sans silicone.',
    cov: 'moins de 2 g/l',
    odeur: 'sans odeur',
  },
  {
    nom: 'Protection sublimée',
    rendu: 'Ravive les couleurs du motif et donne un effet mouillé durable. Le contraste du dessin redevient franc.',
    chimie: 'Mélange de polysiloxane en éco-solvant, non filmogène, le support reste respirant.',
    cov: 'moins de 160 g/l',
    odeur: 'très faible à nulle à l’application',
  },
];

const nonFaits: string[] = [
  'Nous ne posons pas de sols neufs et nous ne remplaçons pas les carreaux.',
  'Nous ne redessinons pas un motif usé. Là où la couche colorée est traversée, le dessin est perdu et nous le disons avant le devis.',
  'Sur le voile blanc, nous retirons le dépôt. Nous ne traitons pas la cause de la remontée d’humidité : si elle persiste, le voile revient.',
  'Nous ne revendiquons pas d’effet auto-nettoyant, qui relève d’une autre famille de produits.',
  'Nous ne nous réclamons d’aucune garantie de fabricant ni d’aucun laboratoire tiers. Ce que nous affirmons, nous l’avons constaté sur nos propres chantiers.',
];

const faqs: Faq[] = [
  {
    q: 'Peut-on nettoyer des carreaux de ciment au vinaigre ou à un anticalcaire ?',
    a: 'Non, jamais. Le carreau de ciment n’est pas cuit : son liant est du ciment, et un produit acide l’attaque directement. Le voile blanc disparait, mais la surface devient mate, poudreuse et plus poreuse qu’avant. Un sol lavé à l’acide pendant deux ans se reconnait tout de suite, et il demande alors une reprise mécanique au lieu d’un simple nettoyage.',
  },
  {
    q: 'Le ponçage ne risque-t-il pas d’effacer le motif ?',
    a: 'C’est exactement le risque, et c’est pourquoi nous dosons. Le motif vit dans l’épaisseur de la couche colorée : tant qu’il en reste, il se récupère ; une fois traversée, elle ne se rend pas. Nous commençons toujours par une zone témoin pour mesurer ce que le carreau supporte, et nous visons la surface saine la plus haute possible, pas la plus profonde.',
  },
  {
    q: 'Mon motif est déjà usé par endroits. Que peut-on faire ?',
    a: 'Nous vous dirons honnêtement ce qui est récupérable et ce qui ne l’est pas, zone par zone. Là où la couche colorée est traversée, aucun traitement ne rend le dessin, et nous ne le ferons pas croire. Dans ce cas, le vrai sujet devient de protéger ce qui reste avant que les zones voisines ne subissent le même sort.',
  },
  {
    q: 'Quelle finition choisir, invisible ou sublimée ?',
    a: 'Sur un carreau à motifs, la sublimée est souvent spectaculaire parce qu’elle redonne du contraste au dessin, qui est précisément ce que l’usure avait éteint. Mais regardez aussi vos contraintes de chantier : l’invisible est sans odeur et contient moins de 2 g/l de composés organiques volatils, la sublimée moins de 160 g/l dans un éco-solvant. Nous faisons un essai sur une zone témoin et vous choisissez en voyant les deux.',
  },
  {
    q: 'Le voile blanc va-t-il revenir ?',
    a: 'Si la cause de la remontée d’humidité est toujours présente dans le support, oui. Nous retirons le dépôt, nous ne traitons pas l’origine de l’humidité. Nous préférons vous le dire avant la signature plutôt que de vous laisser le découvrir six mois plus tard.',
  },
  {
    q: 'Combien de temps le sol est-il indisponible ?',
    a: 'Cela dépend de la surface, de son état et du découpage en zones retenu avec vous. Les repères de durée que nous utilisons pour construire un planning sont publiés sur notre page consacrée aux temps et cycles d’entretien.',
  },
  {
    q: 'Et si un vernis a déjà été posé sur les carreaux ?',
    a: 'Il faut le retirer avant toute chose, car rien ne tient durablement sur un film qui ne tient plus. Nous le faisons mécaniquement, à l’eau. C’est faisable, mais plus long qu’un sol jamais verni, et cette durée se paie en jours de sol indisponible. C’est la raison pour laquelle nous déconseillons les finitions filmogènes sur les sols traditionnels.',
  },
  {
    q: 'Intervenez-vous dans un établissement en exploitation ?',
    a: 'Oui. La préparation se fait à l’eau, sans décapant chimique : pas d’odeur de solvant dans un patio occupé, pas d’effluent chimique dans vos évacuations, pas d’aile à évacuer. Le chantier se découpe en zones et s’organise sur vos horaires creux.',
  },
];

function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export default function RenovationCarreauxBeldi() {
  const brand = '#A33215';
  const cardStyle = { backgroundColor: 'rgba(255,255,255,0.92)', border: '1px solid rgba(167,92,22,0.25)' };
  const ADDRESS = {
    '@type': 'PostalAddress',
    streetAddress: 'Q.I. Sidi Ghanem, N°158, B44',
    addressLocality: 'Marrakech',
    addressRegion: 'Marrakech-Safi',
    postalCode: '40000',
    addressCountry: 'MA',
  };

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: H1_FR,
    description: DESCRIPTION,
    inLanguage: 'fr',
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    mainEntityOfPage: { '@type': 'WebPage', '@id': PAGE_URL },
    url: PAGE_URL,
    image: [
      SITE_URL.replace(/\/$/, '') + IMG_TETE,
      SITE_URL.replace(/\/$/, '') + IMG_AVANT_APRES,
    ],
    author: { '@type': 'Organization', name: 'NanoProtects', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'NanoProtects', url: SITE_URL, address: ADDRESS },
    about: [
      { '@type': 'Thing', name: 'Carreaux de ciment beldi' },
      { '@type': 'Thing', name: 'Rénovation de sols en carreaux de ciment' },
      { '@type': 'Thing', name: 'Protection hydrofuge et oléofuge des sols' },
    ],
  };

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Rénovation et protection des carreaux de ciment beldi',
    serviceType: 'Décapage, ponçage humide, nettoyage et protection des carreaux de ciment beldi',
    description: DESCRIPTION,
    url: PAGE_URL,
    provider: {
      '@type': 'LocalBusiness',
      name: 'NanoProtects',
      telephone: PHONE_TEL,
      url: SITE_URL,
      address: ADDRESS,
    },
    areaServed: [
      { '@type': 'City', name: 'Marrakech' },
      { '@type': 'Country', name: 'Maroc' },
    ],
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Carreaux de ciment beldi', item: PAGE_URL },
    ],
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8f3ec' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbLd) }} />

      <Navigation />

      <main id="main-content">
        {/* Introduction */}
        <section className="pt-32 pb-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-wide mb-3" style={{ color: '#A75C16' }}>
              Matériau · Carreaux de ciment beldi
            </p>
            <h1 className="font-display text-[2rem] md:text-[3.25rem] font-bold leading-tight mb-6" style={{ color: brand }}>
              {H1_FR}
            </h1>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mb-4">
              Un motif qui pâlit dans les lignes de passage, un voile blanc qui revient, des taches grasses entrées
              dans la matière. Le carreau de ciment beldi est le plus décoratif des sols marocains, et le plus
              facile à abîmer définitivement en voulant le rattraper.
            </p>
            <p className="text-base text-gray-600 max-w-3xl mb-8">
              Cette page décrit ce que nous faisons sur un sol en carreaux de ciment dégradé, où se situe la limite du
              récupérable, et ce que nous refusons de promettre.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <Link
                href="/contact"
                className="btn-brand inline-flex items-center justify-center rounded-md px-6 py-3 font-semibold min-h-[44px]"
              >
                Demander un diagnostic gratuit
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md px-6 py-3 font-semibold min-h-[44px] border-2"
                style={{ borderColor: '#A75C16', color: '#7a3f0f' }}
              >
                Écrire sur WhatsApp
              </a>
            </div>

            <ul className="grid sm:grid-cols-3 gap-3 list-none p-0 m-0">
              {facts.map((fact) => (
                <li key={fact} className="rounded-lg px-4 py-3 text-gray-800 font-medium" style={cardStyle}>
                  {fact}
                </li>
              ))}
            </ul>

            <figure className="m-0 mt-10">
              <img
                src={IMG_TETE}
                alt="Sol de restaurant en carreaux de ciment beldi bordé de zellige à Marrakech, avant et après décapage et protection"
                className="w-full h-auto rounded-lg"
                width={1400}
                height={989}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <figcaption className="text-sm text-gray-600 mt-2">
                Sol de restaurant en carreaux de ciment beldi, bordé de zellige. À gauche l’état d’arrivée : taches
                noires incrustées dans les lignes de passage et voile gras sur les carreaux clairs. À droite après
                décapage et protection. Le motif, les joints et les bordures de zellige sont les mêmes qu’avant.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Le motif dans l'epaisseur */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: brand }}>
              Le motif est dans la matière, et cela commande tout
            </h2>
            <div className="grid md:grid-cols-2 gap-8 items-start">
              <div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Un carreau de ciment n’est pas un carrelage. Il n’est pas cuit : c’est un mélange de ciment, de
                  poudre minérale et de pigments, pressé à froid dans un moule. Le dessin n’est donc pas imprimé sur
                  le carreau, il est coulé dans l’épaisseur de sa couche colorée, par-dessus une semelle de ciment gris.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Deux conséquences, et elles gouvernent tout le travail. La première est une bonne nouvelle : tant
                  qu’il reste de la couche colorée, l’usure se rattrape, parce que le motif continue en dessous. La
                  seconde est sans appel : une fois cette couche traversée, le dessin est perdu, et aucun produit au
                  monde ne le fait revenir.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Tout l’enjeu d’une rénovation de carreaux beldi tient donc dans un arbitrage : descendre assez pour
                  atteindre une surface saine, et pas un dixième de millimètre de plus.
                </p>
              </div>
              <figure className="m-0">
                <img
                  src={IMG_AVANT_APRES}
                  alt="Carreaux de ciment beldi, zone témoin avant et après décapage : voile blanc et taches noires éliminés"
                  className="w-full h-auto rounded-lg"
                  width={1287}
                  height={910}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="text-sm text-gray-600 mt-2">
                  Zone témoin, avant et après. Le voile blanc et les taches noires partent, le motif reste.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Degradations */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: brand }}>
              Les trois dégradations que nous rencontrons le plus
            </h2>
            <ul className="grid md:grid-cols-3 gap-4 list-none p-0 m-0">
              {degradations.map((item) => (
                <li key={item.title} className="rounded-lg p-5" style={cardStyle}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Perimetre */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: brand }}>
              Notre périmètre d’intervention
            </h2>
            <div className="rounded-lg p-6 max-w-3xl" style={cardStyle}>
              <p className="text-lg text-gray-900 leading-relaxed font-medium">{PERIMETRE}</p>
            </div>
          </div>
        </section>

        {/* Preparation */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: brand }}>
              La préparation se fait à l’eau, et elle se dose
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6 max-w-3xl">
              Nous ne divulguons ni nos réglages ni nos fournisseurs, mais voici le principe et la raison de chaque
              étape, parce que c’est ce qui distingue une rénovation d’un sol définitivement abîmé.
            </p>
            <ul className="grid md:grid-cols-2 gap-4 list-none p-0 m-0">
              {preparation.map((item) => (
                <li key={item.title} className="rounded-lg p-5" style={cardStyle}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{item.text}</p>
                </li>
              ))}
            </ul>
            <p className="text-gray-700 leading-relaxed mt-6 max-w-3xl">
              Pour un établissement en exploitation, l’absence de décapant chimique est une contrainte en moins : pas
              d’odeur de solvant dans un patio occupé, pas d’effluent chimique dans vos évacuations, pas d’aile à fermer.
            </p>
          </div>
        </section>

        {/* Finitions */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: brand }}>
              Deux finitions, et sur un sol à motifs le choix compte
            </h2>
            <p className="text-gray-700 leading-relaxed mb-5 max-w-3xl">
              Notre protection est pénétrante et non filmogène : elle entre dans la porosité du carreau au lieu de
              poser une couche par-dessus, et le support reste perméable à l’air et à la vapeur d’eau. Elle existe en
              deux finitions, et sur un carreau de ciment la différence est plus visible que sur n’importe quel autre
              support, parce que c’est le contraste du dessin qui est en jeu.
            </p>
            <div className="grid md:grid-cols-2 gap-8 items-start mb-6">
              <ul className="grid gap-4 list-none p-0 m-0">
                {finitions.map((f) => (
                  <li key={f.nom} className="rounded-lg p-5" style={cardStyle}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.nom}</h3>
                    <p className="text-gray-700 leading-relaxed mb-3">{f.rendu}</p>
                    <p className="text-sm text-gray-600 mb-1">{f.chimie}</p>
                    <p className="text-sm text-gray-600">
                      Composés organiques volatils : {f.cov}. Odeur : {f.odeur}.
                    </p>
                  </li>
                ))}
              </ul>
              <figure className="m-0">
                <img
                  src={IMG_PERLAGE}
                  alt="Gouttes d’eau perlant sur un carreau de ciment beldi protégé, motif intact"
                  className="w-full h-auto rounded-lg"
                  width={1344}
                  height={928}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="text-sm text-gray-600 mt-2">
                  Carreau protégé : l’eau reste en surface au lieu d’entrer dans la porosité.
                </figcaption>
              </figure>
            </div>
            <p className="text-gray-700 leading-relaxed max-w-3xl">
              Les deux sont non filmogènes, ne jaunissent pas et résistent aux UV. Aucune des deux ne pose de film à
              décaper plus tard. Nous réalisons systématiquement un essai sur une zone témoin pour que vous choisissiez
              en voyant les deux rendus sur votre propre sol.
            </p>
          </div>
        </section>

        {/* Chantier */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: brand }}>
              À quoi ressemble le chantier
            </h2>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <figure className="m-0">
                <img
                  src={IMG_CHANTIER}
                  alt="Chantier de rénovation et protection de carreaux de ciment beldi à motif étoile, Marrakech"
                  className="w-full h-auto rounded-lg"
                  width={1400}
                  height={967}
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Le chantier se découpe en zones, pour que la surface reste partiellement praticable. Chaque zone
                  passe par la même séquence : décapage, ponçage humide dosé, reprise des joints, rinçage, séchage
                  complet, puis protection.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Le séchage n’est pas une étape à abréger. Une protection posée sur un support encore humide ou mal
                  rincé ne pénètre pas : elle fige ce qui reste en surface. Nous avons repris des sols où une
                  protection avait été appliquée sur un carrelage mal nettoyé, et le dépôt durci par le produit
                  demandait ensuite nettement plus de temps à retirer que la salissure d’origine.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Ce que nous ne faisons pas */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: brand }}>
              Ce que nous ne faisons pas, et nous le disons avant le devis
            </h2>
            <ul className="space-y-3 list-none p-0 m-0 max-w-3xl">
              {nonFaits.map((item) => (
                <li key={item} className="rounded-lg px-5 py-4 text-gray-800 leading-relaxed" style={cardStyle}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: brand }}>
              Questions fréquentes sur les carreaux de ciment beldi
            </h2>
            <div className="space-y-4 max-w-3xl">
              {faqs.map((f) => (
                <div key={f.q} className="rounded-lg p-5" style={cardStyle}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{f.q}</h3>
                  <p className="text-gray-700 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pour aller plus loin */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: brand }}>
              Pour aller plus loin
            </h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0 m-0">
              <li className="rounded-lg p-5" style={cardStyle}>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Marbre</h3>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Un calcaire qui ne se salit pas mais se dépolit, et dont la cristallisation précède toujours la
                  protection.
                </p>
                <Link href="/renovation-marbre-marrakech" className="font-semibold underline underline-offset-4" style={{ color: brand }}>
                  Voir la page marbre
                </Link>
              </li>
              <li className="rounded-lg p-5" style={cardStyle}>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Bejmat</h3>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Même famille de sol traditionnel, autre matière : une terre cuite, et d’autres pathologies.
                </p>
                <Link href="/nettoyage-bejmat-marrakech" className="font-semibold underline underline-offset-4" style={{ color: brand }}>
                  Voir la page bejmat
                </Link>
              </li>
              <li className="rounded-lg p-5" style={cardStyle}>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Pierre de Taza</h3>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Une pierre calcaire que l’acide détruit, avec le test à l’eau en vidéo.
                </p>
                <Link href="/renovation-pierre-de-taza-marrakech" className="font-semibold underline underline-offset-4" style={{ color: brand }}>
                  Voir la page pierre de Taza
                </Link>
              </li>
              <li className="rounded-lg p-5" style={cardStyle}>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Temps et cycles</h3>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Les repères de durée du secteur, en mètres et en minutes, pour bâtir un planning réaliste.
                </p>
                <Link href="/temps-cycles-entretien-sols-hotellerie" className="font-semibold underline underline-offset-4" style={{ color: brand }}>
                  Voir les repères
                </Link>
              </li>
              <li className="rounded-lg p-5" style={cardStyle}>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Nos réalisations</h3>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Les avant et après de nos chantiers à Marrakech, par matériau.
                </p>
                <Link href="/showroom" className="font-semibold underline underline-offset-4" style={{ color: brand }}>
                  Voir la galerie
                </Link>
              </li>
            </ul>
          </div>
        </section>

        {/* Appel final */}
        <section className="py-14 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-3" style={{ color: brand }}>
              Faire diagnostiquer vos carreaux de ciment
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6 max-w-3xl">
              Le diagnostic se fait sur place et il est gratuit. Nous mesurons ce qu’il reste de couche colorée,
              nous vous disons zone par zone ce qui est récupérable, et nous vous disons aussi quand il vaut mieux
              ne rien poncer du tout.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <Link
                href="/contact"
                className="btn-brand inline-flex items-center justify-center rounded-md px-6 py-3 font-semibold min-h-[44px]"
              >
                Demander un diagnostic gratuit
              </Link>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md px-6 py-3 font-semibold min-h-[44px] border-2"
                style={{ borderColor: '#A75C16', color: '#7a3f0f' }}
              >
                Écrire sur WhatsApp
              </a>
            </div>
            <p className="text-sm text-gray-600">
              NanoProtects, Q.I. Sidi Ghanem, Marrakech. Intervention à Marrakech et dans tout le Maroc. Tél.{' '}
              <a href={`tel:${PHONE_TEL}`} style={{ color: brand }}>{PHONE_DISPLAY}</a>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
