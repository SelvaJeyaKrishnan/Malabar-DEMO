import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AvailabilityStatus,
  BakeryProduct,
  CATEGORIES,
  CategoryId,
  PRODUCTS,
} from '../data/bakeryData';
import { useIsMobile } from '../hooks/useIsMobile';
import {
  MOBILE_BACKDROP_TRANSITION,
  MOBILE_EASE,
  MOBILE_SHEET_TRANSITION,
  MOBILE_TAP_SPRING,
  MOBILE_VIEWPORT,
} from '../motion/mobileMotion';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';
import { PageRoute } from '../types/navigation';

interface ProductListingPageProps {
  initialCategory: CategoryId | 'all';
  onNavigate: (
    route: PageRoute,
    options?: { sectionId?: string; category?: CategoryId | 'all'; productId?: string }
  ) => void;
  onEnquireProduct: (product?: BakeryProduct) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';
type AvailabilityFilter = 'all' | AvailabilityStatus;

export function ProductListingPage({
  initialCategory,
  onNavigate,
  onEnquireProduct,
}: ProductListingPageProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>(initialCategory);
  const [availability, setAvailability] = useState<AvailabilityFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const [filterSheetOpen, setFilterSheetOpen] = useState(false);
  const [sortSheetOpen, setSortSheetOpen] = useState(false);
  const [draftCategory, setDraftCategory] = useState<CategoryId | 'all'>(initialCategory);
  const [draftAvailability, setDraftAvailability] = useState<AvailabilityFilter>('all');

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true
  );
  const isMobile = useIsMobile();

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    setActiveCategory(initialCategory);
    setDraftCategory(initialCategory);
    setShowAll(false);
  }, [initialCategory]);

  useEffect(() => {
    const anySheetOpen = filterSheetOpen || sortSheetOpen;
    if (!anySheetOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFilterSheetOpen(false);
        setSortSheetOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [filterSheetOpen, sortSheetOpen]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const matched = PRODUCTS.filter((item) => {
      const catMatch = activeCategory === 'all' || item.category === activeCategory;
      const availMatch = availability === 'all' || item.availability === availability;
      const searchMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.searchKeywords.some((kw) => kw.includes(q));
      return catMatch && availMatch && searchMatch;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'price-asc') return a.basePrice - b.basePrice;
      if (sortBy === 'price-desc') return b.basePrice - a.basePrice;
      return a.featuredOrder - b.featuredOrder;
    });
  }, [activeCategory, availability, sortBy, searchQuery]);

  const activeCategoryObj = CATEGORIES.find((cat) => cat.id === activeCategory);
  const headingTitle = activeCategoryObj ? activeCategoryObj.name : 'All Bakery Delights';
  const headingSubtitle =
    activeCategory === 'cakes'
      ? 'Indulgent cakes for birthdays, celebrations and special moments.'
      : activeCategoryObj
      ? `${activeCategoryObj.tagline} Freshly handcrafted daily at Malabar Bakery.`
      : 'Thoughtfully crafted bakery favourites—from celebration cakes and crisp butter biscuits to freshly baked loaves, savouries, and chilled treats.';

  const isUnfiltered =
    activeCategory === 'all' && availability === 'all' && searchQuery.trim() === '';
  const hasAnyActiveControl = !isUnfiltered || sortBy !== 'featured';
  const activeFilterCount =
    (activeCategory !== 'all' ? 1 : 0) + (availability !== 'all' ? 1 : 0);
  const initialLimit = isDesktop ? 9 : 8;
  const visibleLimit = showAll || !isUnfiltered ? filteredProducts.length : initialLimit;
  const visibleProducts = filteredProducts.slice(0, visibleLimit);
  const hasMore = visibleProducts.length < filteredProducts.length;

  const resetFilters = () => {
    setActiveCategory('all');
    setDraftCategory('all');
    setAvailability('all');
    setDraftAvailability('all');
    setSortBy('featured');
    setSearchQuery('');
    setShowAll(false);
  };

  return (
    <>
      {/* LISTING PAGE INTRODUCTION (Screen 3) */}
      <section aria-labelledby="listing-heading" className="bg-warm-ivory pt-4 pb-6 lg:py-12">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-gutter-2xl">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 mb-3">
            <button
              type="button"
              onClick={() => onNavigate('home', { sectionId: 'home' })}
              className="font-body text-[12.5px] text-on-surface-variant hover:text-chocolate-brown transition-colors"
            >
              Home
            </button>
            <span className="font-body text-[12.5px] text-on-surface-variant" aria-hidden="true">
              /
            </span>
            <span className="font-body text-[12.5px] text-chocolate-brown font-medium">Products</span>
          </nav>

          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-1.5">
              <span className="font-body text-[11px] font-medium uppercase tracking-[0.22em] text-warm-taupe">
                Our Collection
              </span>
              <span className="block w-10 h-px bg-hero-gold/75" aria-hidden="true" />
            </div>

            <h1
              id="listing-heading"
              className="font-display text-[38px] sm:text-[46px] lg:text-[54px] leading-[1.06] font-medium text-chocolate-brown mb-2"
            >
              {headingTitle}
            </h1>

            <p className="font-body text-[14px] sm:text-[15.5px] text-warm-charcoal/85 max-w-prose">
              {headingSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* CATEGORY NAVIGATION & PRODUCT DISCOVERY */}
      <section id="products-grid" aria-label="Product catalogue" className="bg-warm-ivory overflow-x-clip">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-gutter-2xl pb-14 lg:pb-20">
          {/* Mobile & Tablet Horizontal Category Chips */}
          <div className="lg:hidden overflow-x-auto no-scrollbar pb-4 -mx-4 px-4 sm:-mx-6 sm:px-6">
            <div className="inline-flex items-center gap-2">
              <motion.button
                type="button"
                onClick={() => setActiveCategory('all')}
                whileTap={isMobile ? { scale: 0.95, transition: MOBILE_TAP_SPRING } : undefined}
                className={`shrink-0 whitespace-nowrap min-h-[40px] sm:min-h-[38px] inline-flex items-center px-4 py-1.5 rounded-full border text-[13px] font-medium transition-colors ${
                  activeCategory === 'all'
                    ? 'bg-deep-chocolate text-warm-ivory border-champagne-gold/60'
                    : 'bg-pure-white text-chocolate-brown border-outline-variant/75 hover:border-hero-gold'
                }`}
              >
                All
              </motion.button>
              {CATEGORIES.map((cat) => (
                <motion.button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  whileTap={isMobile ? { scale: 0.95, transition: MOBILE_TAP_SPRING } : undefined}
                  className={`shrink-0 whitespace-nowrap min-h-[40px] sm:min-h-[38px] inline-flex items-center px-4 py-1.5 rounded-full border text-[13px] font-medium transition-colors ${
                    activeCategory === cat.id
                      ? 'bg-deep-chocolate text-warm-ivory border-champagne-gold/60'
                      : 'bg-pure-white text-chocolate-brown border-outline-variant/75 hover:border-hero-gold'
                  }`}
                >
                  {cat.name}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Desktop Category Strip */}
          <div className="hidden lg:block mb-8">
            <div className="flex items-center justify-between gap-4 mb-4">
              <span className="font-body text-[12px] uppercase tracking-[0.18em] font-medium text-warm-taupe">
                Browse by Category
              </span>
              <button
                type="button"
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-1.5 rounded-full border text-[13px] font-medium transition-colors ${
                  activeCategory === 'all'
                    ? 'bg-deep-chocolate text-warm-ivory border-champagne-gold/60'
                    : 'bg-pure-white text-chocolate-brown border-outline-variant/75 hover:border-hero-gold'
                }`}
              >
                All Categories
              </button>
            </div>

            <div className="grid grid-cols-6 gap-4">
              {CATEGORIES.map((cat) => {
                const isSelected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(isSelected ? 'all' : cat.id)}
                    aria-pressed={isSelected}
                    className={`group flex flex-col items-center text-center rounded-2xl p-2.5 border transition-all duration-300 ${
                      isSelected
                        ? 'bg-deep-chocolate text-warm-ivory border-champagne-gold shadow-md'
                        : 'bg-pure-white text-chocolate-brown border-outline-variant/65 hover:border-hero-gold'
                    }`}
                  >
                    <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-soft-cream mb-2">
                      <ResilientImage
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <span className="font-body text-[13px] font-medium leading-tight">
                      {cat.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile & Tablet Split Filter / Sort Controls + Search (Screen 3) */}
          <div className="lg:hidden mb-5 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <motion.button
                type="button"
                onClick={() => {
                  setDraftCategory(activeCategory);
                  setDraftAvailability(availability);
                  setFilterSheetOpen(true);
                }}
                whileTap={isMobile ? { scale: 0.97, transition: MOBILE_TAP_SPRING } : undefined}
                className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 rounded-xl border transition-colors ${
                  activeFilterCount > 0
                    ? 'bg-soft-cream border-hero-gold text-chocolate-brown'
                    : 'bg-pure-white border-outline-variant/85 text-chocolate-brown hover:border-hero-gold'
                }`}
              >
                <span className="material-symbols-outlined text-[19px] text-chocolate-brown/85 shrink-0" aria-hidden="true">
                  tune
                </span>
                <span className="font-body text-[13px] min-[390px]:text-[14px] font-medium whitespace-nowrap">
                  Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
                </span>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => setSortSheetOpen(true)}
                whileTap={isMobile ? { scale: 0.97, transition: MOBILE_TAP_SPRING } : undefined}
                className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 rounded-xl border transition-colors ${
                  sortBy !== 'featured'
                    ? 'bg-soft-cream border-hero-gold text-chocolate-brown'
                    : 'bg-pure-white border-outline-variant/85 text-chocolate-brown hover:border-hero-gold'
                }`}
              >
                <span className="material-symbols-outlined text-[19px] text-chocolate-brown/85 shrink-0" aria-hidden="true">
                  swap_vert
                </span>
                <span className="font-body text-[13px] min-[390px]:text-[14px] font-medium whitespace-nowrap">
                  {sortBy === 'price-asc'
                    ? 'Price: Low–High'
                    : sortBy === 'price-desc'
                    ? 'Price: High–Low'
                    : 'Sort'}
                </span>
              </motion.button>
            </div>

            <div className="relative">
              <span
                className="material-symbols-outlined text-[19px] text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                type="search"
                aria-label="Search bakery delights"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cakes, biscuits, loaves..."
                className="w-full min-h-[44px] appearance-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden font-body text-[15px] pl-10 pr-10 py-2 rounded-xl bg-pure-white border border-outline-variant/85 text-chocolate-brown placeholder:text-on-surface-variant focus:border-hero-gold focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear product search"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center rounded-full text-on-surface-variant hover:text-chocolate-brown"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    close
                  </span>
                </button>
              )}
            </div>

            <div className="flex items-center justify-between pt-1">
              <p className="font-body text-[13px] text-on-surface-variant tabular-nums">
                Showing {visibleProducts.length} of {filteredProducts.length}
              </p>
              {hasAnyActiveControl && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-body text-[12.5px] font-medium text-hero-gold-ink underline underline-offset-4"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {/* Desktop Toolbar */}
          <div className="hidden lg:flex border-y border-outline-variant/55 py-4 mb-8 flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <p className="font-body text-[14px] text-on-surface-variant tabular-nums">
                Showing {visibleProducts.length} of {filteredProducts.length} items
              </p>
              {hasAnyActiveControl && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-body text-[13px] font-medium text-hero-gold-ink underline underline-offset-4"
                >
                  Reset filters
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <span
                  className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  type="search"
                  aria-label="Search products"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search delights..."
                  className="font-body text-[14px] pl-9 pr-4 py-2 rounded-xl bg-pure-white border border-outline-variant/85 text-chocolate-brown placeholder:text-on-surface-variant focus:border-hero-gold focus:outline-none"
                />
              </div>

              <select
                aria-label="Filter by category"
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value as CategoryId | 'all')}
                className="font-body text-[14px] pl-3.5 pr-8 py-2 rounded-xl bg-pure-white border border-outline-variant/85 text-chocolate-brown focus:border-hero-gold focus:outline-none"
              >
                <option value="all">Category: All</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <select
                aria-label="Filter by availability"
                value={availability}
                onChange={(e) => setAvailability(e.target.value as AvailabilityFilter)}
                className="font-body text-[14px] pl-3.5 pr-8 py-2 rounded-xl bg-pure-white border border-outline-variant/85 text-chocolate-brown focus:border-hero-gold focus:outline-none"
              >
                <option value="all">Availability: All</option>
                <option value="today">Available Today</option>
                <option value="preorder">Pre-Order</option>
              </select>

              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="font-body text-[14px] pl-3.5 pr-8 py-2 rounded-xl bg-pure-white border border-outline-variant/85 text-chocolate-brown focus:border-hero-gold focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Product Grid */}
          {visibleProducts.length > 0 ? (
            <motion.div
              key={isMobile ? `${activeCategory}-${availability}-${sortBy}` : 'desktop-grid'}
              initial={isMobile ? { opacity: 0.6, y: 6 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: MOBILE_EASE }}
              className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-7 items-stretch"
            >
              {visibleProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={isMobile ? { opacity: 0, y: 12 } : false}
                  animate={isMobile && index < 6 ? { opacity: 1, y: 0 } : undefined}
                  whileInView={isMobile && index >= 6 ? { opacity: 1, y: 0 } : undefined}
                  viewport={MOBILE_VIEWPORT}
                  transition={{
                    duration: 0.38,
                    delay: isMobile ? Math.min(index, 5) * 0.035 : 0,
                    ease: MOBILE_EASE,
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
            </motion.div>
          ) : (
            <div className="py-12 px-6 text-center border border-outline-variant/65 rounded-2xl bg-pure-white shadow-xs">
              <p className="font-display text-[26px] font-medium text-chocolate-brown mb-2">
                No matching bakery items found
              </p>
              <p className="font-body text-[14px] text-warm-charcoal/85 mb-6">
                Try clearing your search or selecting another category.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center justify-center min-h-[44px] px-7 py-2.5 rounded-full bg-deep-chocolate text-warm-ivory border border-champagne-gold/50 hover:bg-deep-cocoa transition-colors font-body text-[14px] font-medium"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Pagination / Load More */}
          {hasMore && (
            <div className="mt-10 pt-8 border-t border-outline-variant/50 flex flex-col items-center gap-3">
              <p className="font-body text-[13px] text-on-surface-variant tabular-nums">
                Viewing {visibleProducts.length} of {filteredProducts.length} bakery delights
              </p>
              <motion.button
                type="button"
                onClick={() => setShowAll(true)}
                whileTap={isMobile ? { scale: 0.97, transition: MOBILE_TAP_SPRING } : undefined}
                className="editorial-press inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-pure-white text-chocolate-brown border border-hero-gold/65 hover:border-hero-gold hover:bg-soft-cream transition-colors font-body text-[14px] font-medium shadow-xs"
              >
                <span>Load More</span>
                <span className="material-symbols-outlined text-[18px] text-hero-gold-ink" aria-hidden="true">
                  expand_more
                </span>
              </motion.button>
            </div>
          )}
        </div>
      </section>

      {/* Mobile Filter Bottom Sheet */}
      <AnimatePresence>
        {filterSheetOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="filter-sheet-title"
          >
            <motion.div
              onClick={() => setFilterSheetOpen(false)}
              initial={isMobile ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              exit={isMobile ? { opacity: 0 } : undefined}
              transition={MOBILE_BACKDROP_TRANSITION}
              className="absolute inset-0 bg-deep-chocolate/55 backdrop-blur-[1px]"
            />
            <motion.div
              initial={isMobile ? { y: '100%' } : false}
              animate={{ y: 0 }}
              exit={isMobile ? { y: '100%' } : undefined}
              transition={MOBILE_SHEET_TRANSITION}
              className="absolute inset-x-0 bottom-0 bg-warm-ivory rounded-t-3xl border-t border-hero-gold/55 px-6 pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] max-h-[85dvh] overflow-y-auto shadow-2xl will-change-transform"
            >
            <div className="flex items-center justify-between pb-4 border-b border-outline-variant/55 mb-5">
              <h2 id="filter-sheet-title" className="font-display text-[26px] font-medium text-chocolate-brown">
                Filter Delights
              </h2>
              <button
                type="button"
                onClick={() => setFilterSheetOpen(false)}
                aria-label="Close filter sheet"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full text-chocolate-brown hover:bg-soft-cream"
              >
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="mb-5">
              <p className="font-body text-[11px] uppercase tracking-[0.18em] font-semibold text-warm-taupe mb-2.5">
                Category
              </p>
              <div className="flex flex-wrap gap-2">
                <motion.button
                  type="button"
                  onClick={() => setDraftCategory('all')}
                  whileTap={isMobile ? { scale: 0.95, transition: MOBILE_TAP_SPRING } : undefined}
                  className={`min-h-[40px] inline-flex items-center px-4 py-1.5 rounded-full border text-[13.5px] font-medium ${
                    draftCategory === 'all'
                      ? 'bg-deep-chocolate text-warm-ivory border-champagne-gold/60'
                      : 'bg-pure-white text-chocolate-brown border-outline-variant/85'
                  }`}
                >
                  All
                </motion.button>
                {CATEGORIES.map((cat) => (
                  <motion.button
                    key={cat.id}
                    type="button"
                    onClick={() => setDraftCategory(cat.id)}
                    whileTap={isMobile ? { scale: 0.95, transition: MOBILE_TAP_SPRING } : undefined}
                    className={`min-h-[40px] inline-flex items-center px-4 py-1.5 rounded-full border text-[13.5px] font-medium ${
                      draftCategory === cat.id
                        ? 'bg-deep-chocolate text-warm-ivory border-champagne-gold/60'
                        : 'bg-pure-white text-chocolate-brown border-outline-variant/85'
                    }`}
                  >
                    {cat.name}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <p className="font-body text-[11px] uppercase tracking-[0.18em] font-semibold text-warm-taupe mb-2.5">
                Availability
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'all' as AvailabilityFilter, label: 'All' },
                  { id: 'today' as AvailabilityFilter, label: 'Available Today' },
                  { id: 'preorder' as AvailabilityFilter, label: 'Pre-Order' },
                ].map((opt) => (
                  <motion.button
                    key={opt.id}
                    type="button"
                    onClick={() => setDraftAvailability(opt.id)}
                    whileTap={isMobile ? { scale: 0.95, transition: MOBILE_TAP_SPRING } : undefined}
                    className={`min-h-[40px] inline-flex items-center px-4 py-1.5 rounded-full border text-[13.5px] font-medium ${
                      draftAvailability === opt.id
                        ? 'bg-deep-chocolate text-warm-ivory border-champagne-gold/60'
                        : 'bg-pure-white text-chocolate-brown border-outline-variant/85'
                    }`}
                  >
                    {opt.label}
                  </motion.button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <motion.button
                type="button"
                onClick={() => {
                  resetFilters();
                  setFilterSheetOpen(false);
                }}
                whileTap={isMobile ? { scale: 0.97, transition: MOBILE_TAP_SPRING } : undefined}
                className="min-h-[46px] rounded-full bg-pure-white text-chocolate-brown border border-hero-gold/65 font-body text-[14px] font-medium"
              >
                Clear
              </motion.button>
              <motion.button
                type="button"
                onClick={() => {
                  setActiveCategory(draftCategory);
                  setAvailability(draftAvailability);
                  setFilterSheetOpen(false);
                }}
                whileTap={isMobile ? { scale: 0.97, transition: MOBILE_TAP_SPRING } : undefined}
                className="min-h-[46px] rounded-full bg-deep-chocolate text-warm-ivory border border-champagne-gold/55 font-body text-[14px] font-medium"
              >
                Apply Filters
              </motion.button>
            </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mobile Sort Bottom Sheet */}
      <AnimatePresence>
        {sortSheetOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sort-sheet-title"
          >
            <motion.div
              onClick={() => setSortSheetOpen(false)}
              initial={isMobile ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              exit={isMobile ? { opacity: 0 } : undefined}
              transition={MOBILE_BACKDROP_TRANSITION}
              className="absolute inset-0 bg-deep-chocolate/55 backdrop-blur-[1px]"
            />
            <motion.div
              initial={isMobile ? { y: '100%' } : false}
              animate={{ y: 0 }}
              exit={isMobile ? { y: '100%' } : undefined}
              transition={MOBILE_SHEET_TRANSITION}
              className="absolute inset-x-0 bottom-0 bg-warm-ivory rounded-t-3xl border-t border-hero-gold/55 px-6 pt-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-2xl will-change-transform"
            >
            <div className="flex items-center justify-between pb-4 border-b border-outline-variant/55 mb-2">
              <h2 id="sort-sheet-title" className="font-display text-[26px] font-medium text-chocolate-brown">
                Sort By
              </h2>
              <button
                type="button"
                onClick={() => setSortSheetOpen(false)}
                aria-label="Close sort sheet"
                className="w-10 h-10 inline-flex items-center justify-center rounded-full text-chocolate-brown hover:bg-soft-cream"
              >
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="flex flex-col divide-y divide-outline-variant/45">
              {[
                { id: 'featured' as SortOption, label: 'Featured' },
                { id: 'price-asc' as SortOption, label: 'Price: Low to High' },
                { id: 'price-desc' as SortOption, label: 'Price: High to Low' },
              ].map((opt) => {
                const active = sortBy === opt.id;
                return (
                  <motion.button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSortBy(opt.id);
                      setSortSheetOpen(false);
                    }}
                    whileTap={isMobile ? { scale: 0.985, transition: MOBILE_TAP_SPRING } : undefined}
                    className={`min-h-[50px] flex items-center justify-between py-3 text-left ${
                      active ? 'text-chocolate-brown font-semibold' : 'text-warm-charcoal'
                    }`}
                  >
                    <span className="font-body text-[15px]">{opt.label}</span>
                    {active && (
                      <span className="material-symbols-outlined text-[20px] text-hero-gold-ink" aria-hidden="true">
                        check
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
