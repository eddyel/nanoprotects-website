import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";

const __dirname  = path.dirname(fileURLToPath(import.meta.url));
const rootDir    = path.resolve(__dirname, "..");
const distPublic = path.join(rootDir, "dist", "public");
const distServer = path.join(rootDir, "dist", "server");
const templatePath = path.join(distPublic, "index.html");

const SITE = "https://nanoprotects.com";

const routes = [
  "/", "/a-propos", "/pourquoi-nous-choisir", "/notre-methode",
  "/materiaux-expertises", "/nettoyage-bejmat-marrakech", "/classement-hotelier-maroc-etat-des-sols",
  "/temps-cycles-entretien-sols-hotellerie",
  "/renovation-pierre-de-taza-marrakech",
  "/renovation-carreaux-ciment-beldi-marrakech",
  "/renovation-marbre-marrakech",
  "/showroom", "/nos-realisations", "/contact",
  "/chantiers-en-chiffres",
];

// Pages alias : meme contenu qu'une autre page, canonical vers la page principale.
// Doit rester identique a client/src/App.tsx.
const canonicalTarget = {
  "/nos-realisations": "/showroom",
};

// ---------------------------------------------------------------------------
// Adresses anglaises.
//
// Constat du 10 decembre 2026 : ?lang=en servait le titre francais et le
// canonical francais. Les pages anglaises n'existaient donc pour aucun moteur,
// et aucun lien vers une page anglaise n'etait partageable, alors que l'anglais
// devance le francais dans les langues des visiteurs mesurees sur 28 jours.
//
// Ne figurent ici que les pages integralement traduites. Marbre, Pierre de
// Taza, Carreaux Beldi, Classement Hotelier, Temps et Cycles et la page
// d'accueil contiennent du francais ecrit en dur dans leur composant : leur
// donner une adresse en /en/ publierait du francais sous une adresse anglaise.
//
// Cette table doit rester identique a EN_VERS_FR dans client/src/lib/langues.ts,
// aux routes /en/ de client/src/App.tsx et au routeMap de entry-server.tsx.
// ---------------------------------------------------------------------------
const enVersFr = {
  "/en/about":                     "/a-propos",
  "/en/why-choose-us":             "/pourquoi-nous-choisir",
  "/en/our-method":                "/notre-methode",
  "/en/materials-expertise":       "/materiaux-expertises",
  "/en/bejmat-cleaning-marrakech": "/nettoyage-bejmat-marrakech",
  "/en/showroom":                  "/showroom",
  "/en/projects-in-figures":       "/chantiers-en-chiffres",
  "/en/contact":                   "/contact",
};
const frVersEn = Object.fromEntries(Object.entries(enVersFr).map(([en, fr]) => [fr, en]));
const routesEn = Object.keys(enVersFr);

// Titre et description de chaque page anglaise. Ecrits pour la recherche
// anglophone, pas traduits mot a mot : un directeur d'hotel cherche
// "bejmat cleaning marrakech", pas "nettoyage".
const pageSeoEn = {
  "/en/about": {
    title: "About NanoProtects | Surface Care for Marrakech Hotels",
    description: "Founded in Marrakech in 2019. We clean and protect bejmat, zellige, taza stone and marble for hotels, riads and private residences across Morocco.",
  },
  "/en/why-choose-us": {
    title: "Why Hotels and Riads Choose NanoProtects | Marrakech",
    description: "Scientific expertise, invisible protection maintained in cycles, discreet work inside operating establishments. Why hotels and riads in Marrakech work with us.",
  },
  "/en/our-method": {
    title: "Our Method: Clean First, Then Protect | NanoProtects",
    description: "Assessment, regenerative cleaning, then invisible nanotechnology protection maintained in cycles. Our three-stage method for traditional Moroccan surfaces.",
  },
  "/en/materials-expertise": {
    title: "Materials We Treat | Bejmat, Zellige, Marble, Taza Stone",
    description: "Each material reacts differently. How we treat bejmat, zellige, beldi cement tiles, taza stone, marble, masonry, wood and textiles in Marrakech.",
  },
  "/en/bejmat-cleaning-marrakech": {
    title: "Bejmat Cleaning and Protection in Marrakech | NanoProtects",
    description: "Deep cleaning, varnish stripping and invisible protection of bejmat floors for hotels and riads in Marrakech. Maintained in cycles, not promised in years.",
  },
  "/en/showroom": {
    title: "Before and After | Our Work in Marrakech Riads",
    description: "Photo and video gallery of our work on bejmat, zellige, taza stone and marble in Marrakech riads and hotels. Visible results, lasting protection.",
  },
  "/en/projects-in-figures": {
    title: "Four Projects in Figures | NanoProtects",
    description: "12,450 m² across four reference projects, most of them in establishments that stayed open. The real surfaces, materials and timescales.",
  },
  "/en/contact": {
    title: "Free Assessment | Contact NanoProtects Marrakech",
    description: "Request a free, no-obligation assessment for your bejmat, zellige, marble or taza stone surfaces. Reply within one working day.",
  },
};

// Titre et description par page (francais, langue du HTML pre-rendu).
// L'accueil ("/") garde ceux du template index.html.
// Ces textes doivent rester identiques a ceux de client/src/App.tsx.
const pageSeo = {
  "/nettoyage-bejmat-marrakech": {
    title: "Nettoyage et Protection Bejmat Marrakech | NanoProtects",
    description: "Nettoyage, décapage et protection hydrofuge et oléofuge du bejmat à Marrakech pour riads, hôtels et villas. Essai préalable et diagnostic gratuit.",
  },
  "/classement-hotelier-maroc-etat-des-sols": {
    title: "Classement hôtelier Maroc : l'état des sols | NanoProtects",
    description: "Ce que la réforme du classement hôtelier marocain (loi 80-14, arrêté 985-24) exige de l'état des sols des hôtels et riads, et comment s'y préparer.",
  },
  "/renovation-carreaux-ciment-beldi-marrakech": {
    title: "Rénovation carreaux de ciment beldi Marrakech | NanoProtects",
    description: "Décapage, ponçage humide et protection des carreaux de ciment beldi à Marrakech. Le motif est dans l’épaisseur : l’abrasion se dose. Hôtels et riads.",
  },
  "/renovation-marbre-marrakech": {
    title: "Rénovation du marbre à Marrakech | NanoProtects",
    description: "Retrait du tartre, polissage, cristallisation et protection du marbre à Marrakech. Sols, plans vasques, tables et fontaines. Hôtels, riads et résidences.",
  },
  "/renovation-pierre-de-taza-marrakech": {
    title: "Rénovation pierre de Taza à Marrakech | NanoProtects",
    description: "Décapage, ponçage humide et protection des sols en pierre de Taza à Marrakech. Méthode à l’eau, sans décapant chimique, pour hôtels et riads.",
  },
  "/temps-cycles-entretien-sols-hotellerie": {
    title: "Temps et cycles d'entretien des sols | NanoProtects",
    description: "Cadences de référence du secteur en mètres et minutes : temps de nettoyage au 100 m², temps par chambre, cycles et fréquences en hôtellerie.",
  },
  "/materiaux-expertises": {
    title: "Bejmat, Zellige, Pierre de Taza, Marbre | NanoProtects",
    description: "Nettoyage et protection nano du bejmat, zellige, carreaux beldi, pierre de Taza et marbre. Solutions durables pour hôtels et riads à Marrakech.",
  },
  "/showroom": {
    title: "Réalisations Avant/Après Bejmat et Zellige | NanoProtects",
    description: "Galerie avant/après de nos interventions en riads et hôtels à Marrakech : bejmat, zellige, pierre de Taza, marbre. Résultats visibles, protection durable.",
  },
  "/nos-realisations": {
    title: "Réalisations Avant/Après Bejmat et Zellige | NanoProtects",
    description: "Galerie avant/après de nos interventions en riads et hôtels à Marrakech : bejmat, zellige, pierre de Taza, marbre. Résultats visibles, protection durable.",
  },
  "/notre-methode": {
    title: "Notre méthode : nettoyer, puis protéger | NanoProtects",
    description: "Diagnostic, nettoyage régénérant puis protection nanotechnologique invisible, entretenue par cycles. Découvrez notre méthode en trois étapes.",
  },
  "/pourquoi-nous-choisir": {
    title: "Pourquoi Choisir NanoProtects | Protection Nano Durable",
    description: "Expertise scientifique, protection invisible entretenue par cycles, intervention discrète et partenariat de confiance : pourquoi hôtels et riads nous choisissent.",
  },
  "/a-propos": {
    title: "À Propos de NanoProtects | Nano-Protection à Marrakech",
    description: "Fondée en 2019 à Marrakech, NanoProtects accompagne plus de 50 établissements partenaires et de nombreux particuliers au Maroc.",
  },
  "/contact": {
    title: "Diagnostic Gratuit Nano-Protection | Contact NanoProtects",
    description: "Demandez votre diagnostic gratuit et sans engagement pour vos surfaces : bejmat, zellige, marbre, pierre de Taza. Réponse sous 24 heures ouvrées.",
  },
 "/chantiers-en-chiffres": {
   title: "Quatre chantiers en chiffres | NanoProtects",
   description: "12 450 m² sur quatre chantiers de référence, dans des établissements pour la plupart restés ouverts. Les surfaces, les matériaux et les délais réels.",
 },
};

// Contenus qui doivent obligatoirement se trouver dans le HTML pre-rendu de la page.
// Si l'un manque, le deploiement est arrete et la version actuelle du site reste en ligne.
// ---------------------------------------------------------------------------
// Liens entrants minimaux par page.
//
// Une page publiee sans lien depuis le reste du site est orpheline : elle
// n'est joignable que par le sitemap, les moteurs la jugent secondaire, et
// personne ne la trouve en naviguant. C'est arrive trois fois.
// Ce controle rend l'oubli impossible : si une de ces pages tombe sous son
// seuil, le build echoue et le site en ligne reste inchange.
//
// REGLE pour toute nouvelle page materiau (carreaux beldi, zellige...) :
//   1. ajouter la route ici avec un minimum de 3
//   2. la lier depuis /materiaux-expertises (page parente)
//   3. la lier depuis /showroom (la preuve renvoie a l'explication)
//   4. la lier depuis les autres pages materiau (liens lateraux)
//   5. l'ajouter au sitemap
// ---------------------------------------------------------------------------
const minInboundLinks = {
  "/nettoyage-bejmat-marrakech": 3,
  "/renovation-pierre-de-taza-marrakech": 3,
  "/renovation-carreaux-ciment-beldi-marrakech": 3,
  "/renovation-marbre-marrakech": 3,
  "/classement-hotelier-maroc-etat-des-sols": 3,
  "/temps-cycles-entretien-sols-hotellerie": 2,
  "/showroom": 1,
};

const requiredMarkers = {
  "/renovation-marbre-marrakech": [
    "Marbre : retrouver la profondeur, pas seulement la brillance",
    "La cristallisation, et pourquoi elle vient avant la protection",
    "Au sol, l\u2019adh\u00e9rence compte autant que l\u2019\u00e9clat",
    "Mobilier, plans vasques et fontaines",
    "le marbre cristallis\u00e9 et sur les carreaux de c\u00e9ramique",
    "/images/showroom/marbre-antiderapant-pieds-nus.webp",
    '"@type":"FAQPage"',
    '"@type":"Service"',
  ],
  "/nettoyage-bejmat-marrakech": [
    "Bejmat \u00e9maill\u00e9 ou zellige",
    "/images/showroom/bejmat-damier-cru-et-emaille-allee-jardin.webp",
    "Nettoyage et protection du bejmat à Marrakech",
    "Essai préalable sur zone test",
    "Questions fréquentes sur le bejmat",
    '"@type":"FAQPage"',
    '"@type":"Service"',
  ],
  // Les quatre chantiers sont rendus depuis un tableau. Si ce tableau se vide
  // ou si la boucle regresse, la page resterait valide et perdrait sa raison
  // d'etre sans que rien ne le signale : d'ou un marqueur par chantier.
  "/chantiers-en-chiffres": [
    "Quatre chantiers, en chiffres",
    "12 450 m² traités sur ces quatre chantiers",
    "5 500 m² rénovés et protégés en deux mois",
    "4 300 m² de textile traités en 21 jours",
    "1 800 m² de plages de piscine en pierre de Taza",
    "850 m² dans un riad de prestige",
  ],
  "/classement-hotelier-maroc-etat-des-sols": [
    "Classement hôtelier au Maroc : ce que la réforme exige de vos sols",
    "Ce que les grilles demandent aux sols",
    "Le cas des riads : les matériaux eux-mêmes sont imposés",
    "Ce que nous faisons, et ce que nous ne faisons pas",
    "Questions fréquentes sur le classement et les sols",
    "Arrete-985-24",
    '"@type":"FAQPage"',
    '"@type":"Article"',
  ],
  // Le showroom : on verifie que les vraies adresses d'images sont bien dans le
  // HTML servi, et non un placeholder, et que plus rien ne pointe vers un
  // hebergeur tiers. Si LazyImage regresse, ces marqueurs disparaissent.
  // Le showroom : on verifie a la fois que la grille sert bien les vignettes
  // allegees, et que le JSON-LD continue de declarer les images pleine taille.
  // Si la fonction vignette() regresse, la grille rechargerait 3,9 Mo sans que
  // rien ne se voie a l'ecran : ce marqueur-la est justement fait pour ca.
  // Accueil : la page etait reduite au bandeau (146 mots, zero H2) jusqu'au
  // 5 decembre 2026. Ces marqueurs garantissent que le corps de page, la bande
  // des matieres et le nouveau bandeau ne disparaissent pas d'un rendu a
  // l'autre sans que personne ne le voie.
  "/": [
    "NanoProtects, nettoyage et protection des surfaces traditionnelles marocaines",
    "On ne prot\u00e8ge bien que ce qui a \u00e9t\u00e9 remis en \u00e9tat",
    "Quatre chantiers, en chiffres",
    "5 500 m\u00b2 r\u00e9nov\u00e9s et prot\u00e9g\u00e9s en deux mois",
    "4 300 m\u00b2 de textile trait\u00e9s en 21 jours",
    '"@type":"FAQPage"',
    "np-hero",
    "Ce que nous traitons",
    "/images/showroom/bande/granito-sol-hall-avant-apres.webp",
    "/images/showroom/bande/mineralisation-mur-riad-hauteur.webp",
    "/images/showroom/bande/zellige-bassin-vert-detartrage.webp",
    "hero-bejmat-avant-apres-desktop.webp",
    "/renovation-marbre-marrakech",
    "/renovation-carreaux-ciment-beldi-marrakech",
    "/temps-cycles-entretien-sols-hotellerie",
  ],
  // Le hub : trois besoins n'avaient aucune illustration jusqu'au
  // 4 decembre 2026. Ces marqueurs evitent qu'elles disparaissent en silence.
  "/materiaux-expertises": [
    "Nettoyage et protection des mat\u00e9riaux traditionnels \u00e0 Marrakech",
    "/images/showroom/thumb/bejmat-couloir-chevrons-riad.webp",
    "/images/showroom/thumb/carreaux-beldi-motif-floral-terrasse.webp",
    "/images/showroom/thumb/pierre-taza-galerie-gouttes-avant-apres.webp",
    "/images/showroom/thumb/marbre-noir-calcaire-antigliss.webp",
    "/renovation-marbre-marrakech",
    "Les autres mati\u00e8res, et les traitements",
    "Granito",
    "/images/showroom/marbre-antiderapant-pieds-nus.webp",
    "/images/showroom/ceramique-mur-douche-hydrofuge-sublimant.webp",
    "/images/showroom/dess-galerie-frise-protection-mineralisation.webp",
    "besoin-antiderapant",
    "besoin-verre",
  ],
  "/showroom": [
    "/images/showroom/thumb/bejmat-patio-decapage-vernis-10-ans.webp",
    "/images/showroom/thumb/dess-rooftop-riad-medina-terrasse.webp",
    "/images/showroom/thumb/granito-escalier-avant-apres.webp",
    "/images/showroom/thumb/granito-sol-hall-avant-apres.webp",
    '"@type":"VideoObject"',
    "/images/showroom/mur-pise-hotel.mp4",
    "/images/showroom/thumb/bejmat-corridor-riad.webp",
    "/images/showroom/thumb/mur-briquettes-hotel-poster.webp",
    "/images/showroom/sol-cuisine-carreaux-beldi-riad.webp",
    '"@type":"ImageGallery"',
    '"@type":"ImageObject"',
  ],
  "/nos-realisations": [
    '"@type":"VideoObject"',
    "/images/showroom/mur-pise-hotel.mp4",
    "/images/showroom/thumb/bejmat-corridor-riad.webp",
    "/images/showroom/sol-cuisine-carreaux-beldi-riad.webp",
    '"@type":"ImageGallery"',
    '"@type":"ImageObject"',
  ],
  "/renovation-carreaux-ciment-beldi-marrakech": [
    "Le motif est dans la matière, et cela commande tout",
    "Les trois dégradations que nous rencontrons le plus",
    "Deux finitions, et sur un sol à motifs le choix compte",
    "Questions fréquentes sur les carreaux de ciment beldi",
    "/images/showroom/carreaux-beldi-echantillon-avant-apres.webp",
    "/images/showroom/carreaux-beldi-zellige-restaurant-avant-apres.webp",
    '"@type":"FAQPage"',
    '"@type":"Service"',
  ],
  "/renovation-pierre-de-taza-marrakech": [
    "/images/showroom/pierre-taza-plage-piscine-traite-non-traite.webp",
    "/images/showroom/pierre-taza-grise-patio-arcades.webp",
    "Une pierre calcaire, et tout",
    "Les trois dégradations que nous rencontrons le plus",
    "La preuve tient en onze secondes",
    "Questions fréquentes sur la pierre de Taza",
    "/images/showroom/pierre-taza-test-eau-plage-piscine.mp4",
    '"@type":"VideoObject"',
    '"@type":"FAQPage"',
    '"@type":"Service"',
  ],
  "/temps-cycles-entretien-sols-hotellerie": [
    "Temps, cycles et fréquences",
    "Combien de temps pour nettoyer 100 m² de sol",
    "Les trois cycles",
    "Ce que ces repères ne disent pas",
    "Comment construire votre propre repère",
    '"@type":"FAQPage"',
    '"@type":"Article"',
  ],
};

// ---------- Outils pour ecrire l'en-tete HTML de chaque page ----------

const escRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const escAttr  = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const escText  = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const canonicalFor = (route) => {
  const target = canonicalTarget[route] || route;
  return target === "/" ? SITE + "/" : SITE + target + "/";
};

function metaTagRegex(key) {
  return new RegExp('<meta\\s+[^>]*(?:name|property)=["\']' + escRegex(key) + '["\'][^>]*>', "i");
}

function setMeta(html, kind, key, value) {
  const re = metaTagRegex(key);
  const v  = escAttr(value);
  if (re.test(html)) {
    return html.replace(re, (tag) =>
      /\bcontent=(["']).*?\1/is.test(tag)
        ? tag.replace(/\bcontent=(["']).*?\1/is, () => 'content="' + v + '"')
        : tag.replace(/\s*\/?>$/, () => ' content="' + v + '" />')
    );
  }
  return html.replace("</head>", () => '  <meta ' + kind + '="' + key + '" content="' + v + '" />\n</head>');
}

function setCanonical(html, url) {
  const re = /<link\s+[^>]*rel=["']canonical["'][^>]*>/i;
  const v  = escAttr(url);
  if (re.test(html)) {
    return html.replace(re, (tag) =>
      /\bhref=(["']).*?\1/is.test(tag)
        ? tag.replace(/\bhref=(["']).*?\1/is, () => 'href="' + v + '"')
        : tag.replace(/\s*\/?>$/, () => ' href="' + v + '" />')
    );
  }
  return html.replace("</head>", () => '  <link rel="canonical" href="' + v + '" />\n</head>');
}

function setTitle(html, title) {
  const re = /<title[^>]*>[\s\S]*?<\/title>/i;
  const t  = escText(title);
  if (re.test(html)) return html.replace(re, () => "<title>" + t + "</title>");
  return html.replace("</head>", () => "  <title>" + t + "</title>\n</head>");
}

function readCanonical(html) {
  const tag = html.match(/<link\s+[^>]*rel=["']canonical["'][^>]*>/i);
  if (!tag) return null;
  const m = tag[0].match(/\bhref=(["'])(.*?)\1/is);
  return m ? m[2] : null;
}

function readMeta(html, key) {
  const tag = html.match(metaTagRegex(key));
  if (!tag) return null;
  const m = tag[0].match(/\bcontent=(["'])(.*?)\1/is);
  return m ? m[2] : null;
}

// Titre et description de la page, quelle que soit sa langue.
const seoFor = (route) => pageSeoEn[route] || pageSeo[route];

// Les trois balises hreflang d'une page qui existe dans les deux langues.
// Le francais porte x-default : c'est la langue du marche principal, et c'est
// vers elle que les moteurs envoient un visiteur dont la langue n'est ni
// francaise ni anglaise. Une page sans equivalent ne recoit aucune balise :
// une hreflang qui pointe vers une page inexistante est signalee en erreur
// dans la Search Console.
function hreflangFor(route) {
  let fr, en;
  if (enVersFr[route])      { en = route; fr = enVersFr[route]; }
  else if (frVersEn[route]) { fr = route; en = frVersEn[route]; }
  else return "";
  const lien = (lang, chemin) =>
    '  <link rel="alternate" hreflang="' + lang + '" href="' + SITE + chemin + '/" />';
  return [lien("fr", fr), lien("en", en), lien("x-default", fr)].join("\n") + "\n";
}

function applyPageHead(html, route) {
  const url = canonicalFor(route);
  html = setCanonical(html, url);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "name", "twitter:url", url);

  // Langue du document. Le gabarit est en francais ; une page anglaise doit
  // l'annoncer, sinon moteurs et lecteurs d'ecran la traitent comme du francais.
  if (enVersFr[route]) html = html.replace('<html lang="fr">', '<html lang="en">');

  const liens = hreflangFor(route);
  if (liens) html = html.replace("</head>", () => liens + "</head>");

  const seo = seoFor(route);
  if (seo) {
    html = setTitle(html, seo.title);
    html = setMeta(html, "name", "description", seo.description);
    html = setMeta(html, "property", "og:title", seo.title);
    html = setMeta(html, "property", "og:description", seo.description);
    html = setMeta(html, "name", "twitter:title", seo.title);
    html = setMeta(html, "name", "twitter:description", seo.description);
  }
  return html;
}

// Verification : retourne la liste des problemes (vide = tout est correct)
function checkPageHead(html, route) {
  const problems = [];
  const expected = canonicalFor(route);
  const count = (re) => (html.match(re) || []).length;

  if (count(/<link\s+[^>]*rel=["']canonical["']/gi) !== 1) problems.push("le nombre de balises canonical est different de 1");
  if (readCanonical(html) !== expected) problems.push("canonical attendu " + expected + " mais trouve " + readCanonical(html));
  if (count(/<title[\s>]/gi) !== 1) problems.push("le nombre de balises title est different de 1");
  if (readMeta(html, "og:url") !== expected) problems.push("og:url incorrect");
  // Une page traduite porte exactement trois hreflang (fr, en, x-default),
  // une page sans equivalent n'en porte aucune.
  const hrefAttendues = hreflangFor(route) ? 3 : 0;
  if (count(/hreflang=/gi) !== hrefAttendues) {
    problems.push("balises hreflang : " + count(/hreflang=/gi) + " au lieu de " + hrefAttendues);
  }
  // Une page anglaise ne doit contenir ni caracteres arabes ni marqueurs
  // espagnols. Mesure du 10 dec. 2026 : cinq cles du dictionnaire etaient
  // decalees d'un bloc (fr, ar, es, en au lieu de fr, en, ar, es), ce qui
  // affichait "Ceramica" et une legende entiere en espagnol sur la page
  // anglaise du showroom. Le build s'arrete desormais si cela se reproduit.
  if (enVersFr[route]) {
    const texte = html.replace(/<script[\s\S]*?<\/script>/gi, "").replace(/<[^>]+>/g, " ");
    if (/[\u0600-\u06FF]/.test(texte)) problems.push("caracteres arabes sur une page anglaise");
    const esp = texte.match(/\b(Cer\u00e1mica|Prueba de agua|Playa de Piscina|limpieza|protecci\u00f3n)\b/gi);
    if (esp) problems.push("espagnol sur une page anglaise : " + [...new Set(esp)].join(", "));
  }

  const langAttendue = enVersFr[route] ? "en" : "fr";
  if (!html.includes('<html lang="' + langAttendue + '">')) {
    problems.push("attribut lang du document attendu : " + langAttendue);
  }

  const seo = seoFor(route);
  if (seo) {
    const t = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    if (!t || t[1] !== escText(seo.title)) problems.push("title incorrect");
    if (readMeta(html, "description") !== escAttr(seo.description)) problems.push("meta description incorrecte");
  }

  for (const marker of requiredMarkers[route] || []) {
    if (!html.includes(marker) && !html.includes(escText(marker))) problems.push("contenu manquant dans le HTML : " + marker);
  }

  // Le bouton de contact direct doit exister sur les quatorze pages, dans le
  // HTML pre-rendu et pas seulement apres chargement du JavaScript. C'est le
  // premier moyen de nous joindre : s'il disparait d'un lot, le deploiement
  // doit s'arreter plutot que de mettre en ligne un site injoignable.
  // Ajoute le 10 dec. 2026, apres avoir constate zero lien WhatsApp, zero
  // numero cliquable et zero adresse cliquable sur l'accueil et le contact.
  if (!html.includes('wa.me/212675971971')) {
    problems.push("bouton de contact WhatsApp absent du HTML pré-rendu");
  }

  return problems;
}

// ---------- Pre-rendu ----------

async function run() {
  console.log("\n🔧 NanoProtects - Démarrage du pré-rendu SSG\n");

  if (!fs.existsSync(templatePath)) { console.error("❌ dist/public/index.html introuvable."); process.exit(1); }
  if (!fs.existsSync(distServer))   { console.error("❌ dist/server/ introuvable.");           process.exit(1); }

  const serverFiles = fs.readdirSync(distServer);
  const entryFile   = serverFiles.find(f => f.includes("entry-server") && f.endsWith(".js"));
  if (!entryFile) { console.error("❌ entry-server.js introuvable dans dist/server/", serverFiles); process.exit(1); }

  // Patch useSyncExternalStore
  const req   = createRequire(import.meta.url);
  const React = req("react");
  if (typeof React.useSyncExternalStore === "function") {
    const _orig = React.useSyncExternalStore;
    React.useSyncExternalStore = (sub, get, getSrv) => _orig(sub, get, getSrv !== undefined ? getSrv : get);
    console.log("🩹 useSyncExternalStore patché\n");
  }

  // Polyfills navigateur complets
  const makeEl = () => ({
    setAttribute: () => {}, getAttribute: () => null, removeAttribute: () => {},
    appendChild: () => {}, removeChild: () => {}, insertBefore: () => {},
    addEventListener: () => {}, removeEventListener: () => {},
    style: {}, classList: { add: () => {}, remove: () => {}, contains: () => false, toggle: () => {} },
    children: [], childNodes: [], firstChild: null, lastChild: null,
    parentNode: null, tagName: "", nodeType: 1, nodeName: "", nodeValue: null,
    textContent: "", innerHTML: "", outerHTML: "",
    getBoundingClientRect: () => ({ top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 }),
    offsetWidth: 0, offsetHeight: 0, scrollWidth: 0, scrollHeight: 0,
    focus: () => {}, blur: () => {}, click: () => {}, remove: () => {},
    querySelectorAll: () => [], querySelector: () => null,
    hasAttribute: () => false, contains: () => false,
  });

  if (!global.localStorage) {
    global.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {}, clear: () => {}, length: 0 };
  }
  if (!global.sessionStorage) {
    global.sessionStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {}, clear: () => {}, length: 0 };
  }

  const fakeDoc = {
    documentElement: { ...makeEl(), dir: "ltr", lang: "fr" },
    head:   { ...makeEl(), appendChild: () => {}, removeChild: () => {} },
    body:   { ...makeEl() },
    createElement:          (tag) => ({ ...makeEl(), tagName: String(tag).toUpperCase() }),
    createElementNS:        (ns, tag) => ({ ...makeEl(), tagName: String(tag).toUpperCase() }),
    createTextNode:         (text) => ({ nodeType: 3, nodeValue: text, textContent: text }),
    createDocumentFragment: () => ({ ...makeEl(), nodeType: 11 }),
    createComment:          (data) => ({ nodeType: 8, nodeValue: data }),
    querySelector:          () => null,
    querySelectorAll:       () => [],
    getElementById:         () => null,
    getElementsByTagName:   () => [],
    getElementsByClassName: () => [],
    getElementsByName:      () => [],
    addEventListener:       () => {},
    removeEventListener:    () => {},
    dispatchEvent:          () => true,
    hasFocus:               () => false,
    title:                  "NanoProtects",
    readyState:             "complete",
    compatMode:             "CSS1Compat",
    characterSet:           "UTF-8",
    contentType:            "text/html",
    location:               { href: "/", pathname: "/", search: "", hash: "" },
  };
  global.document = fakeDoc;

  if (!global.window) {
    global.window = {
      document: fakeDoc,
      addEventListener: () => {}, removeEventListener: () => {}, dispatchEvent: () => {},
      matchMedia: () => ({ matches: false, addListener: () => {}, removeEventListener: () => {}, addEventListener: () => {} }),
      location:   { href: "/", pathname: "/", search: "", hash: "" },
      history:    { pushState: () => {}, replaceState: () => {}, back: () => {} },
      getComputedStyle: () => ({ getPropertyValue: () => "", setProperty: () => {} }),
      scrollTo: () => {}, scrollBy: () => {},
      innerWidth: 1280, innerHeight: 800, outerWidth: 1280, outerHeight: 800,
      devicePixelRatio: 1,
      requestAnimationFrame: (cb) => setTimeout(cb, 16),
      cancelAnimationFrame:  (id) => clearTimeout(id),
      setTimeout, clearTimeout, setInterval, clearInterval,
      console, process,
    };
    global.window.window = global.window;
  }
  if (!global.navigator) {
    global.navigator = { userAgent: "node", language: "fr", languages: ["fr"], onLine: true };
  }
  if (typeof global.CSS === "undefined") {
    global.CSS = { escape: (s) => s, supports: () => false };
  }

  const entryPath = path.join(distServer, entryFile);
  console.log("📦 Module SSR chargé :", entryFile, "\n");

  let render;
  try {
    const mod = await import(entryPath);
    render = mod.render;
  } catch (err) {
    console.error("❌ Impossible de charger le module SSR :", err.message);
    console.error(err.stack);
    process.exit(1);
  }

  const template = fs.readFileSync(templatePath, "utf-8");
  let ok = 0, ko = 0, seoKo = 0;

  for (const route of [...routes, ...routesEn]) {
    try {
      const appHtml = render(route);
      let html      = template.replace('<div id="root"></div>', '<div id="root">' + appHtml + '</div>');

      // En-tete SEO propre a chaque page (canonical, titre, description)
      html = applyPageHead(html, route);

      // Prechargement du bandeau, uniquement sur la page d'accueil.
      //
      // Jusqu'au 5 decembre 2026, client/index.html prechargeait en dur
      // hero-riad-marrakech-1.webp en priorite haute. Ce fichier de 114 Ko
      // etait tire sur les quatorze pages du site alors qu'il ne servait plus
      // a rien depuis le changement de bandeau, et il entrait en concurrence
      // avec la ressource reellement affichee. Mesure du 5 dec. 2026 : premier
      // chargement de la page d'accueil a 970 Ko.
      //
      // Deux images, une par orientation, avec la meme regle d'ecran que
      // la classe np-hero dans index.css : le navigateur n'en tire qu'une.
      if (route === "/") {
        html = html.replace("</head>", () =>
          '  <link rel="preload" as="image" href="/images/hero-bejmat-avant-apres-mobile.webp" media="(max-width: 767px)" fetchpriority="high" />\n' +
          '  <link rel="preload" as="image" href="/images/hero-bejmat-avant-apres-desktop.webp" media="(min-width: 768px)" fetchpriority="high" />\n' +
          "</head>");
      }
      const problems = checkPageHead(html, route);

      const destDir = route === "/" ? distPublic : path.join(distPublic, route.slice(1));
      fs.mkdirSync(destDir, { recursive: true });
      fs.writeFileSync(path.join(destDir, "index.html"), html, "utf-8");

      if (problems.length === 0) {
        console.log("  ✅  " + route.padEnd(38) + " →  " + (route === "/" ? "/index.html" : route + "/index.html") + "  |  SEO OK : " + canonicalFor(route));
      } else {
        console.warn("  ❌  " + route.padEnd(38) + " →  En-tête SEO incorrect :");
        problems.forEach((p) => console.warn("        - " + p));
        seoKo++;
      }
      ok++;
    } catch (err) {
      console.warn("  ⚠️   " + route.padEnd(38) + " →  Erreur : " + err.message);
      ko++;
    }
  }

  // --- Audit des liens internes entrants ---
  // On relit le HTML reellement produit et on compte, pour chaque page
  // surveillee, le nombre d'AUTRES pages qui pointent vers elle.
  const inbound = {};
  for (const target of Object.keys(minInboundLinks)) inbound[target] = [];
  for (const route of routes) {
    const dir = route === "/" ? "" : route;
    const file = path.join(distPublic, dir, "index.html");
    if (!fs.existsSync(file)) continue;
    const html = fs.readFileSync(file, "utf-8");
    for (const target of Object.keys(minInboundLinks)) {
      if (route === target) continue;
      if (html.includes('href="' + target + '"') || html.includes('href="' + target + '/"')) {
        inbound[target].push(route);
      }
    }
  }

  let orphans = 0;
  console.log("\n  Liens internes entrants :");
  for (const [target, min] of Object.entries(minInboundLinks)) {
    const n = inbound[target].length;
    const mark = n >= min ? "✅" : "❌";
    console.log("  " + mark + "  " + target.padEnd(44) + n + " lien(s), minimum " + min);
    if (n < min) {
      orphans++;
      console.warn("        depuis : " + (inbound[target].join(", ") || "aucune page"));
    }
  }

  console.log("\n──────────────────────────────────────────");
  console.log("  " + ok + " page(s) générée(s)   |   " + ko + " erreur(s)   |   " + seoKo + " en-tête(s) SEO incorrect(s)");

  if (ko > 0) {
    console.error("\n❌ " + ko + " page(s) n'ont pas pu être générées. Déploiement arrêté par sécurité : la version actuelle du site reste en ligne.\n");
    process.exit(1);
  }
  if (orphans > 0) {
    console.error("\n❌ " + orphans + " page(s) sous le seuil de liens entrants. Une page sans lien interne est invisible en navigation et devalorisee par les moteurs. Deploiement arrete : la version actuelle du site reste en ligne.\n");
    process.exit(1);
  }
  if (seoKo > 0) {
    console.error("\n❌ En-tête SEO incorrect sur " + seoKo + " page(s). Déploiement arrêté par sécurité : la version actuelle du site reste en ligne.\n");
    process.exit(1);
  }
  if (ok > 0) { console.log("\n🎉 Pré-rendu terminé ! Google indexe maintenant le vrai contenu, avec un canonical propre à chaque page.\n"); }
  else        { console.error("\n❌ Aucune page générée."); process.exit(1); }
}

run();
