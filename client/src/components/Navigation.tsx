import { Link, useLocation } from 'wouter';
import { equivalent, normalise, ACCUEIL_EN } from '@/lib/langues';
import { useLanguage } from '@/contexts/LanguageContext';
import { Menu, X } from 'lucide-react';
import { SiFacebook, SiLinkedin, SiInstagram } from 'react-icons/si';
import { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// framer-motion chargé uniquement quand le menu mobile est ouvert
const MotionDiv = lazy(() =>
  import('framer-motion').then(m => ({ default: m.motion.div }))
);
const AnimatePresence = lazy(() =>
  import('framer-motion').then(m => ({ default: m.AnimatePresence }))
);

export default function Navigation() {
  const [location, navigate] = useLocation();
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Changer de langue change d'adresse quand la page existe dans l'autre
  // langue. Sans cela, un visiteur passe en anglais sur /a-propos/ obtenait
  // bien la page anglaise, mais a une adresse francaise : rien de partageable,
  // rien d'indexable, et un retour en arriere qui perdait la langue.
  // Les pages sans version anglaise gardent l'ancien comportement : la langue
  // change sur place, l'adresse ne bouge pas.
  const changerLangue = useCallback((code: string) => {
    if (code === 'en') {
      // L'anglais vit a ses propres adresses. Si la page courante n'en a pas,
      // on conduit vers le point d'entree anglais plutot que de laisser un
      // bouton sans effet ou d'afficher une page a moitie traduite.
      navigate((equivalent(location, 'en') ?? ACCUEIL_EN) + '/');
      return;
    }
    const retour = normalise(location).startsWith('/en') ? equivalent(location, 'fr') : null;
    setLanguage(code as any);
    if (retour) navigate(retour + '/');
  }, [location, setLanguage, navigate]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) setMobileMenuOpen(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);

  const handleBackdropClick = useCallback(() => setMobileMenuOpen(false), []);

  // Sur une page anglaise, le menu doit mener aux pages anglaises. Mesure du
  // 10 dec. 2026 : sans cette conversion, un visiteur arrive sur /en/about/ et
  // cliquant sur "Why Choose Us?" atterrissait sur la page francaise, et
  // sortait de l'anglais au premier clic.
  //
  // Le showroom n'a pas encore de version anglaise : 48 legendes de photos y
  // sont ecrites en francais. Son lien reste donc francais, ce que equivalent()
  // traduit en renvoyant null.
  const enAnglais = normalise(location).startsWith('/en');
  const lien = (chemin: string) =>
    (enAnglais ? equivalent(chemin, 'en') : null) ?? chemin;

  const menuItems = [
    { path: lien('/pourquoi-nous-choisir'), label: t.nav.hospitality },
    { path: lien('/notre-methode'), label: t.nav.materials },
    { path: lien('/materiaux-expertises'), label: t.nav.projects },
    { path: lien('/showroom'), label: t.nav.realizations },
    { path: lien('/a-propos'), label: t.nav.philosophy },
    { path: lien('/contact'), label: t.nav.contact },
  ];

  // Deroulant Expertises, en francais uniquement : les pages materiau et le
  // catalogue par besoin n'existent qu'en francais. Dans les autres langues,
  // l'entree reste un lien simple vers le hub.
  // Les liens sont toujours rendus dans le HTML, et seulement masques en CSS :
  // s'ils n'etaient montes qu'au survol, les moteurs ne les verraient jamais.
  const expertisesHub = '/materiaux-expertises';
  const expertisesBesoins = [
    { href: `${expertisesHub}#besoin-renover`, t: 'Rénover un sol dégradé', d: 'décapage, ponçage humide, joints' },
    { href: `${expertisesHub}#besoin-proteger`, t: 'Protéger durablement', d: 'hydrofuge et oléofuge, non filmogène' },
    { href: `${expertisesHub}#besoin-marbre`, t: 'Protéger le marbre poli', d: 'surfaces cristallisées et très peu poreuses' },
    { href: `${expertisesHub}#besoin-mineraliser`, t: 'Minéraliser un support friable', d: 'murs, pisé, enduit, dess' },
    { href: `${expertisesHub}#besoin-antiderapant`, t: 'Rendre un sol non glissant', d: 'abords de piscine, douches, cuisines' },
    { href: `${expertisesHub}#besoin-verre`, t: 'Verre et céramique', d: 'parois de douche, baies vitrées' },
    { href: `${expertisesHub}#besoin-textile`, t: 'Nettoyer et protéger les textiles', d: 'rideaux, moquettes, mobilier' },
  ];
  const expertisesMateriaux = [
    { href: '/nettoyage-bejmat-marrakech', t: 'Bejmat' },
    { href: '/renovation-pierre-de-taza-marrakech', t: 'Pierre de Taza' },
    { href: '/renovation-carreaux-ciment-beldi-marrakech', t: 'Carreaux de ciment beldi' },
    { href: '/renovation-marbre-marrakech', t: 'Marbre' },
  ];
  const hasDropdown = language === 'fr';

  const languages = [
    { code: 'fr', label: 'FR' },
    { code: 'ar', label: 'AR' },
    { code: 'es', label: 'ES' },
    { code: 'en', label: 'EN' },
  ];

  const skipLinkStyle: React.CSSProperties = {
    position: 'absolute',
    top: '1rem',
    left: '1rem',
    zIndex: 60,
    backgroundColor: '#2563eb',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '0.25rem',
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300" style={{ backgroundColor: '#A33215' }}>
      <a href="#main-content" className="sr-only focus:not-sr-only" style={skipLinkStyle}>Aller au contenu principal</a>

      <div className="container">
        <div className="flex items-center justify-between h-20">

          <Link href={enAnglais ? ACCUEIL_EN : "/"} className="logo-link flex items-center gap-2">
            <picture>
              <source srcSet="/images/nanoprotects-logo-new-1.webp" type="image/webp" />
              <img src="/images/nanoprotects-logo-new.png" alt="NanoProtects – Nettoyage Bejmat Zellige Marrakech" className="h-16 object-contain brightness-0 invert" loading="eager" width="423" height="112" decoding="sync" />
            </picture>
          </Link>

          <div className="hidden lg:flex items-center gap-12">
            {menuItems.map((item) => {
              const linkClass = `text-xs font-bold transition-colors text-center leading-tight whitespace-pre-line focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 rounded px-2 py-1 ${location === item.path ? 'text-white border-b-2 border-b-amber-600 pb-2' : 'text-white border-b-2 border-b-amber-600/40 hover:border-b-amber-600 pb-2'}`;

              if (item.path !== expertisesHub || !hasDropdown) {
                return (
                  <Link key={item.path} href={item.path} className={linkClass}>
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.path} className="relative group">
                  <Link href={item.path} className={`${linkClass} inline-flex items-center gap-1`} aria-haspopup="true">
                    {item.label}
                    <span aria-hidden="true" className="text-[8px]">&#9660;</span>
                  </Link>

                  <div
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[46rem] invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity duration-150 z-50"
                  >
                    <div className="rounded-xl bg-white shadow-2xl p-6 text-left">
                      <div className="border-b border-gray-200 pb-3 mb-4">
                        <p className="text-[10px] font-extrabold uppercase tracking-widest" style={{ color: '#A75C16' }}>
                          Notre chaîne
                        </p>
                        <Link href={expertisesHub} className="block text-base font-bold mt-1" style={{ color: '#A33215' }}>
                          On ne protège bien que ce qui a été remis en état
                        </Link>
                      </div>

                      <div className="grid grid-cols-[1.3fr_1fr] gap-7">
                        <div>
                          <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 mb-2">
                            Par besoin
                          </p>
                          <ul className="list-none p-0 m-0">
                            {expertisesBesoins.map((b, i) => (
                              <li key={b.href}>
                                <Link href={b.href} className="flex gap-3 py-1.5 rounded hover:bg-gray-50">
                                  <span
                                    className="flex-shrink-0 w-5 h-5 rounded-full text-white text-[10px] font-bold flex items-center justify-center mt-0.5"
                                    style={{ backgroundColor: '#A33215' }}
                                    aria-hidden="true"
                                  >
                                    {i + 1}
                                  </span>
                                  <span>
                                    <span className="block text-[13px] font-semibold text-gray-900 leading-snug">{b.t}</span>
                                    <span className="block text-[11px] text-gray-500 leading-snug">{b.d}</span>
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="text-[10px] font-extrabold uppercase tracking-widest text-gray-400 mb-2">
                            Par matériau
                          </p>
                          <ul className="list-none p-0 m-0">
                            {expertisesMateriaux.map((m) => (
                              <li key={m.href}>
                                <Link href={m.href} className="block text-[13px] font-semibold text-gray-900 py-1.5 rounded hover:bg-gray-50 leading-snug">
                                  {m.t}
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <Link
                            href={expertisesHub}
                            className="inline-block mt-4 text-[12px] font-bold underline underline-offset-4"
                            style={{ color: '#A33215' }}
                          >
                            Toutes nos expertises &rarr;
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <a href="https://web.facebook.com/NanoProtects" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-[#A75C16] transition-all duration-300 hover:scale-110 rounded p-1" aria-label="Visit NanoProtects on Facebook"><SiFacebook className="w-6 h-6" aria-hidden="true" focusable="false" /></a>
            <a href="https://www.linkedin.com/company/nanoprotects" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-[#A75C16] transition-all duration-300 hover:scale-110 rounded p-1" aria-label="Visit NanoProtects on LinkedIn"><SiLinkedin className="w-6 h-6" aria-hidden="true" focusable="false" /></a>
            <a href="https://www.instagram.com/nanoprotects" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-[#A75C16] transition-all duration-300 hover:scale-110 rounded p-1" aria-label="Visit NanoProtects on Instagram"><SiInstagram className="w-6 h-6" aria-hidden="true" focusable="false" /></a>

            <Select value={language} onValueChange={changerLangue}>
              <SelectTrigger aria-label={language === 'en' ? 'Choose a language' : 'Choisir la langue'} className="w-auto border-0 bg-transparent text-white hover:bg-white/10 focus:ring-0 px-3 py-1.5 h-auto"><SelectValue placeholder="Language" /></SelectTrigger>
              <SelectContent className="bg-secondary border-white/20">
                {languages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code} className="text-white hover:bg-white/10 focus:bg-white/10 cursor-pointer">{lang.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <button className="lg:hidden text-white p-2 min-w-[44px] min-h-[44px] flex items-center justify-center" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu" aria-expanded={mobileMenuOpen}>
            {mobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Menu mobile — framer-motion chargé en lazy uniquement ici */}
      {mobileMenuOpen && (
        <Suspense fallback={
          <div className="lg:hidden bg-secondary border-t border-white/10 relative z-50 np-menu-mobile">
            <div className="container py-4">
              {menuItems.map((item) => (
                <Link key={item.path} href={item.path} className="block text-lg py-3 px-4 rounded text-white/90" onClick={() => setMobileMenuOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        }>
          <Suspense fallback={null}>
            <AnimatePresence>
              {mobileMenuOpen && (
                <>
                  <MotionDiv
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="lg:hidden fixed inset-0 top-20 bg-black/50 z-40"
                    onClick={handleBackdropClick}
                    aria-hidden="true"
                  />

                  <MotionDiv
                    ref={mobileMenuRef as any}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="lg:hidden bg-secondary border-t border-white/10 relative z-50 np-menu-mobile"
                  >
                    <div className="container py-4 space-y-3">
                      <div className="flex flex-col space-y-2">
                        {menuItems.map((item) => (
                          <div key={item.path}>
                            <Link href={item.path} className={`block text-lg py-3 px-4 rounded transition-colors w-full text-left min-h-[44px] flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${location === item.path ? 'text-white bg-white/10 font-semibold' : 'text-white/90 hover:bg-white/5 hover:text-white'}`} onClick={() => setMobileMenuOpen(false)}>
                              {item.label}
                            </Link>
                            {/* Sous-entrees du hub, deroulees en permanence sur mobile :
                                un accordeon cacherait ces liens au pre-rendu. */}
                            {item.path === expertisesHub && hasDropdown && (
                              <div className="pl-4 pb-2 border-l border-white/15 ml-4 mt-1">
                                {expertisesMateriaux.map((m) => (
                                  <Link
                                    key={m.href}
                                    href={m.href}
                                    className="block text-base py-2 px-3 rounded text-white/80 hover:bg-white/5 hover:text-white min-h-[44px] flex items-center"
                                    onClick={() => setMobileMenuOpen(false)}
                                  >
                                    {m.t}
                                  </Link>
                                ))}
                                {expertisesBesoins.map((b) => (
                                  <Link
                                    key={b.href}
                                    href={b.href}
                                    className="block text-sm py-2 px-3 rounded text-white/65 hover:bg-white/5 hover:text-white min-h-[44px] flex items-center"
                                    onClick={() => setMobileMenuOpen(false)}
                                  >
                                    {b.t}
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-white/10 flex gap-6">
                        <a href="https://web.facebook.com/NanoProtects" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-[#A75C16] transition-all duration-300 hover:scale-110 rounded p-1" aria-label="Visit NanoProtects on Facebook"><SiFacebook className="w-7 h-7" aria-hidden="true" focusable="false" /></a>
                        <a href="https://www.linkedin.com/company/nanoprotects" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-[#A75C16] transition-all duration-300 hover:scale-110 rounded p-1" aria-label="Visit NanoProtects on LinkedIn"><SiLinkedin className="w-7 h-7" aria-hidden="true" focusable="false" /></a>
                        <a href="https://www.instagram.com/nanoprotects" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-[#A75C16] transition-all duration-300 hover:scale-110 rounded p-1" aria-label="Visit NanoProtects on Instagram"><SiInstagram className="w-7 h-7" aria-hidden="true" focusable="false" /></a>
                      </div>

                      <div className="pt-4">
                        <Select value={language} onValueChange={(value) => { changerLangue(value); setMobileMenuOpen(false); }}>
                          <SelectTrigger aria-label={language === 'en' ? 'Choose a language' : 'Choisir la langue'} className="w-full border border-white/20 bg-white/10 text-white focus:ring-0 py-2 min-h-[44px]"><SelectValue placeholder="Language" /></SelectTrigger>
                          <SelectContent className="bg-secondary border-white/20">
                            {languages.map((lang) => (
                              <SelectItem key={lang.code} value={lang.code} className="text-white hover:bg-white/10 focus:bg-white/10 cursor-pointer">{lang.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </MotionDiv>
                </>
              )}
            </AnimatePresence>
          </Suspense>
        </Suspense>
      )}
    </nav>
  );
}
