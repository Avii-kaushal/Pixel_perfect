import { useState } from 'react';
import { CartDrawer } from '../components/common/CartDrawer';
import { MobileMenuDrawer } from '../components/common/MobileMenuDrawer';
import { AnnouncementBar } from '../components/layout/AnnouncementBar';
import { Footer } from '../components/layout/Footer';
import { FaqSection } from '../features/faq/FaqSection';
import { HeroSection } from '../features/hero/HeroSection';
import { MenuSection } from '../features/menu/MenuSection';
import { NewsletterSection } from '../features/newsletter/NewsletterSection';
import { SpaceBannerSection } from '../features/space/SpaceBannerSection';
import { useCart } from '../hooks/useCart';

/**
 * Main Hearth Coffee landing page assembling all Figma sections and interactive drawers.
 */
export function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {
    items,
    isOpen: cartOpen,
    openCart,
    closeCart,
    addItem,
    updateQuantity,
    clearCart,
    totalCount,
    subtotal,
  } = useCart();

  const handleSelectProduct = (product) => {
    addItem(product);
    openCart();
  };

  return (
    <div className="min-h-screen w-full bg-[#fffbf6] flex flex-col items-start">
      <AnnouncementBar />

      <main className="w-full flex flex-col items-start">
        <HeroSection
          cartCount={totalCount}
          onOpenCart={openCart}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onAddSpecial={handleSelectProduct}
        />

        <MenuSection onSelectItem={handleSelectProduct} />

        <SpaceBannerSection />

        <FaqSection />

        <NewsletterSection />
      </main>

      <Footer />

      <MobileMenuDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenCart={openCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={closeCart}
        items={items}
        subtotal={subtotal}
        onAddItem={addItem}
        onUpdateQuantity={updateQuantity}
        onClearCart={clearCart}
      />
    </div>
  );
}
