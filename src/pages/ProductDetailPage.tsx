import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BakeryProduct, CategoryId, IMAGES, PRODUCTS } from '../data/bakeryData';
import { useIsMobile } from '../hooks/useIsMobile';
import { MOBILE_EASE, MOBILE_TAP_SPRING, MOBILE_VIEWPORT } from '../motion/mobileMotion';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';
import { CustomCakeLineIcon, WhatsAppIcon } from '../components/BrandIcons';
import { PageRoute } from '../types/navigation';

interface ProductDetailPageProps {
  product: BakeryProduct;
  onNavigate: (
    route: PageRoute,
    options?: { sectionId?: string; category?: CategoryId | 'all'; productId?: string }
  ) => void;
  onBack: () => void;
  onEnquire: (payload: {
    product: BakeryProduct;
    variantLabel: string;
    priceLabel: string;
    quantity: number;
    note: string;
  }) => void;
}

export function ProductDetailPage({
  product,
  onNavigate,
  onBack,
  onEnquire,
}: ProductDetailPageProps) {
  const [selectedThumbIndex, setSelectedThumbIndex] = useState(0);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [enquiryNote, setEnquiryNote] = useState('');
  const [openAccordion, setOpenAccordion] = useState<string | null>('description');
  const [shareFeedback, setShareFeedback] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    setSelectedThumbIndex(0);
    setSelectedVariantIndex(0);
    setQuantity(1);
    setEnquiryNote('');
    setOpenAccordion('description');
    setShareFeedback(false);
  }, [product.id]);

  const activeGalleryItem = product.gallery[selectedThumbIndex] || product.gallery[0];
  const activeVariant = product.variants[selectedVariantIndex] || product.variants[0];

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => {
      const aSameCat = a.category === product.category ? 0 : 1;
      const bSameCat = b.category === product.category ? 0 : 1;
      if (aSameCat !== bSameCat) return aSameCat - bSameCat;
      return a.featuredOrder - b.featuredOrder;
    })
    .slice(0, 3);

  const accordions = [
    { id: 'description', title: 'Product Description', content: product.description },
    { id: 'ingredients', title: 'Ingredients', content: product.ingredients },
    { id: 'storage', title: 'Storage Instructions', content: product.storage },
    { id: 'allergens', title: 'Allergen Information', content: product.allergens },
  ];

  const handleEnquireClick = () => {
    onEnquire({
      product,
      variantLabel: activeVariant.label,
      priceLabel: activeVariant.priceLabel,
      quantity,
      note: enquiryNote,
    });
  };

  const handleShare = async () => {
    const shareText = `${product.name} (${activeVariant.priceLabel}) at Malabar Bakery`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          text: shareText,
          url: window.location.href,
        });
        return;
      }
      await navigator.clipboard.writeText(`${shareText} — ${window.location.href}`);
      setShareFeedback(true);
      setTimeout(() => setShareFeedback(false), 2200);
    } catch {
      setShareFeedback(false);
    }
  };

  const displayPriceText =
    selectedVariantIndex === 0 && product.priceDisplay.startsWith('From')
      ? product.priceDisplay
      : activeVariant.priceLabel;

  return (
    <>
      {/* Desktop Breadcrumb Bar */}
      <div className="hidden lg:block bg-warm-ivory border-b border-outline-variant/40">
        <div className="max-w-[1320px] mx-auto px-gutter-2xl py-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('home', { sectionId: 'home' })}
              className="font-body text-[13px] text-on-surface-variant hover:text-chocolate-brown transition-colors"
            >
              Home
            </button>
            <span className="text-[13px] text-on-surface-variant" aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigate('products', { category: 'all' })}
              className="font-body text-[13px] text-on-surface-variant hover:text-chocolate-brown transition-colors"
            >
              Products
            </button>
            <span className="text-[13px] text-on-surface-variant" aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigate('products', { category: product.category })}
              className="font-body text-[13px] text-on-surface-variant hover:text-chocolate-brown transition-colors"
            >
              {product.categoryLabel}
            </button>
            <span className="text-[13px] text-on-surface-variant" aria-hidden="true">/</span>
            <span className="font-body text-[13px] font-medium text-chocolate-brown">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* MAIN PRODUCT SECTION */}
      <section aria-labelledby="product-title" className="bg-warm-ivory">
        {/* Mobile Full-Bleed Hero Photography (Screen 4) */}
        <div className="lg:hidden relative aspect-[4/3.8] sm:aspect-[16/10] bg-deep-chocolate overflow-hidden">
          {isMobile ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGalleryItem.src}
                initial={{ opacity: 0.45, scale: 1.015 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.45 }}
                transition={{ duration: 0.22, ease: MOBILE_EASE }}
                className="w-full h-full"
              >
                <ResilientImage
                  src={activeGalleryItem.src}
                  alt={activeGalleryItem.alt}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>
          ) : (
            <ResilientImage
              src={activeGalleryItem.src}
              alt={activeGalleryItem.alt}
              className="w-full h-full object-cover"
            />
          )}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/50 via-black/15 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/50 to-transparent"
            aria-hidden="true"
          />

          {/* Top Floating Action Bar */}
          <div className="absolute inset-x-0 top-0 p-4 flex items-center justify-between z-10">
            <motion.button
              type="button"
              onClick={onBack}
              whileTap={isMobile ? { scale: 0.94, transition: MOBILE_TAP_SPRING } : undefined}
              aria-label="Back to products"
              className="w-10 h-10 rounded-full bg-deep-chocolate/55 backdrop-blur-xs border border-champagne-gold/40 text-warm-ivory inline-flex items-center justify-center hover:bg-deep-chocolate/75 transition-colors"
            >
              <span className="material-symbols-outlined text-[21px]" aria-hidden="true">
                arrow_back
              </span>
            </motion.button>

            <div className="flex items-center gap-2">
              {shareFeedback && (
                <span className="px-3 py-1 rounded-full bg-deep-chocolate/90 border border-champagne-gold/40 text-warm-ivory font-body text-[11px] font-medium">
                  Copied
                </span>
              )}
              <motion.button
                type="button"
                onClick={handleShare}
                whileTap={isMobile ? { scale: 0.94, transition: MOBILE_TAP_SPRING } : undefined}
                aria-label="Share product"
                className="w-10 h-10 rounded-full bg-deep-chocolate/55 backdrop-blur-xs border border-champagne-gold/40 text-warm-ivory inline-flex items-center justify-center hover:bg-deep-chocolate/75 transition-colors"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  ios_share
                </span>
              </motion.button>
            </div>
          </div>

          {/* Bottom Centered Gallery Dots */}
          <div
            className="absolute bottom-8 inset-x-0 flex items-center justify-center gap-2 z-10"
            role="group"
            aria-label="Product photos"
          >
            {product.gallery.map((item, idx) => {
              const isActive = idx === selectedThumbIndex;
              return (
                <button
                  key={`${product.id}-dot-${idx}`}
                  type="button"
                  onClick={() => setSelectedThumbIndex(idx)}
                  aria-label={item.thumbAlt}
                  aria-pressed={isActive}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isActive ? 'w-5 bg-champagne-gold' : 'w-2 bg-white/55 hover:bg-white/85'
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Main Content Container */}
        <div className="relative z-20 -mt-5 lg:mt-0 rounded-t-[28px] lg:rounded-none bg-warm-ivory max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-gutter-2xl pt-6 pb-12 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-2xl items-start">
            {/* Desktop Left Column — Product Photography + Thumbnails */}
            <div className="hidden lg:flex lg:col-span-6 flex-col gap-4">
              <div className="relative overflow-hidden rounded-2xl bg-pure-white p-1.5 border border-outline-variant/65 shadow-sm">
                <div className="relative overflow-hidden rounded-xl aspect-[4/4] bg-soft-cream">
                  <ResilientImage
                    src={activeGalleryItem.src}
                    alt={activeGalleryItem.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/35 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-4 inset-x-0 flex items-center justify-center gap-2 z-10">
                    {product.gallery.map((item, idx) => {
                      const isActive = idx === selectedThumbIndex;
                      return (
                        <button
                          key={`${product.id}-desktop-dot-${idx}`}
                          type="button"
                          onClick={() => setSelectedThumbIndex(idx)}
                          aria-label={item.thumbAlt}
                          aria-pressed={isActive}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            isActive ? 'w-6 bg-champagne-gold' : 'w-2 bg-white/55 hover:bg-white/85'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-3" role="group" aria-label="Product gallery thumbnails">
                {product.gallery.map((item, idx) => {
                  const isActive = idx === selectedThumbIndex;
                  return (
                    <button
                      key={`${product.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => setSelectedThumbIndex(idx)}
                      aria-pressed={isActive}
                      aria-label={item.thumbAlt}
                      className={`overflow-hidden rounded-xl aspect-[4/3] bg-pure-white p-0.5 transition-all ${
                        isActive
                          ? 'ring-2 ring-champagne-gold border border-deep-chocolate'
                          : 'border border-outline-variant/65 hover:border-hero-gold'
                      }`}
                    >
                      <ResilientImage
                        src={item.src}
                        alt={item.thumbAlt}
                        className="w-full h-full object-cover rounded-[10px]"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column — Product Details & Actions (Screen 4) */}
            <div className="lg:col-span-6 lg:pl-4 flex flex-col">
              {/* Mobile Mini Thumbnails */}
              <div className="lg:hidden grid grid-cols-4 gap-2 mb-5" role="group" aria-label="Product gallery thumbnails">
                {product.gallery.map((item, idx) => {
                  const isActive = idx === selectedThumbIndex;
                  return (
                    <motion.button
                      key={`${product.id}-mthumb-${idx}`}
                      type="button"
                      onClick={() => setSelectedThumbIndex(idx)}
                      whileTap={isMobile ? { scale: 0.94, transition: MOBILE_TAP_SPRING } : undefined}
                      aria-pressed={isActive}
                      aria-label={item.thumbAlt}
                      className={`overflow-hidden rounded-xl aspect-[4/3] bg-pure-white p-0.5 transition-all ${
                        isActive
                          ? 'ring-2 ring-champagne-gold border border-deep-chocolate'
                          : 'border border-outline-variant/65 opacity-85'
                      }`}
                    >
                      <ResilientImage
                        src={item.src}
                        alt={item.thumbAlt}
                        className="w-full h-full object-cover rounded-[10px]"
                      />
                    </motion.button>
                  );
                })}
              </div>

              <p className="font-body text-[11px] font-medium uppercase tracking-[0.22em] text-warm-taupe mb-1.5">
                {product.categoryLabel}
              </p>

              <h1
                id="product-title"
                className="font-display text-[32px] sm:text-[40px] lg:text-[46px] leading-[1.08] font-medium text-chocolate-brown mb-2.5"
              >
                {product.name}
              </h1>

              <p className="font-body text-[14.5px] sm:text-[15.5px] leading-relaxed text-warm-charcoal/85 mb-4">
                {product.detailIntro}
              </p>

              {/* Price & Availability Row */}
              <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-outline-variant/55">
                <motion.span
                  key={isMobile ? displayPriceText : 'desktop-price'}
                  initial={isMobile ? { opacity: 0.4, y: 3 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18, ease: MOBILE_EASE }}
                  className="font-body text-[22px] sm:text-[26px] font-semibold text-chocolate-brown tabular-nums"
                >
                  {displayPriceText}
                </motion.span>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-pure-white border border-hero-gold/55">
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      product.availability === 'preorder' ? 'bg-hero-gold' : 'bg-deep-cocoa'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-body text-[12px] font-medium whitespace-nowrap ${
                      product.availability === 'preorder' ? 'text-hero-gold-ink' : 'text-chocolate-brown'
                    }`}
                  >
                    {product.availability === 'preorder' ? 'Pre-Order' : 'Available Today'}
                  </span>
                </span>
              </div>

              {/* Weight / Variant Grid (Screen 4: Label + Price inside each rounded-xl box) */}
              <div className="mb-5">
                <p className="font-body text-[13.5px] font-medium text-chocolate-brown mb-2.5">
                  {product.variantGroupLabel.replace(/^Select\s+/i, '')}
                </p>
                <div className="grid grid-cols-3 gap-2.5" role="group" aria-label={product.variantGroupLabel}>
                  {product.variants.map((variant, idx) => {
                    const isSelected = idx === selectedVariantIndex;
                    return (
                      <motion.button
                        key={variant.label}
                        type="button"
                        onClick={() => setSelectedVariantIndex(idx)}
                        whileTap={isMobile ? { scale: 0.96, transition: MOBILE_TAP_SPRING } : undefined}
                        aria-pressed={isSelected}
                        className={`min-h-[60px] py-2.5 px-2 rounded-xl border transition-all duration-200 flex flex-col items-center justify-center gap-0.5 text-center ${
                          isSelected
                            ? 'bg-deep-chocolate text-warm-ivory border-champagne-gold shadow-sm'
                            : 'bg-pure-white text-chocolate-brown border-outline-variant/80 hover:border-hero-gold'
                        }`}
                      >
                        <span className="font-body text-[13px] sm:text-[14px] font-semibold leading-tight">
                          {variant.label}
                        </span>
                        <span
                          className={`font-body text-[12px] tabular-nums leading-tight ${
                            isSelected ? 'text-champagne-gold' : 'text-on-surface-variant'
                          }`}
                        >
                          {variant.price !== null ? variant.priceLabel : 'Enquire'}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Inline Row (Screen 4) */}
              <div className="flex items-center justify-between gap-4 py-1 mb-5">
                <p className="font-body text-[13.5px] font-medium text-chocolate-brown">Quantity</p>
                <div className="inline-flex items-center rounded-xl border border-outline-variant/80 bg-pure-white h-10 overflow-hidden">
                  <motion.button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    whileTap={isMobile ? { scale: 0.88, transition: MOBILE_TAP_SPRING } : undefined}
                    aria-label="Decrease quantity"
                    className="w-11 h-10 inline-flex items-center justify-center text-chocolate-brown hover:bg-soft-cream transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      remove
                    </span>
                  </motion.button>
                  <motion.span
                    key={isMobile ? quantity : 'desktop-qty'}
                    initial={isMobile ? { opacity: 0.5, scale: 0.88 } : false}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.16, ease: MOBILE_EASE }}
                    className="font-body text-[15px] font-medium text-chocolate-brown tabular-nums px-4"
                  >
                    {quantity}
                  </motion.span>
                  <motion.button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    whileTap={isMobile ? { scale: 0.88, transition: MOBILE_TAP_SPRING } : undefined}
                    aria-label="Increase quantity"
                    className="w-11 h-10 inline-flex items-center justify-center text-chocolate-brown hover:bg-soft-cream transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      add
                    </span>
                  </motion.button>
                </div>
              </div>

              {/* Primary WhatsApp CTA (Screen 4) */}
              <motion.button
                type="button"
                onClick={handleEnquireClick}
                whileTap={isMobile ? { scale: 0.975, transition: MOBILE_TAP_SPRING } : undefined}
                className="editorial-press w-full min-h-[50px] mb-5 inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-deep-chocolate text-warm-ivory border border-champagne-gold/55 hover:bg-deep-cocoa hover:border-champagne-gold transition-colors shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-gold"
              >
                <WhatsAppIcon className="w-5 h-5 text-champagne-gold shrink-0" />
                <span className="font-body text-[15px] font-medium text-warm-ivory">
                  Enquire on WhatsApp
                </span>
              </motion.button>

              {/* Optional Enquiry Note */}
              <div className="mb-6">
                <label
                  htmlFor="enquiry-note"
                  className="font-body text-[13px] font-medium text-on-surface-variant block mb-1.5"
                >
                  Optional Enquiry Note
                </label>
                <textarea
                  id="enquiry-note"
                  rows={2}
                  value={enquiryNote}
                  onChange={(e) => setEnquiryNote(e.target.value)}
                  placeholder={
                    isMobile && product.category !== 'cakes'
                      ? 'Add preferred pickup date, packaging note, or custom request...'
                      : 'Add a cake message, preferred pickup date, or customisation request...'
                  }
                  className="w-full font-body text-[14px] rounded-xl bg-pure-white border border-outline-variant/85 text-chocolate-brown placeholder:text-on-surface-variant p-3.5 focus:border-hero-gold focus:outline-none"
                />
              </div>

              {/* Product Details Accordions */}
              <div className="border-t border-outline-variant/55 divide-y divide-outline-variant/55">
                {accordions.map((acc) => {
                  const isOpen = openAccordion === acc.id;
                  return (
                    <div key={acc.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenAccordion(isOpen ? null : acc.id)}
                        className="w-full min-h-[48px] py-3 flex items-center justify-between text-left text-chocolate-brown"
                      >
                        <span className="font-body text-[14px] font-semibold text-chocolate-brown">
                          {acc.title}
                        </span>
                        <span
                          className={`material-symbols-outlined text-[20px] text-hero-gold-ink transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        >
                          expand_more
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={isMobile ? { opacity: 0, height: 0 } : false}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={isMobile ? { opacity: 0, height: 0 } : undefined}
                            transition={{ duration: 0.24, ease: MOBILE_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="pb-3.5">
                              <p className="font-body text-[14px] leading-relaxed text-warm-charcoal/85">
                                {acc.content}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED PRODUCTS — YOU MAY ALSO LOVE */}
      <section aria-labelledby="related-heading" className="bg-soft-cream/45 border-t border-outline-variant/40">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-gutter-2xl py-10 lg:py-16">
          <header className="flex items-end justify-between gap-4 mb-6 lg:mb-8">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <span className="font-body text-[11px] font-medium uppercase tracking-[0.22em] text-warm-taupe">
                  More Patisserie
                </span>
                <span className="block w-8 h-px bg-hero-gold/75" aria-hidden="true" />
              </div>
              <h2
                id="related-heading"
                className="font-display text-[26px] sm:text-[34px] font-medium text-chocolate-brown"
              >
                You May Also Love
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('products', { category: 'all' })}
              className="min-h-[40px] sm:min-h-0 font-body text-[13px] sm:text-[14px] font-medium text-chocolate-brown hover:text-hero-gold-ink inline-flex items-center gap-1 shrink-0 border-b border-hero-gold/60 pb-0.5"
            >
              <span>View All</span>
              <span aria-hidden="true">→</span>
            </button>
          </header>

          {/* Desktop & Tablet Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 items-stretch">
            {relatedProducts.map((rel) => (
              <ProductCard
                key={rel.id}
                product={rel}
                onSelectProduct={(id) => onNavigate('product-detail', { productId: id })}
                onEnquireProduct={(prod) =>
                  onEnquire({
                    product: prod,
                    variantLabel: prod.variants[0]?.label || '',
                    priceLabel: prod.variants[0]?.priceLabel || prod.priceDisplay,
                    quantity: 1,
                    note: '',
                  })
                }
              />
            ))}
          </div>

          {/* Mobile Horizontal Carousel */}
          <div className="md:hidden overflow-x-auto no-scrollbar -mx-4 px-4">
            <div className="inline-flex gap-3 items-stretch">
              {relatedProducts.map((rel, idx) => (
                <motion.div
                  key={rel.id}
                  initial={isMobile ? { opacity: 0, y: 12 } : false}
                  whileInView={isMobile ? { opacity: 1, y: 0 } : undefined}
                  viewport={MOBILE_VIEWPORT}
                  transition={{
                    duration: 0.4,
                    delay: isMobile ? idx * 0.05 : 0,
                    ease: MOBILE_EASE,
                  }}
                  className="w-[186px] shrink-0 flex"
                >
                  <ProductCard
                    product={rel}
                    compactOnMobile
                    onSelectProduct={(id) => onNavigate('product-detail', { productId: id })}
                    onEnquireProduct={(prod) =>
                      onEnquire({
                        product: prod,
                        variantLabel: prod.variants[0]?.label || '',
                        priceLabel: prod.variants[0]?.priceLabel || prod.priceDisplay,
                        quantity: 1,
                        note: '',
                      })
                    }
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOM CAKE BANNER (Screen 8 cohesive section) */}
      <section aria-labelledby="whatsapp-custom-heading" className="bg-warm-ivory py-10 sm:py-14">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-gutter-2xl">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#F4ECE1] via-[#EFE4D5] to-[#E6D6C2] border border-hero-gold/40 px-5 py-8 sm:px-10 sm:py-12 shadow-sm">
            <div className="relative z-10 flex flex-col items-center text-center max-w-md mx-auto">
              <CustomCakeLineIcon className="w-10 h-10 text-chocolate-brown/85 mb-2.5" />
              <h2
                id="whatsapp-custom-heading"
                className="font-display text-[26px] sm:text-[34px] leading-tight font-medium text-chocolate-brown mb-2"
              >
                Need a Custom Cake?
              </h2>
              <p className="font-body text-[14px] sm:text-[15.5px] text-chocolate-brown/80 mb-5">
                Tell us your idea and we&apos;ll bake it for you!
              </p>
              <motion.button
                type="button"
                onClick={handleEnquireClick}
                whileTap={isMobile ? { scale: 0.975, transition: MOBILE_TAP_SPRING } : undefined}
                className="editorial-press min-h-[46px] px-7 py-2.5 rounded-full bg-deep-chocolate text-warm-ivory border border-champagne-gold/55 hover:bg-deep-cocoa hover:border-champagne-gold inline-flex items-center justify-center gap-2.5 shadow-sm font-body text-[14px] font-medium"
              >
                <span>Enquire on WhatsApp</span>
                <span aria-hidden="true" className="text-champagne-gold">
                  →
                </span>
              </motion.button>
            </div>
            <div
              className="pointer-events-none hidden sm:block absolute -bottom-5 -right-5 w-44 h-44 rounded-full overflow-hidden opacity-90 shadow-xl border-4 border-pure-white/60"
              aria-hidden="true"
            >
              <ResilientImage
                src={IMAGES.prodRedVelvet}
                alt="Custom celebration cake decoration preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
