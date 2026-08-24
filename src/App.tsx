import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { NewsSection } from './components/NewsSection';
import { MatchesSection } from './components/MatchesSection';
import { SquadSection } from './components/SquadSection';
import { HistorySection } from './components/HistorySection';
import { StoreSection } from './components/StoreSection';
import { MembershipSection } from './components/MembershipSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { BookMatchModal } from './components/BookMatchModal';
import { MatchDetailModal } from './components/MatchDetailModal';
import { AthleteRegistrationModal } from './components/AthleteRegistrationModal';
import { AdminPanel } from './components/AdminPanel';
import { useClubData } from './context/ClubDataContext';
import { CartItem, Product, Match } from './types';
import { STORE_PRODUCTS } from './data/mockData';

export default function App() {
  const { matchHistory } = useClubData();
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [cart, setCart] = useState<CartItem[]>([
    { product: STORE_PRODUCTS[0], selectedSize: 'G', quantity: 1 },
  ]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isBookMatchOpen, setIsBookMatchOpen] = useState<boolean>(false);
  const [isAthleteRegOpen, setIsAthleteRegOpen] = useState<boolean>(false);
  const [highlightMatch, setHighlightMatch] = useState<Match | null>(null);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);

  // Cart total items count
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Add to cart handler
  const handleAddToCart = (product: Product, selectedSize: string) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === selectedSize
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += 1;
        return updated;
      } else {
        return [...prevCart, { product, selectedSize, quantity: 1 }];
      }
    });
  };

  // Update item quantity
  const handleUpdateQuantity = (productId: string, size: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.product.id === productId && item.selectedSize === size) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  // Remove single item
  const handleRemoveItem = (productId: string, size: string) => {
    setCart((prevCart) =>
      prevCart.filter(
        (item) => !(item.product.id === productId && item.selectedSize === size)
      )
    );
  };

  // Clear cart
  const handleClearCart = () => {
    setCart([]);
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  if (isAdminOpen) {
    return <AdminPanel onClose={() => setIsAdminOpen(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#0B192C] text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Header Bar */}
      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenBookMatch={() => setIsBookMatchOpen(true)}
        onOpenAthleteRegistration={() => setIsAthleteRegOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Main Landing Sections */}
      <main>
        <HeroSection
          onNavigate={handleNavigate}
          onOpenMatchDetails={() => setHighlightMatch(matchHistory[0] || null)}
        />

        <NewsSection />

        <MatchesSection onOpenBookMatch={() => setIsBookMatchOpen(true)} />

        <SquadSection onOpenAthleteRegistration={() => setIsAthleteRegOpen(true)} />

        <HistorySection />

        <StoreSection onAddToCart={handleAddToCart} />

        <MembershipSection />
      </main>

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenAthleteRegistration={() => setIsAthleteRegOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Slide-over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Friendly Match Booking Modal */}
      <BookMatchModal
        isOpen={isBookMatchOpen}
        onClose={() => setIsBookMatchOpen(false)}
      />

      {/* Athlete Self-Registration Modal */}
      <AthleteRegistrationModal
        isOpen={isAthleteRegOpen}
        onClose={() => setIsAthleteRegOpen(false)}
      />

      {/* Highlight Match Modal */}
      <MatchDetailModal
        match={highlightMatch}
        onClose={() => setHighlightMatch(null)}
      />
    </div>
  );
}
