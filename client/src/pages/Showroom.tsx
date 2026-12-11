import { useState, useRef, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import Navigation from '@/components/Navigation';
import LazyImage from '@/components/LazyImage';
import { useLanguage } from '@/contexts/LanguageContext';
import { legendeTraduite } from '@/lib/legendes-showroom';
import { equivalent, normalise } from '@/lib/langues';

interface GalleryImage {
  id: string;
  category: string | string[];
  beforeImage?: string;
  afterImage?: string;
  videoMp4?: string;
  videoWebm?: string;
  videoPoster?: string;
  title: string;
  titleKey: string;
  descriptionKey: string;
  // Legende francaise portee par l'entree elle-meme, pour les photos
  // ajoutees apres la mise en place des traductions. tx() s'en sert comme
  // repli quand la cle de traduction n'existe pas.
  description?: string;
  isSingleImage?: boolean;
  isVideo?: boolean;
  hideLabels?: boolean;
}

const categoryKeys = ['filterAll','filterBejmat','filterPierreTaza','filterMarble','filterCarreauxBeldi','filterZellige','filterMetal','filterMineralization','filterDess','filterCeramique','filterGranito'];
const internalCategories = ['Tous','Bejmat','Pierre de Taza','Marbre','Carreaux Beldi','Zellige','Métal','Minéralisation','Dess','Céramique','Granito'];

const galleryImages: GalleryImage[] = [
  { id: '2', category: 'Bejmat', beforeImage: '/images/showroom/bejmat-corridor-riad.webp', afterImage: '/images/showroom/bejmat-corridor-riad.webp', title: 'Corridor en Bejmat - Riad', titleKey: 'title2', descriptionKey: 'desc2', isSingleImage: true },
  { id: '3', category: 'Bejmat', beforeImage: '/images/showroom/bejmat-entrance-riad.webp', afterImage: '/images/showroom/bejmat-entrance-riad.webp', title: 'Entrée en Bejmat - Riad', titleKey: 'title3', descriptionKey: 'desc3', isSingleImage: true },
  { id: '4', category: 'Bejmat', beforeImage: '/images/showroom/bejmat-staircase-riad.webp', afterImage: '/images/showroom/bejmat-staircase-riad.webp', title: 'Escalier en Bejmat - Riad', titleKey: 'title4', descriptionKey: 'desc4', isSingleImage: true },
  { id: '5', category: 'Bejmat', beforeImage: '/images/showroom/bejmat-patio-riad.webp', afterImage: '/images/showroom/bejmat-patio-riad.webp', title: 'Patio en Bejmat - Riad', titleKey: 'title5', descriptionKey: 'desc5', isSingleImage: true },
  { id: '7', category: 'Marbre', beforeImage: '/images/showroom/marbre-table-ronde-av-ap.webp', afterImage: '/images/showroom/marbre-table-ronde-av-ap.webp', title: 'Table en Marbre - Hotel', titleKey: 'title7', descriptionKey: 'desc7', isSingleImage: true },
  { id: '9', category: 'Zellige', beforeImage: '/images/showroom/zellige-sol-mur-riad.webp', afterImage: '/images/showroom/zellige-sol-mur-riad.webp', title: 'Sol & Mur Zellige - Riad', titleKey: 'title9', descriptionKey: 'desc9', isSingleImage: true },
  { id: '10', category: 'Zellige', beforeImage: '/images/showroom/zellige-fontaine-hotel.webp', afterImage: '/images/showroom/zellige-fontaine-hotel.webp', title: 'Fontaine Zellige - Hotel', titleKey: 'title10', descriptionKey: 'desc10', isSingleImage: true },
  { id: '11', category: 'Zellige', beforeImage: '/images/showroom/zellige-sol-hotel.webp', afterImage: '/images/showroom/zellige-sol-hotel.webp', title: 'Sol Zellige - Hotel', titleKey: 'title11', descriptionKey: 'desc11', isSingleImage: true },
  { id: '13', category: 'Pierre de Taza', beforeImage: '/images/showroom/sol-pierre-taza-hotel.webp', afterImage: '/images/showroom/sol-pierre-taza-hotel.webp', title: 'Sol Pierre de Taza – Hôtel Relais Châteaux', titleKey: 'title13', descriptionKey: 'desc13', isSingleImage: true, hideLabels: true },
  { id: '14', category: 'Pierre de Taza', beforeImage: '/images/showroom/plage-piscine-pierre-taza.webp', afterImage: '/images/showroom/plage-piscine-pierre-taza.webp', title: 'Plage Piscine Pierre de Taza - Résidence', titleKey: 'title14', descriptionKey: 'desc14', isSingleImage: true },
  { id: '15', category: 'Pierre de Taza', beforeImage: '/images/plage-piscine-pierre-taza-hotel.webp', afterImage: '/images/plage-piscine-pierre-taza-hotel.webp', title: 'Plage Piscine Pierre de Taza - Hotel', titleKey: 'title15', descriptionKey: 'desc15', isSingleImage: true, hideLabels: true },
  { id: '16', category: 'Pierre de Taza', beforeImage: '/images/sol-pierre-taza-particulier.webp', afterImage: '/images/sol-pierre-taza-particulier.webp', title: 'Sol Pierre de Taza - Particulier', titleKey: 'title16', descriptionKey: 'desc16', isSingleImage: true, hideLabels: true },
  { id: '17', category: 'Carreaux Beldi', beforeImage: '/images/showroom/plage-piscine-carreaux-beldi-marbre.webp', afterImage: '/images/showroom/plage-piscine-carreaux-beldi-marbre.webp', title: 'Plage Piscine Carreaux Beldi & Marbre - Hotel', titleKey: 'title17', descriptionKey: 'desc17', isSingleImage: true, hideLabels: true },
  { id: '18', category: 'Carreaux Beldi', beforeImage: '/images/showroom/sol-cuisine-carreaux-beldi-riad.webp', afterImage: '/images/showroom/sol-cuisine-carreaux-beldi-riad.webp', title: 'Sol Cuisine Carreaux Beldi - Riad', titleKey: 'title18', descriptionKey: 'desc18', isSingleImage: true },
  { id: '19', category: ['Carreaux Beldi', 'Zellige'], beforeImage: '/images/showroom/sol-restaurant-carreaux-beldi-zellige-riad.webp', afterImage: '/images/showroom/sol-restaurant-carreaux-beldi-zellige-riad.webp', title: 'Sol Restaurant Carreaux Beldi & Zellige - Riad', titleKey: 'title19', descriptionKey: 'desc19', isSingleImage: true },
  { id: '22', category: 'Minéralisation', videoMp4: '/images/showroom/mur-briquettes-hotel.mp4', videoPoster: '/images/showroom/mur-briquettes-hotel-poster.webp', title: 'Mur Briquettes - Hotel', titleKey: 'title22', descriptionKey: 'desc22', isVideo: true, hideLabels: true },
  { id: '23', category: 'Minéralisation', videoMp4: '/images/showroom/mur-enduit-particulier.mp4', videoPoster: '/images/showroom/mur-enduit-particulier-poster.webp', title: 'Mur Enduit - Particulier', titleKey: 'title23', descriptionKey: 'desc23', isVideo: true, hideLabels: true },
  { id: '24', category: 'Minéralisation', videoMp4: '/images/showroom/mur-pise-hotel.mp4', videoPoster: '/images/showroom/mur-pise-hotel-poster.webp', title: 'Mur en Pisé - Hotel', titleKey: 'title24', descriptionKey: 'desc24', isVideo: true, hideLabels: true },
  { id: '28', category: 'Pierre de Taza', videoMp4: '/images/showroom/pierre-taza-test-eau-plage-piscine.mp4', videoPoster: '/images/showroom/pierre-taza-test-eau-plage-piscine-poster.webp', title: 'Plage Piscine Pierre de Taza - Test a l’eau', titleKey: 'title28', descriptionKey: 'desc28', isVideo: true, hideLabels: true },
  { id: '25', category: ['Marbre', 'Zellige'], beforeImage: '/images/showroom/fontaine-marbre-zellige-relais-chateaux.webp', afterImage: '/images/showroom/fontaine-marbre-zellige-relais-chateaux.webp', title: 'Fontaine Marbre & Zellige - Relais Châteaux', titleKey: 'title25', descriptionKey: 'desc25', isSingleImage: true },
  { id: '26', category: 'Marbre', beforeImage: '/images/showroom/console-marbre-noir-relais-chateaux.webp', afterImage: '/images/showroom/console-marbre-noir-relais-chateaux.webp', title: 'Console Marbre Noir - Relais Châteaux', titleKey: 'title26', descriptionKey: 'desc26', isSingleImage: true },
  { id: '27', category: 'Métal', beforeImage: '/images/showroom/transat-aluminium-particulier.webp', afterImage: '/images/showroom/transat-aluminium-particulier.webp', title: 'Transat Aluminium - Particulier', titleKey: 'title27', descriptionKey: 'desc27', isSingleImage: true },

  // --- 24 photos issues du fonds LinkedIn, ajoutees le 4 decembre 2026 ---
  { id: 'L49', category: 'Bejmat', beforeImage: '/images/showroom/bejmat-patio-decapage-vernis-10-ans.webp', afterImage: '/images/showroom/bejmat-patio-decapage-vernis-10-ans.webp', title: 'Bejmat de patio, décapage de vernis', description: 'Un vernis posé dix ans plus tôt rendait ce bejmat impossible à nettoyer. Il a été retiré entièrement avant toute protection.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L91', category: 'Bejmat', beforeImage: '/images/showroom/bejmat-terrasse-diagonale-avant-apres.webp', afterImage: '/images/showroom/bejmat-terrasse-diagonale-avant-apres.webp', title: 'Bejmat de terrasse, avant et après', description: 'Même sol, même jour, même lumière. À gauche l’état d’arrivée, à droite après décapage mécanique à l’eau et protection non filmogène.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L54', category: 'Bejmat', beforeImage: '/images/showroom/bejmat-couloir-chevrons-riad.webp', afterImage: '/images/showroom/bejmat-couloir-chevrons-riad.webp', title: 'Couloir en bejmat à chevrons, riad', description: 'Le vernis ancien jaunissait et s’écaillait sous le passage. Retiré entièrement, puis protection invisible.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L114', category: 'Bejmat', beforeImage: '/images/showroom/bejmat-protection-avant-apres.webp', afterImage: '/images/showroom/bejmat-protection-avant-apres.webp', title: 'Bejmat de format courant, protection', description: 'Nettoyage puis protection hydrofuge et oléofuge. La terre cuite respire, son aspect d’origine est conservé.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L94', category: 'Bejmat', beforeImage: '/images/showroom/bejmat-damier-cru-et-emaille-allee-jardin.webp', afterImage: '/images/showroom/bejmat-damier-cru-et-emaille-allee-jardin.webp', title: 'Damier de bejmat cru et de bejmat émaillé', description: 'Deux comportements dans le même sol : l’émail ne boit pas, le carreau cru est poreux. Ce n’est pas du zellige, dont la définition tient au calepinage découpé.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L97', category: 'Bejmat', beforeImage: '/images/showroom/bejmat-allee-jardin-brut-et-emaille.webp', afterImage: '/images/showroom/bejmat-allee-jardin-brut-et-emaille.webp', title: 'Allée de jardin, bejmat brut et émaillé', description: 'Mélange de carreaux bruts et de carreaux émaillés. Le motif était illisible sous le dépôt, il ressort sans que l’émail ait été touché.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L85', category: 'Bejmat', beforeImage: '/images/showroom/bejmat-brut-galerie-reflet.webp', afterImage: '/images/showroom/bejmat-brut-galerie-reflet.webp', title: 'Sol en bejmat brut, galerie couverte', description: 'Le voile retiré, la terre cuite retrouve son reflet sans aucun film en surface.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L99', category: 'Carreaux Beldi', beforeImage: '/images/showroom/carreaux-beldi-motif-floral-terrasse.webp', afterImage: '/images/showroom/carreaux-beldi-motif-floral-terrasse.webp', title: 'Carreaux de ciment beldi à motif floral', description: 'Le dessin vit dans l’épaisseur de la couche colorée. Il est intact sur toute la terrasse après rénovation.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L101', category: 'Carreaux Beldi', beforeImage: '/images/showroom/carreaux-beldi-perlage-motif-macro.webp', afterImage: '/images/showroom/carreaux-beldi-perlage-motif-macro.webp', title: 'Perlage sur un carreau de ciment à motif', description: 'L’eau reste en gouttes au lieu de pénétrer. La protection est dans la matière, pas en film par-dessus.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L24', category: 'Pierre de Taza', beforeImage: '/images/showroom/pierre-taza-plage-piscine-traite-non-traite.webp', afterImage: '/images/showroom/pierre-taza-plage-piscine-traite-non-traite.webp', title: 'Plage de piscine en pierre de Taza', description: 'À gauche la zone non traitée, à droite la zone hydrofuge et oléofuge. Même eau, même sol, au même instant.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L92', category: 'Pierre de Taza', beforeImage: '/images/showroom/pierre-taza-galerie-gouttes-avant-apres.webp', afterImage: '/images/showroom/pierre-taza-galerie-gouttes-avant-apres.webp', title: 'Galerie en pierre de Taza', description: 'Les gouttes restent en surface sur la partie traitée, à droite.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L93', category: 'Pierre de Taza', beforeImage: '/images/showroom/pierre-taza-grise-patio-arcades.webp', afterImage: '/images/showroom/pierre-taza-grise-patio-arcades.webp', title: 'Dalles de pierre de Taza grise, patio à arcades', description: 'La pierre de Taza se rencontre en gris et en beige. Les deux reçoivent le même traitement.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L103', category: 'Pierre de Taza', beforeImage: '/images/showroom/pierre-taza-mur-salle-de-bain-coulures.webp', afterImage: '/images/showroom/pierre-taza-mur-salle-de-bain-coulures.webp', title: 'Mur de salle de bain en pierre de Taza', description: 'Retrait des coulures, puis protection hydrofuge. La pierre garde son aspect mat.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L72', category: 'Zellige', beforeImage: '/images/showroom/zellige-fontaine-verte-jardin-riad.webp', afterImage: '/images/showroom/zellige-fontaine-verte-jardin-riad.webp', title: 'Fontaine en zellige vert, jardin de riad', description: 'Détartrage du zellige et de ses joints, puis protection.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L63', category: 'Zellige', beforeImage: '/images/showroom/zellige-sol-mosaique-geometrique.webp', afterImage: '/images/showroom/zellige-sol-mosaique-geometrique.webp', title: 'Sol en mosaïque de zellige géométrique', description: 'Chaque tesselle est nettoyée sans attaquer l’émail ni creuser le joint.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L52', category: 'Marbre', beforeImage: '/images/showroom/marbre-blanc-fontaine-mur-zellige-noir.webp', afterImage: '/images/showroom/marbre-blanc-fontaine-mur-zellige-noir.webp', title: 'Fontaine en marbre blanc et mur en zellige noir', description: 'Le zellige s’entartre comme le marbre : le tartre est retiré mécaniquement, par abrasion maîtrisée, sans acide.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L105', category: 'Marbre', beforeImage: '/images/showroom/marbre-noir-or-plan-vasque.webp', afterImage: '/images/showroom/marbre-noir-or-plan-vasque.webp', title: 'Plan vasque en marbre noir et or', description: 'Les veines dorées ressortent, les auréoles calcaires ont disparu, et la brillance est restaurée : l’ampoule se reflète dans la pierre.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L102', category: 'Marbre', beforeImage: '/images/showroom/marbre-noir-calcaire-antigliss.webp', afterImage: '/images/showroom/marbre-noir-calcaire-antigliss.webp', title: 'Marbre noir, retrait du calcaire et antiglissant', description: 'Le calcaire ternissait la pierre. Retiré, le marbre est sublimé, puis traité antiglissant sans perdre son poli.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L89', category: 'Marbre', beforeImage: '/images/showroom/marbre-antiderapant-pieds-nus.webp', afterImage: '/images/showroom/marbre-antiderapant-pieds-nus.webp', title: 'Marbre mouillé, traitement antiglissant', description: 'Le traitement se greffe sur la silice de la surface au lieu de la mordre à l’acide.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L117', category: 'Dess', beforeImage: '/images/showroom/dess-rooftop-riad-medina-terrasse.webp', afterImage: '/images/showroom/dess-rooftop-riad-medina-terrasse.webp', title: 'Rooftop de riad en médina, sol en dess', description: 'Retrait du calcaire et sublimation de la couleur. Le dess est un sol traditionnel marocain, longuement taloché.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L129', category: 'Dess', beforeImage: '/images/showroom/dess-terrasse-couleur-sublimee.webp', afterImage: '/images/showroom/dess-terrasse-couleur-sublimee.webp', title: 'Terrasse en dess, médina de Marrakech', description: 'La couleur rouge profonde est celle du matériau, révélée et non ajoutée.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L120', category: 'Dess', beforeImage: '/images/showroom/dess-galerie-frise-protection-mineralisation.webp', afterImage: '/images/showroom/dess-galerie-frise-protection-mineralisation.webp', title: 'Galerie en dess bordée d’une frise', description: 'Protection, sublimation et minéralisation. Le dess accepte les trois selon l’état du support.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L115', category: 'Céramique', beforeImage: '/images/showroom/ceramique-mur-douche-hydrofuge-sublimant.webp', afterImage: '/images/showroom/ceramique-mur-douche-hydrofuge-sublimant.webp', title: 'Mur de douche en carreaux de céramique', description: 'Traitement hydrofuge sublimant : le calcaire ne s’accroche plus, la couleur gagne en profondeur.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L127', category: 'Métal', beforeImage: '/images/showroom/cuivre-laiton-plateau-anti-oxydation.webp', afterImage: '/images/showroom/cuivre-laiton-plateau-anti-oxydation.webp', title: 'Plateau en cuivre et laiton', description: 'Traitement anti-oxydation et hydrophobe : plus de traces de doigts, sans vernis ni film.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L30', category: 'Granito', beforeImage: '/images/showroom/granito-sol-hall-avant-apres.webp', afterImage: '/images/showroom/granito-sol-hall-avant-apres.webp', title: 'Sol en granito, remise en éclat', description: 'Le gris n’était pas la couleur du sol, mais une couche d’usure et de résidus d’entretien accumulés. Retirée par abrasion mécanique maîtrisée, sans acide, la surface retrouve son beige chaud et sa réflexion.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L31', category: 'Granito', beforeImage: '/images/showroom/granito-escalier-avant-apres.webp', afterImage: '/images/showroom/granito-escalier-avant-apres.webp', title: 'Escalier en granito', description: 'Les marches concentrent le passage et l’encrassement. Même préparation que pour le sol, conduite marche par marche, avec une finition volontairement moins poussée : on cherche l’uniformité, pas le miroir.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L29', category: 'Granito', beforeImage: '/images/showroom/granito-sol-poli-reflet-finition.webp', afterImage: '/images/showroom/granito-sol-poli-reflet-finition.webp', title: 'Granito, finition et protection', description: 'Le granito est un béton chargé d’éclats de marbre : il se prépare comme le marbre. Une fois la surface reprise et le poli retrouvé, la protection est appliquée sur un support propre et ouvert.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L50', category: 'Marbre', beforeImage: '/images/showroom/marbre-fontaine-blanche-coulures-rouille.webp', afterImage: '/images/showroom/marbre-fontaine-blanche-coulures-rouille.webp', title: 'Fontaine en marbre blanc, retrait des coulures', description: 'Les coulures ferrugineuses ne partent pas au nettoyage : elles sont retirées par abrasion mécanique maîtrisée, sans acide, puis la pierre est protégée.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L71', category: 'Zellige', beforeImage: '/images/showroom/zellige-bassin-vert-detartrage.webp', afterImage: '/images/showroom/zellige-bassin-vert-detartrage.webp', title: 'Bassin en zellige vert, détartrage', description: 'Le tartre éteignait la couleur. Retiré mécaniquement, sans acide, le vert retrouve sa profondeur, sur le bassin comme sur les joints.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
  { id: 'L84', category: 'Minéralisation', beforeImage: '/images/showroom/mineralisation-mur-riad-hauteur.webp', afterImage: '/images/showroom/mineralisation-mur-riad-hauteur.webp', title: 'Mur de riad en briques, minéralisation en hauteur', description: 'Le traitement se fait depuis l’échelle, mur par mur, dans un établissement qui continue de recevoir.', titleKey: '', descriptionKey: '', isSingleImage: true, hideLabels: true },
];

const SITE = 'https://nanoprotects.com';

// Date de premiere publication des videos sur le site, et duree reelle de
// chaque fichier. Google exige uploadDate et accepte mal un VideoObject sans
// duree ni vignette.
// Date-heure complete avec fuseau : Google refuse une date seule pour uploadDate.
const VIDEO_PUBLISHED = '2026-12-02T10:00:00Z';
const VIDEO_DURATIONS: Record<string, string> = {
  '/images/showroom/mur-briquettes-hotel.mp4': 'PT18S',
  '/images/showroom/mur-enduit-particulier.mp4': 'PT13S',
  '/images/showroom/mur-pise-hotel.mp4': 'PT12S',
  '/images/showroom/pierre-taza-test-eau-plage-piscine.mp4': 'PT11S',
};

function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

/**
 * Adresse de la vignette de grille.
 *
 * La grille affiche des cases d'environ 420 x 256 pixels a l'ecran, mais elle
 * chargeait les fichiers pleine taille : 3,9 Mo pour parcourir la page, dont
 * un fichier de 2339 pixels de large pour une case de 420. Les vignettes de
 * 700 pixels pesent 0,97 Mo au total, soit 75 pour cent de moins.
 *
 * La visionneuse, elle, continue d'afficher l'image pleine, et le JSON-LD
 * ImageObject continue de declarer l'adresse pleine : c'est cette adresse que
 * Google indexe, la vignette ne la remplace pas.
 */
function vignette(src?: string): string {
  if (!src) return '';
  const i = src.lastIndexOf('/');
  return `${src.slice(0, i)}/thumb${src.slice(i)}`;
}

export default function Showroom() {
  const { t, language } = useLanguage();
  const [chemin] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Filtre passe dans l'adresse : /showroom/?matiere=Granito
  // Lu dans un effet, et non dans l'etat initial, pour que le rendu serveur et
  // le premier rendu navigateur restent identiques. Sans cela, React signale
  // une divergence d'hydratation et peut refaire tout l'arbre.
  // Le nom doit correspondre exactement a une entree de internalCategories,
  // sinon il est ignore et le showroom s'ouvre sur "Tous".
  useEffect(() => {
    const demande = new URLSearchParams(window.location.search).get('matiere');
    if (demande && internalCategories.includes(demande)) setSelectedCategory(demande);
  }, []);

  // SEO — title dynamique par langue
  useEffect(() => {
    // Francais et anglais : le titre est pose par SEOUpdater (App.tsx), avec
    // les memes valeurs que le pre-rendu. Les titres ci-dessous font 78 a 96
    // caracteres, au-dela des 60 que Google affiche.
    if (language === 'fr' || language === 'en') return;
    const pageTitles: Record<string, string> = {
      fr: 'Nos Réalisations – Avant/Après Bejmat, Zellige, Pierre Taza, Marbre | NanoProtects Marrakech',
      en: 'Our Projects – Before/After Bejmat, Zellige, Taza Stone, Marble | NanoProtects Marrakech',
      ar: 'إنجازاتنا – قبل وبعد البيجمات والزليج وحجر تازة والرخام | NanoProtects مراكش',
      es: 'Nuestros Proyectos – Antes/Después Bejmat, Zellige, Piedra Taza, Mármol | NanoProtects Marrakech',
    };
    document.title = pageTitles[language] || pageTitles['fr'];
  }, [language]);

  const filteredImages = selectedCategory === 'Tous'
    ? galleryImages
    : galleryImages.filter(img => Array.isArray(img.category) ? img.category.includes(selectedCategory) : img.category === selectedCategory);

  const handlePlayAgain = () => {
    if (videoRef.current) { videoRef.current.currentTime = 0; videoRef.current.play(); setIsPlaying(true); }
  };

  const selectedIndex = selectedImage ? filteredImages.findIndex((i) => i.id === selectedImage.id) : -1;
  const hasPrev = selectedIndex > 0;
  const hasNext = selectedIndex >= 0 && selectedIndex < filteredImages.length - 1;

  useEffect(() => {
    if (!selectedImage) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && hasPrev) setSelectedImage(filteredImages[selectedIndex - 1]);
      if (e.key === 'ArrowRight' && hasNext) setSelectedImage(filteredImages[selectedIndex + 1]);
      if (e.key === 'Escape') setSelectedImage(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selectedImage, selectedIndex, hasPrev, hasNext, filteredImages]);

  const getCategoryLabel = (internalName: string): string => {
    const index = internalCategories.indexOf(internalName);
    if (index >= 0 && index < categoryKeys.length) {
      const key = categoryKeys[index] as keyof typeof t.showroom;
      return t.showroom[key] || internalName;
    }
    return internalName;
  };

  // Raccourci de traduction, avec repli sur le libelle francais du tableau.
  const tx = (key: string, fallback: string): string =>
    (t.showroom[key as keyof typeof t.showroom] as string) || fallback;

  // Legende d'une photo, dans l'ordre : cle de traduction si l'entree en a une,
  // sinon table des legendes traduites, sinon la legende francaise de l'entree.
  //
  // Mesure du 10 dec. 2026 : 30 des 52 photos avaient ete ajoutees sans cle de
  // traduction. La page anglaise du showroom affichait donc 54 fragments de
  // texte francais sur 125, ce que Google traite comme un contenu trompeur.
  const cle = (k: string): string | undefined =>
    k ? (t.showroom[k as keyof typeof t.showroom] as string) : undefined;
  const titreImage = (img: GalleryImage): string =>
    cle(img.titleKey) || legendeTraduite(img.id, language)?.title || img.title;
  const descImage = (img: GalleryImage): string =>
    cle(img.descriptionKey) || legendeTraduite(img.id, language)?.description
    || img.description || img.title;

  // Pages dediees par materiau, rendues en permanence dans le HTML.
  // Ajouter un materiau revient a ajouter un objet dans chaque langue.
  type MatLink = { href: string; label: string; text: string; cta: string };
  const matLinks: Record<string, { heading: string; items: MatLink[] }> = {
    fr: {
      heading: 'Nos pages par matériau',
      items: [
        { href: '/nettoyage-bejmat-marrakech', label: 'Bejmat', text: 'Nettoyage, décapage, traitement du salpêtre et protection du bejmat.', cta: 'Voir la page bejmat' },
        { href: '/renovation-pierre-de-taza-marrakech', label: 'Pierre de Taza', text: 'Décapage, ponçage humide et protection à l’eau, avec le test à l’eau en vidéo.', cta: 'Voir la page pierre de Taza' },
        { href: '/renovation-carreaux-ciment-beldi-marrakech', label: 'Carreaux de ciment beldi', text: 'Le motif vit dans l’épaisseur : l’abrasion se dose au dixième de millimètre.', cta: 'Voir la page carreaux beldi' },
      ],
    },
    en: {
      heading: 'Our pages by material',
      items: [
        { href: '/nettoyage-bejmat-marrakech', label: 'Bejmat', text: 'Cleaning, stripping, saltpetre treatment and protection of bejmat.', cta: 'See the bejmat page' },
        { href: '/renovation-pierre-de-taza-marrakech', label: 'Taza stone', text: 'Stripping, wet honing and water-only protection, with a filmed water test. Page in French.', cta: 'See the Taza stone page' },
        { href: '/renovation-carreaux-ciment-beldi-marrakech', label: 'Beldi cement tiles', text: 'The pattern lives inside the tile: grinding is measured to the tenth of a millimetre. Page in French.', cta: 'See the beldi tiles page' },
      ],
    },
    ar: {
      heading: 'صفحاتنا حسب المادة',
      items: [
        { href: '/nettoyage-bejmat-marrakech', label: 'البيجمات', text: 'تنظيف البيجمات وإزالة طبقاته القديمة ومعالجة الأملاح وحمايته.', cta: 'عرض صفحة البيجمات' },
        { href: '/renovation-pierre-de-taza-marrakech', label: 'حجر تازة', text: 'التجريد والصنفرة الرطبة والحماية بالماء، مع اختبار الماء بالفيديو. الصفحة بالفرنسية.', cta: 'عرض صفحة حجر تازة' },
        { href: '/renovation-carreaux-ciment-beldi-marrakech', label: 'بلاط الإسمنت البلدي', text: 'النقش داخل سماكة البلاطة: الصنفرة محسوبة بدقة. الصفحة بالفرنسية.', cta: 'عرض صفحة البلاط البلدي' },
      ],
    },
    es: {
      heading: 'Nuestras páginas por material',
      items: [
        { href: '/nettoyage-bejmat-marrakech', label: 'Bejmat', text: 'Limpieza, decapado, tratamiento del salitre y protección del bejmat.', cta: 'Ver la página del bejmat' },
        { href: '/renovation-pierre-de-taza-marrakech', label: 'Piedra de Taza', text: 'Decapado, pulido en húmedo y protección con agua, con prueba de agua en vídeo. Página en francés.', cta: 'Ver la página de la piedra de Taza' },
        { href: '/renovation-carreaux-ciment-beldi-marrakech', label: 'Baldosas de cemento beldi', text: 'El motivo vive en el espesor: el pulido se mide al décimo de milímetro. Página en francés.', cta: 'Ver la página de baldosas beldi' },
      ],
    },
  };
  // Sur une page anglaise, les liens matiere visent la version anglaise quand
  // elle existe. Les pages Pierre de Taza et Carreaux Beldi n'ont pas encore de
  // version anglaise : leur lien reste francais, ce que equivalent() signale en
  // renvoyant null. Mieux vaut un lien utile en francais qu'un lien absent.
  const brut = matLinks[language] ?? matLinks.fr;
  const enAnglais = normalise(chemin).startsWith('/en');
  const mat = {
    ...brut,
    items: brut.items.map((it) => ({
      ...it,
      href: (enAnglais ? equivalent(it.href, 'en') : null) ?? it.href,
    })),
  };

  // Balisage des videos.
  // Sans VideoObject, Google ne sait pas qu'une video existe sur cette page :
  // la vignette est une image, et l'adresse du fichier .mp4 n'apparait qu'au
  // clic, injectee par le JavaScript de la visionneuse. Search Console
  // repondait donc, a juste titre, "No video indexed".
  const videoLd = galleryImages
    .filter((img) => img.isVideo && img.videoMp4 && img.videoPoster)
    .map((img) => ({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: titreImage(img),
      description: descImage(img),
      thumbnailUrl: [SITE + img.videoPoster],
      contentUrl: SITE + img.videoMp4,
      uploadDate: VIDEO_PUBLISHED,
      duration: VIDEO_DURATIONS[img.videoMp4 as string] || undefined,
      inLanguage: language,
      publisher: { '@type': 'Organization', name: 'NanoProtects', url: `${SITE}/` },
    }));

  // Balisage de la galerie.
  // Il est rendu dans le JSX et non injecte par un effet, sinon il n'existe
  // que dans le navigateur et reste absent du HTML pre-rendu.
  const galleryLd = {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name:
      language === 'fr' ? 'Galerie avant/après – Nettoyage bejmat, zellige, pierre de Taza, marbre à Marrakech'
      : language === 'en' ? 'Before/after gallery – Bejmat, zellige, Taza stone, marble cleaning in Marrakech'
      : language === 'ar' ? 'معرض قبل/بعد – تنظيف البيجمات والزليج وحجر تازة والرخام في مراكش'
      : 'Galería antes/después – Limpieza bejmat, zellige, piedra Taza, mármol en Marrakech',
    url: `${SITE}/showroom/`,
    description:
      language === 'fr' ? "Réalisations NanoProtects en hôtels et riads de Marrakech : décapage, ponçage humide, reprise des joints, nettoyage et protection du bejmat, du zellige, des carreaux de ciment beldi, de la pierre de Taza et du marbre."
      : language === 'en' ? 'NanoProtects projects in Marrakech hotels and riads: stripping, wet honing, joint repair, cleaning and protection of bejmat, zellige, beldi cement tiles, Taza stone and marble.'
      : language === 'ar' ? 'إنجازات NanoProtects في فنادق ورياض مراكش: تنظيف وحماية البيجمات والزليج وبلاط الإسمنت البلدي وحجر تازة والرخام.'
      : 'Proyectos de NanoProtects en hoteles y riads de Marrakech: limpieza y protección de bejmat, zellige, baldosas de cemento beldi, piedra Taza y mármol.',
    provider: {
      '@type': 'LocalBusiness',
      name: 'NanoProtects',
      telephone: '+212675971971',
      url: `${SITE}/`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Q.I. Sidi Ghanem, N°158, B44',
        addressLocality: 'Marrakech',
        addressRegion: 'Marrakech-Safi',
        postalCode: '40000',
        addressCountry: 'MA',
      },
    },
    image: galleryImages
      .filter((img) => !img.isVideo && img.beforeImage)
      .map((img) => ({
        '@type': 'ImageObject',
        contentUrl: SITE + img.beforeImage,
        url: SITE + img.beforeImage,
        name: titreImage(img),
        description: descImage(img),
      })),
  };

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(galleryLd) }} />
      {videoLd.map((v) => (
        <script
          key={v.contentUrl}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toJsonLd(v) }}
        />
      ))}
      
      <div className="bg-gray-100 py-20">
        <div className="container max-w-5xl">
          <h1 className="font-display text-[2.5rem] md:text-[4rem] font-bold text-left" style={{ color: '#A33215' }}>
            {t.showroom.title}
          </h1>
          <p className="text-gray-600 mt-4 text-lg">{t.showroom.subtitle}</p>
        </div>
      </div>

      <div className="container max-w-5xl py-12">
        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
          {internalCategories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-lg font-medium transition-all ${
                selectedCategory === category ? 'bg-orange-700 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              {getCategoryLabel(category)}
            </button>
          ))}
        </div>
      </div>

      <div className="container max-w-5xl pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <button
              key={image.id}
              type="button"
              className="group cursor-pointer relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              onClick={() => setSelectedImage(image)}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelectedImage(image); } }}
              aria-label={`View details of ${titreImage(image)}`}
            >
              {image.isVideo ? (
                <div className="relative w-full h-64 bg-black">
                  {/*
                    Un vrai element video, et non une image, avec preload="none".

                    Pourquoi un element video : la page declare quatre
                    VideoObject en JSON-LD, mais l'adresse du fichier .mp4
                    n'apparaissait nulle part dans le HTML pre-rendu. Elle
                    n'etait injectee qu'au clic, par le JavaScript de la
                    visionneuse. Google voyait donc une declaration sans lecteur
                    et repondait "No video indexed" dans Search Console.

                    Pourquoi preload="none" et non "metadata" : "none" ne
                    telecharge strictement rien, pas meme l'en-tete. Les quatre
                    en-tetes representaient environ 440 Ko a chaque ouverture de
                    la page, ce qui avait motive le retrait de l'element video.
                    Ici l'element ne sert qu'a afficher son poster et a declarer
                    le fichier : la lecture se fait dans la visionneuse, qui
                    garde son propre preload="metadata".

                    Le poster utilise la vignette et non l'image pleine. Il se
                    charge sans differe, contrairement a LazyImage, soit au plus
                    93 Ko pour les quatre cases reunies.
                  */}
                  <video
                    src={image.videoMp4}
                    poster={vignette(image.videoPoster)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    preload="none"
                    muted
                    playsInline
                    tabIndex={-1}
                    aria-label={`${tx(image.titleKey, image.title)} - NanoProtects Marrakech`}
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/50 transition pointer-events-none">
                    <div className="text-white text-4xl">▶</div>
                  </div>
                </div>
              ) : image.isSingleImage ? (
                <div className="relative w-full h-64 overflow-hidden">
                  <span className="absolute top-2.5 left-2.5 z-10 px-3 py-1.5 rounded text-xs font-semibold uppercase text-white bg-black/75">{t.showroom.labelBefore}</span>
                  <span className="absolute top-2.5 right-2.5 z-10 px-3 py-1.5 rounded text-xs font-semibold uppercase text-white bg-[rgba(163,50,21,0.9)]">{t.showroom.labelAfter}</span>
                  <LazyImage src={vignette(image.beforeImage)} alt={`${titreImage(image)} - NanoProtects Marrakech`} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
              ) : (
                <div className="relative w-full h-64 overflow-hidden">
                  <span className="absolute top-2.5 left-2.5 z-10 px-3 py-1.5 rounded text-xs font-semibold uppercase text-white bg-black/75">{t.showroom.labelBefore}</span>
                  <span className="absolute top-2.5 right-2.5 z-10 px-3 py-1.5 rounded text-xs font-semibold uppercase text-white bg-[rgba(163,50,21,0.9)]">{t.showroom.labelAfter}</span>
                  <LazyImage src={vignette(image.beforeImage)} alt={`${titreImage(image)} avant - NanoProtects`} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/50 transition">
                    <div className="text-white text-center"><div className="text-sm font-semibold">{t.showroom.clickToEnlarge}</div></div>
                  </div>
                </div>
              )}
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-gray-800">{titreImage(image)}</h3>
                <p className="text-sm text-gray-600">{descImage(image)}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Pages dediees par materiau : donne a chaque page materiau ses liens
          entrants depuis la galerie. La galerie prouve, la page explique. */}
      <section className="pb-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl font-bold mb-4" style={{ color: '#A33215' }}>{mat.heading}</h2>
          <ul className="grid md:grid-cols-2 gap-4 list-none p-0 m-0">
            {mat.items.map((m) => (
              <li
                key={m.href}
                className="rounded-lg p-5"
                style={{ backgroundColor: 'rgba(255,255,255,0.92)', border: '1px solid rgba(167,92,22,0.25)' }}
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{m.label}</h3>
                <p className="text-gray-700 leading-relaxed mb-3">{m.text}</p>
                <Link href={m.href} className="font-semibold underline underline-offset-4" style={{ color: '#A33215' }}>
                  {m.cta}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Visionneuse. L'ouverture est animee en CSS (np-vis, np-vis-cadre dans
          index.css) et non plus avec framer-motion : cette librairie pesait
          119,8 Ko sur une page que les prospects consultent longuement, pour
          deux fondus que le navigateur sait faire seul. */}
      {selectedImage && (
          <div className="np-vis fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
            <div className="np-vis-cadre relative max-w-4xl w-full flex flex-col max-h-[90vh]" onClick={e => e.stopPropagation()}>
              <button onClick={() => setSelectedImage(null)} className="absolute -top-10 right-0 text-white hover:text-gray-300 z-[1001]"><X size={32} /></button>
              {hasPrev && (
                <button type="button" onClick={(e) => { e.stopPropagation(); setSelectedImage(filteredImages[selectedIndex - 1]); }} className="absolute left-4 top-1/2 -translate-y-1/2 z-[1001] bg-black/50 hover:bg-black/80 text-white border-0 py-5 px-4 rounded transition-colors" aria-label="Previous"><ChevronLeft size={28} /></button>
              )}
              {hasNext && (
                <button type="button" onClick={(e) => { e.stopPropagation(); setSelectedImage(filteredImages[selectedIndex + 1]); }} className="absolute right-4 top-1/2 -translate-y-1/2 z-[1001] bg-black/50 hover:bg-black/80 text-white border-0 py-5 px-4 rounded transition-colors" aria-label="Next"><ChevronRight size={28} /></button>
              )}
              <div className="flex-1 min-h-0 flex flex-col max-h-[70vh]">
                {selectedImage.isVideo ? (
                  <div className="relative w-full bg-black rounded-lg overflow-hidden">
                    {/* muted est obligatoire avec autoPlay : Firefox et Safari
                        bloquent la lecture automatique d'une video avec son.
                        Les commandes restent affichees, le visiteur peut activer
                        le son d'un clic. preload="metadata" suffit et evite de
                        telecharger tout le fichier avant la premiere image. */}
                    <video key={selectedImage.id} ref={videoRef} src={selectedImage.videoMp4} poster={selectedImage.videoPoster} className="w-full h-auto max-h-[70vh] object-contain" controls autoPlay muted playsInline preload="metadata" onPlay={() => setIsPlaying(true)} onPause={() => setIsPlaying(false)} onEnded={() => setIsPlaying(false)} />
                    {!isPlaying && (
                      <button onClick={handlePlayAgain} className="absolute inset-0 flex items-center justify-center bg-black/40 hover:bg-black/60 transition text-white text-6xl cursor-pointer" aria-label="Play video">▶</button>
                    )}
                  </div>
                ) : selectedImage.isSingleImage ? (
                  <div className="relative w-full">
                    <LazyImage src={selectedImage.beforeImage || ''} alt={`${t.showroom[selectedImage.titleKey as keyof typeof t.showroom] || selectedImage.title} - NanoProtects Marrakech`} className="w-full h-auto max-h-[70vh] object-contain rounded-lg" />
                    <span className="absolute top-2.5 left-2.5 z-10 px-3 py-1.5 rounded text-xs font-semibold uppercase text-white bg-black/75">{t.showroom.labelBefore}</span>
                    <span className="absolute top-2.5 right-2.5 z-10 px-3 py-1.5 rounded text-xs font-semibold uppercase text-white bg-[rgba(163,50,21,0.9)]">{t.showroom.labelAfter}</span>
                  </div>
                ) : (
                  <div className="relative w-full">
                    <div className="flex gap-2 h-auto">
                      <div className="flex-1 relative">
                        <LazyImage src={selectedImage.beforeImage || ''} alt={`${t.showroom[selectedImage.titleKey as keyof typeof t.showroom] || selectedImage.title} avant`} className="w-full h-auto max-h-[70vh] object-contain rounded-l-lg" />
                        <span className="absolute top-2.5 left-2.5 z-10 px-3 py-1.5 rounded text-xs font-semibold uppercase text-white bg-black/75">{t.showroom.labelBefore}</span>
                      </div>
                      <div className="flex-1 relative">
                        <LazyImage src={selectedImage.afterImage || ''} alt={`${t.showroom[selectedImage.titleKey as keyof typeof t.showroom] || selectedImage.title} après`} className="w-full h-auto max-h-[70vh] object-contain rounded-r-lg" />
                        <span className="absolute top-2.5 right-2.5 z-10 px-3 py-1.5 rounded text-xs font-semibold uppercase text-white bg-[rgba(163,50,21,0.9)]">{t.showroom.labelAfter}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="mt-4 flex-shrink-0 max-h-[20vh] overflow-y-auto rounded-lg p-4 bg-white/10 text-white">
                <h2 className="text-xl font-bold mb-2">{t.showroom[selectedImage.titleKey as keyof typeof t.showroom] || selectedImage.title}</h2>
                <p className="text-gray-200 text-sm">{t.showroom[selectedImage.descriptionKey as keyof typeof t.showroom] || selectedImage.description || selectedImage.title}</p>
              </div>
            </div>
          </div>
      )}
    </div>
  );
}
