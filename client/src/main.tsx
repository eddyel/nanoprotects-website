import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

// L'enregistrement du service worker a ete retire le 3 decembre 2026.
//
// Il ne doit SURTOUT PAS etre remis. Tant que cette ligne existait, chaque
// chargement de page reinscrivait /sw.js ; le nouveau worker s'activait,
// effacait les caches, puis se desinscrivait, et la page se rechargeait a
// nouveau, ce qui le reinscrivait aussitot. Boucle infinie de rechargement.
//
// Les navigateurs qui ont encore l'ancien worker en memoire n'ont pas besoin
// de cette ligne pour s'en debarrasser : ils reverifient /sw.js d'eux-memes a
// chaque navigation dans son perimetre, recoivent la version de retrait et se
// nettoient tout seuls, une fois, sans rechargement force.
//
// Le site n'a aucun besoin de mode hors ligne. Le cache HTTP du navigateur
// suffit, les fichiers construits portant deja une empreinte dans leur nom.

createRoot(document.getElementById("root")!).render(<App />);
