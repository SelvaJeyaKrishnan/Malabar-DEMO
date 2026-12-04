import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useIsMobile } from '../hooks/useIsMobile';
import {
  MOBILE_BACKDROP_TRANSITION,
  MOBILE_EASE,
  MOBILE_SHEET_TRANSITION,
  MOBILE_TAP_SPRING,
} from '../motion/mobileMotion';
import { CATEGORIES, CategoryId } from '../data/bakeryData';
import { PageRoute } from '../types/navigation';
import { WheatEmblem, WhatsAppIcon } from './BrandIcons';

gsap.registerPlugin(useGSAP);

interface HeaderProps {
  currentRoute: PageRoute;
  activeSection: string;
  onNavigate: (
    route: PageRoute,
    options?: { sectionId?: string; category?: CategoryId | 'all'; productId?: string }
  ) => void;
  onBack: () => void;
  onOpenEnquiry: () => void;
}

export function Header({
  currentRoute,
  activeSection,
  onNavigate,
  onBack,
  onOpenEnquiry,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsExpanded, setProductsExpanded] = useState(true);
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const isMobile = useIsMobile();
  const headerRef = useRef<HTMLElement>(null);
  const isHomeRoute = currentRoute === 'home';

  useGSAP(
    () => {
      if (!isHomeRoute) return;
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from('.header-desktop-inner', {
          opacity: 0,
          y: -10,
          duration: 0.6,
          delay: 0.04,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });

      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from(['.header-mobile-brand', '.header-mobile-actions'], {
          opacity: 0,
          y: -6,
          duration: 0.48,
          stagger: 0.06,
          delay: 0.03,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });

      return () => mm.revert();
    },
    { scope: headerRef, dependencies: [isHomeRoute] }
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (currentRoute !== 'home') {
      setScrolledPastHero(true);
      return;
    }

    const updateScrollState = () => {
      const heroEl = document.getElementById('home');
      const threshold = heroEl ? Math.max(240, heroEl.offsetHeight - 96) : 480;
      setScrolledPastHero(window.scrollY > threshold);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

  const isTransparentHero = currentRoute === 'home' && !scrolledPastHero;
  const isProductsActive = currentRoute === 'products' || currentRoute === 'product-detail';
  const isSearchActive = currentRoute === 'search';
  const isHomeActive = currentRoute === 'home' && activeSection === 'home';
  const isStoryActive = currentRoute === 'home' && activeSection === 'our-story';
  const isGalleryActive = currentRoute === 'home' && activeSection === 'gallery';
  const isContactActive = currentRoute === 'home' && activeSection === 'contact';

  const handleNavClick = (
    route: PageRoute,
    sectionId?: string,
    category?: CategoryId | 'all'
  ) => {
    setMobileMenuOpen(false);
    onNavigate(route, { sectionId, category });
  };

  const navLinkClass = (active: boolean) => {
    if (isTransparentHero) {
      return `font-body text-[14.5px] font-medium tracking-[0.02em] py-1.5 border-b-2 transition-colors duration-200 whitespace-nowrap shrink-0 ${
        active
          ? 'text-warm-ivory border-champagne-gold'
          : 'text-warm-ivory/85 border-transparent hover:text-warm-ivory hover:border-champagne-gold/60'
      }`;
    }
    return `font-body text-[14px] font-medium tracking-[0.02em] py-1.5 border-b-2 transition-colors duration-200 whitespace-nowrap shrink-0 ${
      active
        ? 'text-chocolate-brown border-hero-gold'
        : 'text-warm-charcoal/85 border-transparent hover:text-chocolate-brown hover:border-hero-gold/60'
    }`;
  };

  const iconButtonClass = (active: boolean) => {
    if (isTransparentHero) {
      return `inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold ${
        active
          ? 'bg-champagne-gold/20 border-champagne-gold text-warm-ivory'
          : 'bg-[#170C06]/45 border-champagne-gold/55 text-warm-ivory hover:border-champagne-gold hover:bg-[#170C06]/75'
      }`;
    }
    return `inline-flex items-center justify-center w-10 h-10 rounded-full border transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-gold ${
      active
        ? 'bg-soft-cream border-hero-gold text-chocolate-brown'
        : 'border-chocolate-brown/25 text-chocolate-brown hover:border-hero-gold hover:bg-soft-cream'
    }`;
  };

  return (
    <MotionConfig reducedMotion="user">
      <header
        ref={headerRef}
        className={`${
          isHomeRoute ? 'fixed top-0 inset-x-0' : 'sticky top-0'
        } z-40 transition-colors duration-200 ${
          isTransparentHero
            ? 'bg-gradient-to-b from-[#120905]/85 via-[#120905]/45 to-transparent border-b border-transparent'
            : 'bg-warm-ivory border-b border-outline-variant/55 shadow-[0_2px_12px_-6px_rgba(43,26,20,0.08)]'
        } ${currentRoute === 'product-detail' ? 'hidden lg:block' : ''}`}
      >
        {/* Desktop Header */}
        <div className="header-desktop-inner hidden lg:flex max-w-[1320px] mx-auto px-gutter-2xl h-20 items-center justify-between gap-gutter-xl">
          <div className="flex items-center gap-6 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('home', 'home')}
              className="inline-flex items-center gap-3 shrink-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-gold"
            >
              <WheatEmblem
                className={`w-6 h-7 shrink-0 ${
                  isTransparentHero ? 'text-champagne-gold' : 'text-hero-gold'
                }`}
              />
              <span
                className={`flex flex-col font-display text-[21px] leading-[0.98] font-medium tracking-[0.02em] ${
                  isTransparentHero ? 'text-warm-ivory' : 'text-chocolate-brown'
                }`}
              >
                <span>Malabar</span>
                <span>Bakes</span>
              </span>
            </button>

            <span
              aria-hidden="true"
              className={`h-8 w-px ${
                isTransparentHero ? 'bg-warm-ivory/20' : 'bg-outline-variant/70'
              }`}
            />
          </div>

          <nav aria-label="Primary navigation" className="flex items-center gap-8">
            <button
              type="button"
              onClick={() => handleNavClick('home', 'home')}
              aria-current={isHomeActive ? 'page' : undefined}
              className={navLinkClass(isHomeActive)}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('products')}
              aria-current={isProductsActive ? 'page' : undefined}
              className={navLinkClass(isProductsActive)}
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'our-story')}
              aria-current={isStoryActive ? 'page' : undefined}
              className={navLinkClass(isStoryActive)}
            >
              Our Story
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'gallery')}
              aria-current={isGalleryActive ? 'page' : undefined}
              className={navLinkClass(isGalleryActive)}
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'contact')}
              aria-current={isContactActive ? 'page' : undefined}
              className={navLinkClass(isContactActive)}
            >
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('search')}
              aria-label="Search menu"
              aria-current={isSearchActive ? 'page' : undefined}
              className={iconButtonClass(isSearchActive)}
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                search
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className={iconButtonClass(mobileMenuOpen)}
            >
              <span className="material-symbols-outlined text-[21px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Header */}
        <div className="lg:hidden px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="header-mobile-brand flex items-center">
            {currentRoute === 'products' ? (
              <motion.button
                type="button"
                onClick={onBack}
                whileTap={isMobile ? { scale: 0.94, transition: MOBILE_TAP_SPRING } : undefined}
                aria-label="Go back"
                className="inline-flex items-center justify-center w-10 h-10 -ml-1 rounded-full text-chocolate-brown hover:bg-soft-cream transition-colors"
              >
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  arrow_back
                </span>
              </motion.button>
            ) : (
              <motion.button
                type="button"
                onClick={() => handleNavClick('home', 'home')}
                whileTap={isMobile ? { scale: 0.97, transition: MOBILE_TAP_SPRING } : undefined}
                className="min-h-[40px] inline-flex items-center gap-2.5 shrink-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold"
              >
                <WheatEmblem
                  className={`w-5.5 h-6.5 shrink-0 ${
                    isTransparentHero ? 'text-champagne-gold' : 'text-hero-gold'
                  }`}
                />
                <span
                  className={`flex flex-col font-display text-[17px] leading-[0.98] font-medium tracking-[0.02em] ${
                    isTransparentHero ? 'text-warm-ivory' : 'text-chocolate-brown'
                  }`}
                >
                  <span>Malabar</span>
                  <span>Bakes</span>
                </span>
              </motion.button>
            )}
          </div>

          <div className="header-mobile-actions flex items-center gap-2 shrink-0">
            <motion.button
              type="button"
              onClick={() => handleNavClick('search')}
              whileTap={isMobile ? { scale: 0.94, transition: MOBILE_TAP_SPRING } : undefined}
              aria-label="Search menu"
              className={iconButtonClass(isSearchActive)}
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                search
              </span>
            </motion.button>
            <motion.button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              whileTap={isMobile ? { scale: 0.94, transition: MOBILE_TAP_SPRING } : undefined}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className={`${iconButtonClass(mobileMenuOpen)} transition-opacity duration-200 ${
                isMobile && mobileMenuOpen ? 'opacity-0 pointer-events-none' : ''
              }`}
            >
              <span className="material-symbols-outlined text-[21px]" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Slide-Over Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 flex"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            {/* Left Deep Chocolate Drawer */}
            <motion.aside
              initial={isMobile ? { x: '-100%' } : false}
              animate={{ x: 0 }}
              exit={isMobile ? { x: '-100%' } : undefined}
              transition={MOBILE_SHEET_TRANSITION}
              className="relative z-10 w-[82%] max-w-[330px] h-full bg-deep-chocolate text-warm-ivory flex flex-col justify-between shadow-2xl border-r border-warm-ivory/10 will-change-transform"
            >
            {/* Drawer Header */}
            <div className="px-5 h-16 flex items-center justify-between border-b border-warm-ivory/10 shrink-0">
              <button
                type="button"
                onClick={() => handleNavClick('home', 'home')}
                className="min-h-[40px] inline-flex items-center gap-2.5 text-left"
              >
                <WheatEmblem className="w-6 h-7 text-champagne-gold shrink-0" />
                <span className="flex flex-col font-display text-[18px] leading-[0.98] font-medium tracking-[0.02em] text-warm-ivory">
                  <span>Malabar</span>
                  <span>Bakes</span>
                </span>
              </button>

              <motion.button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                whileTap={isMobile ? { scale: 0.92, transition: MOBILE_TAP_SPRING } : undefined}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-champagne-gold/40 text-warm-ivory/90 hover:bg-warm-ivory/10 transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </motion.button>
            </div>

            {/* Drawer Links */}
            <nav
              aria-label="Mobile navigation links"
              className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-1"
            >
              <motion.button
                type="button"
                onClick={() => handleNavClick('home', 'home')}
                initial={isMobile ? { opacity: 0, x: -8 } : false}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.26, delay: 0.05, ease: MOBILE_EASE }}
                whileTap={isMobile ? { scale: 0.98, transition: MOBILE_TAP_SPRING } : undefined}
                className={`flex items-center gap-3.5 py-2.5 px-2 rounded-lg text-left transition-colors ${
                  isHomeActive ? 'text-champagne-gold bg-warm-ivory/5' : 'text-warm-ivory/90 hover:bg-warm-ivory/5'
                }`}
              >
                <span className="material-symbols-outlined text-[20px] opacity-85" aria-hidden="true">
                  home
                </span>
                <span className="font-body text-[15px] font-medium">Home</span>
              </motion.button>

              <motion.div
                initial={isMobile ? { opacity: 0, x: -8 } : false}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.26, delay: 0.08, ease: MOBILE_EASE }}
              >
                <div className="flex items-center justify-between rounded-lg hover:bg-warm-ivory/5 transition-colors">
                  <motion.button
                    type="button"
                    onClick={() => handleNavClick('products', undefined, 'all')}
                    whileTap={isMobile ? { scale: 0.98, transition: MOBILE_TAP_SPRING } : undefined}
                    className={`flex-1 flex items-center gap-3.5 py-2.5 px-2 text-left ${
                      isProductsActive ? 'text-champagne-gold' : 'text-warm-ivory/90'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px] opacity-85" aria-hidden="true">
                      shopping_bag
                    </span>
                    <span className="font-body text-[15px] font-medium">Products</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    onClick={() => setProductsExpanded((prev) => !prev)}
                    whileTap={isMobile ? { scale: 0.9, transition: MOBILE_TAP_SPRING } : undefined}
                    aria-label={productsExpanded ? 'Collapse product categories' : 'Expand product categories'}
                    aria-expanded={productsExpanded}
                    className="w-10 h-10 inline-flex items-center justify-center text-warm-ivory/75 hover:text-warm-ivory"
                  >
                    <span
                      className={`material-symbols-outlined text-[20px] transition-transform duration-200 ${
                        productsExpanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </motion.button>
                </div>

                <AnimatePresence initial={false}>
                  {productsExpanded && (
                    <motion.div
                      initial={isMobile ? { opacity: 0, height: 0 } : false}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={isMobile ? { opacity: 0, height: 0 } : undefined}
                      transition={{ duration: 0.24, ease: MOBILE_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pl-9 pr-2 py-1 flex flex-col gap-1">
                        {CATEGORIES.map((cat) => (
                          <motion.button
                            key={cat.id}
                            type="button"
                            onClick={() => handleNavClick('products', undefined, cat.id)}
                            whileTap={
                              isMobile ? { scale: 0.98, transition: MOBILE_TAP_SPRING } : undefined
                            }
                            className="min-h-[40px] flex items-center py-2 text-left font-body text-[14px] text-warm-ivory/80 hover:text-champagne-gold transition-colors"
                          >
                            {cat.name}
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <div className="border-t border-warm-ivory/15 my-2.5" aria-hidden="true" />

              <motion.button
                type="button"
                onClick={() => handleNavClick('home', 'our-story')}
                initial={isMobile ? { opacity: 0, x: -8 } : false}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.26, delay: 0.11, ease: MOBILE_EASE }}
                whileTap={isMobile ? { scale: 0.98, transition: MOBILE_TAP_SPRING } : undefined}
                className={`flex items-center gap-3.5 py-2.5 px-2.5 rounded-xl text-left transition-colors ${
                  isStoryActive ? 'text-champagne-gold bg-warm-ivory/8' : 'text-warm-ivory/90 hover:bg-warm-ivory/5'
                }`}
              >
                <span className="material-symbols-outlined text-[20px] opacity-85" aria-hidden="true">
                  auto_stories
                </span>
                <span className="font-body text-[15px] font-medium">Our Story</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => handleNavClick('home', 'gallery')}
                initial={isMobile ? { opacity: 0, x: -8 } : false}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.26, delay: 0.14, ease: MOBILE_EASE }}
                whileTap={isMobile ? { scale: 0.98, transition: MOBILE_TAP_SPRING } : undefined}
                className={`flex items-center gap-3.5 py-2.5 px-2.5 rounded-xl text-left transition-colors ${
                  isGalleryActive ? 'text-champagne-gold bg-warm-ivory/8' : 'text-warm-ivory/90 hover:bg-warm-ivory/5'
                }`}
              >
                <span className="material-symbols-outlined text-[20px] opacity-85" aria-hidden="true">
                  photo_library
                </span>
                <span className="font-body text-[15px] font-medium">Gallery</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => handleNavClick('search')}
                initial={isMobile ? { opacity: 0, x: -8 } : false}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.26, delay: 0.17, ease: MOBILE_EASE }}
                whileTap={isMobile ? { scale: 0.98, transition: MOBILE_TAP_SPRING } : undefined}
                className={`flex items-center gap-3.5 py-2.5 px-2.5 rounded-xl text-left transition-colors ${
                  isSearchActive ? 'text-champagne-gold bg-warm-ivory/8' : 'text-warm-ivory/90 hover:bg-warm-ivory/5'
                }`}
              >
                <span className="material-symbols-outlined text-[20px] opacity-85" aria-hidden="true">
                  search
                </span>
                <span className="font-body text-[15px] font-medium">Search Menu</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => handleNavClick('home', 'contact')}
                initial={isMobile ? { opacity: 0, x: -8 } : false}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.26, delay: 0.2, ease: MOBILE_EASE }}
                whileTap={isMobile ? { scale: 0.98, transition: MOBILE_TAP_SPRING } : undefined}
                className={`flex items-center gap-3.5 py-2.5 px-2.5 rounded-xl text-left transition-colors ${
                  isContactActive ? 'text-champagne-gold bg-warm-ivory/8' : 'text-warm-ivory/90 hover:bg-warm-ivory/5'
                }`}
              >
                <span className="material-symbols-outlined text-[20px] opacity-85" aria-hidden="true">
                  call
                </span>
                <span className="font-body text-[15px] font-medium">Contact Us</span>
              </motion.button>
            </nav>

            {/* Drawer Footer CTA */}
            <div className="p-5 pt-3.5 border-t border-warm-ivory/15 shrink-0">
              <motion.button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry();
                }}
                whileTap={isMobile ? { scale: 0.975, transition: MOBILE_TAP_SPRING } : undefined}
                className="w-full min-h-[46px] inline-flex items-center justify-center gap-2.5 px-5 py-2.5 rounded-full bg-deep-cocoa/60 text-warm-ivory border border-champagne-gold/75 hover:bg-champagne-gold/15 hover:border-champagne-gold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-champagne-gold shrink-0" />
                <span className="font-body text-[14px] font-medium text-warm-ivory">
                  Enquire on WhatsApp
                </span>
              </motion.button>
            </div>
            </motion.aside>

            {/* Right Dimmed Overlay Backdrop */}
            <motion.button
              type="button"
              aria-label="Close navigation menu overlay"
              onClick={() => setMobileMenuOpen(false)}
              initial={isMobile ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              exit={isMobile ? { opacity: 0 } : undefined}
              transition={MOBILE_BACKDROP_TRANSITION}
              className="flex-1 bg-black/45 backdrop-blur-[1px]"
            />
          </div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
