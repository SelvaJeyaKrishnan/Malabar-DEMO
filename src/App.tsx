import { useState, useEffect, useCallback } from 'react';
import { motion, MotionConfig } from 'motion/react';
import { BakeryProduct, CategoryId, PRODUCTS } from './data/bakeryData';
import { useIsMobile } from './hooks/useIsMobile';
import { MOBILE_EASE } from './motion/mobileMotion';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { EnquiryContext, WhatsAppModal } from './components/WhatsAppModal';
import { HomePage } from './pages/HomePage';
import { ProductListingPage } from './pages/ProductListingPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SearchPage } from './pages/SearchPage';
import { PageRoute } from './types/navigation';

interface HistoryEntry {
  route: PageRoute;
  sectionId?: string;
  category?: CategoryId | 'all';
  productId?: string;
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[0].id);
  const [historyStack, setHistoryStack] = useState<HistoryEntry[]>([]);

  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryContext, setEnquiryContext] = useState<EnquiryContext | null>(null);
  const isMobile = useIsMobile();

  const scrollToTopOrSection = useCallback((sectionId?: string) => {
    if (!sectionId || sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, []);

  const handleNavigate = useCallback(
    (
      nextRoute: PageRoute,
      options?: { sectionId?: string; category?: CategoryId | 'all'; productId?: string }
    ) => {
      setHistoryStack((prev) => {
        const snapshot: HistoryEntry = {
          route,
          sectionId: activeSection,
          category: selectedCategory,
          productId: selectedProductId,
        };
        if (nextRoute === 'home' && (!options?.sectionId || options.sectionId === 'home')) {
          return [];
        }
        return [...prev.slice(-10), snapshot];
      });

      if (options?.category) {
        setSelectedCategory(options.category);
      } else if (nextRoute === 'products' && !options?.category) {
        setSelectedCategory('all');
      }

      if (options?.productId) {
        setSelectedProductId(options.productId);
      }

      const nextSection = options?.sectionId || 'home';
      setActiveSection(nextSection);
      setRoute(nextRoute);

      if (nextRoute === 'home') {
        if (!options?.sectionId || nextSection === 'home') {
          window.scrollTo(0, 0);
        } else {
          setTimeout(() => scrollToTopOrSection(nextSection), 40);
        }
      } else {
        window.scrollTo(0, 0);
      }
    },
    [route, activeSection, selectedCategory, selectedProductId, scrollToTopOrSection]
  );

  const handleBack = useCallback(() => {
    if (historyStack.length > 0) {
      const previous = historyStack[historyStack.length - 1];
      setHistoryStack((prev) => prev.slice(0, -1));
      if (previous.category) setSelectedCategory(previous.category);
      if (previous.productId) setSelectedProductId(previous.productId);
      setActiveSection(previous.sectionId || 'home');
      setRoute(previous.route);
      if (previous.route === 'home' && previous.sectionId && previous.sectionId !== 'home') {
        setTimeout(() => scrollToTopOrSection(previous.sectionId), 40);
      } else {
        window.scrollTo(0, 0);
      }
      return;
    }

    if (route === 'product-detail') {
      setRoute('products');
    } else {
      setActiveSection('home');
      setRoute('home');
    }
    window.scrollTo(0, 0);
  }, [historyStack, route, scrollToTopOrSection]);

  useEffect(() => {
    if (route !== 'home') {
      window.scrollTo(0, 0);
    }
  }, [route, selectedProductId]);

  // Track active section while scrolling on Home
  useEffect(() => {
    if (route !== 'home') return;

    const sectionIds = ['home', 'our-story', 'gallery', 'contact'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = 'home';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [route]);

  const handleOpenEnquiry = useCallback((product?: BakeryProduct) => {
    if (product) {
      setEnquiryContext({
        product,
        variantLabel: product.variants[0]?.label,
        priceLabel: product.variants[0]?.priceLabel || product.priceDisplay,
        quantity: 1,
        note: '',
      });
    } else {
      setEnquiryContext(null);
    }
    setEnquiryOpen(true);
  }, []);

  const handleOpenDetailEnquiry = useCallback(
    (payload: {
      product: BakeryProduct;
      variantLabel: string;
      priceLabel: string;
      quantity: number;
      note: string;
    }) => {
      setEnquiryContext(payload);
      setEnquiryOpen(true);
    },
    []
  );

  const selectedProduct =
    PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0];

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-warm-ivory text-chocolate-brown">
      <Header
        currentRoute={route}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onBack={handleBack}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      <main className="flex-1">
        <motion.div
          key={
            isMobile
              ? `${route}-${route === 'product-detail' ? selectedProduct.id : 'view'}`
              : 'desktop-view'
          }
          initial={isMobile ? { opacity: 0, y: 8 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: MOBILE_EASE }}
        >
          {route === 'home' && (
            <HomePage
              onNavigate={handleNavigate}
              onEnquireProduct={handleOpenEnquiry}
            />
          )}

          {route === 'products' && (
            <ProductListingPage
              initialCategory={selectedCategory}
              onNavigate={handleNavigate}
              onEnquireProduct={handleOpenEnquiry}
            />
          )}

          {route === 'product-detail' && (
            <ProductDetailPage
              product={selectedProduct}
              onNavigate={handleNavigate}
              onBack={handleBack}
              onEnquire={handleOpenDetailEnquiry}
            />
          )}

          {route === 'search' && (
            <SearchPage
              onNavigate={handleNavigate}
              onBack={handleBack}
              onEnquireProduct={handleOpenEnquiry}
            />
          )}
        </motion.div>
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      <WhatsAppModal
        isOpen={enquiryOpen}
        context={enquiryContext}
        onClose={() => setEnquiryOpen(false)}
      />
      </div>
    </MotionConfig>
  );
}
