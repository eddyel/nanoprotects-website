import { Link } from 'wouter';
import Navigation from '@/components/Navigation';

// Page dediee a la renovation et a la protection du marbre.
// Page en francais uniquement, comme les pages materiau precedentes.
// Le titre et la description sont geres par SEOUpdater (App.tsx) et par
// scripts/prerender.mjs, qui doivent rester identiques.
//
// Regle de marque blanche : aucun nom de fournisseur, aucun nom de produit
// tiers, aucune garantie empruntee. On publie le principe et le pourquoi.
// Aucun etablissement client n'est nommable sur cette page.

const PAGE_URL = 'https://nanoprotects.com/renovation-marbre-marrakech/';
const SITE_URL = 'https://nanoprotects.com/';
const PHONE_TEL = '+212675971971';
// Message pre-rempli : sans lui, le visiteur arrive sur une conversation
// WhatsApp vide et doit rediger lui-meme, au moment precis ou il se decide.
const WHATSAPP_URL =
  'https://wa.me/212675971971?text=' +
  encodeURIComponent('Bonjour, je vous contacte depuis votre page sur le marbre.');

// Image de tete : marbre noir dont le calcaire a ete retire, puis traite
// antiderapant. C'est le plus grand element du premier ecran, donc celui qui
// determine le LCP : loading="eager" et fetchPriority="high".
const IMG_TETE = '/images/showroom/marbre-noir-calcaire-antigliss.webp';
const IMG_ANTIGLISS = '/images/showroom/marbre-antiderapant-pieds-nus.webp';
const IMG_FONTAINE = '/images/showroom/marbre-blanc-fontaine-mur-zellige-noir.webp';
const IMG_VASQUE = '/images/showroom/marbre-noir-or-plan-vasque.webp';
const IMG_TABLE = '/images/showroom/marbre-table-ronde-av-ap.webp';

const PUBLISHED = '2026-12-04';

const H1_FR = 'Marbre : retrouver la profondeur, pas seulement la brillance';
const DESCRIPTION =
  'Retrait du tartre, polissage, cristallisation et protection du marbre à Marrakech. Sols, plans vasques, tables et fontaines. Hôtels, riads et résidences.';

type Item = { title: string; text: string };
type Faq = { q: string; a: string };

const facts: string[] = [
  'Le marbre est un calcaire : aucun produit acide, jamais',
  'Le tartre est un dépôt, il se retire mécaniquement',
  'La cristallisation précède toujours la protection',
];

const PERIMETRE =
  'Nous intervenons sur le marbre en place : retrait des dépôts calcaires, polissage progressif, cristallisation, traitement antidérapant quand le sol le demande, puis protection. Nous ne posons pas de marbre neuf et nous ne remplaçons pas les dalles.';

const degradations: Item[] = [
  {
    title: 'Le tartre, qui n’est pas une tache',
    text:
      'Partout où l’eau stagne ou ruisselle, elle laisse ses sels en séchant. Autour d’une fontaine, sur une margelle, dans une douche, sur un plan vasque, il se forme une croûte minérale blanchâtre qui mate la pierre et accroche la lumière de travers. Ce n’est pas de la saleté posée dessus, c’est un dépôt accroché. Aucun produit de nettoyage ne l’enlève, et c’est précisément ce qui pousse à sortir un détartrant.',
  },
  {
    title: 'Le micro-rayé des lignes de passage',
    text:
      'Le marbre est tendre. Le sable rapporté sous les semelles agit comme un abrasif à chaque pas, et il creuse des milliers de micro-rayures invisibles une à une. Leur effet cumulé est bien visible : la lumière n’est plus renvoyée, elle est diffusée. Le sol parait terne et grisé, surtout en lumière rasante, alors qu’il est parfaitement propre.',
  },
  {
    title: 'Les taches entrées par les pores',
    text:
      'Un marbre non protégé boit. Le vin, le café, l’huile, les cosmétiques et les parfums entrent dans la porosité et se fixent. Sur un plan vasque ou une table, la tache est souvent accompagnée d’une marque mate : le produit acide contenu dans un citron, un vin ou un détartrant a dissous la surface en même temps qu’il la colorait.',
  },
];

const preparation: Item[] = [
  {
    title: 'Le dépôt se retire par abrasion, pas par chimie',
    text:
      'Le tartre se retire mécaniquement, par abrasion maîtrisée, sans acide. Le geste est progressif et contrôlé zone par zone, parce qu’il s’agit d’enlever la croûte sans entamer la pierre qui est juste dessous. C’est exactement la même logique que sur le zellige, qui s’entartre de la même manière.',
  },
  {
    title: 'Pourquoi l’acide est exclu sur le marbre',
    text:
      'Le marbre est composé de carbonate de calcium. Le tartre aussi. Un détartrant ne sait donc pas faire la différence entre le dépôt et la pierre : il dissout les deux. La croûte part, et avec elle une épaisseur de marbre, qui laisse une zone mate, poreuse et plus fragile que le reste. Une pierre lavée à l’anticalcaire pendant deux ans se reconnait du premier coup d’œil, et elle demande alors une reprise mécanique complète au lieu d’un simple entretien.',
  },
  {
    title: 'Le polissage ramène le plan, pas le brillant',
    text:
      'Le polissage se fait par abrasion diamantée progressive, en plusieurs étages de plus en plus fins. Son objectif n’est pas de faire briller, c’est de retrouver une surface plane et saine. Une surface plane renvoie la lumière au lieu de la disperser : la brillance est la conséquence du plan retrouvé, jamais l’inverse. Tout traitement qui promet le brillant sans passer par là pose un film par-dessus le désordre.',
  },
];

const cristallisation: Item[] = [
  {
    title: 'Ce que c’est réellement',
    text:
      'La cristallisation n’est pas un vernis ni une cire. C’est une réaction chimique avec le carbonate de calcium du marbre lui-même, qui transforme la surface en un composé plus dur que la pierre d’origine. Rien n’est ajouté par-dessus : c’est le marbre qui change, sur quelques microns.',
  },
  {
    title: 'Pourquoi elle vient avant la protection',
    text:
      'C’est le point que l’on inverse le plus souvent, et l’erreur coûte cher. Pour réagir, le cristallisant doit atteindre la pierre. Une protection posée d’abord crée précisément la barrière qui l’en empêche : la réaction n’a plus lieu, et le résultat est une brillance de surface sans tenue. L’ordre n’est pas une préférence de méthode, il est imposé par la chimie. Polissage, puis cristallisation, puis protection.',
  },
  {
    title: 'Ce qu’elle apporte, et ce qu’elle n’apporte pas',
    text:
      'Une surface plus dure résiste mieux au micro-rayé, donc elle garde son éclat plus longtemps. En revanche la cristallisation ne rend pas la pierre imperméable : elle ne remplace pas la protection, elle la prépare. Les deux font un travail différent, et le résultat tient parce qu’elles sont faites dans cet ordre.',
  },
];

const nonFaits: string[] = [
  'Nous ne posons pas de marbre neuf et nous ne remplaçons pas les dalles.',
  'Une rayure assez profonde pour accrocher l’ongle relève d’une reprise lourde, pas d’un polissage d’entretien. Nous le disons avant le devis.',
  'Sur une pierre déjà attaquée par un produit acide, la matière perdue ne se rend pas. Nous remettons la surface au plan, nous ne reconstituons rien.',
  'Nous ne revendiquons pas d’effet auto-nettoyant, qui relève d’une autre famille de produits.',
  'Nous ne nous réclamons d’aucune garantie de fabricant ni d’aucun laboratoire tiers. Ce que nous affirmons, nous l’avons constaté sur nos propres chantiers.',
];

const faqs: Faq[] = [
  {
    q: 'Peut-on utiliser un anticalcaire du commerce sur du marbre ?',
    a: 'Non, jamais, et c’est l’erreur la plus fréquente. Le marbre et le tartre sont tous deux du carbonate de calcium : un produit acide dissout les deux sans distinction. Le dépôt part, mais il emporte une épaisseur de pierre et laisse une zone mate et poreuse, qui se salira ensuite plus vite que le reste. Le tartre se retire mécaniquement, par abrasion maîtrisée.',
  },
  {
    q: 'Un marbre terni peut-il vraiment retrouver son aspect ?',
    a: 'Dans la très grande majorité des cas, oui, parce que ce qui ternit n’est pas une couche posée dessus mais une surface devenue irrégulière. Le polissage progressif remet le plan, et la lumière est de nouveau renvoyée au lieu d’être dispersée. La limite est l’épaisseur disponible : sur une dalle déjà poncée plusieurs fois, nous vous dirons ce qu’elle supporte encore.',
  },
  {
    q: 'La cristallisation change-t-elle la couleur de la pierre ?',
    a: 'Elle ne teinte pas le marbre. Elle en modifie la surface sur quelques microns, ce qui augmente la profondeur du regard : les veines ressortent davantage et les noirs paraissent plus denses. Beaucoup décrivent cela comme un changement de couleur, alors que c’est un changement de lecture de la lumière. Nous faisons systématiquement une zone témoin pour que vous jugiez sur votre pierre.',
  },
  {
    q: 'Un marbre cristallisé n’est-il pas glissant ?',
    a: 'Une surface très lisse et de l’eau forment toujours un couple à surveiller, sur n’importe quel matériau. C’est pour cette raison que nous traitons séparément la question de l’adhérence, par un traitement antidérapant appliqué après cristallisation, qui modifie la surface à l’échelle du micron sans film et sans changer l’aspect. Il agit sur le marbre cristallisé et sur les carreaux de céramique, et pas sur tous les sols. Il se décide zone par zone : un hall ne pose pas le même problème qu’un abord de piscine.',
  },
  {
    q: 'Comment mesurez-vous l’adhérence obtenue ?',
    a: 'Nous ne disposons pas d’appareil de mesure normalisé, et nous ne publierons donc aucun chiffre que nous ne pouvons pas produire. Nous procédons par test comparatif documenté sur place : une zone traitée et une zone témoin, sol mouillé, comparées dans les mêmes conditions et devant vous. C’est moins impressionnant qu’un nombre, mais c’est vérifiable.',
  },
  {
    q: 'À quel rythme faut-il refaire une cristallisation ?',
    a: 'Une cristallisation par an est le repère d’un sol fortement sollicité : hall, circulation principale, réception. Un espace peu fréquenté tient bien plus longtemps, et nous ne lui appliquerons pas la même cadence. Le facteur décisif est la quantité de sable rapporté de l’extérieur, car c’est lui qui raye. Des tapis de propreté suffisamment longs aux entrées font plus pour la tenue d’un sol que n’importe quel produit d’entretien.',
  },
  {
    q: 'Intervenez-vous sur un plan vasque, une table ou une fontaine ?',
    a: 'Oui, et ces surfaces représentent une part importante de nos chantiers marbre. Elles ne posent pas les mêmes contraintes qu’un sol : il n’y a pas d’enjeu d’adhérence, mais une exposition directe aux cosmétiques, aux parfums, aux agrumes et au vin, et une eau souvent très calcaire. Le choix de finition y est plus libre que sur un sol.',
  },
  {
    q: 'Intervenez-vous dans un établissement en exploitation ?',
    a: 'Oui, c’est notre cadre habituel. Nous travaillons par zones, en nous calant sur vos créneaux, de façon à ne jamais immobiliser l’ensemble. Les repères de durée que nous utilisons pour construire un planning sont publiés sur notre page consacrée aux temps et cycles d’entretien.',
  },
];

function toJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

export default function RenovationMarbre() {
  const brand = '#7a3f0f';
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
    image: [SITE_URL.replace(/\/$/, '') + IMG_TETE, SITE_URL.replace(/\/$/, '') + IMG_ANTIGLISS],
    author: { '@type': 'Organization', name: 'NanoProtects', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'NanoProtects', url: SITE_URL, address: ADDRESS },
    about: [
      { '@type': 'Thing', name: 'Marbre' },
      { '@type': 'Thing', name: 'Cristallisation du marbre' },
      { '@type': 'Thing', name: 'Traitement antidérapant des sols' },
    ],
  };

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Rénovation, cristallisation et protection du marbre',
    serviceType: 'Retrait du tartre, polissage, cristallisation, traitement antidérapant et protection du marbre',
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
      { '@type': 'ListItem', position: 2, name: 'Marbre', item: PAGE_URL },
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
              Matériau · Marbre
            </p>
            <h1 className="font-display text-[2rem] md:text-[3.25rem] font-bold leading-tight mb-6" style={{ color: brand }}>
              {H1_FR}
            </h1>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mb-4">
              Un sol qui parait gris en lumière rasante alors qu’il vient d’être lavé. Une margelle blanchie par le
              calcaire. Un plan vasque marqué d’une auréole mate. Le marbre ne se salit pas comme les autres
              matériaux : il se dépolit, et c’est ce qui le rend si facile à abimer en voulant le nettoyer.
            </p>
            <p className="text-base text-gray-600 max-w-3xl mb-8">
              Cette page décrit ce que nous faisons sur un marbre dégradé, pourquoi la cristallisation vient avant la
              protection et jamais l’inverse, comment nous traitons l’adhérence d’un sol, et ce que nous refusons de
              promettre.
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
                alt="Marbre noir à Marrakech, retrait du dépôt calcaire puis traitement antidérapant, avant et après"
                className="w-full h-auto rounded-lg"
                width={1400}
                height={970}
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <figcaption className="text-sm text-gray-600 mt-2">
                Marbre noir. À gauche le dépôt calcaire qui ternit la pierre et brouille le reflet. À droite après
                retrait mécanique du dépôt, cristallisation et traitement antidérapant. La pierre est la même : c’est
                sa surface qui a changé.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Il se depolit */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-[1.6rem] md:text-[2.25rem] font-bold mb-5" style={{ color: brand }}>
              Le marbre ne se salit pas, il se dépolit
            </h2>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl mb-4">
              C’est la distinction qui commande tout le reste. Sur un sol poreux, ce qui gêne est une matière entrée
              dans la pierre, et le travail consiste à l’en sortir. Sur un marbre, l’essentiel de ce qui gêne est un
              changement d’état de la surface elle-même : des millions de micro-rayures qui dispersent la lumière au
              lieu de la renvoyer, et des dépôts minéraux accrochés par l’eau.
            </p>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl">
              La conséquence est simple et contre-intuitive : nettoyer plus souvent, ou nettoyer plus fort, ne rend
              rien. Un marbre terne est un marbre propre dont la surface est devenue irrégulière. Il faut la remettre
              au plan, pas la laver davantage.
            </p>
          </div>
        </section>

        {/* Les degradations */}
        <section className="py-12 px-4 md:px-8" style={{ backgroundColor: 'rgba(167,92,22,0.06)' }}>
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-[1.6rem] md:text-[2.25rem] font-bold mb-8" style={{ color: brand }}>
              Les trois dégradations que nous rencontrons le plus
            </h2>
            <div className="grid gap-5">
              {degradations.map((d) => (
                <article key={d.title} className="rounded-lg p-5 md:p-6" style={cardStyle}>
                  <h3 className="font-display text-xl md:text-2xl font-bold mb-3" style={{ color: brand }}>
                    {d.title}
                  </h3>
                  <p className="text-base text-gray-700 leading-relaxed">{d.text}</p>
                </article>
              ))}
            </div>

            <figure className="m-0 mt-8">
              <img
                src={IMG_FONTAINE}
                alt="Fontaine en marbre blanc et mur en zellige noir à Marrakech, retrait du tartre avant et après"
                className="w-full h-auto rounded-lg"
                width={1400}
                height={970}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="text-sm text-gray-600 mt-2">
                Fontaine en marbre blanc et mur en zellige noir. Les deux matériaux s’entartrent de la même manière, et
                le dépôt se retire de la même manière : mécaniquement, par abrasion maîtrisée, sans acide.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Perimetre */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-[1.6rem] md:text-[2.25rem] font-bold mb-5" style={{ color: brand }}>
              Notre périmètre d’intervention
            </h2>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl">{PERIMETRE}</p>
          </div>
        </section>

        {/* Preparation */}
        <section className="py-12 px-4 md:px-8" style={{ backgroundColor: 'rgba(167,92,22,0.06)' }}>
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-[1.6rem] md:text-[2.25rem] font-bold mb-8" style={{ color: brand }}>
              La remise en état, et pourquoi l’acide en est exclu
            </h2>
            <div className="grid gap-5">
              {preparation.map((p) => (
                <article key={p.title} className="rounded-lg p-5 md:p-6" style={cardStyle}>
                  <h3 className="font-display text-xl md:text-2xl font-bold mb-3" style={{ color: brand }}>
                    {p.title}
                  </h3>
                  <p className="text-base text-gray-700 leading-relaxed">{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Cristallisation */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-[1.6rem] md:text-[2.25rem] font-bold mb-8" style={{ color: brand }}>
              La cristallisation, et pourquoi elle vient avant la protection
            </h2>
            <div className="grid gap-5">
              {cristallisation.map((c) => (
                <article key={c.title} className="rounded-lg p-5 md:p-6" style={cardStyle}>
                  <h3 className="font-display text-xl md:text-2xl font-bold mb-3" style={{ color: brand }}>
                    {c.title}
                  </h3>
                  <p className="text-base text-gray-700 leading-relaxed">{c.text}</p>
                </article>
              ))}
            </div>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl mt-6">
              La protection appliquée en dernier est en phase solvantée. Son odeur reste faible et se dissipe
              rapidement, ce qui la rend compatible avec un établissement en exploitation. Elle n’est pas filmogène :
              la pierre continue de respirer.
            </p>
          </div>
        </section>

        {/* Antiderapant */}
        <section className="py-12 px-4 md:px-8" style={{ backgroundColor: 'rgba(167,92,22,0.06)' }}>
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-[1.6rem] md:text-[2.25rem] font-bold mb-5" style={{ color: brand }}>
              Au sol, l’adhérence compte autant que l’éclat
            </h2>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl mb-4">
              Une surface très lisse et de l’eau forment toujours un couple à surveiller, quel que soit le matériau.
              Dans un établissement qui reçoit du public, la question n’est pas théorique : abords de piscine, salles
              de bain, halls d’entrée les jours de pluie, douches. C’est pourquoi nous la traitons séparément, au lieu
              de la laisser se régler toute seule.
            </p>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl mb-4">
              Le traitement antidérapant s’applique après la cristallisation. Il modifie la surface à l’échelle du
              micron, de façon à rompre le film d’eau sous le pied. Il ne pose aucun film, il ne change pas la couleur
              et il ne se voit pas. Il se décide zone par zone, avec vous : un salon n’a pas le même besoin qu’une
              margelle.
            </p>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl mb-4">
              Ce traitement a un domaine d’emploi précis, et nous préférons le dire plutôt que de le laisser croire
              universel : il agit sur le marbre cristallisé et sur les carreaux de céramique. Il ne s’applique pas à
              tous les sols. Sur une terre cuite brute, par exemple, la question de l’adhérence se traite autrement,
              parce que la surface n’est pas du tout la même.
            </p>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl mb-8">
              Nous ne disposons pas d’appareil de mesure normalisé, et nous ne publierons donc aucun chiffre que nous
              ne pouvons pas produire. Nous procédons par test comparatif documenté sur place : une zone traitée et une
              zone témoin, sol mouillé, comparées dans les mêmes conditions et devant vous.
            </p>

            <figure className="m-0">
              <img
                src={IMG_ANTIGLISS}
                alt="Sol en marbre mouillé traité antidérapant, pieds nus, dans un établissement à Marrakech"
                className="w-full h-auto rounded-lg"
                width={1040}
                height={1040}
                loading="lazy"
                decoding="async"
              />
              <figcaption className="text-sm text-gray-600 mt-2">
                Sol mouillé, pieds nus. Le traitement antidérapant ne se voit pas : c’est précisément ce qu’on lui
                demande.
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Mobilier et points d'eau */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-[1.6rem] md:text-[2.25rem] font-bold mb-5" style={{ color: brand }}>
              Mobilier, plans vasques et fontaines
            </h2>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl mb-4">
              Une part importante de nos chantiers marbre ne concerne pas des sols. Les tables, les consoles, les plans
              vasques et les fontaines posent d’autres contraintes, et elles méritent d’être traitées pour
              elles-mêmes.
            </p>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl mb-4">
              L’enjeu d’adhérence disparait, mais l’exposition chimique augmente. Un plan vasque reçoit chaque jour des
              cosmétiques, des parfums et de l’eau calcaire. Une table de restaurant reçoit du vin, des agrumes et des
              corps gras. Ce sont les agressions les plus dures pour un calcaire, et ce sont aussi les surfaces que
              l’on regarde de plus près, à trente centimètres, là où le moindre défaut se voit.
            </p>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl mb-8">
              En contrepartie, le choix de finition y est plus libre que sur un sol, puisque la question de la
              glissance ne se pose pas.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <figure className="m-0">
                <img
                  src={IMG_VASQUE}
                  alt="Plan vasque en marbre noir et or, remise en état et protection, à Marrakech"
                  className="w-full h-auto rounded-lg"
                  width={1400}
                  height={970}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="text-sm text-gray-600 mt-2">
                  Plan vasque en marbre noir et or. La brillance restaurée se lit au reflet de l’ampoule.
                </figcaption>
              </figure>
              <figure className="m-0">
                <img
                  src={IMG_TABLE}
                  alt="Table ronde en marbre, avant et après remise en état, dans un hôtel à Marrakech"
                  className="w-full h-auto rounded-lg"
                  width={1200}
                  height={832}
                  loading="lazy"
                  decoding="async"
                />
                <figcaption className="text-sm text-gray-600 mt-2">
                  Table en marbre. Les auréoles mates laissées par les agrumes et le vin sont des zones dissoutes, pas
                  des taches posées en surface.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Entretien */}
        <section className="py-12 px-4 md:px-8" style={{ backgroundColor: 'rgba(167,92,22,0.06)' }}>
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-[1.6rem] md:text-[2.25rem] font-bold mb-5" style={{ color: brand }}>
              Entretien : une cristallisation par an
            </h2>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl mb-4">
              Le repère d’une cristallisation par an vaut pour un sol fortement sollicité : hall d’entrée, circulation
              principale, réception, abords de restaurant. Ce n’est pas une règle universelle. Un salon, une suite ou
              une galerie peu fréquentée tiennent nettement plus longtemps, et il serait malhonnête de leur appliquer
              la même cadence. La fréquentation commande, pas le calendrier.
            </p>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl">
              Entre deux passages, le facteur décisif est le sable. C’est lui qui raye, pas les pas. Des tapis de
              propreté suffisamment longs aux entrées retiennent l’essentiel avant qu’il n’atteigne le marbre, et ils
              font plus pour la tenue d’un sol que n’importe quel produit d’entretien.
            </p>
          </div>
        </section>

        {/* Ce que nous ne faisons pas */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-[1.6rem] md:text-[2.25rem] font-bold mb-6" style={{ color: brand }}>
              Ce que nous ne faisons pas, et nous le disons avant le devis
            </h2>
            <ul className="grid gap-3 list-none p-0 m-0">
              {nonFaits.map((n) => (
                <li key={n} className="rounded-lg px-5 py-4 text-gray-800" style={cardStyle}>
                  {n}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-12 px-4 md:px-8" style={{ backgroundColor: 'rgba(167,92,22,0.06)' }}>
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-[1.6rem] md:text-[2.25rem] font-bold mb-8" style={{ color: brand }}>
              Questions fréquentes sur le marbre
            </h2>
            <div className="grid gap-5">
              {faqs.map((f) => (
                <article key={f.q} className="rounded-lg p-5 md:p-6" style={cardStyle}>
                  <h3 className="font-display text-lg md:text-xl font-bold mb-3" style={{ color: brand }}>
                    {f.q}
                  </h3>
                  <p className="text-base text-gray-700 leading-relaxed">{f.a}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pour aller plus loin */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-[1.6rem] md:text-[2.25rem] font-bold mb-6" style={{ color: brand }}>
              Pour aller plus loin
            </h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <article className="rounded-lg p-5" style={cardStyle}>
                <h3 className="font-display text-lg font-bold mb-2" style={{ color: brand }}>
                  Bejmat
                </h3>
                <p className="text-base text-gray-700 mb-3">
                  Le sol le plus répandu dans les riads et les hôtels de Marrakech, et celui qui demande le plus de
                  discernement au décapage.
                </p>
                <Link href="/nettoyage-bejmat-marrakech" className="font-semibold underline underline-offset-4" style={{ color: brand }}>
                  Voir la page bejmat
                </Link>
              </article>
              <article className="rounded-lg p-5" style={cardStyle}>
                <h3 className="font-display text-lg font-bold mb-2" style={{ color: brand }}>
                  Pierre de Taza
                </h3>
                <p className="text-base text-gray-700 mb-3">
                  Une pierre calcaire, grise ou beige, soumise aux mêmes règles que le marbre sur la question de
                  l’acide.
                </p>
                <Link href="/renovation-pierre-de-taza-marrakech" className="font-semibold underline underline-offset-4" style={{ color: brand }}>
                  Voir la page pierre de Taza
                </Link>
              </article>
              <article className="rounded-lg p-5" style={cardStyle}>
                <h3 className="font-display text-lg font-bold mb-2" style={{ color: brand }}>
                  Carreaux de ciment beldi
                </h3>
                <p className="text-base text-gray-700 mb-3">
                  Le motif vit dans l’épaisseur : l’abrasion s’y dose au dixième de millimètre.
                </p>
                <Link href="/renovation-carreaux-ciment-beldi-marrakech" className="font-semibold underline underline-offset-4" style={{ color: brand }}>
                  Voir la page carreaux beldi
                </Link>
              </article>
              <article className="rounded-lg p-5" style={cardStyle}>
                <h3 className="font-display text-lg font-bold mb-2" style={{ color: brand }}>
                  Temps et cycles
                </h3>
                <p className="text-base text-gray-700 mb-3">
                  Les repères de durée que nous utilisons pour construire un planning dans un établissement en
                  exploitation.
                </p>
                <Link href="/temps-cycles-entretien-sols-hotellerie" className="font-semibold underline underline-offset-4" style={{ color: brand }}>
                  Voir les temps et cycles
                </Link>
              </article>
            </div>
            <p className="text-base text-gray-700 mt-6">
              Nos chantiers marbre sont visibles dans{' '}
              <Link href="/showroom" className="font-semibold underline underline-offset-4" style={{ color: brand }}>
                nos réalisations
              </Link>
              , rubrique Marbre.
            </p>
          </div>
        </section>

        {/* CTA final */}
        <section className="py-14 px-4 md:px-8" style={{ backgroundColor: 'rgba(167,92,22,0.10)' }}>
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-[1.6rem] md:text-[2.25rem] font-bold mb-4" style={{ color: brand }}>
              Faire diagnostiquer votre marbre
            </h2>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed max-w-3xl mb-6">
              Le diagnostic est gratuit et sans engagement. Nous regardons la pierre, nous faisons une zone témoin si
              c’est utile, et il peut parfaitement conclure qu’il n’y a rien à faire pour l’instant.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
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
          </div>
        </section>
      </main>
    </div>
  );
}
