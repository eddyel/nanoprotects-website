import type { Language } from './translations';

/**
 * Legendes traduites des photos ajoutees apres la mise en place du
 * dictionnaire.
 *
 * Mesure du 10 decembre 2026 : la galerie compte 52 entrees. Les 22 premieres
 * portent une cle de traduction (titleKey, descriptionKey) renseignee dans les
 * quatre langues. Les 30 suivantes ont ete ajoutees avec titleKey vide et une
 * legende francaise ecrite sur place. Resultat, la page anglaise du showroom
 * affichait 54 fragments de texte francais sur 125, soit une galerie legendee
 * en francais sous une adresse anglaise.
 *
 * Cette table se consulte par identifiant de photo plutot que par cle, pour
 * ne pas toucher au tableau des 52 entrees. Une langue absente retombe sur la
 * legende francaise de l'entree, comportement actuel : l'espagnol et l'arabe
 * ne perdent donc rien.
 *
 * Vocabulaire tenu volontairement constant d'une legende a l'autre :
 *   decapage mecanique a l eau  ->  mechanical water stripping
 *   abrasion mecanique maitrisee -> controlled mechanical abrasion
 *   sans acide                  ->  without acid
 *   hydrofuge et oleofuge       ->  water- and oil-repellent
 *   non filmogene               ->  non-film-forming
 *   sublimation                 ->  colour enhancement
 *   perlage                     ->  beading
 *   mineralisation              ->  mineralisation
 */
type Legende = { title: string; description: string };

export const LEGENDES: Record<string, Partial<Record<Language, Legende>>> = {
  L49: { en: {
    title: 'Patio bejmat, varnish stripping',
    description: 'A varnish applied ten years earlier made this bejmat impossible to clean. It was removed entirely before any protection.' } },
  L91: { en: {
    title: 'Terrace bejmat, before and after',
    description: 'Same floor, same day, same light. On the left the condition on arrival, on the right after mechanical water stripping and non-film-forming protection.' } },
  L54: { en: {
    title: 'Herringbone bejmat corridor, riad',
    description: 'The old varnish was yellowing and flaking under foot traffic. Removed entirely, then invisible protection.' } },
  L114: { en: {
    title: 'Standard-format bejmat, protection',
    description: 'Cleaning, then water- and oil-repellent protection. The terracotta still breathes and keeps its original appearance.' } },
  L94: { en: {
    title: 'Chequerboard of raw and glazed bejmat',
    description: 'Two behaviours in one floor: the glaze does not absorb, the raw tile is porous. This is not zellige, which is defined by its cut-and-laid pattern.' } },
  L97: { en: {
    title: 'Garden path, raw and glazed bejmat',
    description: 'A mix of raw and glazed tiles. The pattern was unreadable under the deposit; it comes back without the glaze being touched.' } },
  L85: { en: {
    title: 'Raw bejmat floor, covered gallery',
    description: 'With the film removed, the terracotta regains its sheen without any layer on the surface.' } },
  L99: { en: {
    title: 'Beldi cement tiles, floral pattern',
    description: 'The design lives in the thickness of the coloured layer. It is intact across the whole terrace after renovation.' } },
  L101: { en: {
    title: 'Beading on a patterned cement tile',
    description: 'Water stays in beads instead of soaking in. The protection is in the material, not a film on top of it.' } },
  L24: { en: {
    title: 'Taza stone pool deck',
    description: 'On the left the untreated area, on the right the water- and oil-repellent area. Same water, same floor, same moment.' } },
  L92: { en: {
    title: 'Taza stone gallery',
    description: 'The drops stay on the surface on the treated side, to the right.' } },
  L93: { en: {
    title: 'Grey Taza stone slabs, arcaded patio',
    description: 'Taza stone comes in grey and in beige. Both take the same treatment.' } },
  L103: { en: {
    title: 'Taza stone bathroom wall',
    description: 'Removal of run marks, then water-repellent protection. The stone keeps its matt appearance.' } },
  L72: { en: {
    title: 'Green zellige fountain, riad garden',
    description: 'Descaling of the zellige and its joints, then protection.' } },
  L63: { en: {
    title: 'Geometric zellige mosaic floor',
    description: 'Each tessera is cleaned without attacking the glaze or hollowing out the joint.' } },
  L52: { en: {
    title: 'White marble fountain and black zellige wall',
    description: 'Zellige scales up like marble: the limescale is removed mechanically, by controlled abrasion, without acid.' } },
  L105: { en: {
    title: 'Black and gold marble washbasin top',
    description: 'The gold veins come through, the limescale rings are gone, and the shine is back: the bulb reflects in the stone.' } },
  L102: { en: {
    title: 'Black marble, limescale removal and anti-slip',
    description: 'Limescale was dulling the stone. Once removed, the marble is enhanced, then given an anti-slip treatment without losing its polish.' } },
  L89: { en: {
    title: 'Wet marble, anti-slip treatment',
    description: 'The treatment bonds to the silica at the surface instead of biting into it with acid.' } },
  L117: { en: {
    title: 'Riad rooftop in the medina, dess floor',
    description: 'Limescale removal and colour enhancement. Dess is a traditional Moroccan floor, float-finished at length by hand.' } },
  L129: { en: {
    title: 'Dess terrace, Marrakech medina',
    description: 'The deep red is the colour of the material itself, revealed rather than added.' } },
  L120: { en: {
    title: 'Dess gallery bordered by a frieze',
    description: 'Protection, colour enhancement and mineralisation. Dess takes all three, depending on the condition of the substrate.' } },
  L115: { en: {
    title: 'Ceramic tile shower wall',
    description: 'Colour-enhancing water-repellent treatment: limescale no longer takes hold, and the colour gains depth.' } },
  L127: { en: {
    title: 'Copper and brass tray',
    description: 'Anti-oxidation and water-repellent treatment: no more fingerprints, with no varnish and no film.' } },
  L30: { en: {
    title: 'Granito floor, shine brought back',
    description: 'The grey was not the colour of the floor but a layer of wear and accumulated cleaning residue. Removed by controlled mechanical abrasion, without acid, the surface regains its warm beige and its reflection.' } },
  L31: { en: {
    title: 'Granito staircase',
    description: 'Steps concentrate traffic and soiling. Same preparation as the floor, carried out step by step, with a deliberately less pushed finish: the aim is evenness, not a mirror.' } },
  L29: { en: {
    title: 'Granito, finishing and protection',
    description: 'Granito is a concrete loaded with marble chips: it is prepared like marble. Once the surface is reworked and the polish recovered, the protection goes onto a clean, open substrate.' } },
  L50: { en: {
    title: 'White marble fountain, run marks removed',
    description: 'Ferrous run marks do not come off with cleaning: they are removed by controlled mechanical abrasion, without acid, then the stone is protected.' } },
  L71: { en: {
    title: 'Green zellige basin, descaling',
    description: 'Limescale was deadening the colour. Removed mechanically, without acid, the green regains its depth, on the basin and on the joints alike.' } },
  L84: { en: {
    title: 'Riad brick wall, mineralisation at height',
    description: 'The work is done from a ladder, wall by wall, in an establishment that keeps receiving guests.' } },
};

/** Legende de la photo dans la langue demandee, ou undefined. */
export function legendeTraduite(id: string, langue: Language): Legende | undefined {
  return LEGENDES[id]?.[langue];
}
