import { Link } from 'wouter';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { SiFacebook, SiLinkedin, SiInstagram } from 'react-icons/si';

// Libelle du premier bouton du bandeau.
// Il nommait le bejmat jusqu'au 5 decembre 2026. Le premier ecran designait
// alors trois fois ce seul materiau (image, liste, bouton) et se lisait comme
// une specialite exclusive. Le bouton nomme desormais le service et ouvre sur
// le carrefour matiere, ou les quatre pages dediees sont en tete.
const expertisesLabels: Record<string, string> = {
  fr: 'Nettoyage & Protection',
  en: 'Cleaning & Protection',
  ar: 'التنظيف والحماية',
  es: 'Limpieza & Protección',
};

// La bande de preuves, sous le bandeau. Chaque matiere mene a sa page dediee
// quand elle existe, sinon au showroom deja filtre sur sa rubrique.
const bandeau: { nom: string; img: string; href: string }[] = [
  { nom: 'Bejmat',          img: 'bejmat-patio-decapage-vernis-10-ans',          href: '/nettoyage-bejmat-marrakech' },
  { nom: 'Pierre de Taza',  img: 'pierre-taza-plage-piscine-traite-non-traite',      href: '/renovation-pierre-de-taza-marrakech' },
  { nom: 'Carreaux beldi',  img: 'carreaux-beldi-motif-floral-terrasse',         href: '/renovation-carreaux-ciment-beldi-marrakech' },
  { nom: 'Marbre',          img: 'marbre-fontaine-blanche-coulures-rouille',       href: '/renovation-marbre-marrakech' },
  { nom: 'Zellige',         img: 'zellige-bassin-vert-detartrage',             href: '/showroom/?matiere=Zellige' },
  { nom: 'Dess',            img: 'dess-rooftop-riad-medina-terrasse',            href: '/showroom/?matiere=Dess' },
  { nom: 'Granito',         img: 'granito-sol-hall-avant-apres',                 href: '/showroom/?matiere=Granito' },
  { nom: 'Céramique',       img: 'ceramique-mur-douche-hydrofuge-sublimant',     href: '/showroom/?matiere=C%C3%A9ramique' },
  { nom: 'Métal',           img: 'cuivre-laiton-plateau-anti-oxydation',         href: '/showroom/?matiere=M%C3%A9tal' },
  { nom: 'Minéralisation',  img: 'mineralisation-mur-riad-hauteur', href: '/showroom/?matiere=Min%C3%A9ralisation' },
];

const BRAND = '#A33215';
const CUIVRE = '#A75C16';
const cardStyle = { backgroundColor: 'rgba(255,255,255,0.92)', border: '1px solid rgba(167,92,22,0.25)' };

/**
 * Matieres traitees. Celles qui ont leur page dediee pointent dessus,
 * les autres renvoient vers la section correspondante du hub.
 */
const materiaux: { nom: string; texte: string; href: string }[] = [
  {
    nom: 'Bejmat',
    texte: 'Terre cuite poreuse, souvent recouverte d’un vernis qu’il faut retirer avant toute protection.',
    href: '/nettoyage-bejmat-marrakech',
  },
  {
    nom: 'Carreaux de ciment beldi',
    texte: 'Le motif vit dans l’épaisseur de la couche colorée : l’abrasion se dose, sinon le dessin disparaît.',
    href: '/renovation-carreaux-ciment-beldi-marrakech',
  },
  {
    nom: 'Pierre de Taza',
    texte: 'Pierre calcaire marocaine, sensible aux taches grasses et au calcaire des abords de piscine.',
    href: '/renovation-pierre-de-taza-marrakech',
  },
  {
    nom: 'Zellige',
    texte: 'L’émail ne se tache pas, les joints si. Détartrage puis protection des joints et du support.',
    href: '/materiaux-expertises',
  },
  {
    nom: 'Marbre',
    texte: 'Surface polie et très peu poreuse : cristallisation une fois par an, puis protection adaptée.',
    href: '/materiaux-expertises#besoin-marbre',
  },
  {
    nom: 'Textiles',
    texte: 'Rideaux, moquettes, mobilier tapissé. Nettoyage sur site par injection-extraction, sans démontage.',
    href: '/materiaux-expertises#besoin-textile',
  },
];

const methode: { numero: string; titre: string; texte: string }[] = [
  {
    numero: '1',
    titre: 'Diagnostic',
    texte:
      'Nous venons voir le sol. Nature du support, porosité, nature des salissures, présence d’un ancien traitement ou d’un vernis, contraintes d’exploitation. Le diagnostic est gratuit et sans engagement, et il peut conclure qu’il n’y a rien à faire.',
  },
  {
    numero: '2',
    titre: 'Rénovation',
    texte:
      'Décapage, ponçage humide et reprise des joints selon ce que le support demande. La préparation est mécanique et se fait à l’eau, sans décapant chimique. C’est l’étape la plus longue, et celle qui décide du résultat final.',
  },
  {
    numero: '3',
    titre: 'Protection',
    texte:
      'Application d’une protection hydrofuge et oléofuge non filmogène : elle pénètre dans le support au lieu de former un film en surface, donc la matière continue de respirer et garde son aspect d’origine. Elle s’entretient par cycles plutôt qu’elle ne s’épuise : sur un sol d’exploitation intensive, une première intervention à 24 mois, puis tous les 36 mois.',
  },
];

const faq: { q: string; a: string }[] = [
  {
    q: 'Qu’est-ce que NanoProtects ?',
    a: 'NanoProtects est une entreprise de Marrakech, fondée en 2019, spécialisée dans le nettoyage en profondeur et la protection nanotechnologique des surfaces. Nous intervenons dans les hôtels, les riads et les résidences de prestige à Marrakech et dans tout le Maroc, sur le bejmat, le zellige, les carreaux de ciment beldi, la pierre de Taza, le marbre et les textiles.',
  },
  {
    q: 'Combien de temps dure la protection ?',
    a: 'Elle ne s’arrête pas d’un coup, elle s’entretient. La durée réelle dépend du passage, de l’exposition, intérieure ou extérieure, au soleil et à l’eau, et de l’entretien courant. Sur bejmat, le premier entretien intervient à 24 mois, puis tous les 36 mois. Sur marbre, la cristallisation se refait une fois par an.',
  },
  {
    q: 'Est-ce que la protection change l’aspect du sol ?',
    a: 'Cela dépend de la finition choisie. La protection invisible ne modifie ni la couleur ni la brillance : le sol ressort comme il était, en propre. La finition sublimée ravive les couleurs et donne une profondeur de ton. Le choix est esthétique, la protection est la même.',
  },
  {
    q: 'Faut-il fermer l’établissement pendant les travaux ?',
    a: 'Non dans la plupart des cas. Nous travaillons par zones dans des établissements en exploitation, en nous calant sur vos créneaux. Ce qui coûte du temps n’est pas la protection, qui s’applique vite, mais la préparation du support : un sol verni ou très encrassé demande plusieurs jours de décapage avant de pouvoir être protégé.',
  },
  {
    q: 'Le sol devient-il autonettoyant ?',
    a: 'Non, et personne ne devrait vous le promettre. La protection limite la pénétration des liquides et des corps gras, ce qui rend le nettoyage plus rapide et plus efficace. Le sol doit toujours être nettoyé. Ce qui change, c’est l’effort nécessaire pour le faire et le fait que les taches ne s’installent plus dans la matière.',
  },
];

function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export default function Home() {
  const { t, language } = useLanguage();
  const libelleExpertises = expertisesLabels[language] ?? expertisesLabels.fr;
  const fr = language === 'fr';

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <div className="w-full">
      <Navigation />

      {/* Le fond est pilote par la classe np-hero (client/src/index.css) :
          une image taillee pour le portrait, une autre pour le paysage.
          L'ancien fond etait une ambiance generique qui ne montrait aucun
          chantier. Celui-ci est un sol en bejmat dont la moitie droite est
          traitee, photographie en une seule prise. Les mentions AVANT et
          APRES sont en HTML et non incrustees : elles ne peuvent donc pas
          etre rognees par le cadrage, quel que soit l'ecran. */}
      <section className="np-hero relative h-screen flex flex-col items-center justify-between w-full pt-20">
        {/* Voile en degrade, dense a gauche sous le texte et leger a droite.
            Un voile plat a 55 % ecrasait l'ecart de couleur entre la partie
            non traitee et la partie traitee, c'est-a-dire exactement ce que
            la photo doit montrer. */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(100deg, rgba(58,26,4,0.70) 0%, rgba(58,26,4,0.54) 32%, rgba(92,50,13,0.20) 62%, rgba(92,50,13,0.04) 100%)',
          }}
        />
        <div className="np-marques" aria-hidden="true">
          <span className="np-m np-m-g">AVANT</span>
          <span className="np-m np-m-d">APRÈS</span>
        </div>

        <div className="relative z-10 container max-w-5xl px-6 text-left flex-1 flex items-center">
          <div>
            <h1
              className="font-display text-[1.75rem] sm:text-[2.5rem] md:text-[3.5rem] font-bold text-white mb-8 leading-tight"
              dangerouslySetInnerHTML={{ __html: t.hero.title }}
            />
            <p
              className="text-white/90 text-[1.125rem] md:text-[1.5rem] max-w-3xl mb-12 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: t.hero.subtitle }}
            />
            <div className="flex flex-col gap-4 w-fit md:gap-4 gap-3">
              {/* asChild : le bouton est rendu comme un vrai lien.
                  Avant, c'etait un <button> avec onClick : aucun moteur ne
                  voyait de lien partant de la page d'accueil. */}
              <Button
                size="lg"
                asChild
                className="text-lg px-6 py-6 justify-center whitespace-nowrap border-2 btn-brand md:text-lg text-base md:px-6 px-4 md:py-6 py-4"
              >
                <Link href="/materiaux-expertises">{libelleExpertises}</Link>
              </Button>
              <Button
                size="lg"
                asChild
                className="text-lg px-6 py-6 font-semibold justify-center whitespace-nowrap border-2 btn-brand md:text-lg text-base md:px-6 px-4 md:py-6 py-4"
              >
                <Link href="/showroom">{t.hero.realizationsButton}</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="text-lg px-6 py-6 bg-transparent hover:bg-white/10 text-white border-2 border-[#A75C16] backdrop-blur-sm font-semibold justify-center whitespace-nowrap md:text-lg text-base md:px-6 px-4 md:py-6 py-4"
              >
                <Link href="/contact">{t.hero.cta}</Link>
              </Button>
            </div>

            {/* Renvoi vers la page reglementaire. Francais uniquement : la page n'existe qu'en francais. */}
            {fr && (
              <Link
                href="/classement-hotelier-maroc-etat-des-sols"
                className="inline-flex items-center gap-2 mt-5 font-semibold text-sm md:text-base transition-colors"
                style={{ color: '#F7E6D2', textShadow: '0 1px 3px rgba(0,0,0,0.45)' }}
              >
                <span className="underline underline-offset-4">Classement hôtelier : vos sols sont inspectés</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            )}
          </div>
        </div>

        <div className="absolute bottom-4 left-0 right-0 z-10 flex justify-center items-center gap-6 md:gap-8 md:bottom-2">
          <a href="https://web.facebook.com/NanoProtects" target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-[#A75C16] transition-all duration-300 hover:scale-110 p-1" aria-label="Visit NanoProtects on Facebook">
            <SiFacebook className="w-7 h-7" aria-hidden="true" focusable="false" />
          </a>
          <a href="https://www.linkedin.com/company/nanoprotects" target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-[#A75C16] transition-all duration-300 hover:scale-110 p-1" aria-label="Visit NanoProtects on LinkedIn">
            <SiLinkedin className="w-7 h-7" aria-hidden="true" focusable="false" />
          </a>
          <a href="https://www.instagram.com/nanoprotects" target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-[#A75C16] transition-all duration-300 hover:scale-110 p-1" aria-label="Visit NanoProtects on Instagram">
            <SiInstagram className="w-7 h-7" aria-hidden="true" focusable="false" />
          </a>
        </div>
      </section>


      {/* La bande des matieres, juste sous le bandeau.
          Le premier ecran montre un seul materiau, ce qui se lit comme une
          specialite exclusive. Cette bande repond "sur quoi d'autre" par la
          preuve en image plutot que par une enumeration, et elle fait partir
          dix liens internes de la page d'accueil au lieu de trois. */}
      <section className="py-10 px-4 md:px-8" style={{ backgroundColor: '#fbf6ef', borderBottom: '1px solid #eadfd0' }}>
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-xs md:text-sm font-bold uppercase tracking-[0.17em] mb-6" style={{ color: '#8a6a46' }}>
            Ce que nous traitons
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 list-none p-0 m-0">
            {bandeau.map((m) => (
              <li key={m.nom}>
                <Link
                  href={m.href}
                  className="block rounded-lg overflow-hidden bg-white no-underline"
                  style={{ boxShadow: '0 3px 10px rgba(60,35,10,0.13)' }}
                >
                  {/* Jeu d'images dedie a la bande : deja recadre en 3/2 et
                      taille pour l'affichage reel, environ 230 px sur grand
                      ecran. Les vignettes du showroom faisaient 700 px de
                      large, dont une en portrait de 100 Ko affichee recadree :
                      576 Ko au total contre 308 ici, sans difference visible. */}
                  <img
                    src={`/images/showroom/bande/${m.img}.webp`}
                    alt={`${m.nom}, avant et après traitement`}
                    className="w-full aspect-[3/2] object-cover"
                    width={520}
                    height={347}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="block text-center text-xs md:text-sm font-semibold py-2 px-1 leading-tight" style={{ color: '#5a3a16' }}>
                    {m.nom}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/*
        Le corps de la page d'accueil.

        Jusqu'au 3 decembre 2026 cette page s'arretait au bandeau ci-dessus :
        146 mots lisibles et aucun titre de section, alors que les pages
        materiau en comptent de 1 000 a 2 300. C'est pourtant cette page que
        Google doit choisir pour la requete "nanoprotects", et elle ne lui
        donnait presque rien. Des annuaires tiers decrivaient l'entreprise
        mieux qu'elle ne se decrivait elle-meme, et se classaient devant elle.

        Francais uniquement, comme les pages materiau et le menu deroulant :
        c'est la version francaise qui est pre-rendue a l'adresse canonique et
        donc celle que les moteurs indexent. Les traductions viendront quand
        le contenu sera stabilise.
      */}
      {fr && (
        <main style={{ backgroundColor: '#f8f3ec' }}>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqJsonLd) }} />

          {/* Identite */}
          <section className="py-14 px-4 md:px-8">
            <div className="max-w-5xl mx-auto">
              <p className="text-sm font-semibold uppercase tracking-wide mb-3" style={{ color: CUIVRE }}>
                Marrakech, depuis 2019
              </p>
              <h2 className="font-display text-2xl md:text-4xl font-bold mb-6 leading-tight" style={{ color: BRAND }}>
                NanoProtects, nettoyage et protection des surfaces traditionnelles marocaines
              </h2>
              <div className="max-w-3xl space-y-4 text-gray-800 text-lg leading-relaxed">
                <p>
                  NanoProtects intervient dans les hôtels, les riads et les résidences de prestige, à Marrakech et
                  dans tout le Maroc. Nous nettoyons en profondeur puis nous protégeons les surfaces qui font le
                  caractère d’un établissement marocain : le bejmat, le zellige, les carreaux de ciment beldi, la
                  pierre de Taza, le marbre et les textiles.
                </p>
                <p>
                  Notre atelier est installé au quartier industriel Sidi Ghanem. Nous travaillons dans des
                  établissements en exploitation, par zones, en nous calant sur vos créneaux. Le diagnostic est
                  gratuit, sans engagement, et il peut conclure qu’il n’y a rien à faire.
                </p>
              </div>
            </div>
          </section>

          {/* La chaine */}
          <section className="py-14 px-4 md:px-8" style={{ backgroundColor: 'rgba(167,92,22,0.07)' }}>
            <div className="max-w-5xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6" style={{ color: BRAND }}>
                On ne protège bien que ce qui a été remis en état
              </h2>
              <div className="max-w-3xl space-y-4 text-gray-800 text-lg leading-relaxed">
                <p>
                  Une protection posée sur un sol mal nettoyé ne protège pas le sol. <strong>Elle fige la
                  salissure.</strong> La tache reste dessous, scellée, et devient plus difficile à retirer qu’avant.
                </p>
                <p>
                  C’est la raison pour laquelle la rénovation passe toujours avant la protection chez nous, et c’est
                  aussi ce qui explique nos délais. Appliquer une protection prend quelques heures. Préparer
                  correctement un sol verni, encrassé ou mal entretenu peut prendre plusieurs jours. Le prix et la
                  durée d’un chantier se décident dans cette première étape, pas dans la seconde.
                </p>
                <p>
                  Nous refusons de protéger un support que nous n’avons pas pu remettre en état. C’est moins de
                  chiffre d’affaires à court terme, et beaucoup moins de reprises deux ans plus tard.
                </p>
              </div>
            </div>
          </section>

          {/* Reference chiffree. Remontee en 3e position le 10 dec. 2026 : la
              section etait 6e sur 8, a 67 % de la page, soit huit ecrans de
              defilement sur mobile ou se trouvent 60,8 % des visiteurs. La
              preuve arrive desormais juste apres le principe, avant le
              catalogue des matieres et la methode.
              L'ancre np-ancre menage la hauteur du bandeau fixe. */}
          <section id="chantiers" className="np-ancre py-14 px-4 md:px-8">
            <div className="max-w-5xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6" style={{ color: BRAND }}>
                Deux chantiers, en chiffres
              </h2>
              <div className="max-w-3xl space-y-5">
                {/* Chantier cinq matieres. Il demontre ce que la page affirme plus
                    haut : qu un geste qui convient au marbre detruit un carreau de
                    ciment. Les reperes trop signants (pavillons, hammam, salle de
                    sport) sont volontairement remplaces par des formulations plus
                    larges, l etablissement n ayant pas donne d accord ecrit. */}
                <div className="rounded-lg p-6 md:p-8" style={cardStyle}>
                  <p className="text-gray-800 text-lg leading-relaxed mb-4">
                    <strong>5 500 m² rénovés et protégés en deux mois, dans un Relais &amp; Châteaux resté ouvert.</strong>
                  </p>
                  <p className="text-gray-800 leading-relaxed mb-4">
                    Cinq matériaux, cinq protocoles. Pierre de Taza sur la voie pavée carrossable et les chemins de
                    circulation extérieurs. Bejmat sur la zone de restauration extérieure. Marbre sur une partie de la
                    plage de la piscine principale, les consoles intérieures et extérieures et les espaces humides.
                    Pierre blanche sur les plages des piscines secondaires et une autre partie de la plage principale.
                    Carreaux beldi sur la majeure partie de la plage principale et les espaces communs intérieurs.
                  </p>
                  <p className="text-gray-800 leading-relaxed">
                    Aucune de ces cinq surfaces ne se traite comme sa voisine.
                  </p>
                </div>
                <div className="rounded-lg p-6 md:p-8" style={cardStyle}>
                  <p className="text-gray-800 text-lg leading-relaxed">
                    <strong>4 300 m² de textile traités en 21 jours dans un palace de Marrakech en exploitation.</strong>{' '}
                    Tentures, mobilier tapissé des suites et des villas, moquettes de tous les couloirs. Nettoyage sur
                    site par injection-extraction, sans démontage, avec séchage rapide pour que les chambres reviennent
                    en exploitation au plus vite.
                  </p>
                </div>
                <p className="text-sm text-gray-600">
                  Nous ne nommons pas nos clients sans leur accord écrit. Les références nominatives sont
                  communiquées sur demande, après autorisation de l’établissement.
                </p>
              </div>
              <Link
                href="/showroom"
                className="inline-block mt-7 font-bold underline underline-offset-4"
                style={{ color: BRAND }}
              >
                Voir nos réalisations en photos et en vidéo &rarr;
              </Link>
            </div>
          </section>

          {/* Materiaux */}
          <section className="py-14 px-4 md:px-8" style={{ backgroundColor: 'rgba(167,92,22,0.07)' }}>
            <div className="max-w-5xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-3" style={{ color: BRAND }}>
                Les matériaux que nous traitons
              </h2>
              <p className="text-gray-700 mb-8 max-w-3xl text-lg">
                Chaque matière réagit différemment. Un geste qui convient au marbre détruit un carreau de ciment.
              </p>
              <ul className="grid md:grid-cols-2 gap-4 list-none p-0 m-0">
                {materiaux.map((m) => (
                  <li key={m.nom} className="rounded-lg p-5" style={cardStyle}>
                    <Link href={m.href} className="font-bold text-lg block mb-1" style={{ color: BRAND }}>
                      {m.nom}
                    </Link>
                    <span className="text-gray-700 leading-relaxed">{m.texte}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Methode */}
          <section className="py-14 px-4 md:px-8">
            <div className="max-w-5xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8" style={{ color: BRAND }}>
                Notre méthode en trois temps
              </h2>
              <ol className="grid md:grid-cols-3 gap-5 list-none p-0 m-0">
                {methode.map((e) => (
                  <li key={e.numero} className="rounded-lg p-6" style={cardStyle}>
                    <span
                      className="inline-flex items-center justify-center w-9 h-9 rounded-full text-white font-bold mb-4"
                      style={{ backgroundColor: BRAND }}
                      aria-hidden="true"
                    >
                      {e.numero}
                    </span>
                    <h3 className="font-bold text-xl mb-2" style={{ color: BRAND }}>{e.titre}</h3>
                    <p className="text-gray-700 leading-relaxed">{e.texte}</p>
                  </li>
                ))}
              </ol>
              <Link
                href="/notre-methode"
                className="inline-block mt-7 font-bold underline underline-offset-4"
                style={{ color: BRAND }}
              >
                Notre méthode en détail &rarr;
              </Link>
            </div>
          </section>

          {/* Exploitation */}
          <section className="py-14 px-4 md:px-8" style={{ backgroundColor: 'rgba(167,92,22,0.07)' }}>
            <div className="max-w-5xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-6" style={{ color: BRAND }}>
                Ce que cela change dans un établissement en exploitation
              </h2>
              <div className="max-w-3xl space-y-4 text-gray-800 text-lg leading-relaxed">
                <p>
                  Pour un directeur d’hôtel, la vraie question n’est pas la chimie du produit. C’est le nombre de
                  jours pendant lesquels une zone reste fermée, et la charge d’entretien une fois rouverte.
                </p>
                <p>
                  Sur bejmat, le premier entretien intervient à 24 mois, puis tous les 36 mois. Sur marbre, la
                  cristallisation se refait une fois par an. Nous observons également qu’un sol traité demande
                  environ 60 % d’eau en moins au nettoyage, parce que l’eau reste en surface au lieu d’être
                  absorbée, et qu’il revient plus vite en exploitation parce qu’il sèche plus vite.{' '}
                  <strong>Ce chiffre est une observation de terrain, pas encore une mesure documentée</strong>, et
                  nous déployons un protocole de relevé pour l’établir.
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4 mt-8">
                <Link href="/temps-cycles-entretien-sols-hotellerie" className="rounded-lg p-5 block" style={cardStyle}>
                  <span className="font-bold block mb-1" style={{ color: BRAND }}>Temps et cycles d’entretien</span>
                  <span className="text-gray-700">Ce qu’un sol protégé change sur le planning des équipes.</span>
                </Link>
                <Link href="/classement-hotelier-maroc-etat-des-sols" className="rounded-lg p-5 block" style={cardStyle}>
                  <span className="font-bold block mb-1" style={{ color: BRAND }}>Classement hôtelier</span>
                  <span className="text-gray-700">L’état des sols fait partie de ce qui est inspecté.</span>
                </Link>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="py-14 px-4 md:px-8">
            <div className="max-w-5xl mx-auto">
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-8" style={{ color: BRAND }}>
                Questions fréquentes
              </h2>
              <div className="space-y-4 max-w-3xl">
                {faq.map((f) => (
                  <div key={f.q} className="rounded-lg p-5" style={cardStyle}>
                    <h3 className="font-bold text-lg mb-2" style={{ color: BRAND }}>{f.q}</h3>
                    <p className="text-gray-700 leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Appel final */}
          <section className="py-16 px-4 md:px-8" style={{ backgroundColor: BRAND }}>
            <div className="max-w-5xl mx-auto text-center">
              <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
                Faites regarder vos sols avant de décider
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                Le diagnostic est gratuit et sans engagement. Nous venons voir, nous vous disons ce qui est
                récupérable, ce qui ne l’est pas, et ce que nous refusons de promettre.
              </p>
              <Link
                href="/contact"
                className="inline-block bg-white font-bold px-8 py-4 rounded-md"
                style={{ color: BRAND }}
              >
                Demander un diagnostic gratuit
              </Link>
            </div>
          </section>
        </main>
      )}
    </div>
  );
}
