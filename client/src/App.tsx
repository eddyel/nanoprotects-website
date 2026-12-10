import { Suspense, lazy, useEffect } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch, useLocation } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
// Charge normalement, et non en differe : c'est le premier moyen de nous
// joindre, il ne doit pas attendre le chargement d'un morceau de code.
import ContactDirect from "./components/ContactDirect";
import RappelChantiers from "./components/RappelChantiers";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import { useLanguage } from "./contexts/LanguageContext";
import { translations } from "@/lib/translations";

// Lazy load page components for code splitting
const Home = lazy(() => import("./pages/Home"));
const Showroom = lazy(() => import("./pages/Showroom"));
const APropos = lazy(() => import("./pages/APropos"));
const PourquoiNousChoisir = lazy(() => import("./pages/PourquoiNousChoisir"));
const NotreMethode = lazy(() => import("./pages/NotreMethode"));
const MateriauxExpertises = lazy(() => import("./pages/MateriauxExpertises"));
const NettoyageBejmat = lazy(() => import("./pages/NettoyageBejmat"));
const ClassementHotelier = lazy(() => import("./pages/ClassementHotelier"));
const TempsCyclesEntretien = lazy(() => import("./pages/TempsCyclesEntretien"));
const RenovationPierreTaza = lazy(() => import("./pages/RenovationPierreTaza"));
const RenovationCarreauxBeldi = lazy(() => import("./pages/RenovationCarreauxBeldi"));
const RenovationMarbre = lazy(() => import("./pages/RenovationMarbre"));
const Contact = lazy(() => import("./pages/Contact"));
const ChantiersEnChiffres = lazy(() => import("./pages/ChantiersEnChiffres"));
const Confirmation = lazy(() => import("./pages/Confirmation"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Loading fallback component
function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}

// Pages alias : meme contenu qu'une autre page, canonical vers la page principale.
// Doit rester identique a scripts/prerender.mjs.
const canonicalTarget: Record<string, string> = {
  "/nos-realisations": "/showroom",
};

// Titre et description par page (francais).
// Ces textes doivent rester identiques a ceux de scripts/prerender.mjs.
// L'accueil et les autres langues utilisent les textes de translations.ts.
const pageSeoFr: Record<string, { title: string; description: string }> = {
  "/": {
    title: "NanoProtects | Nettoyage Bejmat, Zellige, Marbre Marrakech",
    description: "Nettoyage et protection nanotechnologique du bejmat, zellige, pierre de Taza et marbre pour hôtels et riads à Marrakech. Diagnostic gratuit.",
  },
  "/nettoyage-bejmat-marrakech": {
    title: "Nettoyage et Protection Bejmat Marrakech | NanoProtects",
    description: "Nettoyage, décapage et protection hydrofuge et oléofuge du bejmat à Marrakech pour riads, hôtels et villas. Essai préalable et diagnostic gratuit.",
  },
  "/classement-hotelier-maroc-etat-des-sols": {
    title: "Classement hôtelier Maroc : l'état des sols | NanoProtects",
    description: "Ce que la réforme du classement hôtelier marocain (loi 80-14, arrêté 985-24) exige de l'état des sols des hôtels et riads, et comment s'y préparer.",
  },
  "/temps-cycles-entretien-sols-hotellerie": {
    title: "Temps et cycles d'entretien des sols | NanoProtects",
    description: "Cadences de référence du secteur en mètres et minutes : temps de nettoyage au 100 m², temps par chambre, cycles et fréquences en hôtellerie.",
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
    title: "Deux chantiers en chiffres | NanoProtects Marrakech",
    description: "5 500 m² en cinq matériaux en deux mois, et 4 300 m² de textile en 21 jours, dans des établissements restés ouverts. Nos chantiers de référence.",
  },
};

// Titre et description des pages anglaises. Doit rester identique a
// pageSeoEn dans scripts/prerender.mjs : le pre-rendu pose ces valeurs dans le
// HTML, SEOUpdater doit poser les memes apres hydratation. Sans cette table,
// le navigateur remplacait le titre anglais de la page par le titre generique
// du site, et Google, qui execute le javascript, voyait le second.
const pageSeoEn: Record<string, { title: string; description: string }> = {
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
  "/en/projects-in-figures": {
    title: "Two Projects in Figures | NanoProtects Marrakech",
    description: "5,500 m² across five materials in two months, and 4,300 m² of textiles in 21 days, both in establishments that stayed open. Our reference projects.",
  },
  "/en/showroom": {
    title: "Before and After | Our Work in Marrakech Riads",
    description: "Photo and video gallery of our work on bejmat, zellige, taza stone and marble in Marrakech riads and hotels. Visible results, lasting protection.",
  },
  "/en/contact": {
    title: "Free Assessment | Contact NanoProtects Marrakech",
    description: "Request a free, no-obligation assessment for your bejmat, zellige, marble or taza stone surfaces. Reply within one working day.",
  },
};

// SEO Updater : met à jour le title, la description, le canonical et lang selon la langue et la route active
function SEOUpdater() {
  const { language } = useLanguage();
  const [location] = useLocation();

  useEffect(() => {
    const seo = translations[language].seo;
    const baseUrl = 'https://nanoprotects.com';

    // Route normalisée (sans slash final), puis canonical avec un seul slash final.
    // Les pages alias pointent vers leur page principale.
    const route = location.replace(/\/+$/, '') || '/';
    const canonicalRoute = canonicalTarget[route] || route;
    const canonicalUrl = canonicalRoute === '/' ? `${baseUrl}/` : `${baseUrl}${canonicalRoute}/`;

    // Titre et description : propres à la page en français, génériques sinon
    const pageSeo = pageSeoEn[route] ?? (language === 'fr' ? pageSeoFr[route] : undefined);
    const title = pageSeo ? pageSeo.title : seo.title;
    const description = pageSeo ? pageSeo.description : seo.description;

    // Mise à jour du title
    document.title = title;

    // Mise à jour de l'attribut lang sur <html>
    document.documentElement.lang = language;

    // Mise à jour meta description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', description);

    // Mise à jour meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) metaKeywords.setAttribute('content', seo.keywords);

    // Mise à jour canonical
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', canonicalUrl);

    // Mise à jour Open Graph
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', canonicalUrl);

    // Mise à jour Twitter
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', title);

    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.setAttribute('content', description);

  }, [language, location]);

  return null;
}

function Router() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/showroom" component={Showroom} />
        <Route path="/nos-realisations" component={Showroom} />
        <Route path="/a-propos" component={APropos} />
        <Route path="/pourquoi-nous-choisir" component={PourquoiNousChoisir} />
        <Route path="/notre-methode" component={NotreMethode} />
        <Route path="/materiaux-expertises" component={MateriauxExpertises} />
        <Route path="/nettoyage-bejmat-marrakech" component={NettoyageBejmat} />
        <Route path="/classement-hotelier-maroc-etat-des-sols" component={ClassementHotelier} />
        <Route path="/temps-cycles-entretien-sols-hotellerie" component={TempsCyclesEntretien} />
        <Route path="/renovation-pierre-de-taza-marrakech" component={RenovationPierreTaza} />
        <Route path="/renovation-carreaux-ciment-beldi-marrakech" component={RenovationCarreauxBeldi} />
        <Route path="/renovation-marbre-marrakech" component={RenovationMarbre} />
        <Route path="/contact" component={Contact} />
        <Route path="/chantiers-en-chiffres" component={ChantiersEnChiffres} />
        <Route path="/confirmation" component={Confirmation} />
        <Route path="/merci" component={Confirmation} />
        <Route path="/404" component={NotFound} />

        {/* Adresses anglaises. Memes composants : seul le dictionnaire change,
            pilote par LanguageProvider a partir du prefixe /en/. Cette liste
            doit rester identique a EN_VERS_FR dans client/src/lib/langues.ts
            et a routesEn dans scripts/prerender.mjs. */}
        <Route path="/en/about" component={APropos} />
        <Route path="/en/why-choose-us" component={PourquoiNousChoisir} />
        <Route path="/en/our-method" component={NotreMethode} />
        <Route path="/en/materials-expertise" component={MateriauxExpertises} />
        <Route path="/en/bejmat-cleaning-marrakech" component={NettoyageBejmat} />
        <Route path="/en/showroom" component={Showroom} />
        <Route path="/en/projects-in-figures" component={ChantiersEnChiffres} />
        <Route path="/en/contact" component={Contact} />

        {/* Final fallback route */}
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <LanguageProvider>
          <TooltipProvider>
            <SEOUpdater />
            <Router />
            <RappelChantiers />
            <ContactDirect />
            <Toaster />
          </TooltipProvider>
        </LanguageProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
