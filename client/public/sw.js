/**
 * Service worker de retrait, NanoProtects.
 *
 * Ce fichier ne met plus rien en cache. Son seul role est de defaire
 * proprement ce que l'ancien service worker a laisse derriere lui, chez
 * chaque visiteur, a sa prochaine visite.
 *
 * ------------------------------------------------------------------
 * POURQUOI L'ANCIEN A ETE RETIRE
 * ------------------------------------------------------------------
 *
 * 1. Il prechargeait quatre images qui n'existent plus sur le site :
 *    PHOTO-2026-01-25-15-41-21.jpg, hero-riad.jpg, hotel-lobby.jpg et
 *    marble-macro.jpg. Comme le serveur renvoie 200 avec la page d'accueil
 *    sur toute adresse inconnue, il enregistrait 33 Ko de HTML sous quatre
 *    adresses d'images, et croyait avoir reussi.
 *
 * 2. Sa version de cache etait figee a "v1" depuis la creation du fichier,
 *    et les images etaient servies cache d'abord sans jamais revalider.
 *    Une image remplacee sous le meme nom n'atteignait donc jamais les
 *    visiteurs deja venus. L'allegement du showroom de decembre 2026,
 *    3,93 Mo ramenes a 1,11 Mo, ne leur serait jamais parvenu.
 *
 * 3. Sa branche CSS et JavaScript n'avait aucun filet de secours. Si la
 *    requete echouait a l'interieur du worker, sur une ligne lente par
 *    exemple, la promesse passee a respondWith etait rejetee et la feuille
 *    de style n'arrivait jamais. La page s'affichait alors en HTML brut :
 *    les styles en ligne fonctionnaient, les classes non.
 *
 * En echange de ces trois defauts, il n'apportait qu'un mode hors ligne
 * dont un site vitrine n'a aucun usage. Le rapport etait perdant.
 *
 * ------------------------------------------------------------------
 * CE QUE FAIT CE FICHIER
 * ------------------------------------------------------------------
 *
 * A l'installation il prend la main immediatement, puis il efface tous les
 * caches du domaine et se desinscrit lui-meme. Il ne declare aucun
 * gestionnaire fetch : plus rien n'est intercepte, le navigateur reprend
 * la main sur toutes les requetes et son cache HTTP normal suffit
 * largement, les fichiers construits portant deja une empreinte dans leur
 * nom.
 *
 * Ce fichier doit rester en place plusieurs mois. Tant qu'un visiteur
 * conserve l'ancien service worker, c'est en telechargeant celui-ci que
 * son navigateur s'en debarrassera.
 */

self.addEventListener('install', () => {
  // Ne pas attendre que les anciens onglets se ferment.
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      // 1. Effacer tous les caches du domaine, y compris ceux que
      //    l'ancien worker avait remplis et que le vidage de cache de
      //    Safari ne touche pas : ce sont deux stockages differents.
      const noms = await caches.keys();
      await Promise.all(noms.map((nom) => caches.delete(nom)));

      // 2. Se desinscrire. Rien d'autre.
      //
      //    AUCUN rechargement ici. Une version precedente de ce fichier
      //    appelait client.navigate() pour rafraichir les onglets ouverts.
      //    Combinee a l'enregistrement qui se trouvait encore dans main.tsx,
      //    cette ligne a provoque une boucle de rechargement sans fin en
      //    production : activation, rechargement, reinscription, activation.
      //    Ne jamais la remettre.
      //
      //    Le rechargement est inutile de toute facon : une fois desinscrit,
      //    le worker ne controle plus rien, et la page suivante part propre.
      await self.registration.unregister();
    })()
  );
});
