import { motion } from 'motion/react';
import { BAKERY_CONTACT, CATEGORIES, CategoryId } from '../data/bakeryData';
import { useIsMobile } from '../hooks/useIsMobile';
import { MOBILE_EASE, MOBILE_TAP_SPRING, MOBILE_VIEWPORT } from '../motion/mobileMotion';
import { PageRoute } from '../types/navigation';
import { WheatEmblem, WhatsAppIcon } from './BrandIcons';

interface FooterProps {
  onNavigate: (route: PageRoute, options?: { sectionId?: string; category?: CategoryId | 'all' }) => void;
  onOpenEnquiry: () => void;
}

export function Footer({ onNavigate, onOpenEnquiry }: FooterProps) {
  const isMobile = useIsMobile();

  return (
    <footer className="bg-deep-chocolate text-warm-ivory border-t border-hero-gold/30">
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-gutter-2xl pt-12 sm:pt-14 pb-10">
        {/* Top Brand Statement & Direct Concierge CTA */}
        <motion.div
          initial={isMobile ? { opacity: 0, y: 12 } : false}
          whileInView={isMobile ? { opacity: 1, y: 0 } : undefined}
          viewport={MOBILE_VIEWPORT}
          transition={{ duration: 0.5, ease: MOBILE_EASE }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-9 mb-9 border-b border-hero-gold/25"
        >
          <div className="max-w-md">
            <button
              type="button"
              onClick={() => onNavigate('home', { sectionId: 'home' })}
              className="inline-flex items-center gap-3 text-left mb-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-hero-gold"
            >
              <WheatEmblem className="w-6 h-7 text-champagne-gold shrink-0" />
              <span className="flex flex-col font-display text-[22px] leading-[0.98] font-medium tracking-[0.02em] text-warm-ivory">
                <span>Malabar</span>
                <span>Bakes</span>
              </span>
            </button>
            <p className="font-body text-[14px] leading-relaxed text-warm-ivory/75">
              Freshly baked cakes, rich pastries, and handcrafted bakery delights prepared with care for every celebration and everyday moment.
            </p>
          </div>

          <motion.button
            type="button"
            onClick={onOpenEnquiry}
            whileTap={isMobile ? { scale: 0.97, transition: MOBILE_TAP_SPRING } : undefined}
            className="self-start md:self-center min-h-[46px] px-7 py-2.5 rounded-full bg-deep-cocoa/60 text-warm-ivory border border-champagne-gold/75 hover:bg-champagne-gold/15 hover:border-champagne-gold transition-colors inline-flex items-center justify-center gap-2.5 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold"
          >
            <WhatsAppIcon className="w-4 h-4 text-champagne-gold shrink-0" />
            <span className="font-body text-[14px] font-medium text-warm-ivory whitespace-nowrap">
              Order on WhatsApp
            </span>
          </motion.button>
        </motion.div>

        {/* Navigation, Categories & Verified Contact Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-8 pb-10 border-b border-warm-ivory/15">
          {/* Quick Links */}
          <div className="col-span-1 lg:col-span-4">
            <h3 className="font-display text-[20px] sm:text-[22px] font-medium text-warm-ivory mb-3 sm:mb-4">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-0.5 sm:gap-2.5">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', { sectionId: 'home' })}
                  className="min-h-[40px] sm:min-h-0 inline-flex items-center font-body text-[14px] text-warm-ivory/80 hover:text-champagne-gold transition-colors text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products', { category: 'all' })}
                  className="min-h-[40px] sm:min-h-0 inline-flex items-center font-body text-[14px] text-warm-ivory/80 hover:text-champagne-gold transition-colors text-left"
                >
                  Menu
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', { sectionId: 'our-story' })}
                  className="min-h-[40px] sm:min-h-0 inline-flex items-center font-body text-[14px] text-warm-ivory/80 hover:text-champagne-gold transition-colors text-left"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home', { sectionId: 'gallery' })}
                  className="min-h-[40px] sm:min-h-0 inline-flex items-center font-body text-[14px] text-warm-ivory/80 hover:text-champagne-gold transition-colors text-left"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('search')}
                  className="min-h-[40px] sm:min-h-0 inline-flex items-center font-body text-[14px] text-warm-ivory/80 hover:text-champagne-gold transition-colors text-left"
                >
                  Search Menu
                </button>
              </li>
            </ul>
          </div>

          {/* Our Products */}
          <div className="col-span-1 lg:col-span-4">
            <h3 className="font-display text-[20px] sm:text-[22px] font-medium text-warm-ivory mb-3 sm:mb-4">
              Collections
            </h3>
            <ul className="flex flex-col gap-0.5 sm:gap-2.5">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate('products', { category: cat.id })}
                    className="min-h-[40px] sm:min-h-0 inline-flex items-center font-body text-[14px] text-warm-ivory/80 hover:text-champagne-gold transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Direct Desk */}
          <div className="col-span-2 lg:col-span-4 pt-6 lg:pt-0 border-t border-warm-ivory/10 lg:border-t-0">
            <h3 className="font-display text-[20px] sm:text-[22px] font-medium text-warm-ivory mb-4">
              Visit &amp; Orders
            </h3>
            <ul className="flex flex-col gap-2.5 text-warm-ivory/80 font-body text-[14px]">
              <li>{BAKERY_CONTACT.address}</li>
              <li className="tabular-nums">
                <a
                  href="tel:+919847042108"
                  className="min-h-[40px] sm:min-h-0 inline-flex items-center hover:text-champagne-gold transition-colors"
                >
                  {BAKERY_CONTACT.phone}
                </a>
              </li>
              <li>{BAKERY_CONTACT.hours}</li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('home', { sectionId: 'contact' })}
                  className="min-h-[40px] sm:min-h-0 inline-flex items-center font-body text-[13.5px] font-medium text-champagne-gold hover:underline underline-offset-4 text-left"
                >
                  View Store Map &amp; Details →
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Social Row */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-[12.5px] text-warm-ivory/65 text-center sm:text-left">
            © 2026 Malabar Bakery. All Rights Reserved.
          </p>

          <div className="flex items-center justify-center gap-3.5">
            <motion.a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              whileTap={isMobile ? { scale: 0.92, transition: MOBILE_TAP_SPRING } : undefined}
              aria-label="Follow Malabar Bakery on Instagram"
              className="w-10 h-10 rounded-full border border-champagne-gold/35 text-warm-ivory/85 hover:text-champagne-gold hover:border-champagne-gold inline-flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" className="w-4 h-4" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.75" />
                <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
            </motion.a>

            <motion.button
              type="button"
              onClick={onOpenEnquiry}
              whileTap={isMobile ? { scale: 0.92, transition: MOBILE_TAP_SPRING } : undefined}
              aria-label="Enquire with Malabar Bakery on WhatsApp"
              className="w-10 h-10 rounded-full border border-champagne-gold/35 text-warm-ivory/85 hover:text-champagne-gold hover:border-champagne-gold inline-flex items-center justify-center transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </motion.button>

            <motion.a
              href="tel:+919847042108"
              whileTap={isMobile ? { scale: 0.92, transition: MOBILE_TAP_SPRING } : undefined}
              aria-label="Call Malabar Bakery"
              className="w-10 h-10 rounded-full border border-champagne-gold/35 text-warm-ivory/85 hover:text-champagne-gold hover:border-champagne-gold inline-flex items-center justify-center transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                call
              </span>
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
