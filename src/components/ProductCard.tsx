import { motion } from 'motion/react';
import { BakeryProduct } from '../data/bakeryData';
import { useIsMobile } from '../hooks/useIsMobile';
import { MOBILE_TAP_SPRING } from '../motion/mobileMotion';
import { ResilientImage } from './ResilientImage';
import { WhatsAppIcon } from './BrandIcons';

interface ProductCardProps {
  product: BakeryProduct;
  onSelectProduct: (productId: string) => void;
  onEnquireProduct: (product: BakeryProduct) => void;
  compactOnMobile?: boolean;
}

export function ProductCard({
  product,
  onSelectProduct,
  onEnquireProduct,
  compactOnMobile = false,
}: ProductCardProps) {
  const isPreOrder = product.availability === 'preorder';
  const isMobile = useIsMobile();

  return (
    <motion.article
      onClick={() => onSelectProduct(product.id)}
      whileTap={isMobile ? { scale: 0.98, transition: MOBILE_TAP_SPRING } : undefined}
      className="h-full min-w-0 w-full cursor-pointer luxury-card-shadow group flex flex-col bg-pure-white border border-outline-variant/65 rounded-2xl p-2.5 sm:p-3.5 shadow-[0_8px_24px_-12px_rgba(43,26,20,0.1)] hover:border-hero-gold"
    >
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onSelectProduct(product.id);
        }}
        className="block relative overflow-hidden aspect-[4/3.55] rounded-xl bg-soft-cream text-left w-full mb-3 sm:mb-3.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-gold"
      >
        <ResilientImage
          src={product.image}
          alt={product.imageAlt}
          className="w-full h-full object-cover transition-transform duration-700 ease-out md:group-hover:scale-105"
        />
      </button>

      <div className="flex-1 min-w-0 flex flex-col justify-between px-0.5 sm:px-1">
        <div>
          <p className="font-body text-[9.5px] min-[390px]:text-[10px] sm:text-[11px] uppercase tracking-[0.06em] min-[390px]:tracking-[0.09em] sm:tracking-[0.14em] text-warm-taupe mb-1 truncate">
            {product.categoryLabel}
          </p>

          <h3
            className={`font-display font-semibold text-chocolate-brown leading-[1.15] mb-1.5 break-words ${
              compactOnMobile ? 'text-[17px] sm:text-[21px]' : 'text-[19px] sm:text-[22px]'
            }`}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectProduct(product.id);
              }}
              className="w-full text-left hover:text-hero-gold-ink transition-colors duration-200"
            >
              {product.name}
            </button>
          </h3>

          <p
            className={`font-body text-warm-charcoal/75 line-clamp-2 leading-relaxed mb-3 ${
              compactOnMobile ? 'hidden sm:block text-[13px]' : 'hidden sm:block text-[13.5px]'
            }`}
          >
            {product.shortDescription}
          </p>
        </div>

        <div className="flex items-end justify-between gap-2 pt-2.5 mt-auto border-t border-outline-variant/45">
          <div className="min-w-0">
            <p
              className={`font-body text-[10.5px] sm:text-[11.5px] font-medium mb-0.5 ${
                isPreOrder ? 'text-hero-gold-ink' : 'text-on-surface-variant'
              }`}
            >
              {compactOnMobile ? product.mobileAvailabilityLabel : product.availabilityLabel}
            </p>
            <p
              className={`font-body font-semibold text-chocolate-brown tabular-nums leading-tight ${
                compactOnMobile ? 'text-[14.5px] sm:text-[16.5px]' : 'text-[15.5px] sm:text-[17px]'
              }`}
            >
              {product.priceDisplay}
            </p>
          </div>

          <motion.button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onEnquireProduct(product);
            }}
            whileTap={isMobile ? { scale: 0.92, transition: MOBILE_TAP_SPRING } : undefined}
            aria-label={`Enquire about ${product.name} on WhatsApp`}
            className="w-10 h-10 rounded-full bg-deep-chocolate hover:bg-deep-cocoa text-warm-ivory border border-hero-gold/45 hover:border-hero-gold inline-flex items-center justify-center shadow-xs transition-colors duration-200 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hero-gold"
          >
            <WhatsAppIcon className="w-[18px] h-[18px] text-champagne-gold" />
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
