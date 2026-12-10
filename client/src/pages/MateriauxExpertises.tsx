import { useState, useRef, useEffect } from 'react';
import { Link } from 'wouter';
import Navigation from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { useLienLocalise } from '@/lib/langues';
import { translations } from '@/lib/translations';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const getCategoriesData = (t: any) => [
  {
    id: 'pierres',
    titleKey: 'category1Title',
    showProcessIcons: true,
    processStepsKeys: ['processStep1', 'processStep2', 'processStep3'],
    issuesKey: 'category1Issues',
    actionsKey: 'category1Actions',
    surfacesKey: 'category1Surfaces'
  },
  {
    id: 'maconnerie',
    titleKey: 'category2Title',
    showProcessIcons: true,
    processStepsKeys: ['processStep1', 'processStep2', 'processStep3'],
    issuesKey: 'category2Issues',
    actionsKey: 'category2Actions',
    surfacesKey: 'category2Surfaces'
  },
  {
    id: 'bois',
    titleKey: 'category3Title',
    showProcessIcons: true,
    processStepsKeys: ['processStep1', 'processStep2', 'processStep3'],
    issuesKey: 'category3Issues',
    actionsKey: 'category3Actions',
    surfacesKey: 'category3Surfaces'
  },
  {
    id: 'textiles',
    titleKey: 'category4Title',
    showProcessIcons: true,
    processStepsKeys: ['processStep1', 'processStep2', 'processStep3'],
    issuesKey: 'category4Issues',
    actionsKey: 'category4Actions',
    surfacesKey: 'category4Surfaces'
  },
  {
    id: 'securite',
    titleKey: 'category5Title',
    icon: 'slipping',
    issuesKey: 'category5Issues',
    actionsKey: 'category5Actions',
    surfacesKey: 'category5Surfaces'
  },
  {
    id: 'metaux',
    titleKey: 'category6Title',
    subtitleKey: 'category6Subtitle',
    issuesKey: 'category6Issues',
    actionsKey: 'category6Actions',
    surfacesKey: 'category6Surfaces'
  }
];

const processIcons: Record<string, React.ReactNode> = {
  prep: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
    </svg>
  ),
  nano: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </svg>
  ),
  protect: (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  )
};


// Catalogue par besoin, en francais uniquement comme les pages materiau.
// Les produits sont decrits par leurs proprietes mesurables, jamais par leur
// marque ni par leur fournisseur. Les contraintes de chantier sont annoncees,
// y compris quand elles derangent : c'est ce qui rend credible le fait que la
// plupart des traitements n'en imposent aucune.
type Besoin = {
  id: string;
  titre: string;
  accroche: string;
  texte: string;
  surfaces: string;
  donnees: string[];
  contrainte: string | null;
  reserve?: string;
  lien?: { href: string; label: string };
  // Photo d'illustration. Trois besoins n'en avaient aucune : l'antiglissant,
  // le verre et la ceramique, et la mineralisation. Les images existaient
  // depuis des mois dans le fonds LinkedIn sans jamais etre publiees.
  photo?: { src: string; alt: string; legende: string };
};

const besoins: Besoin[] = [
  {
    id: 'renover',
    titre: 'Rénover un sol dégradé',
    accroche: 'La première étape, et celle qui décide de toutes les suivantes',
    texte:
      "Décapage des traitements et dépôts anciens, ponçage humide par abrasion diamantée progressive, reprise des joints. La préparation se fait mécaniquement et à l’eau, sans décapant chimique. Pour le dégraissage, nous employons une solution aqueuse à base de tensio-actifs d’origine végétale, sans soude ni potasse, qui ne demande aucune neutralisation après rinçage.",
    surfaces: 'Bejmat, carreaux de ciment beldi, pierre de Taza, marbre, pavé béton, dess (sol traditionnel à la chaux damée), zellige par brossage sans abrasion.',
    donnees: ['Composés organiques volatils du nettoyant : moins de 1 g/l', 'Agents de surface biodégradables à plus de 60 % en 28 jours', 'Aucune neutralisation après rinçage'],
    contrainte: null,
  },
  {
    id: 'proteger',
    titre: 'Protéger durablement les sols poreux',
    accroche: 'Deux finitions au choix, invisible ou sublimée',
    texte:
      "Protection hydrofuge, oléofuge et anti-taches par imprégnation. Non filmogène : le support reste perméable à l’air et à la vapeur d’eau, et il n’y aura jamais de film à décaper. La finition invisible ne change rien à l’aspect. La finition sublimée ravive les couleurs et donne un effet mouillé durable.",
    surfaces: 'Bejmat, carreaux de ciment beldi, pierre de Taza, pierre calcaire, brique, pierres naturelles et reconstituées, béton.',
    donnees: ['Finition invisible : copolymère acrylique fluoré en phase aqueuse, moins de 2 g/l de COV, sans odeur, sans solvant pétrolier ni silicone', 'Finition sublimée : polysiloxane en éco-solvant, moins de 160 g/l de COV, odeur très faible'],
    contrainte: null,
  },
  {
    id: 'marbre',
    titre: 'Protéger le marbre et les surfaces polies',
    accroche: 'Un produit à part, parce que la matière est fermée',
    texte:
      "Le marbre cristallisé, le granit poli et le grès cérame sont très peu poreux. Il y entre peu de produit, donc il en faut un très concentré, et celui-là est solvanté. C’est le prix d’une protection qui tient sur une surface fermée. Il prolonge la cristallisation et laisse le support respirer.",
    surfaces: 'Marbre, granit, grès cérame, ardoise, béton, matériaux polis ou cristallisés.',
    donnees: ['Copolymère silane fluoré, plus de 90 % de matière active', 'Rendement de 8 à 20 m² par litre', 'Surface sèche en 1 heure, efficacité optimale après 48 heures'],
    contrainte: 'Produit solvanté : 430 g/l de COV, odeur faible, local aéré pendant l’application et 24 heures sans trafic.',
    reserve: 'La tenue aux acides reste limitée sur marbre non cristallisé et pierres blanches : les jus de fruits, le vin et le vinaigre doivent être essuyés rapidement.',
  },
  {
    id: 'mineraliser',
    titre: 'Minéraliser un support qui s’effrite',
    accroche: 'Durcir la matière au lieu de la recouvrir',
    texte:
      "Le produit pénètre dans les matériaux friables et poreux, s’y cristallise et les durcit. Le support traité devient plus résistant, cesse de poudrer et repousse l’eau. Il limite les remontées d’efflorescences et la formation de salpêtre, ainsi que les mousses et lichens. Totalement incolore, il ne modifie ni l’aspect ni la nature du support.",
    surfaces: 'Murs, façades, toitures, chapes. Sols en dess, le sol traditionnel à la chaux damée, en bejmat et en carreaux de ciment beldi. Mortier, béton, brique, pisé, enduit.',
    donnees: ['Siliconate et silicate en phase aqueuse', 'Moins de 1 g/l de COV, aucune odeur', 'Rendement de 3 à 6 m² par litre', 'Efficacité annoncée à 24 mois'],
    contrainte: null,
    photo: { src: '/images/showroom/dess-galerie-frise-protection-mineralisation.webp', alt: 'Galerie en dess avec frise, avant et apres protection et mineralisation, Marrakech', legende: 'Galerie en dess bordée d’une frise. Protection, sublimation et minéralisation : le dess accepte les trois selon l’état du support.' },
  },
  {
    id: 'antiderapant',
    titre: 'Rendre un sol non glissant',
    accroche: 'Traitement antidérapant : greffer au lieu de creuser',
    texte:
      "La quasi-totalité des antidérapants du marché repose sur de l’acide fluorhydrique, qui détruit la silice du matériau et y creuse des trous. Ces trous accrochent, mais ils se remplissent ensuite de salissures : le sol devient plus sale et plus difficile à nettoyer. Notre traitement utilise aussi la silice du support, mais pour y greffer de nouvelles molécules. Il ne creuse pas, et il ne modifie pratiquement pas l’aspect.",
    surfaces: 'Céramique, émail, marbre cristallisé, pierres naturelles, béton, terrazzo. Abords de piscine, douches, cuisines, halls et circulations.',
    donnees: ['Dérivés du silicium en phase aqueuse', 'Moins de 1 g/l de COV, odeur parfumée', 'Biodégradable à plus de 90 % en 5 jours', 'Utilisable en local fermé, sans protection respiratoire'],
    contrainte: null,
    reserve: 'Un essai préalable est obligatoire : sur certains marbres le traitement peut être peu efficace, et sur certains supports il peut modifier la brillance.',
    photo: { src: '/images/showroom/marbre-antiderapant-pieds-nus.webp', alt: 'Pieds nus sur un sol en marbre mouille traite antiglissant, Marrakech', legende: 'Marbre mouillé, traitement antiglissant. Le traitement se greffe sur la silice de la surface au lieu de la mordre à l’acide.' },
  },
  {
    id: 'verre',
    titre: 'Traiter le verre et la céramique',
    accroche: 'Contre le calcaire des parois de douche et des baies',
    texte:
      "Un traitement hydrophobe et oléophobe réduit fortement l’énergie de surface du verre et de la céramique. Le calcaire se dépose beaucoup moins, la poussière accroche moins, et le nettoyage courant devient plus rapide en consommant nettement moins d’eau et de détergent.",
    surfaces: 'Parois de douche, sanitaires, fenêtres, baies vitrées, carrelages émaillés.',
    donnees: ['Épaisseur du revêtement sec : 75 à 100 nanomètres', 'Transparence à 99,9 %, ne modifie pas l’aspect', 'Consommation de 5 ml par m²', 'Durabilité annoncée : 1 an'],
    contrainte: null,
    photo: { src: '/images/showroom/ceramique-mur-douche-hydrofuge-sublimant.webp', alt: 'Mur de douche en carreaux de ceramique, avant et apres traitement hydrofuge, Marrakech', legende: 'Mur de douche en carreaux de céramique. Traitement hydrofuge sublimant : le calcaire ne s’accroche plus, la couleur gagne en profondeur.' },
  },
  {
    id: 'textile',
    titre: 'Nettoyer et protéger les textiles',
    accroche: 'Deux prestations distinctes, et elles ne se ressemblent pas',
    texte:
      "Le nettoyage se fait sur site, sans démontage, par injection-extraction simultanée à la vapeur d’eau déminéralisée sous pression. Aucun produit chimique n’intervient, et l’eau déminéralisée évite de déposer un voile calcaire en séchant. L’imperméabilisation est une prestation séparée, qui pénètre la fibre jusqu’à la trame et résiste à cinq lavages.",
    surfaces: 'Rideaux, tentures, moquettes, tapis, têtes de lit, fauteuils, canapés, coussins, mobilier tapissé.',
    donnees: ['Nettoyage : vapeur d’eau déminéralisée, sans chimie', 'Référence : 4 300 m² de textile traités en 21 jours dans un palace de Marrakech en exploitation', 'Imperméabilisation : copolymère acrylique fluoré en phase solvantée'],
    contrainte: 'L’imperméabilisation est solvantée : 720 g/l de COV et une odeur nette. Les espaces traités restent inaccessibles 24 heures. Le nettoyage seul, lui, n’impose aucune contrainte.',
  },
];

export default function MateriauxExpertises() {
  const { language } = useLanguage();
  const lien = useLienLocalise();
  const t = translations[language];
  const [activeTab, setActiveTab] = useState('pierres');
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const bgImages: Record<string, string> = {
    pierres:    '/images/BackgroundImages/bg-pierres-marbres.webp',
    maconnerie: '/images/BackgroundImages/bg-maconnerie.webp',
    bois:       '/images/BackgroundImages/bg-bois.webp',
    textiles:   '/images/BackgroundImages/bg-textile.webp',
    securite:   '/images/BackgroundImages/bg-anti-derapant.webp',
    metaux:     '/images/BackgroundImages/bg-mineralisant.webp',
  };
  const [bgImage, setBgImage] = useState(bgImages['pierres']);
  const [bgOpacity, setBgOpacity] = useState(0.18);
  const fadeRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const categories = getCategoriesData(t);

  // SEO - titre de page dynamique pour les langues autres que le francais.
  // En francais, le titre est gere par SEOUpdater (App.tsx) pour rester identique au pre-rendu.
  useEffect(() => {
    // Francais et anglais : le titre est pose par SEOUpdater (App.tsx), avec
    // les memes valeurs que le pre-rendu. Les titres ci-dessous depassent
    // 60 caracteres, longueur au-dela de laquelle Google coupe l'affichage.
    if (language === 'fr' || language === 'en') return;
    const pageTitles: Record<string, string> = {
      fr: 'Bejmat, Zellige, Pierre Taza, Marbre – Matériaux & Expertises | NanoProtects Marrakech',
      en: 'Bejmat, Zellige, Taza Stone, Marble – Materials & Expertise | NanoProtects Marrakech',
      ar: 'البيجمات، الزليج، حجر تازة، الرخام – المواد والخبرات | NanoProtects مراكش',
      es: 'Bejmat, Zellige, Piedra Taza, Mármol – Materiales & Experiencias | NanoProtects Marrakech',
    };
    document.title = pageTitles[language] || pageTitles['fr'];
  }, [language]);

  // SEO - Schema.org JSON-LD pour la page materiaux (invisible pour l'utilisateur)
  useEffect(() => {
    const schemaData = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": t.materials.title,
      "description": t.materials.subtitle,
      "url": "https://nanoprotects.com/materiaux-expertises/",
      "provider": {
        "@type": "LocalBusiness",
        "name": "NanoProtects",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Marrakech",
          "addressCountry": "MA"
        }
      },
      "mainEntity": {
        "@type": "ItemList",
        "name": language === 'fr' ? "Services de nettoyage et protection nanotechnologique" : "Nanotechnology cleaning and protection services",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": language === 'fr' ? "Nettoyage et protection bejmat, zellige, carreaux ciment beldi Marrakech"
              : language === 'en' ? "Bejmat, zellige, beldi cement tiles cleaning and protection Marrakech"
              : language === 'ar' ? "تنظيف وحماية البيجمات والزليج وبلاط الإسمنت البلدي مراكش"
              : "Limpieza y protección bejmat, zellige, baldosas cemento beldi Marrakech"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": language === 'fr' ? "Traitement et protection pierre taza et marbre hôtels riads Marrakech"
              : language === 'en' ? "Taza stone and marble treatment for hotels and riads Marrakech"
              : language === 'ar' ? "معالجة وحماية حجر تازة والرخام للفنادق والرياض مراكش"
              : "Tratamiento protección piedra taza y mármol hoteles riads Marrakech"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": language === 'fr' ? "Protection nanotechnologique surfaces traditionnelles marocaines"
              : language === 'en' ? "Nanotechnology protection for traditional Moroccan surfaces"
              : language === 'ar' ? "الحماية النانوية للأسطح التقليدية المغربية"
              : "Protección nanotecnológica superficies tradicionales marroquíes"
          }
        ]
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'materiaux-schema-ld';
    script.textContent = JSON.stringify(schemaData);

    const existing = document.getElementById('materiaux-schema-ld');
    if (existing) existing.remove();
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById('materiaux-schema-ld');
      if (el) el.remove();
    };
  }, [language, t]);

  const checkScroll = () => {
    const container = containerRef.current;
    if (!container) return;

    const { scrollLeft, scrollWidth, clientWidth } = container;
    setShowLeftArrow(scrollLeft > 0);
    setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    const container = containerRef.current;
    if (container) {
      const handleScroll = () => checkScroll();
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setBgOpacity(0);
    if (fadeRef.current) clearTimeout(fadeRef.current);
    fadeRef.current = setTimeout(() => {
      setBgImage(bgImages[tab]);
      setBgOpacity(0.18);
    }, 300);
  };

  useEffect(() => () => {
    if (fadeRef.current) clearTimeout(fadeRef.current);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    const container = containerRef.current;
    if (container) {
      const scrollAmount = 300;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const getTranslationValue = (key: string): string => {
    const keys = key.split('.');
    let value: any = t;
    for (const k of keys) {
      value = value?.[k];
    }
    return value || key;
  };

  // Section zellige : chaine de degradation. Contenu porte par la page pour ne pas
  // alourdir translations.ts, dans les quatre langues.
  const zelligeTexts: Record<string, {
    title: string; lead: string; chainLabel: string;
    steps: { t: string; d: string }[];
    replaceTitle: string; replaceText: string;
    doTitle: string; doText: string; cta: string;
  }> = {
    fr: {
      title: 'Zellige : comprendre la chaîne de dégradation',
      lead: "Le zellige ne se dégrade pas d'un coup. Il suit un enchaînement précis, et chaque étape rend la suivante plus coûteuse. Comprendre cet enchaînement, c'est savoir à quel moment intervenir.",
      chainLabel: "L'enchaînement, étape par étape",
      steps: [
        { t: 'Le calcaire se dépose sur l\u2019émail', d: "L'eau dure laisse un film blanchâtre sur la partie émaillée. Les couleurs s'éteignent, la surface perd son éclat. À ce stade, le zellige est intact : il est seulement encrassé." },
        { t: 'Les joints s\u2019attaquent', d: "Les joints subissent toutes sortes d'agressions : eau, calcaire, produits de nettoyage inadaptés, passage. Ils sont presque toujours négligés, alors que leur rôle est central." },
        { t: 'Les arêtes se découvrent', d: "Un joint dégradé n'enveloppe plus les bords des pièces. Les arêtes de l'émail se trouvent exposées, et l'écaillage commence." },
        { t: 'Le calepinage se fragilise', d: "Plus profondément, c'est la structure qui maintient les pièces en place qui faiblit. Des pièces peuvent se déchausser et se retirer du calepinage." },
      ],
      replaceTitle: 'Pourquoi le remplacement est un piège',
      replaceText: "Le zellige ancien est très difficile à remplacer à l'identique, et le zellige récent l'est parfois tout autant. Les teintes varient d'une cuisson à l'autre, puis évoluent avec l'exposition aux UV. Une pièce neuve posée au milieu d'un calepinage ancien se voit, et elle se verra encore plus dans cinq ans.",
      doTitle: 'Ce que nous faisons',
      doText: "Nous détartrons l'émail et ravivons les couleurs, nous traitons les joints au lieu de les ignorer, puis nous protégeons l'ensemble par une imprégnation hydrofuge et oléofuge non filmogène, qui laisse le support respirer. L'objectif est d'arrêter l'enchaînement avant l'étape 3, celle où la perte devient irréversible.",
      cta: 'Demander un diagnostic gratuit',
    },
    en: {
      title: 'Zellige: understanding the chain of damage',
      lead: 'Zellige does not fail all at once. It follows a precise sequence, and each stage makes the next one more expensive. Understanding that sequence is knowing when to act.',
      chainLabel: 'The sequence, step by step',
      steps: [
        { t: 'Limescale settles on the glaze', d: 'Hard water leaves a whitish film on the glazed surface. Colours fade and the surface loses its shine. At this stage the zellige is intact: it is only soiled.' },
        { t: 'The joints come under attack', d: 'Joints face every kind of aggression: water, limescale, unsuitable cleaning products, foot traffic. They are almost always neglected, although their role is central.' },
        { t: 'The edges become exposed', d: 'A damaged joint no longer wraps the edges of each piece. The edges of the glaze are left exposed, and chipping begins.' },
        { t: 'The layout itself weakens', d: 'Deeper down, the structure holding the pieces in place gives way. Pieces can work loose and come out of the layout.' },
      ],
      replaceTitle: 'Why replacement is a trap',
      replaceText: 'Old zellige is very hard to replace identically, and recent zellige sometimes just as hard. Shades vary from one firing to the next, then shift with UV exposure. A new piece set into an old layout shows, and it will show even more in five years.',
      doTitle: 'What we do',
      doText: 'We descale the glaze and revive the colours, we treat the joints instead of ignoring them, then we protect the whole with a water and oil repellent impregnation that forms no film, so the substrate keeps breathing. The aim is to stop the sequence before stage 3, where the loss becomes irreversible.',
      cta: 'Request a free assessment',
    },
    ar: {
      title: 'الزليج: فهم سلسلة التدهور',
      lead: 'لا يتدهور الزليج دفعة واحدة، بل يتبع تسلسلاً دقيقاً، وكل مرحلة تجعل التي تليها أكثر كلفة. فهم هذا التسلسل يعني معرفة الوقت المناسب للتدخل.',
      chainLabel: 'التسلسل، مرحلة بمرحلة',
      steps: [
        { t: 'ترسّب الكلس على المينا', d: 'يترك الماء العسر طبقة بيضاء على الجزء المطلي بالمينا، فتخبو الألوان ويفقد السطح لمعانه. في هذه المرحلة يبقى الزليج سليماً، وهو متسخ فقط.' },
        { t: 'تضرّر الفواصل', d: 'تتعرض الفواصل لكل أنواع الاعتداء: الماء والكلس ومواد التنظيف غير الملائمة وحركة المرور. وغالباً ما تُهمل رغم دورها المركزي.' },
        { t: 'انكشاف الحواف', d: 'الفاصل المتضرر لم يعد يغلف حواف القطع، فتنكشف حواف المينا ويبدأ التقشر.' },
        { t: 'ضعف بنية التركيب', d: 'في العمق، تضعف البنية التي تثبّت القطع في مكانها، فقد تتزحزح بعض القطع وتخرج من التركيب.' },
      ],
      replaceTitle: 'لماذا يعدّ الاستبدال فخاً',
      replaceText: 'يصعب كثيراً استبدال الزليج القديم بالمثل، وأحياناً حتى الزليج الحديث. فالألوان تختلف من حرق إلى آخر، ثم تتغير مع التعرض للأشعة فوق البنفسجية. القطعة الجديدة وسط تركيب قديم تُرى، وستُرى أكثر بعد خمس سنوات.',
      doTitle: 'ما نقوم به',
      doText: 'نزيل الكلس عن المينا ونعيد إحياء الألوان، ونعالج الفواصل بدل إهمالها، ثم نحمي المجموع بتشريب طارد للماء والزيوت لا يشكّل طبقة، فيبقى السطح قادراً على التنفس. الهدف هو إيقاف التسلسل قبل المرحلة الثالثة، حيث تصبح الخسارة غير قابلة للإصلاح.',
      cta: 'اطلب تشخيصاً مجانياً',
    },
    es: {
      title: 'Zellige: entender la cadena de deterioro',
      lead: 'El zellige no se deteriora de golpe. Sigue una secuencia precisa, y cada etapa encarece la siguiente. Entender esa secuencia es saber cuándo intervenir.',
      chainLabel: 'La secuencia, etapa por etapa',
      steps: [
        { t: 'La cal se deposita sobre el esmalte', d: 'El agua dura deja una película blanquecina sobre la parte esmaltada. Los colores se apagan y la superficie pierde su brillo. En esta etapa el zellige está intacto: solo está sucio.' },
        { t: 'Las juntas se deterioran', d: 'Las juntas sufren todo tipo de agresiones: agua, cal, productos de limpieza inadecuados, tránsito. Casi siempre se descuidan, aunque su papel es central.' },
        { t: 'Los cantos quedan expuestos', d: 'Una junta deteriorada ya no envuelve los bordes de las piezas. Los cantos del esmalte quedan expuestos y empieza el desconchado.' },
        { t: 'La estructura se debilita', d: 'Más a fondo, se debilita la estructura que mantiene las piezas en su sitio. Algunas piezas pueden aflojarse y salirse del despiece.' },
      ],
      replaceTitle: 'Por qué sustituir es una trampa',
      replaceText: 'El zellige antiguo es muy difícil de sustituir de forma idéntica, y el reciente a veces también. Los tonos varían de una cocción a otra y luego evolucionan con la exposición a los rayos UV. Una pieza nueva colocada en un despiece antiguo se nota, y se notará aún más dentro de cinco años.',
      doTitle: 'Lo que hacemos',
      doText: 'Descalcificamos el esmalte y revivimos los colores, tratamos las juntas en lugar de ignorarlas, y después protegemos el conjunto con una impregnación hidrófuga y oleófuga que no forma película, de modo que el soporte sigue respirando. El objetivo es detener la secuencia antes de la etapa 3, donde la pérdida se vuelve irreversible.',
      cta: 'Solicitar un diagnóstico gratuito',
    },
  };

  const zellige = zelligeTexts[language] ?? zelligeTexts.fr;

  // Pages dediees par materiau.
  // Tableau volontairement generique : ajouter un materiau (carreaux beldi,
  // zellige...) revient a ajouter un objet dans chacune des quatre langues.
  // Ce bloc est la porte d'entree semantique vers les pages materiau : sans
  // lui, une page nouvelle reste orpheline et n'est joignable que par le sitemap.
  type MaterialPage = { href: string; title: string; text: string; cta: string; img: string; alt: string };
  const materialPagesTexts: Record<string, MaterialPage[]> = {
    fr: [
      {
        href: '/nettoyage-bejmat-marrakech',
        img: '/images/showroom/thumb/bejmat-couloir-chevrons-riad.webp',
        alt: 'Couloir de riad en bejmat a Marrakech, avant et apres nettoyage et protection',
        title: 'Bejmat : notre page dédiée',
        text: 'Nettoyage, décapage, traitement du salpêtre et protection du bejmat : méthode, réalisations et questions fréquentes.',
        cta: 'Voir la page Nettoyage et protection du bejmat',
      },
      {
        href: '/renovation-pierre-de-taza-marrakech',
        img: '/images/showroom/thumb/pierre-taza-galerie-gouttes-avant-apres.webp',
        alt: 'Galerie en pierre de Taza a Marrakech, perlage de l eau apres protection',
        title: 'Pierre de Taza : notre page dédiée',
        text: 'Une pierre calcaire que l’acide détruit. Décapage, ponçage humide et protection à l’eau, sans décapant chimique, avec le test à l’eau en vidéo.',
        cta: 'Voir la page Rénovation de la pierre de Taza',
      },
      {
        href: '/renovation-carreaux-ciment-beldi-marrakech',
        img: '/images/showroom/thumb/carreaux-beldi-motif-floral-terrasse.webp',
        alt: 'Terrasse en carreaux de ciment beldi a motif floral, avant et apres',
        title: 'Carreaux de ciment beldi : notre page dédiée',
        text: 'Le motif vit dans l’épaisseur du carreau : une abrasion trop appuyée le traverse. Décapage dosé, ponçage humide et protection, invisible ou sublimée.',
        cta: 'Voir la page Rénovation des carreaux de ciment beldi',
      },
      {
        href: '/renovation-marbre-marrakech',
        img: '/images/showroom/thumb/marbre-noir-calcaire-antigliss.webp',
        alt: 'Marbre noir a Marrakech, retrait du depot calcaire et traitement antiderapant',
        title: 'Marbre : notre page dédiée',
        text: 'Le marbre ne se salit pas, il se dépolit. Retrait du tartre, polissage, cristallisation, traitement antidérapant et protection, au sol comme sur le mobilier.',
        cta: 'Voir la page Rénovation du marbre',
      },
    ],
    en: [
      {
        href: '/nettoyage-bejmat-marrakech',
        img: '/images/showroom/thumb/bejmat-couloir-chevrons-riad.webp',
        alt: 'Couloir de riad en bejmat a Marrakech, avant et apres nettoyage et protection',
        title: 'Bejmat: our dedicated page',
        text: 'Cleaning, stripping, saltpetre treatment and protection of bejmat: method, projects and frequently asked questions.',
        cta: 'See the Bejmat cleaning and protection page',
      },
      {
        href: '/renovation-pierre-de-taza-marrakech',
        img: '/images/showroom/thumb/pierre-taza-galerie-gouttes-avant-apres.webp',
        alt: 'Galerie en pierre de Taza a Marrakech, perlage de l eau apres protection',
        title: 'Taza stone: our dedicated page',
        text: 'A limestone that acid destroys. Stripping, wet honing and water-only protection, with a filmed water test. Page in French.',
        cta: 'See the Taza stone renovation page',
      },
      {
        href: '/renovation-carreaux-ciment-beldi-marrakech',
        img: '/images/showroom/thumb/carreaux-beldi-motif-floral-terrasse.webp',
        alt: 'Terrasse en carreaux de ciment beldi a motif floral, avant et apres',
        title: 'Beldi cement tiles: our dedicated page',
        text: 'The pattern lives inside the tile, not printed on it: over-grinding goes straight through it. Measured stripping, wet honing and protection. Page in French.',
        cta: 'See the beldi cement tiles page',
      },
      {
        href: '/renovation-marbre-marrakech',
        img: '/images/showroom/thumb/marbre-noir-calcaire-antigliss.webp',
        alt: 'Marbre noir a Marrakech, retrait du depot calcaire et traitement antiderapant',
        title: 'Marble: our dedicated page',
        text: 'Marble does not get dirty, it loses its polish. Limescale removal, honing, crystallisation, anti-slip treatment and protection. Page in French.',
        cta: 'See the marble renovation page',
      },
    ],
    ar: [
      {
        href: '/nettoyage-bejmat-marrakech',
        img: '/images/showroom/thumb/bejmat-couloir-chevrons-riad.webp',
        alt: 'Couloir de riad en bejmat a Marrakech, avant et apres nettoyage et protection',
        title: 'البيجمات: صفحتنا المخصصة',
        text: 'تنظيف البيجمات وإزالة طبقاته القديمة ومعالجة الأملاح وحمايته: المنهجية والإنجازات والأسئلة الشائعة.',
        cta: 'عرض صفحة تنظيف وحماية البيجمات',
      },
      {
        href: '/renovation-pierre-de-taza-marrakech',
        img: '/images/showroom/thumb/pierre-taza-galerie-gouttes-avant-apres.webp',
        alt: 'Galerie en pierre de Taza a Marrakech, perlage de l eau apres protection',
        title: 'حجر تازة: صفحتنا المخصصة',
        text: 'حجر جيري يتلفه الحمض. التجريد والصنفرة الرطبة والحماية بالماء وحده، مع اختبار الماء بالفيديو. الصفحة بالفرنسية.',
        cta: 'عرض صفحة تجديد حجر تازة',
      },
      {
        href: '/renovation-carreaux-ciment-beldi-marrakech',
        img: '/images/showroom/thumb/carreaux-beldi-motif-floral-terrasse.webp',
        alt: 'Terrasse en carreaux de ciment beldi a motif floral, avant et apres',
        title: 'بلاط الإسمنت البلدي: صفحتنا المخصصة',
        text: 'النقش داخل سماكة البلاطة وليس مطبوعاً عليها: الصنفرة المفرطة تخترقه. تجريد محسوب وصنفرة رطبة وحماية. الصفحة بالفرنسية.',
        cta: 'عرض صفحة بلاط الإسمنت البلدي',
      },
      {
        href: '/renovation-marbre-marrakech',
        img: '/images/showroom/thumb/marbre-noir-calcaire-antigliss.webp',
        alt: 'Marbre noir a Marrakech, retrait du depot calcaire et traitement antiderapant',
        title: 'الرخام: صفحتنا المخصصة',
        text: 'الرخام لا يتسخ بل يفقد لمعانه. إزالة الكلس والجلي والتبلور والمعالجة المضادة للانزلاق والحماية، في الأرضيات والأثاث. الصفحة بالفرنسية.',
        cta: 'عرض صفحة تجديد الرخام',
      },
    ],
    es: [
      {
        href: '/nettoyage-bejmat-marrakech',
        img: '/images/showroom/thumb/bejmat-couloir-chevrons-riad.webp',
        alt: 'Couloir de riad en bejmat a Marrakech, avant et apres nettoyage et protection',
        title: 'Bejmat: nuestra página dedicada',
        text: 'Limpieza, decapado, tratamiento del salitre y protección del bejmat: método, realizaciones y preguntas frecuentes.',
        cta: 'Ver la página de limpieza y protección del bejmat',
      },
      {
        href: '/renovation-pierre-de-taza-marrakech',
        img: '/images/showroom/thumb/pierre-taza-galerie-gouttes-avant-apres.webp',
        alt: 'Galerie en pierre de Taza a Marrakech, perlage de l eau apres protection',
        title: 'Piedra de Taza: nuestra página dedicada',
        text: 'Una piedra caliza que el ácido destruye. Decapado, pulido en húmedo y protección solo con agua, con prueba de agua en vídeo. Página en francés.',
        cta: 'Ver la página de renovación de la piedra de Taza',
      },
      {
        href: '/renovation-carreaux-ciment-beldi-marrakech',
        img: '/images/showroom/thumb/carreaux-beldi-motif-floral-terrasse.webp',
        alt: 'Terrasse en carreaux de ciment beldi a motif floral, avant et apres',
        title: 'Baldosas de cemento beldi: nuestra página dedicada',
        text: 'El motivo vive en el espesor de la baldosa, no impreso encima: un pulido excesivo lo atraviesa. Decapado medido, pulido en húmedo y protección. Página en francés.',
        cta: 'Ver la página de baldosas de cemento beldi',
      },
      {
        href: '/renovation-marbre-marrakech',
        img: '/images/showroom/thumb/marbre-noir-calcaire-antigliss.webp',
        alt: 'Marbre noir a Marrakech, retrait du depot calcaire et traitement antiderapant',
        title: 'Mármol: nuestra página dedicada',
        text: 'El mármol no se ensucia, se despule. Retirada de la cal, pulido, cristalización, tratamiento antideslizante y protección. Página en francés.',
        cta: 'Ver la página de renovación del mármol',
      },
    ],
  };
  const materialPages = materialPagesTexts[language] ?? materialPagesTexts.fr;

  return (
    <div className="min-h-screen" style={{ position: 'relative' }}>
      {/* DO NOT CHANGE - backgroundSize must stay '100% auto' */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 0,
          backgroundImage: `url('${bgImage}')`,
          backgroundSize: '100% auto',
          backgroundPosition: 'center top',
          backgroundRepeat: 'no-repeat',
          opacity: bgOpacity,
          transition: 'opacity 0.3s ease',
          pointerEvents: 'none',
        }}
      />
      <Navigation />

      {/* Hero Section with Title */}
      <section className="pt-32 pb-10" style={{ backgroundColor: 'rgba(245,245,245,0.18)', position: 'relative', zIndex: 1 }}>
        <div className="container max-w-5xl">
          <h1 className="font-display text-[2.5rem] md:text-[4rem] font-bold text-left mb-6 leading-tight" style={{ color: '#A33215' }}>
            {t.materials.title}
          </h1>
        </div>
      </section>

      {/* Carrefour materiau, en tete de page.
          C'est la premiere chose que voit un visiteur arrivant du bouton
          "Nettoyage & Protection" de la page d'accueil. Le bloc est toujours
          rendu, donc present dans le HTML pre-rendu : c'est ce qui donne a
          chaque page materiau ses liens entrants depuis la page parente.
          Deplace du bas vers le haut le 5 dec. 2026, et illustre. */}
      <section className="pb-12 px-4 md:px-8" style={{ backgroundColor: 'rgba(245,245,245,0.18)', position: 'relative', zIndex: 1 }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {materialPages.map((m) => (
              <article
                key={m.href}
                className="rounded-lg overflow-hidden flex flex-col"
                style={{ backgroundColor: 'rgba(255,255,255,0.94)', border: '1px solid rgba(167,92,22,0.25)' }}
              >
                <img
                  src={m.img}
                  alt={m.alt}
                  className="w-full aspect-[3/2] object-cover"
                  width={700}
                  height={467}
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6 flex flex-col flex-1">
                  <h2 className="text-xl font-bold mb-2" style={{ color: '#A33215' }}>{m.title}</h2>
                  <p className="text-gray-700 mb-4 flex-1">{m.text}</p>
                  <Link href={lien(m.href)} className="font-semibold underline underline-offset-4" style={{ color: '#A33215' }}>
                    {m.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ouverture sur les matieres sans page dediee et sur les traitements.
          Francais uniquement, comme les autres blocs de cette page.
          Le granito et le metal n'etaient couverts nulle part sur le site
          avant cette date : ce bloc comble ce manque. */}
      {language === 'fr' && (
        <section className="pb-14 px-4 md:px-8" style={{ backgroundColor: 'rgba(245,245,245,0.18)', position: 'relative', zIndex: 1 }}>
          <div
            className="max-w-7xl mx-auto rounded-lg p-6"
            style={{ backgroundColor: 'rgba(255,255,255,0.92)', border: '1px solid rgba(167,92,22,0.25)' }}
          >
            <h2 className="text-xl font-bold mb-3" style={{ color: '#A33215' }}>
              Les autres matières, et les traitements
            </h2>
            <p className="text-gray-700 mb-4">
              Quatre matériaux ont leur page dédiée parce qu’ils soulèvent chacun une difficulté particulière. Nous en
              traitons beaucoup d’autres, et certains traitements s’appliquent à plusieurs supports à la fois.
            </p>
            <ul className="flex flex-wrap gap-2 list-none p-0 m-0 mb-4">
              {['Zellige', 'Dess', 'Granito', 'Céramique', 'Cuivre et laiton', 'Bois', 'Textiles', 'Verre', 'Traitement antidérapant', 'Minéralisation'].map((n) => (
                <li
                  key={n}
                  className="rounded-full px-3 py-1 text-sm font-medium"
                  style={{ backgroundColor: 'rgba(167,92,22,0.10)', color: '#7a3f0f' }}
                >
                  {n}
                </li>
              ))}
            </ul>
            <p className="text-gray-700">
              Le détail matière par matière se trouve juste en dessous, et chacune est illustrée en photo dans{' '}
              <Link href={lien("/showroom")} className="font-semibold underline underline-offset-4" style={{ color: '#A33215' }}>
                nos réalisations
              </Link>
              .
            </p>
          </div>
        </section>
      )}

      {/* Content Section */}
      <section className="py-16 px-4 md:px-8" style={{ backgroundColor: 'rgba(245,245,245,0.18)', position: 'relative', zIndex: 1 }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <p className="text-lg text-gray-600">
              {t.materials.subtitle}
            </p>
          </div>

          {/* Category Tabs */}
          <div className="relative mb-12">
            {showLeftArrow && (
              <button
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
              >
                <ChevronLeft className="w-6 h-6 text-primary" />
              </button>
            )}

            <div
              ref={containerRef}
              className="flex gap-4 overflow-x-auto pb-4 scroll-smooth"
              style={{ scrollBehavior: 'smooth' }}
            >
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    handleTabChange(category.id);
                    document.getElementById(`cat-${category.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className={`flex-shrink-0 px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
                    activeTab === category.id
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {getTranslationValue(`materials.${category.titleKey}`)}
                </button>
              ))}
            </div>

            {showRightArrow && (
              <button
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full p-2 shadow-lg hover:shadow-xl transition-shadow"
              >
                <ChevronRight className="w-6 h-6 text-primary" />
              </button>
            )}
          </div>

          {/* Contenu des categories.
              Avant : seule la categorie active etait rendue. Les cinq autres
              n'existaient que dans le navigateur, apres un clic, donc invisibles
              pour les moteurs : la page affichait 800 mots au lieu de cinq fois
              plus. Les six sont maintenant rendues, et les onglets servent
              d'ancres de defilement tout en pilotant l'image de fond. */}
          {/* grid-cols-1 sur les blocs ci-dessous : sans colonne declaree, la
              grille prend sur mobile la largeur minimale de son contenu, et la
              rangee flex interieure la poussait a 463 px dans un ecran de 390.
              grid-cols-1 vaut minmax(0,1fr) et contraint la colonne. Mesure du
              5 dec. 2026 : debordement horizontal de 89 px, ramene a 0. */}
          <div className="space-y-14">
            {categories.map((category) => (
              <div key={category.id} id={`cat-${category.id}`} className="grid grid-cols-1 md:grid-cols-2 gap-8 scroll-mt-28">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {getTranslationValue(`materials.${category.titleKey}`)}
                  </h2>

                  {category.subtitleKey && (
                    <p className="text-gray-600 mb-6 italic">
                      {getTranslationValue(`materials.${category.subtitleKey}`)}
                    </p>
                  )}

                  {category.showProcessIcons && category.processStepsKeys && (
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">
                        Processus
                      </p>
                      <div className="flex gap-6">
                        {category.processStepsKeys.map((stepKey, idx) => (
                          <div key={idx} className="flex flex-col items-center gap-2">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                              {processIcons[['prep', 'nano', 'protect'][idx]] || null}
                            </div>
                            <span className="text-xs font-medium text-gray-800 text-center whitespace-nowrap">
                              {getTranslationValue(`materials.${stepKey}`)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{t.materials.issuesLabel}</h3>
                    <p className="text-gray-700 leading-relaxed">
                      {getTranslationValue(`materials.${category.issuesKey}`)}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{t.materials.actionsLabel}</h3>
                    <p className="text-gray-700 leading-relaxed">
                      {getTranslationValue(`materials.${category.actionsKey}`)}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{t.materials.surfacesLabel}</h3>
                    <p className="text-gray-600 italic">
                      {getTranslationValue(`materials.${category.surfacesKey}`)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section zellige : chaine de degradation, dans les quatre langues.
          Fond propre a la section (photo de zellige) : le fond general de la page
          suit l'onglet de categorie actif et montrait du marbre a cet endroit. */}
      <section
        className="py-14 px-4 md:px-8"
        style={{ position: 'relative', zIndex: 1, backgroundColor: '#f8f3ec', overflow: 'hidden' }}
      >
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: "url('/images/BackgroundImages/bg-zellige.webp')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            opacity: 0.22,
            pointerEvents: 'none',
          }}
        />
        <div className="max-w-7xl mx-auto" style={{ position: 'relative' }}>
          <h2 className="font-display text-[1.75rem] md:text-[2.25rem] font-bold mb-3" style={{ color: '#A33215' }}>
            {zellige.title}
          </h2>
          <p className="text-gray-700 leading-relaxed mb-8 max-w-3xl">{zellige.lead}</p>

          <p className="text-sm font-semibold text-gray-700 mb-4 uppercase tracking-wide">{zellige.chainLabel}</p>
          <ol className="grid md:grid-cols-2 gap-4 list-none p-0 m-0 mb-8">
            {zellige.steps.map((step, i) => (
              <li
                key={step.t}
                className="rounded-lg p-5 flex gap-4"
                style={{ backgroundColor: 'rgba(255,255,255,0.92)', border: '1px solid rgba(167,92,22,0.25)' }}
              >
                <span
                  className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-white"
                  style={{ backgroundColor: '#A33215' }}
                  aria-hidden="true"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{step.t}</h3>
                  <p className="text-gray-700 leading-relaxed">{step.d}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="grid md:grid-cols-2 gap-4">
            <div
              className="rounded-lg p-5"
              style={{ backgroundColor: 'rgba(167,92,22,0.08)', border: '1px solid rgba(167,92,22,0.3)' }}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{zellige.replaceTitle}</h3>
              <p className="text-gray-700 leading-relaxed">{zellige.replaceText}</p>
            </div>
            <div
              className="rounded-lg p-5"
              style={{ backgroundColor: 'rgba(255,255,255,0.92)', border: '1px solid rgba(167,92,22,0.25)' }}
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{zellige.doTitle}</h3>
              <p className="text-gray-700 leading-relaxed mb-4">{zellige.doText}</p>
              <Link
                href={lien("/contact")}
                className="font-semibold underline underline-offset-4"
                style={{ color: '#A33215' }}
              >
                {zellige.cta}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Nos expertises par besoin. Francais uniquement, comme les pages
          materiau : la cible est l'hotellerie marocaine. Chaque besoin indique
          ses surfaces, ses donnees mesurables, et sa contrainte de chantier
          quand il y en a une. */}
      {language === 'fr' && (
        <section className="py-16 px-4 md:px-8" style={{ position: 'relative', zIndex: 1, backgroundColor: 'rgba(248,243,236,0.96)' }}>
          <div className="max-w-7xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-wide mb-3" style={{ color: '#A75C16' }}>
              Nos expertises par besoin
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4" style={{ color: '#A33215' }}>
              On ne protège bien que ce qui a été remis en état
            </h2>
            <p className="text-gray-700 leading-relaxed max-w-3xl mb-10">
              La rénovation n’est pas une étape préalable à la protection, elle en est la condition. Une protection
              posée sur un support mal préparé ne protège pas le support : elle fige ce qui s’y trouve, et la reprise
              suivante coûte alors plus cher que la première. Voici nos sept domaines, avec leurs chiffres et leurs
              limites.
            </p>

            <div className="space-y-6">
              {besoins.map((b, i) => (
                <article
                  key={b.id}
                  id={`besoin-${b.id}`}
                  className="rounded-lg p-6 md:p-8 scroll-mt-28"
                  style={{ backgroundColor: 'rgba(255,255,255,0.94)', border: '1px solid rgba(167,92,22,0.25)' }}
                >
                  <div className="flex items-start gap-4 mb-3">
                    <span
                      className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-bold text-white"
                      style={{ backgroundColor: '#A33215' }}
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900">{b.titre}</h3>
                      <p className="text-sm font-medium" style={{ color: '#A75C16' }}>{b.accroche}</p>
                    </div>
                  </div>

                  <p className="text-gray-700 leading-relaxed mb-5">{b.texte}</p>

                  {b.photo && (
                    <figure className="m-0 mb-5">
                      <img
                        src={b.photo.src}
                        alt={b.photo.alt}
                        className="w-full h-auto rounded-lg"
                        width={1400}
                        height={970}
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption className="text-sm text-gray-600 mt-2">{b.photo.legende}</figcaption>
                    </figure>
                  )}

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
                        Surfaces concernées
                      </h4>
                      <p className="text-gray-700 leading-relaxed">{b.surfaces}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
                        Données
                      </h4>
                      <ul className="list-none p-0 m-0 space-y-1">
                        {b.donnees.map((d) => (
                          <li key={d} className="text-gray-700 leading-relaxed">{d}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {b.contrainte && (
                    <p className="mt-5 rounded-md px-4 py-3 text-gray-800 leading-relaxed" style={{ backgroundColor: 'rgba(167,92,22,0.10)' }}>
                      <strong>Contrainte de chantier.</strong> {b.contrainte}
                    </p>
                  )}
                  {b.reserve && (
                    <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                      <strong>Réserve.</strong> {b.reserve}
                    </p>
                  )}
                </article>
              ))}
            </div>

            <p className="text-gray-700 leading-relaxed max-w-3xl mt-8">
              Cinq de ces sept domaines n’imposent aucune contrainte d’exploitation : ni odeur de solvant, ni effluent
              chimique, ni espace à fermer. Les deux qui en imposent une sont annoncés comme tels, parce qu’un
              établissement a besoin de le savoir avant de planifier, pas pendant.
            </p>
          </div>
        </section>
      )}

      {/* Renvoi vers la page reglementaire. Francais uniquement : la page n'existe qu'en francais. */}
      {language === 'fr' && (
        <section className="pb-16 px-4 md:px-8" style={{ position: 'relative', zIndex: 1 }}>
          <div className="max-w-7xl mx-auto rounded-lg p-6" style={{ backgroundColor: 'rgba(255,255,255,0.92)', border: '1px solid rgba(167,92,22,0.25)' }}>
            <h2 className="text-xl font-bold mb-2" style={{ color: '#A33215' }}>
              Classement hôtelier : vos sols sont inspectés
            </h2>
            <p className="text-gray-700 mb-3">
              La réforme du classement des établissements d&apos;hébergement touristique classe le bon état
              d&apos;entretien et de propreté des sols parmi les normes obligatoires, et impose aux riads des matériaux
              traditionnels : pierre, marbre, zellijs ou parquet en bois.
            </p>
            <Link href={lien("/classement-hotelier-maroc-etat-des-sols")} className="font-semibold underline underline-offset-4" style={{ color: '#A33215' }}>
              Ce que la réforme exige de vos sols
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
