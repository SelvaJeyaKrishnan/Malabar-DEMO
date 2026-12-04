import { useState, useMemo, useRef } from 'react';
import { motion } from 'motion/react';
import {
  BakeryProduct,
  CATEGORIES,
  CategoryId,
  POPULAR_SEARCHES,
  PRODUCTS,
} from '../data/bakeryData';
import { useIsMobile } from '../hooks/useIsMobile';
import { MOBILE_EASE, MOBILE_TAP_SPRING, MOBILE_VIEWPORT } from '../motion/mobileMotion';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';
import { PageRoute } from '../types/navigation';

interface SearchPageProps {
  onNavigate: (
    route: PageRoute,
    options?: { sectionId?: string; category?: CategoryId | 'all'; productId?: string }
  ) => void;
  onBack: () => void;
  onEnquireProduct: (product?: BakeryProduct) => void;
}

export function SearchPage({ onNavigate, onBack, onEnquireProduct }: SearchPageProps) {
  const [query, setQuery] = useState('Chocolate');
  const inputRef = useRef<HTMLInputElement>(null);
  const isMobile = useIsMobile();

  const trimmedQuery = query.trim();

  const matchingProducts = useMemo(() => {
    if (!trimmedQuery) return [];
    const lower = trimmedQuery.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        p.shortDescription.toLowerCase().includes(lower) ||
        p.categoryLabel.toLowerCase().includes(lower) ||
        p.searchKeywords.some((kw) => kw.toLowerCase().includes(lower))
    );
  }, [trimmedQuery]);

  const handleSelectChip = (term: string) => {
    setQuery(term);
  };

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <>
      {/* SEARCH BAR + POPULAR SEARCHES (Screen 5) */}
      <section aria-labelledby="search-hero-heading" className="bg-warm-ivory pt-5 pb-7 lg:py-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-gutter-2xl">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-3 mb-2.5">
              <span className="font-body text-[11px] font-medium uppercase tracking-[0.22em] text-warm-taupe">
                Search Our Collection
              </span>
              <span className="block w-8 h-px bg-hero-gold/75" aria-hidden="true" />
            </div>

            <h1 id="search-hero-heading" className="sr-only">
              Search Malabar Bakery
            </h1>

            {/* Back arrow + Rounded Search Input */}
            <motion.div
              initial={isMobile ? { opacity: 0, y: 10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2.5 mb-5"
            >
              <motion.button
                type="button"
                onClick={onBack}
                whileTap={isMobile ? { scale: 0.94, transition: MOBILE_TAP_SPRING } : undefined}
                aria-label="Go back"
                className="w-10 h-10 -ml-1 rounded-full hover:bg-soft-cream text-chocolate-brown inline-flex items-center justify-center shrink-0 transition-colors"
              >
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  arrow_back
                </span>
              </motion.button>

              <div className="flex-1 flex items-center rounded-2xl bg-pure-white border border-outline-variant/85 focus-within:border-hero-gold px-3 sm:px-4 h-12 shadow-xs transition-colors">
                <span
                  className="material-symbols-outlined text-[20px] text-on-surface-variant shrink-0 mr-2 sm:mr-2.5"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search bakery products"
                  placeholder={isMobile ? 'Search cakes, pastries...' : 'Search cakes, cookies, brownies...'}
                  className="w-full border-0 bg-transparent font-body text-[14px] min-[390px]:text-[15px] sm:text-[16px] text-chocolate-brown placeholder:text-on-surface-variant focus:outline-none p-0"
                />
                {query.length > 0 && (
                  <motion.button
                    type="button"
                    onClick={handleClear}
                    whileTap={isMobile ? { scale: 0.92, transition: MOBILE_TAP_SPRING } : undefined}
                    aria-label="Clear search query"
                    className="inline-flex items-center justify-center w-10 h-10 sm:w-9 sm:h-9 -mr-1 sm:mr-0 rounded-full text-on-surface-variant hover:text-chocolate-brown hover:bg-soft-cream transition-colors shrink-0"
                  >
                    <span className="material-symbols-outlined text-[19px]" aria-hidden="true">
                      close
                    </span>
                  </motion.button>
                )}
              </div>
            </motion.div>

            {/* Popular Searches */}
            <div>
              <p className="font-body text-[12px] uppercase tracking-[0.16em] font-medium text-warm-taupe mb-2.5">
                Popular Searches
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {POPULAR_SEARCHES.map((item) => {
                  const isActive = trimmedQuery.toLowerCase() === item.term.toLowerCase();
                  return (
                    <motion.button
                      key={item.label}
                      type="button"
                      onClick={() => handleSelectChip(item.term)}
                      whileTap={isMobile ? { scale: 0.96, transition: MOBILE_TAP_SPRING } : undefined}
                      className={`min-h-[40px] sm:min-h-[36px] inline-flex items-center justify-center px-3.5 py-1.5 rounded-full border text-[13px] font-medium transition-colors duration-200 ${
                        isActive
                          ? 'bg-deep-chocolate text-warm-ivory border-champagne-gold/60'
                          : 'bg-pure-white text-chocolate-brown border-outline-variant/80 hover:border-hero-gold'
                      }`}
                    >
                      {item.label}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEARCH RESULTS */}
      <section aria-labelledby="results-heading" className="bg-soft-cream/40 border-t border-outline-variant/35">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-gutter-2xl py-7 lg:py-12">
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h2
              id="results-heading"
              className="font-display text-[26px] sm:text-[32px] font-medium text-chocolate-brown tabular-nums"
            >
              {trimmedQuery
                ? `Search Results (${matchingProducts.length})`
                : 'Search Our Collection'}
            </h2>

            {trimmedQuery && (
              <motion.button
                type="button"
                onClick={handleClear}
                whileTap={isMobile ? { scale: 0.96, transition: MOBILE_TAP_SPRING } : undefined}
                className="min-h-[40px] min-w-[44px] py-2 px-2 -my-2 -mr-2 inline-flex items-center justify-center sm:min-h-0 sm:min-w-0 sm:p-0 sm:m-0 font-body text-[13px] font-medium text-hero-gold-ink underline underline-offset-4 shrink-0"
              >
                Clear
              </motion.button>
            )}
          </div>

          {matchingProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-7 items-stretch">
              {matchingProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={isMobile ? { opacity: 0, y: 12 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.36,
                    delay: isMobile ? Math.min(index, 5) * 0.035 : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }}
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
          ) : (
            <div className="py-12 px-6 text-center rounded-2xl bg-pure-white border border-outline-variant/65 shadow-xs">
              <div className="w-14 h-14 rounded-full bg-warm-ivory border border-hero-gold/55 mx-auto mb-4 flex items-center justify-center">
                <span className="material-symbols-outlined text-[28px] text-hero-gold-ink" aria-hidden="true">
                  bakery_dining
                </span>
              </div>
              <h3 className="font-display text-[24px] font-medium text-chocolate-brown mb-1.5">
                {isMobile && !trimmedQuery
                  ? 'Start typing to explore'
                  : 'No delicious matches found'}
              </h3>
              <p className="font-body text-[14px] text-warm-charcoal/85 max-w-md mx-auto mb-6">
                {isMobile && !trimmedQuery
                  ? 'Search cakes, cookies, or sourdough above—or tap a popular search chip.'
                  : 'Try another search term or explore our handcrafted bakery collection.'}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('products', { category: 'all' })}
                className="inline-flex items-center justify-center min-h-[46px] px-7 py-2.5 rounded-full bg-deep-chocolate text-warm-ivory border border-champagne-gold/55 hover:bg-deep-cocoa transition-colors font-body text-[14px] font-medium"
              >
                Explore All Products
              </button>
            </div>
          )}
        </div>
      </section>

      {/* EXPLORE CATEGORIES */}
      <section aria-labelledby="explore-categories-heading" className="bg-warm-ivory border-t border-outline-variant/35">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-gutter-2xl py-10 lg:py-16">
          <header className="flex items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="font-body text-[11px] font-medium uppercase tracking-[0.22em] text-warm-taupe">
                  Browse Menu
                </span>
                <span className="block w-8 h-px bg-hero-gold/75" aria-hidden="true" />
              </div>
              <h2
                id="explore-categories-heading"
                className="font-display text-[26px] sm:text-[32px] font-medium text-chocolate-brown"
              >
                Explore Categories
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('products', { category: 'all' })}
              className="min-h-[40px] sm:min-h-0 font-body text-[13px] sm:text-[14px] font-medium text-chocolate-brown hover:text-hero-gold-ink inline-flex items-center gap-1 border-b border-hero-gold/60 pb-0.5"
            >
              <span>View All</span>
              <span aria-hidden="true">→</span>
            </button>
          </header>

          <div className="grid grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4 lg:gap-5">
            {CATEGORIES.map((category, index) => (
              <motion.button
                key={category.id}
                type="button"
                onClick={() => onNavigate('products', { category: category.id })}
                initial={isMobile ? { opacity: 0, y: 12 } : false}
                whileInView={isMobile ? { opacity: 1, y: 0 } : undefined}
                viewport={MOBILE_VIEWPORT}
                transition={{
                  duration: 0.42,
                  delay: isMobile ? index * 0.04 : 0,
                  ease: MOBILE_EASE,
                }}
                whileTap={isMobile ? { scale: 0.965, transition: MOBILE_TAP_SPRING } : undefined}
                className="group luxury-card-shadow flex flex-col items-center text-center rounded-2xl bg-pure-white border border-outline-variant/65 p-2 sm:p-3 hover:border-hero-gold transition-colors duration-300 shadow-[0_6px_18px_-8px_rgba(43,26,20,0.08)]"
              >
                <div className="w-full aspect-square rounded-xl overflow-hidden bg-soft-cream mb-2.5">
                  <ResilientImage
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 md:group-hover:scale-105"
                  />
                </div>
                <span className="font-body text-[12px] sm:text-[13.5px] font-medium text-chocolate-brown leading-tight line-clamp-2 min-h-[2.5em] sm:min-h-[2.2em] flex items-center justify-center">
                  {category.name}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
