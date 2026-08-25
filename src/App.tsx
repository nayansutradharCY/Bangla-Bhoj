import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStats } from './components/TrustStats';
import { SpecialHighlights } from './components/SpecialHighlights';
import { ThaliSection } from './components/ThaliSection';
import { MenuSection } from './components/MenuSection';
import { AboutSection } from './components/AboutSection';
import { SignatureShowcase } from './components/SignatureShowcase';
import { Reviews } from './components/Reviews';
import { Location } from './components/Location';
import { OpeningHours } from './components/OpeningHours';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { MenuItem, CartItem } from './types';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((ci) => ci.item.id === item.id);
      if (existingIndex > -1) {
        const newCart = [...prev];
        newCart[existingIndex].quantity += 1;
        return newCart;
      }
      return [...prev, { item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((ci) => {
          if (ci.item.id === id) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean) as CartItem[];
    });
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((ci) => ci.item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, ci) => acc + ci.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FFF7ED] text-[#1E1E1E] selection:bg-[#F59E0B] selection:text-white">
      {/* Navbar */}
      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Hero Section */}
      <Hero />

      {/* Trust Stats Strip */}
      <TrustStats />

      {/* Special Highlights (Chef's Signature) */}
      <SpecialHighlights />

      {/* Royal Thalis */}
      <ThaliSection onAddToCart={handleAddToCart} />

      {/* Interactive Menu */}
      <MenuSection onAddToCart={handleAddToCart} />

      {/* About Section */}
      <AboutSection />

      {/* Signature Dish Showcase */}
      <SignatureShowcase />

      {/* Reviews Section */}
      <Reviews />

      {/* Location Section */}
      <Location />

      {/* Opening Hours */}
      <OpeningHours />

      {/* Final CTA */}
      <FinalCTA />

      {/* Footer */}
      <Footer />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
