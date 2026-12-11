import { Link } from 'wouter';
import Navigation from '@/components/Navigation';

// Page dediee a la renovation et a la protection des sols en pierre de Taza.
// Page en francais uniquement, comme les deux pages precedentes : la cible est
// l'hotellerie marocaine. Le titre et la description sont geres par SEOUpdater
// (App.tsx) et par scripts/prerender.mjs, qui doivent rester identiques.

const PAGE_URL = 'https://nanoprotects.com/renovation-pierre-de-taza-marrakech/';
const SITE_URL = 'https://nanoprotects.com/';
const PHONE_DISPLAY = '+212 675 971 971';
const PHONE_TEL = '+212675971971';
// Message pre-rempli : sans lui, le visiteur arrive sur une conversation
// WhatsApp vide et doit rediger lui-meme, au moment precis ou il se decide.
// La pastille flottante le fait depuis le lot 1, ces boutons de page non.
const WHATSAPP_URL =
  'https://wa.me/212675971971?text=' +
  encodeURIComponent('Bonjour, je vous contacte depuis votre page sur la pierre de Taza.');

const VIDEO_MP4 = '/images/showroom/pierre-taza-test-eau-plage-piscine.mp4';
const VIDEO_POSTER = '/images/showroom/pierre-taza-test-eau-plage-piscine-poster.webp';

// Les trois photos du bandeau existent en 700 pixels dans le sous-dossier
// thumb, deja genere pour la galerie du showroom.
function vignetteTaza(src: string): string {
  const i = src.lastIndexOf('/');
  return `${src.slice(0, i)}/thumb${src.slice(i)}`;
}

const PUBLISHED = '2026-12-02';

const H1_FR = "Pierre de Taza : rénover un sol dégradé sans l’attaquer";
const DESCRIPTION = "Décapage, ponçage humide et protection des sols en pierre de Taza à Marrakech. Méthode à l’eau, sans décapant chimique, pour hôtels et riads.";

type Item = { title: string; text: string };
type Faq = { q: string; a: string };

const facts: string[] = [
  'Une pierre calcaire : aucun acide, à aucun moment',
  'Préparation mécanique à l’eau, sans décapant chimique',
  'Protection pénétrante, jamais un vernis',
];

const PERIMETRE =
  'Nous intervenons sur le sol en place : décapage des traitements et dépôts anciens, ponçage humide, reprise des joints, puis nettoyage et protection. Nous ne posons pas de sols neufs et nous ne remplaçons pas les carreaux.';

const degradations: Item[] = [
  {
    title: 'Autour des piscines et sur les terrasses',
    text:
      'C’est là que la pierre souffre le plus, et le coupable est souvent le plus discret : le sable. Rapporté sous les pieds, il agit comme un abrasif à chaque passage et dépolit la surface. S’y ajoutent les crèmes solaires et les huiles corporelles, qui pénètrent dans la porosité ouverte et y restent, puis l’eau de piscine qui s’évapore et laisse ses dépôts. Une plage qui a grisé n’est pas sale : elle est usée et chargée.',
  },
  {
    title: 'Dans les circulations intérieures',
    text:
      'Le passage finit par créer un voile terne dans les zones de marche, pendant que les zones protégées par le mobilier gardent leur aspect d’origine. Le contraste entre les deux est ce qui se voit en premier lors d’une visite, bien avant une tache isolée. À cela s’ajoutent les marques laissées par les pieds de meubles et les traces de produits d’entretien mal rincés.',
  },
  {
    title: 'En point bas et en pied de mur',
    text:
      'Un voile blanchâtre apparaît, parfois poudreux au toucher. Il vient de l’humidité qui traverse le support et dépose des sels en surface en s’évaporant. Le retirer est à notre portée. En revanche, tant que la cause de la remontée reste en place, le voile reviendra : nous le disons avant le devis, pas après.',
  },
];

const preparation: Item[] = [
  {
    title: 'Une abrasion progressive, et rien d’autre',
    text:
      'La préparation se fait mécaniquement, par abrasion diamantée menée en plusieurs étages de plus en plus fins : un passage qui coupe et retire ce qui doit partir, un passage intermédiaire qui affine, un passage de finition qui referme la surface. Chaque étage prépare le suivant, et sauter un étage se voit immédiatement sur le résultat final.',
  },
  {
    title: 'De l’eau, et aucun produit',
    text:
      'L’eau n’est pas un détail de confort, elle fait deux métiers à la fois : elle lubrifie la coupe et elle évacue les particules arrachées. Elle est renouvelée entre les étages, parce qu’une eau chargée fait recirculer l’abrasif usé et dégrade le résultat. Aucun décapant, aucun solvant et aucun acide n’interviennent à ce stade.',
  },
  {
    title: 'Une pierre lisse et une pierre bouchardée ne se préparent pas pareil',
    text:
      'Une finition adoucie accepte directement la séquence décrite ci-dessus. Une pierre rugueuse ou bouchardée demande un étage préliminaire plus mordant avant de pouvoir l’entamer, faute de quoi on polit les sommets sans jamais atteindre les creux. C’est une décision qui se prend sur place, la pierre sous les yeux, et jamais au téléphone.',
  },
  {
    title: 'Ce que nous n’abrasons jamais',
    text:
      'Un émail ne se ponce pas. Le zellige, les carrelages céramiques et les pierres polies miroir sont hors du périmètre de cette préparation : l’abrasion y détruirait précisément ce qui fait leur valeur. Sur ces surfaces, le travail porte sur les joints et sur les dépôts, pas sur la matière elle-même.',
  },
];

const nonFaits: string[] = [
  'Nous ne posons pas de sols neufs et nous ne remplaçons pas les carreaux.',
  'Sur le voile blanc, nous retirons le dépôt. Nous ne traitons pas la cause de la remontée d’humidité : si elle persiste, le voile revient.',
  'Nous ne revendiquons pas d’effet auto-nettoyant, qui relève d’une autre famille de produits.',
  'Nous ne nous réclamons d’aucune garantie de fabricant ni d’aucun laboratoire tiers. Ce que nous affirmons, nous l’avons constaté sur nos propres chantiers.',
];

const faqs: Faq[] = [
  {
    q: 'Peut-on nettoyer la pierre de Taza au vinaigre ou à un produit anticalcaire ?',
    a: 'Non, et c’est l’erreur la plus coûteuse que nous rencontrons. La pierre de Taza est un calcaire : un produit acide ne la tache pas, il la dissout en surface. Le dommage n’est pas une salissure que l’on rattrape au lavage suivant, c’est une perte de matière. La zone devient mate, plus rugueuse, et elle se resalit ensuite plus vite parce qu’elle est devenue plus ouverte. Un sol nettoyé à l’acide pendant deux ans demande une reprise mécanique, pas un nettoyage.',
  },
  {
    q: 'Faut-il poncer systématiquement ?',
    a: 'Non. Le ponçage répond à une usure, à un voile incrusté ou à un ancien traitement à retirer. Si le sol est simplement encrassé, un nettoyage suffit et nous le disons. Le ponçage retire de la matière : il se justifie quand il n’y a pas d’autre moyen d’atteindre une surface saine, jamais par principe.',
  },
  {
    q: 'Combien de temps le sol est-il indisponible ?',
    a: 'Cela dépend de la surface, de son état et de l’organisation retenue avec vous, notamment du découpage en zones qui permet de garder une partie du passage ouverte. Les repères de durée que nous utilisons pour construire un planning sont publiés sur notre page consacrée aux temps et cycles d’entretien.',
  },
  {
    q: 'La protection change-t-elle l’aspect de la pierre ?',
    a: 'Cela dépend de la finition que vous choisissez. La protection invisible ne change rien : la pierre garde exactement sa teinte et son grain, et ce qui vous paraitra plus beau viendra du nettoyage et du ponçage, pas du produit. La protection sublimée, elle, ravive volontairement les couleurs et donne un effet mouillé durable. Aucune des deux ne pose de film brillant en surface, et aucune ne devra être décapée plus tard.',
  },
  {
    q: 'Comment choisir entre la finition invisible et la finition sublimée ?',
    a: 'Regardez deux choses. L’aspect d’abord : voulez-vous que la pierre reste exactement comme elle est, ou qu’elle prenne une profondeur de couleur et un effet mouillé ? Les conditions du chantier ensuite : la finition invisible est sans odeur et contient moins de 2 g/l de composés organiques volatils, la sublimée en contient moins de 160 g/l dans un éco-solvant, avec une odeur très faible. Dans un patio occupé ou une suite à rendre le soir même, cela peut suffire à trancher. Nous faisons systématiquement un essai sur une zone témoin avant de décider avec vous.',
  },
  {
    q: 'Et si un vernis a déjà été posé sur le sol ?',
    a: 'Il faut le retirer avant toute chose, car rien ne tient durablement sur un film qui, lui, ne tient plus. Nous le faisons mécaniquement, à l’eau. C’est faisable, mais c’est plus long qu’un sol jamais verni, et cette durée supplémentaire se paie en jours de sol indisponible. C’est la raison pour laquelle nous déconseillons les finitions filmogènes sur les sols traditionnels.',
  },
  {
    q: 'À quelle fréquence faut-il renouveler la protection ?',
    a: 'Il n’y a pas de réponse unique, et nous nous méfions de ceux qui en donnent une. La fréquence dépend du passage, de l’exposition au soleil et à l’eau, et du protocole d’entretien courant appliqué par vos équipes. Elle se fixe après la visite, et elle est écrite dans le devis.',
  },
  {
    q: 'Le voile blanc va-t-il revenir ?',
    a: 'Si la cause de la remontée d’humidité est toujours là, oui. Nous retirons le dépôt, nous ne traitons pas l’origine de l’humidité dans le support. Nous préférons vous le dire avant la signature plutôt que de vous laisser le découvrir six mois plus tard.',
  },
  {
    q: 'Intervenez-vous dans un établissement en exploitation ?',
    a: 'Oui, et c’est précisément ce que permet une préparation faite à l’eau sans décapant chimique : pas d’odeur de solvant dans un patio occupé, pas d’effluent chimique dans vos évacuations, pas d’aile à évacuer. Le chantier se découpe en zones et s’organise sur vos horaires creux.',
  },
];

// Les deux finitions proposees. La difference est esthetique pour le client
// qui regarde le sol, et operationnelle pour un etablissement en exploitation :
// l'une est sans odeur et quasi sans COV, l'autre contient un eco-solvant.
type Finition = { nom: string; rendu: string; chimie: string; cov: string; odeur: string };

const finitions: Finition[] = [
  {
    nom: 'Protection invisible',
    rendu: 'Ne change rien a l’aspect de la pierre. Teinte, mat et grain restent identiques.',
    chimie: 'Copolymere acrylique fluore en phase aqueuse, sans solvant petrolier et sans silicone.',
    cov: 'moins de 2 g/l',
    odeur: 'sans odeur',
  },
  {
    nom: 'Protection sublimee',
    rendu: 'Ravive les couleurs et donne un effet mouille durable. La pierre parait plus profonde.',
    chimie: 'Melange de polysiloxane en eco-solvant, non filmogene, le support reste respirant.',
    cov: 'moins de 160 g/l',
    odeur: 'tres faible a nulle a l’application',
  },
];

function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export default function RenovationPierreTaza() {
  const brand = '#A33215';
  const cardStyle = { backgroundColor: 'rgba(255,255,255,0.92)', border: '1px solid rgba(167,92,22,0.25)' };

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
    author: { '@type': 'Organization', name: 'NanoProtects', url: SITE_URL },
    publisher: {
      '@type': 'Organization',
      name: 'NanoProtects',
      url: SITE_URL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Q.I. Sidi Ghanem, N°158, B44',
        addressLocality: 'Marrakech',
        addressRegion: 'Marrakech-Safi',
        postalCode: '40000',
        addressCountry: 'MA',
      },
    },
    about: [
      { '@type': 'Thing', name: 'Pierre de Taza' },
      { '@type': 'Thing', name: 'Rénovation de sols en pierre calcaire' },
      { '@type': 'Thing', name: 'Protection hydrofuge et oléofuge des sols' },
    ],
  };

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Rénovation et protection des sols en pierre de Taza',
    serviceType: 'Décapage, ponçage humide, nettoyage et protection de la pierre de Taza',
    description: DESCRIPTION,
    url: PAGE_URL,
    provider: {
      '@type': 'LocalBusiness',
      name: 'NanoProtects',
      telephone: PHONE_TEL,
      url: SITE_URL,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Q.I. Sidi Ghanem, N°158, B44',
        addressLocality: 'Marrakech',
        addressRegion: 'Marrakech-Safi',
        postalCode: '40000',
        addressCountry: 'MA',
      },
    },
    areaServed: [
      { '@type': 'City', name: 'Marrakech' },
      { '@type': 'Country', name: 'Maroc' },
    ],
  };

  const videoLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: 'Pierre de Taza, test à l’eau : zone non traitée contre zone traitée',
    description:
      'Démonstration filmée sur une plage de piscine en pierre de Taza à Marrakech. La même eau est versée sur une zone non traitée, où elle pénètre et laisse une auréole sombre, et sur une zone traitée, où elle reste en surface.',
    thumbnailUrl: [SITE_URL.replace(/\/$/, '') + VIDEO_POSTER],
    contentUrl: SITE_URL.replace(/\/$/, '') + VIDEO_MP4,
    // Date-heure complete avec fuseau, exigee par Google pour uploadDate.
    uploadDate: '2026-12-02T10:00:00Z',
    duration: 'PT11S',
    inLanguage: 'fr',
    publisher: { '@type': 'Organization', name: 'NanoProtects', url: SITE_URL },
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
      { '@type': 'ListItem', position: 2, name: 'Pierre de Taza', item: PAGE_URL },
    ],
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8f3ec' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(serviceLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(videoLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbLd) }} />

      <Navigation />

      <main id="main-content">
        {/* Introduction */}
        <section className="pt-32 pb-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-wide mb-3" style={{ color: '#A75C16' }}>
              Matériau · Pierre de Taza
            </p>
            <h1 className="font-display text-[2rem] md:text-[3.25rem] font-bold leading-tight mb-6" style={{ color: brand }}>
              {H1_FR}
            </h1>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mb-4">
              Une plage de piscine qui a grisé, un dallage qui boit l’eau et garde une auréole pendant des heures, des
              taches de crème solaire qui ne partent plus. La pierre de Taza est partout à Marrakech, et c’est aussi la
              pierre que l’on abîme le plus vite, le plus souvent en voulant bien faire.
            </p>
            <p className="text-base text-gray-600 max-w-3xl mb-8">
              Cette page décrit ce que nous faisons sur un sol en pierre de Taza dégradé, comment nous le faisons, et
              surtout ce que nous ne faisons pas.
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
          </div>
        </section>

        {/*
          Bandeau photo.

          Cette page comptait 2 230 mots et pas une seule photo : seulement
          une video, en bas. Les trois images ci-dessous dormaient depuis des
          mois dans le fonds LinkedIn. Celle de la plage de piscine porte deja
          les mentions "Non traite" et "Traitement hydrofuge et oleofuge"
          incrustees : c'est la demonstration la plus claire du fonds, et elle
          est sur le materiau de cette page.
        */}
        <section className="py-10 px-4 md:px-8" style={{ backgroundColor: 'rgba(167,92,22,0.07)' }}>
          <div className="max-w-5xl mx-auto">
            <ul className="grid md:grid-cols-3 gap-5 list-none p-0 m-0">
              {[
                {
                  src: '/images/showroom/pierre-taza-plage-piscine-traite-non-traite.webp',
                  h: 485,
                  alt: 'Plage de piscine en pierre de Taza, zone non traitée et zone hydrofuge et oléofuge, Marrakech',
                  legende: 'Plage de piscine. À gauche la zone non traitée, à droite la zone hydrofuge et oléofuge. Même eau, même sol, au même instant.',
                },
                {
                  src: '/images/showroom/pierre-taza-grise-patio-arcades.webp',
                  h: 390,
                  alt: 'Dalles de pierre de Taza grise dans un patio à arcades, avant et après rénovation, Marrakech',
                  legende: 'Patio à arcades en pierre de Taza grise. La pierre se rencontre en gris et en beige : les deux reçoivent le même traitement.',
                },
                {
                  src: '/images/showroom/pierre-taza-mur-salle-de-bain-coulures.webp',
                  h: 485,
                  alt: 'Mur de salle de bain en pierre de Taza, retrait des coulures et protection hydrofuge, Marrakech',
                  legende: 'Mur de salle de bain. Retrait des coulures, puis protection hydrofuge. La pierre garde son aspect mat.',
                },
              ].map((p) => (
                <li key={p.src} className="rounded-lg overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.92)', border: '1px solid rgba(167,92,22,0.25)' }}>
                  {/*
                    Deux largeurs declarees, et le navigateur choisit.

                    Ces trois cases font environ 326 pixels de large a l'ecran.
                    La page servait le fichier de 1400 pixels a tout le monde,
                    soit 423 Ko pour les trois. Un ecran ordinaire n'a besoin
                    que de la version 700, qui pese 105 Ko a elle trois, et un
                    ecran retina prend la version 1400 comme avant. Personne ne
                    perd en qualite, et la plupart des visiteurs economisent
                    318 Ko.
                  */}
                  <img
                    src={vignetteTaza(p.src)}
                    srcSet={`${vignetteTaza(p.src)} 700w, ${p.src} 1400w`}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    alt={p.alt}
                    className="w-full h-44 object-cover"
                    width={700}
                    height={p.h}
                    loading="lazy"
                    decoding="async"
                  />
                  <p className="text-sm text-gray-700 leading-relaxed p-4">{p.legende}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Une pierre calcaire */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: brand }}>
              Une pierre calcaire, et tout découle de là
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4 max-w-3xl">
              La pierre de Taza est un calcaire sédimentaire extrait des carrières de la région d’Oued Amlil, dans la
              province de Taza. Ce seul fait commande tout le reste du traitement.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4 max-w-3xl">
              Calcaire veut dire une chose simple et lourde de conséquences : la pierre réagit à l’acide. Un détartrant,
              du vinaigre, un nettoyant anticalcaire ou un produit de fin de chantier acide ne salissent pas la pierre,
              ils l’attaquent. Ce qui disparaît n’est pas une tache, c’est de la matière.
            </p>
            <p className="text-gray-700 leading-relaxed max-w-3xl">
              Le résultat est une zone mate, plus rugueuse que le reste, qui se resalit ensuite plus vite parce qu’elle
              est devenue plus ouverte. Aucun lavage ne la rattrape : il faut reprendre la surface mécaniquement. C’est
              la raison pour laquelle nous n’employons aucun acide, à aucune étape de notre intervention.
            </p>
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
            <p className="text-gray-700 leading-relaxed mt-4 max-w-3xl">
              Nous préférons une phrase courte et vérifiable à une liste de prestations que personne ne lit. Si votre
              chantier demande davantage, nous vous le disons et nous ne le prenons pas.
            </p>
          </div>
        </section>

        {/* Preparation */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: brand }}>
              La préparation se fait à l’eau, sans décapant chimique
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6 max-w-3xl">
              C’est la partie du métier que l’on ne voit pas sur une photo, et c’est pourtant celle qui décide du
              résultat et de sa durée. Nous ne divulguons pas nos réglages ni nos fournisseurs, mais voici le principe
              et la raison de chaque étape.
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
              Pour un établissement en exploitation, l’absence de décapant chimique n’est pas un argument écologique de
              façade, c’est une contrainte d’exploitation en moins : pas d’odeur de solvant dans un patio occupé, pas
              d’effluent chimique dans vos évacuations, pas d’aile à fermer le temps que ça sèche.
            </p>
          </div>
        </section>

        {/* Protection */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: brand }}>
              La protection n’est pas un vernis, et c’est tout le sujet
            </h2>
            <p className="text-gray-700 leading-relaxed mb-4 max-w-3xl">
              Notre protection est pénétrante et non filmogène. Elle entre dans la porosité de la pierre au lieu de
              poser une couche par-dessus, et le support reste perméable à l’air et à la vapeur d’eau.
            </p>
            <p className="text-gray-700 leading-relaxed mb-5 max-w-3xl">
              Elle existe en deux finitions, au choix. La différence saute aux yeux sur le sol, mais elle compte aussi
              pour un établissement en exploitation, et c’est souvent ce second critère qui tranche.
            </p>
            <ul className="grid md:grid-cols-2 gap-4 list-none p-0 m-0 mb-6">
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
            <p className="text-gray-700 leading-relaxed mb-4 max-w-3xl">
              Les deux sont non filmogènes, incolores au sens où elles ne jaunissent pas, et résistent aux UV. Aucune
              des deux ne pose de film à décaper plus tard.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4 max-w-3xl">
              Un vernis fait exactement l’inverse. Au début, l’effet est spectaculaire et le sol brille. Ensuite le film
              s’use là où l’on marche, blanchit, puis s’écaille par plaques. Et surtout, il faut le retirer entièrement
              avant de pouvoir refaire quoi que ce soit de durable.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4 max-w-3xl">
              Nous sommes régulièrement passés derrière un film posé par un tiers. Le retirer est faisable, nous le
              faisons mécaniquement et à l’eau, mais cela prend nettement plus de temps qu’un sol jamais verni. Ce temps
              supplémentaire ne se paie pas en produit, il se paie en jours pendant lesquels la surface n’est pas
              exploitable.
            </p>
            <p className="text-gray-700 leading-relaxed max-w-3xl">
              Nous ne revendiquons pas d’effet auto-nettoyant : cela désigne une autre famille de produits, que nous
              n’utilisons pas.
            </p>
          </div>
        </section>

        {/* Preuve video */}
        <section className="py-12 px-4 md:px-8">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ color: brand }}>
              La preuve tient en onze secondes
            </h2>
            <div className="grid md:grid-cols-2 gap-6 items-start">
              {/* Video verticale : hauteur plafonnee, sinon elle ecrase la mise
                  en page sur ordinateur ou la colonne fait pres de 600 px. */}
              {/* Video verticale : conteneur a hauteur fixe, la video s'y inscrit
                  en hauteur. Sans cela, une video 480 x 848 ecrase la mise en
                  page sur ordinateur. */}
              <div
                className="rounded-lg overflow-hidden flex items-center justify-center h-[440px] md:h-[480px]"
                style={{ ...cardStyle, backgroundColor: '#2b2b2b' }}
              >
                {/*
                  preload="metadata" et non "none".

                  Avec "none", le navigateur ne telecharge strictement rien tant
                  que le visiteur n'a pas appuye sur lecture : ni l'en-tete, ni
                  la duree. Au clic il doit ouvrir la connexion, lire l'en-tete,
                  puis commencer a remplir le tampon, le tout pendant que l'ecran
                  reste fige sans aucun retour. Sur une ligne lente cela fait
                  plusieurs secondes de vide, et c'est exactement ce qui faisait
                  croire que la video de cette page etait cassee alors que la
                  meme video jouait sans probleme dans le showroom.

                  "metadata" ne telecharge que l'en-tete, quelques kilo-octets,
                  ce qui donne la duree, la premiere image et un demarrage
                  immediat au clic. C'est le reglage qu'utilise deja la
                  visionneuse du showroom, celle qui fonctionne.
                */}
                {/*
                  muted ajoute pour aligner cet element sur celui du showroom.

                  Exactement le meme fichier joue sans probleme dans la
                  visionneuse du showroom sous Firefox, et reste fige ici. La
                  seule difference entre les deux elements portait sur la
                  politique media du navigateur : celui du showroom est muted,
                  celui-ci ne l'etait pas. Firefox refuse d'engager la lecture
                  d'une piste sonore quand le site est classe en lecture
                  automatique bloquee, et selon le reglage du site ce refus peut
                  s'etendre a une lecture demandee par l'utilisateur.

                  La video est une demonstration de tenue a l'eau sur pierre de
                  Taza : elle n'a aucun contenu sonore utile, la couper ne retire
                  donc rien au visiteur.
                */}
                <video
                  src={VIDEO_MP4}
                  poster={VIDEO_POSTER}
                  className="h-full w-auto max-w-full"
                  controls
                  muted
                  playsInline
                  preload="metadata"
                />
              </div>
              <div>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Même dalle, même eau, même instant. Sur la zone non traitée, l’eau pénètre et laisse une auréole
                  sombre qui mettra des heures à partir. Sur la zone traitée, elle reste en surface.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Autour d’une piscine, ce détail décide de tout. L’eau qui pénètre n’entre jamais seule : elle emporte
                  avec elle la crème solaire, les huiles corporelles et les résidus organiques. Ce qui ne pénètre pas ne
                  tache pas.
                </p>
                <p className="text-sm text-gray-600">
                  Essai réalisé sur une plage de piscine en pierre de Taza à Marrakech. Nous ne nommons pas
                  l’établissement.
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
              Questions fréquentes sur la pierre de Taza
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
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Carreaux de ciment beldi</h3>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Autre matériau, autre limite : le motif vit dans l’épaisseur du carreau et l’abrasion se dose.
                </p>
                <Link href="/renovation-carreaux-ciment-beldi-marrakech" className="font-semibold underline underline-offset-4" style={{ color: brand }}>
                  Voir la page carreaux beldi
                </Link>
              </li>
              <li className="rounded-lg p-5" style={cardStyle}>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Temps, cycles et fréquences</h3>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Les repères de durée du secteur, en mètres et en minutes, pour construire un planning de chantier
                  réaliste.
                </p>
                <Link href="/temps-cycles-entretien-sols-hotellerie" className="font-semibold underline underline-offset-4" style={{ color: brand }}>
                  Voir les repères
                </Link>
              </li>
              <li className="rounded-lg p-5" style={cardStyle}>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Classement hôtelier et état des sols</h3>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Ce que la réforme du classement exige de l’état des sols des hôtels et des riads au Maroc.
                </p>
                <Link href="/classement-hotelier-maroc-etat-des-sols" className="font-semibold underline underline-offset-4" style={{ color: brand }}>
                  Lire la page
                </Link>
              </li>
              <li className="rounded-lg p-5" style={cardStyle}>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Nos réalisations</h3>
                <p className="text-gray-700 leading-relaxed mb-3">
                  Les avant et après de nos chantiers à Marrakech, par matériau, dont la pierre de Taza.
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
              Faire diagnostiquer votre sol en pierre de Taza
            </h2>
            <p className="text-gray-700 leading-relaxed mb-6 max-w-3xl">
              Le diagnostic se fait sur place et il est gratuit. Nous regardons l’état réel de la pierre, nous vous
              disons ce qui relève du nettoyage et ce qui relève du ponçage, et nous vous disons aussi quand il n’y a
              rien à faire.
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
