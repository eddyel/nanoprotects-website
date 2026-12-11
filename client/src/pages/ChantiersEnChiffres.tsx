import { useEffect } from 'react';
import { Link } from 'wouter';
import Navigation from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { useLienLocalise } from '@/lib/langues';

/**
 * Page dediee aux quatre chantiers de reference.
 *
 * Motif du 10 decembre 2026 : ces chantiers vivaient dans une section de la
 * page d'accueil, atteinte par un lien vers /#chantiers. Trois defauts :
 *   - le visiteur arrivait en haut de l'accueil et devait faire defiler, ce qui
 *     passait pour une panne ;
 *   - la section n'existait que sur l'accueil francais, donc inaccessible aux
 *     visiteurs anglophones sans les faire sortir de l'anglais ;
 *   - la meilleure preuve du site n'avait aucune adresse propre, donc aucune
 *     chance d'etre proposee seule par un moteur de recherche.
 *
 * Une page repond aux trois : l'arrivee est immediate et en haut, elle existe
 * dans les deux langues, et elle est indexable pour elle-meme.
 *
 * Regle de confidentialite appliquee : aucun etablissement n'est nomme, et les
 * reperes trop identifiants du chantier cinq matieres (pavillons, hammam,
 * salle de sport) sont remplaces par des formulations plus larges.
 */
const T = {
  fr: {
    titre: 'Quatre chantiers, en chiffres',
    chapeau:
      'Quatre interventions qui disent mieux que des adjectifs ce que nous savons faire. Les chiffres sont ceux des chantiers, pas des moyennes.',
    total: '12 450 m² traités sur ces quatre chantiers.',
    blocs: [
      {
        tete: '5 500 m² rénovés et protégés en deux mois, dans un Relais & Châteaux resté ouvert.',
        corps:
          'Cinq matériaux, cinq protocoles. Pierre de Taza sur la voie pavée carrossable et les chemins de circulation extérieurs. Bejmat sur la zone de restauration extérieure. Marbre sur une partie de la plage de la piscine principale, les consoles intérieures et extérieures et les espaces humides. Pierre blanche sur les plages des piscines secondaires et une autre partie de la plage principale. Carreaux beldi sur la majeure partie de la plage principale et les espaces communs intérieurs.',
        chute: 'Aucune de ces cinq surfaces ne se traite comme sa voisine.',
      },
      {
        tete: '4 300 m² de textile traités en 21 jours dans un palace de Marrakech en exploitation.',
        corps:
          'Tentures, mobilier tapissé des suites et des villas, moquettes de tous les couloirs. Nettoyage sur site par injection-extraction, sans démontage, avec séchage rapide pour que les chambres reviennent en exploitation au plus vite.',
        chute: '',
      },
      {
        tete: '1 800 m² de plages de piscine en pierre de Taza, nettoyées et protégées en trois jours.',
        corps:
          'Deux plages de piscine dans une résidence de prestige restée opérationnelle, en 2024. Préparation mécanique, puis protection invisible : la pierre garde son aspect mat, sans film ni brillance ajoutée. Six cents mètres carrés par jour, et les piscines n’ont pas fermé.',
        chute: 'Quand le chantier est court, c’est la préparation qui décide du résultat.',
      },
      {
        tete: '850 m² dans un riad de prestige : sols, murs, stuc et miroirs, en 18 jours.',
        corps:
          'Un riad fermé pour le mois d’août, en 2025, donc un accès total et une seule contrainte, la date de réouverture. Bejmat et dess nettoyés puis sublimés. Stuc plâtre et murs en briquette de terre minéralisés puis hydrofugés. Miroirs traités en hydrophobe.',
        chute: 'Un riad ne se traite pas surface par surface. Il se traite en entier.',
      },
    ],
    note:
      'Nous ne nommons pas nos clients sans leur accord écrit. Les références nominatives sont communiquées sur demande, après autorisation de l’établissement.',
    versShowroom: 'Voir les photos avant et après',
    versContact: 'Faire regarder vos sols',
  },
  en: {
    titre: 'Four projects, in figures',
    chapeau:
      'Four jobs that say more than adjectives about what we can do. These are the figures of the projects themselves, not averages.',
    total: '12,450 m² treated across these four projects.',
    blocs: [
      {
        tete: '5,500 m² renovated and protected in two months, in a Relais & Châteaux that stayed open.',
        corps:
          'Five materials, five protocols. Taza stone on the paved driveway and the outdoor circulation paths. Bejmat in the outdoor dining area. Marble on part of the main pool deck, the indoor and outdoor consoles and the wet areas. White stone on the secondary pool decks and another part of the main deck. Beldi cement tiles across most of the main deck and the indoor common areas.',
        chute: 'None of these five surfaces is treated the way its neighbour is.',
      },
      {
        tete: '4,300 m² of textiles treated in 21 days in a Marrakech palace hotel still in operation.',
        corps:
          'Drapes, upholstered furniture in the suites and villas, carpets in every corridor. Cleaned on site by injection-extraction, with nothing dismantled, and fast drying so the rooms returned to service as quickly as possible.',
        chute: '',
      },
      {
        tete: '1,800 m² of Taza stone pool decks, cleaned and protected in three days.',
        corps:
          'Two pool decks in a prestige residence that stayed in use, in 2024. Mechanical preparation, then invisible protection: the stone keeps its matt appearance, with no film and no added shine. Six hundred square metres a day, and the pools never closed.',
        chute: 'On a short job, it is the preparation that decides the result.',
      },
      {
        tete: '850 m² in a prestige riad: floors, walls, stucco and mirrors, in 18 days.',
        corps:
          'A riad closed for the month of August, in 2025, so full access and a single constraint: the reopening date. Bejmat and dess cleaned, then brought back to depth of colour. Plaster stucco and earth-brick walls mineralised, then made water-repellent. Mirrors given a hydrophobic treatment.',
        chute: 'A riad is not treated surface by surface. It is treated whole.',
      },
    ],
    note:
      'We do not name our clients without their written consent. Named references are provided on request, once the establishment has authorised it.',
    versShowroom: 'See the before and after photographs',
    versContact: 'Have your floors assessed',
  },
};

const BRAND = '#A33215';
const carte = {
  backgroundColor: '#ffffff',
  border: '1px solid rgba(167,92,22,0.22)',
  borderRadius: '0.5rem',
};

export default function ChantiersEnChiffres() {
  const { language } = useLanguage();
  const lien = useLienLocalise();
  const t = language === 'en' ? T.en : T.fr;

  useEffect(() => {
    // Le titre et la description sont poses par SEOUpdater (App.tsx) et par le
    // pre-rendu, avec les memes valeurs. Rien a faire ici.
  }, []);

  const bloc = (c: { tete: string; corps: string; chute: string }) => (
    <div className="p-6 md:p-8 mb-5" style={carte}>
      <p className="text-gray-900 text-lg leading-relaxed mb-4 font-semibold">{c.tete}</p>
      <p className="text-gray-800 leading-relaxed">{c.corps}</p>
      {c.chute && <p className="text-gray-800 leading-relaxed mt-4">{c.chute}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main id="main-content" className="pt-24 pb-16 px-4 md:px-8">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-4" style={{ color: BRAND }}>
            {t.titre}
          </h1>
          <p className="text-gray-700 text-lg leading-relaxed mb-3">{t.chapeau}</p>
          <p className="text-lg font-semibold mb-10" style={{ color: BRAND }}>{t.total}</p>

          {t.blocs.map((c) => (
            <div key={c.tete}>{bloc(c)}</div>
          ))}

          <p className="text-sm text-gray-600 mb-10 mt-2">{t.note}</p>

          <div className="flex flex-wrap gap-4">
            <Link
              href={lien('/showroom')}
              className="font-semibold underline underline-offset-4"
              style={{ color: BRAND }}
            >
              {t.versShowroom}
            </Link>
            <Link
              href={lien('/contact')}
              className="font-semibold underline underline-offset-4"
              style={{ color: BRAND }}
            >
              {t.versContact}
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
