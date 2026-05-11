import { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import HeroSection from './sections/HeroSection';
import LicensedIPBar from './sections/LicensedIPBar';
import ProductSeries from './sections/ProductSeries';
import CraftSection from './sections/CraftSection';
import IPCollaborationSection from './sections/IPCollaborationSection';

interface CartItem {
  id: number;
  name: string;
  price: string;
  image: string;
  qty: number;
}

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  const handleAddToCart = useCallback(
    (product: { id: number; name: string; price: string; image: string }) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [...prev, { ...product, qty: 1 }];
      });
      setCartOpen(true);
    },
    []
  );

  const handleUpdateQty = useCallback((id: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  }, []);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    let lenis: any = null;

    const initLenis = async () => {
      try {
        const Lenis = (await import('@studio-freight/lenis')).default;
        lenis = new Lenis({
          lerp: 0.1,
          smoothWheel: true,
        });

        const raf = (time: number) => {
          lenis.raf(time);
          requestAnimationFrame(raf);
        };
        requestAnimationFrame(raf);
      } catch (e) {
        console.warn('Lenis initialization failed:', e);
      }
    };

    initLenis();

    return () => {
      if (lenis) {
        lenis.destroy();
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen" style={{ backgroundColor: '#12141C' }}>
      {/* Header */}
      <Header onCartClick={() => setCartOpen(true)} cartCount={cartCount} />

      {/* Main Content */}
      <main>
        {/* 1. Hero - Product Collection Fullscreen */}
        <HeroSection />

        {/* 2. Licensed IP Brand Bar */}
        <LicensedIPBar />

        {/* 3. Product Series Grid - All Collections */}
        <ProductSeries onAddToCart={handleAddToCart} />

        {/* 4. Craft Process */}
        <CraftSection />

        {/* 5. IP Collaboration Star Rig */}
        <IPCollaborationSection onAddToCart={handleAddToCart} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
      />
    </div>
  );
}
