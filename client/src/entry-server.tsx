import React from "react";
import { renderToString } from "react-dom/server";
import { Router } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import { LanguageProvider } from "./contexts/LanguageContext";
import { ThemeProvider }    from "./contexts/ThemeContext";
import Home                 from "./pages/Home";
import Showroom             from "./pages/Showroom";
import APropos              from "./pages/APropos";
import PourquoiNousChoisir  from "./pages/PourquoiNousChoisir";
import NotreMethode         from "./pages/NotreMethode";
import MateriauxExpertises  from "./pages/MateriauxExpertises";
import NettoyageBejmat      from "./pages/NettoyageBejmat";
import ClassementHotelier   from "./pages/ClassementHotelier";
import TempsCyclesEntretien from "./pages/TempsCyclesEntretien";
import RenovationPierreTaza from "./pages/RenovationPierreTaza";
import RenovationCarreauxBeldi from "./pages/RenovationCarreauxBeldi";
import RenovationMarbre      from "./pages/RenovationMarbre";
import Contact              from "./pages/Contact";
import ChantiersEnChiffres from "./pages/ChantiersEnChiffres";
// Monte ici aussi, et pas seulement dans App.tsx : le rendu serveur appelle
// la page seule. Sans cette ligne, le bouton de contact n'existerait pas dans
// le HTML pre-rendu, donc ni pour les moteurs, ni avant que le JavaScript
// du navigateur ait fini de se charger.
import ContactDirect        from "./components/ContactDirect";
import RappelChantiers      from "./components/RappelChantiers";

const routeMap: Record<string, React.ComponentType> = {
  "/":                      Home,
  "/showroom":              Showroom,
  "/nos-realisations":      Showroom,
  "/a-propos":              APropos,
  "/pourquoi-nous-choisir": PourquoiNousChoisir,
  "/notre-methode":         NotreMethode,
  "/materiaux-expertises":  MateriauxExpertises,
  "/nettoyage-bejmat-marrakech": NettoyageBejmat,
  "/classement-hotelier-maroc-etat-des-sols": ClassementHotelier,
  "/temps-cycles-entretien-sols-hotellerie": TempsCyclesEntretien,
  "/renovation-pierre-de-taza-marrakech": RenovationPierreTaza,
  "/renovation-carreaux-ciment-beldi-marrakech": RenovationCarreauxBeldi,
  "/renovation-marbre-marrakech": RenovationMarbre,
  "/contact":               Contact,
  "/chantiers-en-chiffres": ChantiersEnChiffres,

  // Adresses anglaises. Memes composants : LanguageProvider lit le prefixe
  // /en/ dans le chemin et sert le dictionnaire anglais, cote serveur comme
  // cote navigateur. Doit rester identique a EN_VERS_FR dans lib/langues.ts.
  "/en/about":                    APropos,
  "/en/why-choose-us":            PourquoiNousChoisir,
  "/en/our-method":               NotreMethode,
  "/en/materials-expertise":      MateriauxExpertises,
  "/en/bejmat-cleaning-marrakech": NettoyageBejmat,
  "/en/showroom":                 Showroom,
  "/en/projects-in-figures":      ChantiersEnChiffres,
  "/en/contact":                  Contact,
};

export function render(url: string): string {
  const PageComponent = routeMap[url] ?? Home;
  const { hook } = memoryLocation({ path: url, static: true });
  return renderToString(
    <Router hook={hook}>
      <ThemeProvider>
        <LanguageProvider>
          <PageComponent />
          <RappelChantiers />
          <ContactDirect />
        </LanguageProvider>
      </ThemeProvider>
    </Router>
  );
}
