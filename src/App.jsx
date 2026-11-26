import React, { useState, useEffect } from 'react';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PillarsBanner from './components/PillarsBanner';
import ProductCatalog from './components/ProductCatalog';
import AcousticEngineering from './components/AcousticEngineering';
import SoundTestRoom from './components/SoundTestRoom';
import ReviewsAndPress from './components/ReviewsAndPress';
import FaqSection from './components/FaqSection';
import CartDrawer from './components/CartDrawer';
import QuickViewModal from './components/QuickViewModal';
import CheckoutModal from './components/CheckoutModal';
import WishlistModal from './components/WishlistModal';
import NewsletterAndFooter from './components/NewsletterAndFooter';
import Toast from './components/Toast';
import DashboardPage from './components/DashboardPage';

import { PRODUCTS } from './data/products';

export default function App() {
  const [activePage, setActivePage] = useState(() =>
    window.location.hash === '#dashboard' ? 'dashboard' : 'store'
  );

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(window.location.hash === '#dashboard' ? 'dashboard' : 'store');
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page) => {
    setActivePage(page);
    if (page === 'dashboard') {
      window.location.hash = 'dashboard';
      window.scrollTo(0, 0);
    } else {
      history.replaceState(null, '', window.location.pathname + window.location.search);
      window.scrollTo(0, 0);
    }
  };
  const [cart, setCart] = useState([
    // Initialize with Studio 01 default finish for instant interactive preview
    {
      ...PRODUCTS[0],
      selectedFinish: PRODUCTS[0].finishes[0],
      quantity: 1
    }
  ]);
  const [wishlist, setWishlist] = useState(['mh-levitas-turntable']);
  const [currency, setCurrency] = useState('USD');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [orderSummary, setOrderSummary] = useState({ total: 0 });
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast({ message, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3500);
  };

  // Add to Cart
  const handleAddToCart = (product, finish, qty = 1) => {
    const selectedFinish = finish || product.finishes[0];
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex(
        (item) => item.id === product.id && item.selectedFinish?.id === selectedFinish.id
      );

      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += qty;
        return updated;
      } else {
        return [...prevCart, { ...product, selectedFinish, quantity: qty }];
      }
    });

    showToast(`Added ${product.name} (${selectedFinish.name}) to your Atelier Bag`);
  };

  // Update Quantity
  const handleUpdateQuantity = (productId, finishId, delta) => {
    setCart((prevCart) => {
      return prevCart
        .map((item) => {
          if (item.id === productId && item.selectedFinish?.id === finishId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  // Remove Item
  const handleRemoveItem = (productId, finishId) => {
    setCart((prev) => prev.filter((item) => !(item.id === productId && item.selectedFinish?.id === finishId)));
    showToast('Item removed from Atelier Bag');
  };

  // Wishlist toggle
  const handleToggleWishlist = (productId) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        showToast('Removed from saved instruments');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to your private Atelier wishlist');
        return [...prev, productId];
      }
    });
  };

  // Open Checkout
  const handleCheckout = (summary) => {
    setOrderSummary(summary);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const flagshipProduct = PRODUCTS[0];
  const cartTotalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (activePage === 'dashboard') {
    return <DashboardPage onBackToStore={() => navigateTo('store')} />;
  }

  return (
    <div className="min-h-screen bg-[#161513] text-[#efe9de] flex flex-col font-sans selection:bg-[#efe9de] selection:text-[#161513]">
      
      {/* Top Banner */}
      <AnnouncementBar />

      {/* Main Navbar */}
      <Navbar
        cartCount={cartTotalItems}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        currency={currency}
        setCurrency={setCurrency}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSelectCategory={(cat) => {
          setSelectedCategory(cat);
          const el = document.getElementById('catalog');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenDashboard={() => navigateTo('dashboard')}
      />

      <main className="flex-1">
        {/* Editorial Hero Section */}
        <HeroSection
          product={flagshipProduct}
          onAddToCart={handleAddToCart}
          currency={currency}
          onOpenQuickView={(p) => setQuickViewProduct(p)}
        />

        {/* 4 Craft Pillars Strip */}
        <PillarsBanner />

        {/* Complete Product Catalog */}
        <ProductCatalog
          products={PRODUCTS}
          onAddToCart={handleAddToCart}
          onOpenQuickView={(p) => setQuickViewProduct(p)}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          currency={currency}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
        />

        {/* Deep Dive: Acoustic Engineering & Anatomy */}
        <AcousticEngineering />

        {/* Interactive Virtual Listening Room */}
        <SoundTestRoom
          onAddToCart={handleAddToCart}
          product={flagshipProduct}
        />

        {/* Accolades & Verified Reviews */}
        <ReviewsAndPress />

        {/* Frequently Asked Questions */}
        <FaqSection />
      </main>

      {/* Newsletter & Global Footer */}
      <NewsletterAndFooter onShowToast={showToast} />

      {/* Modals & Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        currency={currency}
        onCheckout={handleCheckout}
      />

      <QuickViewModal
        product={quickViewProduct}
        isOpen={Boolean(quickViewProduct)}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        currency={currency}
      />

      <WishlistModal
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistIds={wishlist}
        products={PRODUCTS}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        currency={currency}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        orderSummary={orderSummary}
        currency={currency}
        onClearCart={handleClearCart}
      />

      {/* Feedback Toast */}
      <Toast toast={toast} onClose={() => setToast(null)} />

    </div>
  );
}
