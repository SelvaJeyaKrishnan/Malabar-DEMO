import { useState, useEffect, useRef, useId, RefObject } from 'react';
import {
  motion,
  AnimatePresence,
  MotionConfig,
  MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useReducedMotion,
} from 'motion/react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  BAKERY_CONTACT,
  BakeryProduct,
  CATEGORIES,
  CategoryId,
  FEATURED_PRODUCTS,
  GALLERY_PHOTOS,
  GalleryPhoto,
  IMAGES,
} from '../data/bakeryData';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';
import { CustomCakeLineIcon, WhatsAppIcon } from '../components/BrandIcons';
import { useIsMobile } from '../hooks/useIsMobile';
import {
  MOBILE_BACKDROP_TRANSITION,
  MOBILE_EASE,
  MOBILE_TAP_SPRING,
  MOBILE_VIEWPORT,
} from '../motion/mobileMotion';
import { PageRoute } from '../types/navigation';

gsap.registerPlugin(useGSAP);

interface HomePageProps {
  onNavigate: (
    route: PageRoute,
    options?: { sectionId?: string; category?: CategoryId | 'all'; productId?: string }
  ) => void;
  onEnquireProduct: (product?: BakeryProduct) => void;
}

const HERO_IMAGE_PATH = '/assets/aistudio/image_74201902.png';
const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
const CINEMATIC_EASE = [0.19, 1, 0.22, 1] as const;
const VIEWPORT_REVEAL = { once: true, amount: 0.14 } as const;

function ScrollParallaxSync({
  targetRef,
  offset,
  range,
  output,
}: {
  targetRef: RefObject<HTMLElement | null>;
  offset: ['start start' | 'start end', 'end start'];
  range: [number, number];
  output: MotionValue<number>;
}) {
  const { scrollYProgress } = useScroll({ target: targetRef, offset });
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    output.set(range[0] + (range[1] - range[0]) * latest);
  });
  return null;
}

function PassionUnderline({
  className = 'w-full h-3',
  pathClassName = '',
}: {
  className?: string;
  pathClassName?: string;
}) {
  const gradientId = useId();
  return (
    <svg
      viewBox="0 0 220 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#D9AC55" stopOpacity="0.2" />
          <stop offset="45%" stopColor="#F1D58F" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#C69841" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      <path
        d="M4 11.5C58 14.5 138 11 216 3.5"
        stroke={`url(#${gradientId})`}
        strokeWidth="2.2"
        strokeLinecap="round"
        className={pathClassName}
      />
    </svg>
  );
}

export function HomePage({ onNavigate, onEnquireProduct }: HomePageProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [storyExpanded, setStoryExpanded] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const isMobile = useIsMobile();
  const revealViewport = isMobile ? MOBILE_VIEWPORT : VIEWPORT_REVEAL;

  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const storyRef = useRef<HTMLElement>(null);
  const customBannerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const enableDesktopParallax = isDesktop && !shouldReduceMotion;

  const heroParallaxY = useMotionValue(0);
  const storyParallaxY = useMotionValue(0);
  const bannerCakeParallaxY = useMotionValue(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Stage 1 Mobile Hero Cinematic Timeline (360px - 767px)
      mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline();

        tl.from(
          '.hero-mobile-atmosphere',
          {
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
            clearProps: 'opacity',
          },
          0
        )
          .from(
            '.hero-mobile-photo',
            {
              opacity: 0,
              clipPath: 'inset(0% 0% 8% 0%)',
              scale: 1.045,
              duration: 0.88,
              ease: 'power3.out',
              clearProps: 'transform,opacity,clipPath',
            },
            0.04
          )
          .from(
            '.hero-mobile-eyebrow',
            {
              opacity: 0,
              y: 6,
              duration: 0.44,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.06
          )
          .from(
            '.hero-mobile-eyebrow-line',
            {
              scaleX: 0.2,
              opacity: 0,
              duration: 0.48,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.08
          )
          .from(
            '.hero-mobile-line',
            {
              yPercent: 105,
              opacity: 0,
              duration: 0.58,
              stagger: 0.09,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.12
          )
          .from(
            '.hero-mobile-copy',
            {
              opacity: 0,
              y: 10,
              duration: 0.48,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.28
          )
          .from(
            '.hero-mobile-cta-wrap',
            {
              opacity: 0,
              y: 10,
              duration: 0.46,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.34
          );

        const mobileUnderline = heroRef.current?.querySelector<SVGPathElement>(
          '.hero-mobile-underline-path'
        );
        if (mobileUnderline) {
          const length = mobileUnderline.getTotalLength();
          gsap.set(mobileUnderline, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          tl.to(
            mobileUnderline,
            {
              strokeDashoffset: 0,
              duration: 0.68,
              ease: 'power3.out',
              clearProps: 'strokeDashoffset,strokeDasharray',
            },
            0.34
          );
        }
      });

      // Tablet & Desktop Hero Timeline (768px+)
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline();

        tl.from(
          '.hero-desktop-photo',
          {
            opacity: 0.45,
            scale: 1.08,
            clipPath: 'inset(0% 0% 4% 0%)',
            duration: 1.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity,clipPath',
          },
          0
        )
          .from(
            '.hero-desktop-eyebrow',
            {
              opacity: 0,
              y: 10,
              duration: 0.58,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.08
          )
          .from(
            '.hero-desktop-eyebrow-line',
            {
              scaleX: 0.2,
              opacity: 0,
              duration: 0.62,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.14
          )
          .from(
            '.hero-desktop-line',
            {
              yPercent: 85,
              opacity: 0,
              duration: 0.72,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.16
          )
          .from(
            '.hero-desktop-copy',
            {
              opacity: 0,
              y: 12,
              duration: 0.65,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.36
          )
          .from(
            '.hero-desktop-cta-wrap',
            {
              opacity: 0,
              y: 12,
              duration: 0.6,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            0.44
          );

        const desktopUnderline = heroRef.current?.querySelector<SVGPathElement>(
          '.hero-desktop-underline-path'
        );
        if (desktopUnderline) {
          const length = desktopUnderline.getTotalLength();
          gsap.set(desktopUnderline, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
          tl.to(
            desktopUnderline,
            {
              strokeDashoffset: 0,
              duration: 0.75,
              ease: 'power3.out',
              clearProps: 'strokeDashoffset,strokeDasharray',
            },
            0.42
          );
        }
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex]);

  const activePhoto: GalleryPhoto | null =
    lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <MotionConfig reducedMotion="user">
      {enableDesktopParallax && (
        <>
          <ScrollParallaxSync
            targetRef={heroRef}
            offset={['start start', 'end start']}
            range={[0, 32]}
            output={heroParallaxY}
          />
          <ScrollParallaxSync
            targetRef={storyRef}
            offset={['start end', 'end start']}
            range={[-10, 10]}
            output={storyParallaxY}
          />
          <ScrollParallaxSync
            targetRef={customBannerRef}
            offset={['start end', 'end start']}
            range={[10, -10]}
            output={bannerCakeParallaxY}
          />
        </>
      )}
      {/* SECTION 01 — LUXURY EDITORIAL HERO */}
      <section
        id="home"
        ref={heroRef}
        aria-labelledby="hero-headline"
        className="relative overflow-hidden bg-[#120A05] text-warm-ivory"
      >
        {/* Tablet (768px+) & Desktop (1024px+) Background Photography Stage */}
        <motion.div
          style={enableDesktopParallax ? { y: heroParallaxY } : undefined}
          className="hidden md:block absolute inset-0 pointer-events-none"
          aria-hidden="true"
        >
          <div className="hero-desktop-photo absolute right-0 -top-[10%] h-[126%] aspect-[1199/1312] will-change-transform">
            <img
              src={HERO_IMAGE_PATH}
              alt="Dark chocolate ganache cake with fresh strawberries displayed in front of warm lit Malabar Bakes pastry cases"
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover object-center select-none"
            />
            {/* Mask left 50% mockup region seamlessly into deep espresso studio tone */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #120A05 0%, #120A05 49.5%, rgba(18,10,5,0.97) 53.5%, rgba(18,10,5,0.62) 60%, rgba(18,10,5,0.16) 70%, transparent 80%)',
              }}
            />
            {/* Mask top 10% baked-in bar into header scrim */}
            <div
              className="absolute inset-x-0 top-0 h-[22%]"
              style={{
                background:
                  'linear-gradient(180deg, #120A05 0%, rgba(18,10,5,0.94) 50%, rgba(18,10,5,0.42) 78%, transparent 100%)',
              }}
            />
          </div>
          {/* Bottom vignette blending behind curved ivory divider */}
          <div
            className="absolute inset-x-0 bottom-0 h-28 lg:h-32"
            style={{
              background:
                'linear-gradient(0deg, rgba(18,10,5,0.92) 0%, rgba(18,10,5,0.45) 45%, transparent 100%)',
            }}
          />
        </motion.div>

        {/* Mobile Atmospheric Depth Glow */}
        <div
          className="hero-mobile-atmosphere md:hidden pointer-events-none absolute inset-x-0 bottom-10 h-[340px]"
          style={{
            background:
              'radial-gradient(ellipse 78% 60% at 62% 58%, rgba(64,39,29,0.52) 0%, rgba(43,26,20,0.22) 52%, transparent 80%)',
          }}
          aria-hidden="true"
        />

        {/* Mobile Vertical Luxury Hero (360px - 767px) */}
        <div className="md:hidden relative z-10 pt-20">
          <div className="px-5 max-w-md mx-auto">
            <div className="hero-mobile-eyebrow flex items-center gap-3 mb-3">
              <span
                className="hero-mobile-eyebrow-line block w-8 h-px bg-champagne-gold/80 origin-right"
                aria-hidden="true"
              />
              <span className="font-body text-[11px] font-medium uppercase tracking-[0.26em] text-[#E6C783]">
                PREMIUM BAKERY
              </span>
              <span
                className="hero-mobile-eyebrow-line block w-8 h-px bg-champagne-gold/80 origin-left"
                aria-hidden="true"
              />
            </div>

            <h1
              id="hero-headline-mobile"
              className="font-display text-[42px] min-[390px]:text-[46px] leading-[1.02] tracking-tight text-warm-ivory mb-3.5"
            >
              <span className="block overflow-hidden pb-0.5">
                <span className="hero-mobile-line inline-block">Crafted</span>
              </span>
              <span className="block overflow-hidden pb-3 -mb-3">
                <span className="hero-mobile-line inline-block">
                  with{' '}
                  <em className="italic font-medium text-[#E5C16E] relative inline-block pr-1">
                    Passion
                    <PassionUnderline
                      pathClassName="hero-mobile-underline-path"
                      className="absolute -bottom-2 left-0 w-full h-3"
                    />
                  </em>
                </span>
              </span>
            </h1>

            <p className="hero-mobile-copy font-body text-[14px] min-[390px]:text-[14.5px] leading-[1.55] text-warm-ivory/88 max-w-[330px] mb-5">
              Freshly baked cakes, rich pastries and sweet moments for every celebration.
            </p>

            <div className="flex flex-col items-stretch gap-2.5 max-w-[310px] mb-2">
              <div className="hero-mobile-cta-wrap">
                <motion.button
                  type="button"
                  onClick={() => onNavigate('products', { category: 'all' })}
                  whileTap={{ scale: 0.975, transition: MOBILE_TAP_SPRING }}
                  className="editorial-press w-full min-h-[46px] px-7 py-2.5 rounded-full bg-gradient-to-r from-[#F1D58F] via-[#DFB763] to-[#C89A44] text-[#22120B] border border-[#F7E3B5]/70 hover:brightness-105 inline-flex items-center justify-center gap-2.5 shadow-md whitespace-nowrap"
                >
                  <span className="font-body text-[14.5px] font-semibold text-[#22120B]">
                    Explore Menu
                  </span>
                  <span aria-hidden="true" className="text-[17px] leading-none">
                    →
                  </span>
                </motion.button>
              </div>

              <div className="hero-mobile-cta-wrap">
                <motion.button
                  type="button"
                  onClick={() => onEnquireProduct()}
                  whileTap={{ scale: 0.975, transition: MOBILE_TAP_SPRING }}
                  className="editorial-press w-full min-h-[46px] px-7 py-2.5 rounded-full bg-[#190E08]/75 text-warm-ivory border border-champagne-gold/75 hover:border-[#F1D58F] hover:bg-[#2B160F] inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 text-champagne-gold shrink-0" />
                  <span className="font-body text-[14.5px] font-medium text-warm-ivory">
                    Order on WhatsApp
                  </span>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Mobile Chocolate Cake & Patisserie Display Showcase */}
          <div className="relative w-full h-[335px] min-[390px]:h-[375px] min-[430px]:h-[405px] -mt-2 overflow-hidden">
            <div className="hero-mobile-photo absolute -right-[2%] -top-[14%] h-[134%] aspect-[1199/1312]">
              <img
                src={HERO_IMAGE_PATH}
                alt="Dark chocolate ganache cake with fresh strawberries on marble pedestal"
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover object-center select-none"
              />
              {/* Mask left 50% baked-in mockup region cleanly into dark espresso */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, #120A05 0%, #120A05 49.5%, rgba(18,10,5,0.96) 54%, rgba(18,10,5,0.48) 62%, transparent 72%)',
                }}
              />
              {/* Mask top 10% baked-in header region */}
              <div
                className="absolute inset-x-0 top-0 h-[19%]"
                style={{
                  background:
                    'linear-gradient(180deg, #120A05 0%, rgba(18,10,5,0.9) 55%, transparent 100%)',
                }}
              />
            </div>

            {/* Top edge blend from hero text section into photo stage */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#120A05] via-[#120A05]/70 to-transparent"
              aria-hidden="true"
            />
            {/* Subtle bottom vignette before gold wave */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#120A05]/85 via-[#120A05]/30 to-transparent"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Tablet & Desktop Editorial Hero Foreground (768px+) */}
        <div className="hidden md:flex max-w-[1320px] mx-auto px-8 lg:px-gutter-2xl pt-28 pb-24 lg:pt-32 lg:pb-28 min-h-[600px] lg:min-h-[760px] xl:min-h-[820px] items-center relative z-10">
          <div className="max-w-[380px] lg:max-w-[540px]">
            <div className="hero-desktop-eyebrow flex items-center gap-3.5 mb-4 lg:mb-5">
              <span
                className="hero-desktop-eyebrow-line block w-8 lg:w-10 h-px bg-champagne-gold/80 origin-right"
                aria-hidden="true"
              />
              <span className="font-body text-[11.5px] lg:text-[12px] font-medium uppercase tracking-[0.26em] text-[#E6C783]">
                PREMIUM BAKERY
              </span>
              <span
                className="hero-desktop-eyebrow-line block w-8 lg:w-10 h-px bg-champagne-gold/80 origin-left"
                aria-hidden="true"
              />
            </div>

            <h1
              id="hero-headline"
              className="font-display text-[54px] lg:text-[68px] xl:text-[74px] leading-[1.01] tracking-tight text-warm-ivory mb-5 lg:mb-6"
            >
              <span className="block overflow-hidden pb-1">
                <span className="hero-desktop-line inline-block">Crafted</span>
              </span>
              <span className="block overflow-hidden pb-3.5 -mb-3.5">
                <span className="hero-desktop-line inline-block">
                  with{' '}
                  <em className="italic font-medium text-[#E5C16E] relative inline-block pr-1">
                    Passion
                    <PassionUnderline
                      pathClassName="hero-desktop-underline-path"
                      className="absolute -bottom-2.5 left-0 w-full h-3.5"
                    />
                  </em>
                </span>
              </span>
            </h1>

            <p className="hero-desktop-copy font-body text-[15px] lg:text-[16px] xl:text-[17px] leading-[1.65] text-warm-ivory/88 max-w-[350px] lg:max-w-[430px] mb-7 lg:mb-8">
              Freshly baked cakes, rich pastries and sweet moments for every celebration.
            </p>

            <div className="flex flex-col items-start gap-3 lg:gap-3.5 w-full max-w-[270px] lg:max-w-[300px]">
              <div className="hero-desktop-cta-wrap w-full">
                <motion.button
                  type="button"
                  onClick={() => onNavigate('products', { category: 'all' })}
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.985 }}
                  className="group w-full min-h-[48px] lg:min-h-[50px] px-7 lg:px-8 py-3 rounded-full bg-gradient-to-r from-[#F1D58F] via-[#DFB763] to-[#C89A44] text-[#22120B] border border-[#F7E3B5]/70 hover:brightness-105 transition-shadow duration-300 hover:shadow-[0_14px_30px_-10px_rgba(229,193,110,0.45)] inline-flex items-center justify-center gap-3 shadow-lg whitespace-nowrap"
                >
                  <span className="font-body text-[14.5px] lg:text-[15px] font-semibold text-[#22120B]">
                    Explore Menu
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[18px] leading-none transition-transform duration-300 ease-out group-hover:translate-x-1"
                  >
                    →
                  </span>
                </motion.button>
              </div>

              <div className="hero-desktop-cta-wrap w-full">
                <motion.button
                  type="button"
                  onClick={() => onEnquireProduct()}
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.985 }}
                  className="w-full min-h-[48px] lg:min-h-[50px] px-7 py-3 rounded-full bg-[#190E08]/75 text-warm-ivory border border-champagne-gold/75 hover:border-[#F1D58F] hover:bg-[#2B160F] transition-colors duration-250 inline-flex items-center justify-center gap-2.5 whitespace-nowrap"
                >
                  <WhatsAppIcon className="w-4 h-4 text-champagne-gold shrink-0" />
                  <span className="font-body text-[14.5px] lg:text-[15px] font-medium text-warm-ivory">
                    Order on WhatsApp
                  </span>
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        {/* Curved Champagne-Gold & Warm Ivory Transition Wave */}
        <div
          className="pointer-events-none absolute bottom-0 inset-x-0 z-20 overflow-hidden leading-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1440 86"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-9 sm:h-12 lg:h-[74px] block"
          >
            <defs>
              <linearGradient id="heroWaveGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C89A44" stopOpacity="0.4" />
                <stop offset="30%" stopColor="#F0D28B" stopOpacity="0.95" />
                <stop offset="68%" stopColor="#D6A94F" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#F0D28B" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <path
              d="M0,38 C280,-8 620,28 960,64 C1180,86 1340,72 1440,56 L1440,86 L0,86 Z"
              fill="#F7F1E8"
            />
            <path
              d="M0,38 C280,-8 620,28 960,64 C1180,86 1340,72 1440,56"
              fill="none"
              stroke="url(#heroWaveGold)"
              strokeWidth="2.5"
            />
          </svg>
        </div>
      </section>

      {/* SECTION 02 — OUR CATEGORIES (Screen 2: 3-col mobile, 6-col desktop) */}
      <section id="categories" aria-labelledby="collection-heading" className="bg-warm-ivory">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-gutter-2xl pt-10 pb-10 lg:py-16">
          <motion.header
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={revealViewport}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="flex flex-col items-center text-center mb-7 lg:mb-11"
          >
            <span className="font-body text-[11px] font-medium uppercase tracking-[0.22em] text-warm-taupe mb-2">
              Curated Collections
            </span>
            <div className="flex items-center justify-center gap-3 sm:gap-5">
              <motion.span
                initial={{ scaleX: 0.2, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={revealViewport}
                transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
                className="block h-px w-10 sm:w-20 bg-hero-gold/70 origin-right"
                aria-hidden="true"
              />
              <h2
                id="collection-heading"
                className="font-display text-[30px] sm:text-[38px] lg:text-[44px] font-medium text-chocolate-brown text-center"
              >
                Our Categories
              </h2>
              <motion.span
                initial={{ scaleX: 0.2, opacity: 0 }}
                whileInView={{ scaleX: 1, opacity: 1 }}
                viewport={revealViewport}
                transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
                className="block h-px w-10 sm:w-20 bg-hero-gold/70 origin-left"
                aria-hidden="true"
              />
            </div>
          </motion.header>

          <div className="grid grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4 lg:gap-5">
            {CATEGORIES.map((category, index) => (
              <motion.button
                key={category.id}
                type="button"
                onClick={() => onNavigate('products', { category: category.id })}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={revealViewport}
                transition={{ duration: 0.55, delay: index * 0.045, ease: EDITORIAL_EASE }}
                whileHover={isMobile ? undefined : { y: -3 }}
                whileTap={
                  isMobile
                    ? { scale: 0.965, transition: MOBILE_TAP_SPRING }
                    : { scale: 0.98 }
                }
                className="group luxury-card-shadow flex flex-col items-center text-center rounded-2xl bg-pure-white border border-outline-variant/65 p-2 sm:p-3 hover:border-hero-gold transition-colors duration-300 shadow-[0_6px_18px_-8px_rgba(43,26,20,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-gold"
              >
                <div className="w-full aspect-square rounded-xl overflow-hidden bg-soft-cream mb-2.5">
                  <motion.div
                    initial={isMobile ? { opacity: 0.4, scale: 1.04 } : false}
                    whileInView={isMobile ? { opacity: 1, scale: 1 } : undefined}
                    viewport={revealViewport}
                    transition={{ duration: 0.55, delay: index * 0.04, ease: EDITORIAL_EASE }}
                    className="w-full h-full"
                  >
                    <ResilientImage
                      src={category.image}
                      alt={category.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out md:group-hover:scale-105"
                    />
                  </motion.div>
                </div>
                <span className="font-body text-[12px] sm:text-[13.5px] font-medium text-chocolate-brown leading-tight line-clamp-2 min-h-[2.5em] sm:min-h-[2.2em] flex items-center justify-center">
                  {category.name}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 03 — FEATURED FAVOURITES (Screen 2) */}
      <section
        id="products"
        aria-labelledby="featured-heading"
        className="bg-soft-cream/45 border-t border-outline-variant/35"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-gutter-2xl py-10 lg:py-16">
          <motion.header
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={revealViewport}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="flex items-end justify-between gap-4 mb-6 lg:mb-9"
          >
            <div>
              <div className="flex items-center gap-3 mb-1.5">
                <span className="font-body text-[11px] font-medium uppercase tracking-[0.22em] text-warm-taupe">
                  Curated Classics
                </span>
                <motion.span
                  initial={{ scaleX: 0.2, opacity: 0 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  viewport={revealViewport}
                  transition={{ duration: 0.6, delay: 0.08, ease: EDITORIAL_EASE }}
                  className="block w-8 h-px bg-hero-gold/75 origin-left"
                  aria-hidden="true"
                />
              </div>
              <h2
                id="featured-heading"
                className="font-display text-[28px] sm:text-[36px] lg:text-[42px] font-medium text-chocolate-brown leading-tight"
              >
                Featured Favourites
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('products', { category: 'all' })}
              className="group font-body text-[13px] sm:text-[14px] font-medium text-chocolate-brown hover:text-hero-gold-ink transition-colors inline-flex items-center gap-1.5 shrink-0 min-h-[40px] border-b border-hero-gold/60 pb-0.5"
            >
              <span>View All</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-250 ease-out group-hover:translate-x-0.5"
              >
                →
              </span>
            </button>
          </motion.header>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-7 items-stretch">
            {FEATURED_PRODUCTS.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={revealViewport}
                transition={{ duration: 0.58, delay: index * 0.05, ease: EDITORIAL_EASE }}
                whileHover={isMobile ? undefined : { y: -3 }}
                className="h-full"
              >
                <ProductCard
                  product={product}
                  compactOnMobile
                  onSelectProduct={(id) => onNavigate('product-detail', { productId: id })}
                  onEnquireProduct={(prod) => onEnquireProduct(prod)}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 04 — OUR STORY (Screen 7) */}
      <section
        id="our-story"
        ref={storyRef}
        aria-labelledby="story-heading"
        className="bg-warm-ivory border-t border-outline-variant/35"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-gutter-2xl py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-2xl items-center">
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={revealViewport}
                transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                className="flex items-center gap-3 mb-2.5"
              >
                <span className="font-body text-[11px] font-medium uppercase tracking-[0.22em] text-warm-taupe">
                  Our Story
                </span>
                <motion.span
                  initial={{ scaleX: 0.2, opacity: 0 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  viewport={revealViewport}
                  transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
                  className="block w-10 h-px bg-hero-gold/75 origin-left"
                  aria-hidden="true"
                />
              </motion.div>

              <motion.h2
                id="story-heading"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={revealViewport}
                transition={{ duration: 0.7, delay: 0.08, ease: EDITORIAL_EASE }}
                className="font-display italic text-[36px] sm:text-[44px] lg:text-[54px] leading-[1.05] text-chocolate-brown mb-4"
              >
                The Malabar{' '}
                <br />
                Bakery Legacy
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={revealViewport}
                transition={{ duration: 0.65, delay: 0.15, ease: EDITORIAL_EASE }}
                className="font-body text-[15px] sm:text-[16px] leading-relaxed text-warm-charcoal max-w-prose mb-5"
              >
                A tradition of baking excellence, bringing together authentic recipes, quality ingredients and the warmth of home.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={revealViewport}
                transition={{ duration: 0.65, delay: 0.22, ease: EDITORIAL_EASE }}
                className="grid grid-cols-2 gap-3 mb-5 pt-4 border-t border-outline-variant/55"
              >
                <div>
                  <p className="font-display text-[17px] min-[390px]:text-[18.5px] sm:text-[19px] font-semibold text-chocolate-brown leading-tight mb-0.5 min-h-[2.3em] sm:min-h-0">
                    Morning Oven Craft
                  </p>
                  <p className="font-body text-[12.5px] leading-snug text-warm-charcoal/80">
                    Small-batch bakes pulled warm and fresh daily
                  </p>
                </div>
                <div>
                  <p className="font-display text-[17px] min-[390px]:text-[18.5px] sm:text-[19px] font-semibold text-chocolate-brown leading-tight mb-0.5 min-h-[2.3em] sm:min-h-0">
                    Pure Ingredients
                  </p>
                  <p className="font-body text-[12.5px] leading-snug text-warm-charcoal/80">
                    Cultured dairy butter, rich cocoa &amp; spice
                  </p>
                </div>
              </motion.div>

              <AnimatePresence initial={false}>
                {storyExpanded && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: MOBILE_EASE }}
                    className="overflow-hidden"
                  >
                    <div className="mb-5 pt-4 border-t border-outline-variant/50 space-y-2.5">
                      <p className="font-body text-[14.5px] leading-relaxed text-warm-charcoal max-w-prose">
                        From slow-fermented stone-deck loaves pulled at dawn to dark chocolate ganaches tempered in small batches, our Kozhikode kitchen blends classical patisserie technique with warm coastal hospitality.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={revealViewport}
                transition={{ duration: 0.6, delay: 0.28, ease: EDITORIAL_EASE }}
                className="flex flex-wrap items-center gap-3"
              >
                <motion.button
                  type="button"
                  onClick={() => setStoryExpanded((prev) => !prev)}
                  whileTap={isMobile ? { scale: 0.975, transition: MOBILE_TAP_SPRING } : { scale: 0.98 }}
                  className="editorial-press min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-pure-white text-chocolate-brown border border-hero-gold/65 hover:border-hero-gold hover:bg-soft-cream font-body text-[13.5px] font-medium shadow-xs"
                >
                  <span>{storyExpanded ? 'Show Less' : 'Read More'}</span>
                  <span className="material-symbols-outlined text-[18px] text-hero-gold-ink" aria-hidden="true">
                    {storyExpanded ? 'expand_less' : 'arrow_forward'}
                  </span>
                </motion.button>
              </motion.div>
            </div>

            <div className="lg:col-span-7">
              <motion.div
                initial={
                  isMobile
                    ? { opacity: 0, y: 14 }
                    : { opacity: 0.35, clipPath: 'inset(0 0 7% 0)' }
                }
                whileInView={
                  isMobile
                    ? { opacity: 1, y: 0 }
                    : { opacity: 1, clipPath: 'inset(0 0 0% 0)' }
                }
                viewport={revealViewport}
                transition={{ duration: isMobile ? 0.65 : 0.9, ease: CINEMATIC_EASE }}
                className="relative overflow-hidden rounded-tl-[110px] sm:rounded-tl-[160px] rounded-tr-2xl rounded-b-2xl bg-chocolate-brown border border-hero-gold/45 aspect-[4/3.2] shadow-lg"
              >
                <motion.div
                  style={enableDesktopParallax ? { y: storyParallaxY } : undefined}
                  initial={isMobile ? { scale: 1.03 } : { scale: 1.07 }}
                  whileInView={{ scale: enableDesktopParallax ? 1.03 : 1 }}
                  viewport={revealViewport}
                  transition={{ duration: isMobile ? 0.7 : 1.0, ease: CINEMATIC_EASE }}
                  className={`w-full h-full ${enableDesktopParallax ? 'will-change-transform' : ''}`}
                >
                  <ResilientImage
                    src={IMAGES.storyPatisserieCraft}
                    alt="Artisan baker kneading dough and dusting flour on warm wooden workbench"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — BAKERY GALLERY */}
      <section
        id="gallery"
        aria-labelledby="gallery-heading"
        className="bg-soft-cream/55 border-t border-outline-variant/35"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-gutter-2xl py-12 lg:py-20">
          <motion.header
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={revealViewport}
            transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 lg:mb-10"
          >
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="font-body text-[11px] font-medium uppercase tracking-[0.22em] text-warm-taupe">
                  A Glimpse Inside
                </span>
                <motion.span
                  initial={{ scaleX: 0.2, opacity: 0 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  viewport={revealViewport}
                  transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
                  className="block w-10 h-px bg-hero-gold/75 origin-left"
                  aria-hidden="true"
                />
              </div>
              <h2
                id="gallery-heading"
                className="font-display text-[30px] sm:text-[38px] lg:text-[44px] leading-tight text-chocolate-brown"
              >
                Freshly Captured <em className="italic font-normal text-hero-gold-ink">Moments</em>
              </h2>
            </div>
          </motion.header>

          <div className="grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-4 lg:gap-5 items-stretch">
            {GALLERY_PHOTOS.map((photo, index) => {
              const mobileSpanClass =
                index === 0 ? 'col-span-2 aspect-[16/10] md:aspect-auto' : 'col-span-1';
              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`View gallery photo: ${photo.alt}`}
                  initial={{ opacity: 0, y: 18, scale: 0.985 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={revealViewport}
                  transition={{ duration: 0.58, delay: index * 0.05, ease: EDITORIAL_EASE }}
                  whileTap={isMobile ? { scale: 0.98, transition: MOBILE_TAP_SPRING } : { scale: 0.98 }}
                  className={`group relative ${mobileSpanClass} ${photo.colSpanClass} overflow-hidden rounded-2xl bg-pure-white border border-outline-variant/65 ${
                    index === 0 ? 'md:aspect-[4/3]' : photo.aspectClass
                  } transition-colors duration-300 hover:border-hero-gold shadow-xs text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-gold`}
                >
                  <ResilientImage
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out md:group-hover:scale-[1.03]"
                  />
                  <span
                    className="absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-deep-chocolate/70 backdrop-blur-xs border border-champagne-gold/45 text-warm-ivory inline-flex items-center justify-center opacity-85 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-[16px]">open_in_full</span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-chocolate/85 via-deep-chocolate/15 to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 flex items-end p-2.5 sm:p-3 lg:p-4">
                    <span className="font-body text-[11px] leading-[1.35] sm:text-[13px] text-warm-ivory line-clamp-3 sm:line-clamp-2">
                      {photo.caption}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 06 — CONTACT & FLAGSHIP MAP */}
      <section id="contact" aria-labelledby="contact-heading" className="bg-warm-ivory border-t border-outline-variant/35">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-gutter-2xl py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-2xl items-start">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={revealViewport}
              transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
              className="lg:col-span-5"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="font-body text-[11px] font-medium uppercase tracking-[0.22em] text-warm-taupe">
                  Visit or Reach Us
                </span>
                <motion.span
                  initial={{ scaleX: 0.2, opacity: 0 }}
                  whileInView={{ scaleX: 1, opacity: 1 }}
                  viewport={revealViewport}
                  transition={{ duration: 0.65, delay: 0.1, ease: EDITORIAL_EASE }}
                  className="block w-10 h-px bg-hero-gold/75 origin-left"
                  aria-hidden="true"
                />
              </div>
              <h2
                id="contact-heading"
                className="font-display text-[30px] sm:text-[38px] lg:text-[44px] leading-tight text-chocolate-brown mb-6"
              >
                Connect with <em className="italic font-normal text-hero-gold-ink">Malabar Bakery</em>
              </h2>

              <dl className="divide-y divide-outline-variant/55 border-y border-outline-variant/65">
                <motion.div
                  initial={isMobile ? { opacity: 0, y: 10 } : false}
                  whileInView={isMobile ? { opacity: 1, y: 0 } : undefined}
                  viewport={revealViewport}
                  transition={{ duration: 0.45, delay: 0.04, ease: EDITORIAL_EASE }}
                  className="py-3.5 flex items-start gap-3.5"
                >
                  <span className="material-symbols-outlined text-[20px] text-hero-gold-ink mt-0.5 shrink-0" aria-hidden="true">
                    location_on
                  </span>
                  <div>
                    <dt className="font-label text-[11px] uppercase tracking-widest text-on-surface-variant mb-0.5">
                      Address
                    </dt>
                    <dd className="font-body text-[14px] text-chocolate-brown">
                      {BAKERY_CONTACT.address}
                    </dd>
                  </div>
                </motion.div>
                <motion.div
                  initial={isMobile ? { opacity: 0, y: 10 } : false}
                  whileInView={isMobile ? { opacity: 1, y: 0 } : undefined}
                  viewport={revealViewport}
                  transition={{ duration: 0.45, delay: 0.09, ease: EDITORIAL_EASE }}
                  className="py-3.5 flex items-start gap-3.5"
                >
                  <span className="material-symbols-outlined text-[20px] text-hero-gold-ink mt-0.5 shrink-0" aria-hidden="true">
                    call
                  </span>
                  <div>
                    <dt className="font-label text-[11px] uppercase tracking-widest text-on-surface-variant mb-0.5">
                      Phone
                    </dt>
                    <dd className="font-body text-[14px] text-chocolate-brown tabular-nums">
                      <a href="tel:+919847042108" className="hover:text-hero-gold-ink transition-colors">
                        {BAKERY_CONTACT.phone}
                      </a>
                    </dd>
                  </div>
                </motion.div>
                <motion.div
                  initial={isMobile ? { opacity: 0, y: 10 } : false}
                  whileInView={isMobile ? { opacity: 1, y: 0 } : undefined}
                  viewport={revealViewport}
                  transition={{ duration: 0.45, delay: 0.14, ease: EDITORIAL_EASE }}
                  className="py-3.5 flex items-start gap-3.5"
                >
                  <span className="material-symbols-outlined text-[20px] text-hero-gold-ink mt-0.5 shrink-0" aria-hidden="true">
                    chat
                  </span>
                  <div>
                    <dt className="font-label text-[11px] uppercase tracking-widest text-on-surface-variant mb-0.5">
                      WhatsApp Enquiry
                    </dt>
                    <dd className="font-body text-[14px] text-chocolate-brown tabular-nums">
                      <button
                        type="button"
                        onClick={() => onEnquireProduct()}
                        className="hover:text-hero-gold-ink transition-colors text-left underline decoration-hero-gold/65 underline-offset-4"
                      >
                        {BAKERY_CONTACT.whatsappLabel}
                      </button>
                    </dd>
                  </div>
                </motion.div>
                <motion.div
                  initial={isMobile ? { opacity: 0, y: 10 } : false}
                  whileInView={isMobile ? { opacity: 1, y: 0 } : undefined}
                  viewport={revealViewport}
                  transition={{ duration: 0.45, delay: 0.19, ease: EDITORIAL_EASE }}
                  className="py-3.5 flex items-start gap-3.5"
                >
                  <span className="material-symbols-outlined text-[20px] text-hero-gold-ink mt-0.5 shrink-0" aria-hidden="true">
                    schedule
                  </span>
                  <div>
                    <dt className="font-label text-[11px] uppercase tracking-widest text-on-surface-variant mb-0.5">
                      Opening Hours
                    </dt>
                    <dd className="font-body text-[14px] text-chocolate-brown">
                      {BAKERY_CONTACT.hours}
                    </dd>
                  </div>
                </motion.div>
              </dl>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={revealViewport}
              transition={{ duration: 0.72, delay: 0.1, ease: EDITORIAL_EASE }}
              className="lg:col-span-7"
            >
              <div className="relative overflow-hidden rounded-2xl bg-soft-cream border border-hero-gold/35 p-4 sm:p-6 lg:p-8 min-h-[320px] flex flex-col justify-between shadow-sm">
                <svg
                  viewBox="0 0 640 360"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover opacity-70 pointer-events-none"
                >
                  <rect width="640" height="360" fill="#EFE4D5" />
                  <path d="M0 95H640" stroke="#DDD0C3" strokeWidth="1.5" />
                  <path d="M0 190H640" stroke="#C6A46A" strokeWidth="2.5" strokeOpacity="0.65" />
                  <path d="M0 280H640" stroke="#DDD0C3" strokeWidth="1.5" />
                  <path d="M120 0V360" stroke="#DDD0C3" strokeWidth="1.5" />
                  <path d="M310 0V360" stroke="#C6A46A" strokeWidth="2.5" strokeOpacity="0.65" />
                  <path d="M490 0V360" stroke="#DDD0C3" strokeWidth="1.5" />
                  <rect x="145" y="115" width="140" height="55" rx="8" fill="#FFFFFF" stroke="#DDD0C3" />
                  <rect x="335" y="115" width="130" height="55" rx="8" fill="#FFFFFF" stroke="#DDD0C3" />
                  <rect x="335" y="210" width="130" height="50" rx="8" fill="#FFFFFF" stroke="#DDD0C3" />
                  <circle cx="310" cy="190" r="36" fill="#C6A46A" fillOpacity="0.18" />
                  <circle cx="310" cy="190" r="18" fill="#C6A46A" fillOpacity="0.32" />
                </svg>

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-body text-[12px] font-medium text-deep-cocoa bg-pure-white/95 border border-outline-variant/65 px-3 py-1 rounded-full">
                    Beach Ward · Kozhikode
                  </span>
                  <span className="font-body text-[12px] text-on-surface-variant bg-pure-white/95 border border-outline-variant/65 px-3 py-1 rounded-full tabular-nums">
                    11.2588° N, 75.7804° E
                  </span>
                </div>

                <div className="relative z-10 my-auto flex flex-col items-center text-center py-6">
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.85 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={revealViewport}
                    transition={{ duration: 0.55, delay: 0.25, ease: EDITORIAL_EASE }}
                    className="w-11 h-11 rounded-full bg-deep-chocolate text-champagne-gold flex items-center justify-center shadow-lg mb-2.5 border border-hero-gold"
                  >
                    <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                      location_on
                    </span>
                  </motion.div>
                  <div className="bg-pure-white/95 border border-hero-gold/55 rounded-xl px-5 py-3 shadow-sm">
                    <p className="font-display text-[21px] font-semibold text-chocolate-brown">
                      Malabar Bakery Flagship
                    </p>
                    <p className="font-body text-[12.5px] text-on-surface-variant">
                      Convent Cross Road · 4 min from Kozhikode Beach
                    </p>
                  </div>
                </div>

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-outline-variant/65">
                  <span className="font-body text-[12.5px] text-warm-charcoal">
                    Valet &amp; curbside cake pickup available daily
                  </span>
                  <a
                    href="https://maps.google.com/?q=Kozhikode+Beach+Kerala+673001"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[40px] sm:min-h-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-pure-white border border-hero-gold/60 font-body text-[13px] font-medium text-chocolate-brown hover:border-hero-gold hover:bg-warm-ivory transition-colors"
                  >
                    <span>Open Directions</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 07 — NEED A CUSTOM CAKE BANNER CARD (Screen 8) */}
      <section
        ref={customBannerRef}
        aria-labelledby="whatsapp-heading"
        className="bg-warm-ivory pb-12 sm:pb-16 pt-2"
      >
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-gutter-2xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={revealViewport}
            transition={{ duration: 0.72, ease: EDITORIAL_EASE }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#F4ECE1] via-[#EFE4D5] to-[#E6D6C2] border border-hero-gold/40 px-5 pt-8 pb-20 sm:px-10 sm:py-12 shadow-sm"
          >
            <div className="relative z-10 flex flex-col items-center text-center max-w-md mx-auto">
              <CustomCakeLineIcon className="w-11 h-11 text-chocolate-brown/85 mb-2.5" />
              <h2
                id="whatsapp-heading"
                className="font-display text-[28px] sm:text-[38px] leading-tight font-medium text-chocolate-brown mb-2"
              >
                Need a Custom Cake?
              </h2>
              <p className="font-body text-[14px] sm:text-[16px] text-chocolate-brown/80 mb-6">
                Tell us your idea and we&apos;ll bake it for you!
              </p>
              <motion.button
                type="button"
                onClick={() => onEnquireProduct()}
                whileHover={isMobile ? undefined : { y: -1.5 }}
                whileTap={
                  isMobile
                    ? { scale: 0.975, transition: MOBILE_TAP_SPRING }
                    : { scale: 0.98 }
                }
                className="group editorial-press min-h-[48px] px-8 py-3 rounded-full bg-deep-chocolate text-warm-ivory border border-champagne-gold/55 hover:bg-deep-cocoa hover:border-champagne-gold inline-flex items-center justify-center gap-2.5 shadow-sm"
              >
                <span className="font-body text-[14px] font-medium text-warm-ivory">
                  Enquire on WhatsApp
                </span>
                <span
                  aria-hidden="true"
                  className="text-champagne-gold transition-transform duration-250 ease-out group-hover:translate-x-1"
                >
                  →
                </span>
              </motion.button>
            </div>

            {/* Decorative Cake Accent on Bottom-Right matching Screen 8 */}
            <motion.div
              style={enableDesktopParallax ? { y: bannerCakeParallaxY } : undefined}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 0.9, scale: 1 }}
              viewport={revealViewport}
              transition={{ duration: 0.85, delay: 0.12, ease: CINEMATIC_EASE }}
              className={`pointer-events-none block absolute -bottom-4 -right-4 sm:-bottom-5 sm:-right-5 w-20 h-20 sm:w-48 sm:h-48 lg:w-60 lg:h-60 rounded-full overflow-hidden opacity-90 shadow-xl border-2 sm:border-4 border-pure-white/60 ${
                enableDesktopParallax ? 'will-change-transform' : ''
              }`}
              aria-hidden="true"
            >
              <ResilientImage
                src={IMAGES.prodRedVelvet}
                alt="Custom celebration cake decoration preview"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={MOBILE_BACKDROP_TRANSITION}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.alt}
          >
            <div
              onClick={() => setLightboxIndex(null)}
              className="absolute inset-0 bg-deep-chocolate/85 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.26, ease: MOBILE_EASE }}
              className="relative z-10 max-w-4xl w-full bg-warm-ivory border border-hero-gold/55 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="aspect-[4/3] max-h-[70vh] w-full bg-deep-chocolate overflow-hidden">
                {isMobile ? (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activePhoto.id}
                      initial={{ opacity: 0.35, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.35 }}
                      transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                      drag="x"
                      dragConstraints={{ left: 0, right: 0 }}
                      dragElastic={0.18}
                      onDragEnd={(_, info) => {
                        if (info.offset.x < -45) {
                          setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length);
                        } else if (info.offset.x > 45) {
                          setLightboxIndex(
                            (lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                          );
                        }
                      }}
                      className="w-full h-full touch-pan-y"
                    >
                      <ResilientImage
                        src={activePhoto.src}
                        alt={activePhoto.alt}
                        className="w-full h-full object-cover pointer-events-none select-none"
                      />
                    </motion.div>
                  </AnimatePresence>
                ) : (
                  <ResilientImage
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="p-4 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="font-body text-[14px] text-chocolate-brown">{activePhoto.caption}</p>
                  <p className="font-body text-[12px] text-on-surface-variant tabular-nums">
                    {lightboxIndex + 1} / {GALLERY_PHOTOS.length}
                  </p>
                </div>
                <div className="flex items-center justify-end gap-2 shrink-0">
                  <motion.button
                    type="button"
                    whileTap={
                      isMobile ? { scale: 0.92, transition: MOBILE_TAP_SPRING } : undefined
                    }
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                      )
                    }
                    aria-label="Previous photo"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-pure-white border border-outline-variant text-chocolate-brown hover:border-hero-gold"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      chevron_left
                    </span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={
                      isMobile ? { scale: 0.92, transition: MOBILE_TAP_SPRING } : undefined
                    }
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % GALLERY_PHOTOS.length)}
                    aria-label="Next photo"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-pure-white border border-outline-variant text-chocolate-brown hover:border-hero-gold"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      chevron_right
                    </span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={
                      isMobile ? { scale: 0.92, transition: MOBILE_TAP_SPRING } : undefined
                    }
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close gallery viewer"
                    className="w-10 h-10 inline-flex items-center justify-center rounded-full bg-deep-chocolate text-warm-ivory border border-champagne-gold/45"
                  >
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      close
                    </span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
