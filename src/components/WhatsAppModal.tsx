import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BAKERY_CONTACT, BakeryProduct } from '../data/bakeryData';
import { useIsMobile } from '../hooks/useIsMobile';
import {
  MOBILE_BACKDROP_TRANSITION,
  MOBILE_SHEET_TRANSITION,
  MOBILE_TAP_SPRING,
} from '../motion/mobileMotion';
import { WhatsAppIcon } from './BrandIcons';

export interface EnquiryContext {
  product?: BakeryProduct;
  variantLabel?: string;
  priceLabel?: string;
  quantity?: number;
  note?: string;
}

interface WhatsAppModalProps {
  isOpen: boolean;
  context: EnquiryContext | null;
  onClose: () => void;
}

export function WhatsAppModal({ isOpen, context, onClose }: WhatsAppModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isOpen) {
      setNote(context?.note || '');
      setCopied(false);
    }
  }, [isOpen, context]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const productLine = context?.product
    ? `Item: ${context.product.name}${context.variantLabel ? ` (${context.variantLabel})` : ''} × ${
        context.quantity || 1
      }${context.priceLabel ? ` — ${context.priceLabel}` : ''}`
    : 'General Patisserie & Custom Cake Enquiry';

  const messageParts = [
    'Hello Malabar Bakery,',
    '',
    `I would like to enquire about: ${productLine}`,
    pickupDate.trim() ? `Preferred Date: ${pickupDate.trim()}` : '',
    customerName.trim() ? `Name: ${customerName.trim()}` : '',
    note.trim() ? `Notes: ${note.trim()}` : '',
    '',
    'Please share availability and confirmation.',
  ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

  const composedMessage = messageParts.join('\n');
  const whatsappUrl = `https://wa.me/${BAKERY_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    composedMessage
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(composedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-gutter-lg"
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-modal-title"
        >
          <motion.div
            onClick={onClose}
            initial={isMobile ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            exit={isMobile ? { opacity: 0 } : undefined}
            transition={MOBILE_BACKDROP_TRANSITION}
            className="absolute inset-0 bg-deep-chocolate/60 backdrop-blur-[2px]"
          />

          <motion.div
            initial={isMobile ? { y: '100%', opacity: 0.92 } : false}
            animate={{ y: 0, opacity: 1 }}
            exit={isMobile ? { y: '100%', opacity: 0.92 } : undefined}
            transition={MOBILE_SHEET_TRANSITION}
            className="relative z-10 w-full sm:max-w-lg bg-warm-ivory border border-hero-gold/55 rounded-t-3xl sm:rounded-2xl px-4 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:p-gutter-xl shadow-2xl max-h-[92dvh] overflow-y-auto will-change-transform"
          >
        <div className="flex items-start justify-between gap-gutter-md pb-2.5 sm:pb-gutter-md border-b border-outline-variant/60 mb-3 sm:mb-gutter-lg">
          <div>
            <div className="flex items-center gap-gutter-sm mb-1">
              <span className="block w-6 h-px bg-hero-gold" aria-hidden="true" />
              <span className="font-label text-[10.5px] uppercase tracking-[0.2em] text-warm-taupe">
                DIRECT BAKERY CONCIERGE
              </span>
            </div>
            <h2
              id="whatsapp-modal-title"
              className="font-display text-[24px] sm:text-headline-lg text-chocolate-brown leading-tight"
            >
              WhatsApp Enquiry
            </h2>
          </div>

          <motion.button
            type="button"
            onClick={onClose}
            whileTap={isMobile ? { scale: 0.92, transition: MOBILE_TAP_SPRING } : undefined}
            aria-label="Close enquiry dialog"
            className="w-10 h-10 inline-flex items-center justify-center rounded-full text-chocolate-brown hover:bg-soft-cream transition-colors shrink-0"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              close
            </span>
          </motion.button>
        </div>

        {context?.product && (
          <div className="flex items-center justify-between gap-3 bg-pure-white border border-outline-variant/75 rounded-xl px-3.5 py-2 sm:p-gutter-md mb-2.5 sm:mb-gutter-lg shadow-xs">
            <div>
              <p className="font-title text-[17px] sm:text-body-lg font-semibold text-chocolate-brown leading-snug">
                {context.product.name}
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                {context.variantLabel || context.product.categoryLabel} · Qty{' '}
                <span className="tabular-nums">{context.quantity || 1}</span>
              </p>
            </div>
            <span className="font-body text-body-md font-semibold text-chocolate-brown tabular-nums shrink-0">
              {context.priceLabel || context.product.priceDisplay}
            </span>
          </div>
        )}

        <div className="flex flex-col gap-2.5 sm:gap-gutter-md mb-3 sm:mb-gutter-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-gutter-md">
            <div>
              <label
                htmlFor="enquiry-customer-name"
                className="font-label text-[10.5px] uppercase tracking-[0.16em] text-warm-taupe block mb-1"
              >
                Your Name
              </label>
              <input
                id="enquiry-customer-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Optional"
                className="w-full min-h-[42px] sm:min-h-0 font-body text-body-md rounded-xl bg-pure-white border border-outline-variant/85 text-chocolate-brown placeholder:text-on-surface-variant px-3.5 py-2 focus:border-hero-gold focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="enquiry-pickup-date"
                className="font-label text-[10.5px] uppercase tracking-[0.16em] text-warm-taupe block mb-1"
              >
                Preferred Date
              </label>
              <input
                id="enquiry-pickup-date"
                type="text"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                placeholder="e.g. Tomorrow 5 PM"
                className="w-full min-h-[42px] sm:min-h-0 font-body text-body-md rounded-xl bg-pure-white border border-outline-variant/85 text-chocolate-brown placeholder:text-on-surface-variant px-3.5 py-2 focus:border-hero-gold focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="enquiry-modal-note"
              className="font-label text-[10.5px] uppercase tracking-[0.16em] text-warm-taupe block mb-1"
            >
              {isMobile && context?.product && context.product.category !== 'cakes'
                ? 'Customisation or Order Note'
                : 'Customisation or Cake Message'}
            </label>
            <textarea
              id="enquiry-modal-note"
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={
                isMobile && context?.product && context.product.category !== 'cakes'
                  ? 'Preferred pickup time, packaging note, or dietary requests...'
                  : 'Flavour preferences, inscription text, or dietary notes...'
              }
              className="w-full font-body text-body-md rounded-xl bg-pure-white border border-outline-variant/85 text-chocolate-brown placeholder:text-on-surface-variant px-3.5 py-2 sm:py-2.5 focus:border-hero-gold focus:outline-none"
            />
          </div>

          <div className="bg-soft-cream/75 border border-outline-variant/65 rounded-xl px-3.5 py-2 sm:p-gutter-md">
            <p className="font-label text-[10.5px] uppercase tracking-[0.16em] text-warm-taupe mb-1">
              Message Preview
            </p>
            <pre className="font-body text-body-sm text-warm-charcoal whitespace-pre-wrap leading-snug sm:leading-relaxed max-h-[120px] sm:max-h-none overflow-y-auto">
              {composedMessage}
            </pre>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-gutter-sm">
          <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={isMobile ? { scale: 0.975, transition: MOBILE_TAP_SPRING } : undefined}
            className="editorial-press flex-1 min-h-[46px] inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-deep-chocolate text-warm-ivory border border-champagne-gold/55 hover:bg-deep-cocoa hover:border-champagne-gold transition-colors shadow-sm"
          >
            <WhatsAppIcon className="w-[18px] h-[18px] text-champagne-gold shrink-0" />
            <span className="font-body text-[14px] font-medium text-warm-ivory">
              Open WhatsApp
            </span>
          </motion.a>

          <motion.button
            type="button"
            onClick={handleCopy}
            whileTap={isMobile ? { scale: 0.975, transition: MOBILE_TAP_SPRING } : undefined}
            className="editorial-press min-h-[46px] inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-full bg-pure-white text-chocolate-brown border border-hero-gold/65 hover:border-hero-gold hover:bg-soft-cream transition-colors"
          >
            <span className="material-symbols-outlined text-body-lg text-hero-gold-ink" aria-hidden="true">
              {copied ? 'check' : 'content_copy'}
            </span>
            <span className="font-body text-[14px] font-medium text-chocolate-brown">
              {copied ? 'Copied' : 'Copy Message'}
            </span>
          </motion.button>
        </div>

        <p className="font-body text-[11.5px] leading-snug sm:text-body-sm text-on-surface-variant mt-2.5 sm:mt-gutter-md text-center tabular-nums">
          Store Desk: {BAKERY_CONTACT.phone} · {BAKERY_CONTACT.hours}
        </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
