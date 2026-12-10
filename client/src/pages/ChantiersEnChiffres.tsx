import { useEffect } from 'react';
import { Link } from 'wouter';
import Navigation from '@/components/Navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { useLienLocalise } from '@/lib/langues';

/**
 * Page dediee aux deux chantiers de reference.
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
    titre: 'Deux chantiers, en chiffres',
    chapeau:
      'Deux interventions qui disent mieux que des adjectifs ce que nous savons faire. Les chiffres sont ceux des chantiers, pas des moyennes.',
    un: {
      tete: '5 500 m² rénovés et protégés en deux mois, dans un Relais & Châteaux resté ouvert.',
      corps:
        'Cinq matériaux, cinq protocoles. Pierre de Taza sur la voie pavée carrossable et les chemins de circulation extérieurs. Bejmat sur la zone de restauration extérieure. Marbre sur une partie de la plage de la piscine principale, les consoles intérieures et extérieures et les espaces humides. Pierre blanche sur les plages des piscines secondaires et une autre partie de la plage principale. Carreaux beldi sur la majeure partie de la plage principale et les espaces communs intérieurs.',
      chute: 'Aucune de ces cinq surfaces ne se traite comme sa voisine.',
    },
    deux: {
      tete: '4 300 m² de textile traités en 21 jours dans un palace de Marrakech en exploitation.',
      corps:
        'Tentures, mobilier tapissé des suites et des villas, moquettes de tous les couloirs. Nettoyage sur site par injection-extraction, sans démontage, avec séchage rapide pour que les chambres reviennent en exploitation au plus vite.',
      chute: '',
    },
    note:
      'Nous ne nommons pas nos clients sans leur accord écrit. Les références nominatives sont communiquées sur demande, après autorisation de l’établissement.',
    versShowroom: 'Voir les photos avant et après',
    versContact: 'Faire regarder vos sols',
  },
  en: {
    titre: 'Two projects, in figures',
    chapeau:
      'Two jobs that say more than adjectives about what we can do. These are the figures of the projects themselves, not averages.',
    un: {
      tete: '5,500 m² renovated and protected in two months, in a Relais & Châteaux that stayed open.',
      corps:
        'Five materials, five protocols. Taza stone on the paved driveway and the outdoor circulation paths. Bejmat in the outdoor dining area. Marble on part of the main pool deck, the indoor and outdoor consoles and the wet areas. White stone on the secondary pool decks and another part of the main deck. Beldi cement tiles across most of the main deck and the indoor common areas.',
      chute: 'None of these five surfaces is treated the way its neighbour is.',
    },
    deux: {
      tete: '4,300 m² of textiles treated in 21 days in a Marrakech palace hotel still in operation.',
      corps:
        'Drapes, upholstered furniture in the suites and villas, carpets in every corridor. Cleaned on site by injection-extraction, with nothing dismantled, and fast drying so the rooms returned to service as quickly as possible.',
      chute: '',
    },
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
          <p className="text-gray-700 text-lg leading-relaxed mb-10">{t.chapeau}</p>

          {bloc(t.un)}
          {bloc(t.deux)}

          <p className="text-sm text-gray-600 mb-10">{t.note}</p>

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
