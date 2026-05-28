import React, { useState, useEffect } from 'react';
import { INITIAL_PRODUCTS, INITIAL_REVIEWS } from './data';
import { Product, Review, Order, CartItem, Currency, CURRENCIES, UserRole } from './types';

// Core layout-wide components
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import CheckoutModal from './components/CheckoutModal';
import EmailSimulator from './components/EmailSimulator';
import CustomerReviews from './components/CustomerReviews';

// Multi-page subpage views
import HomeView from './components/HomeView';
import CinemaView from './components/CinemaView';
import StorefrontView from './components/StorefrontView';
import TheLabsView from './components/TheLabsView';
import TheVaultView from './components/TheVaultView';
import BlogView from './components/BlogView';
import AboutView from './components/AboutView';
import ContactView from './components/ContactView';

// Companion widgets
import ChatAdvisor from './components/ChatAdvisor';

import { 
  ShoppingBag, 
  Trash2, 
  Plus, 
  Minus, 
  X, 
  Lock,
  ArrowRight,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

export default function App() {
  // Navigation active tab State
  type TabType = 'home' | 'cinema' | 'store' | 'labs' | 'vault' | 'blog' | 'about' | 'contact';
  const [activeTab, setActiveTab] = useState<TabType>('store');

  // Persistence States
  const [products, setProducts] = useState<Product[]>(() => {
    const cached = localStorage.getItem('marketplace_products');
    if (cached) {
      const parsed = JSON.parse(cached);
      if (!parsed.some((p: any) => p.id === 'prod-custom-swim')) {
        return INITIAL_PRODUCTS;
      }
      return parsed;
    }
    return INITIAL_PRODUCTS;
  });
  const [reviews, setReviews] = useState<Review[]>(() => {
    const cached = localStorage.getItem('marketplace_reviews');
    return cached ? JSON.parse(cached) : INITIAL_REVIEWS;
  });
  const [orders, setOrders] = useState<Order[]>(() => {
    const cached = localStorage.getItem('marketplace_orders');
    return cached ? JSON.parse(cached) : [];
  });
  const [cart, setCart] = useState<CartItem[]>(() => {
    const cached = localStorage.getItem('marketplace_cart');
    return cached ? JSON.parse(cached) : [];
  });

  // Global Context settings
  const [role, setRole] = useState<UserRole>('customer');
  const [currency, setCurrency] = useState<Currency>(CURRENCIES[0]);
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('best-match');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Sidebar Filter indicators (maintained for Store tab)
  const [supplierFilter, setSupplierFilter] = useState<string[]>([]); 
  const [productFilter, setProductFilter] = useState<string[]>([]); 
  const [categoryFilter, setCategoryFilter] = useState<string[]>([]);
  const [conditionFilter, setConditionFilter] = useState<string[]>([]);
  const [minOrder, setMinOrder] = useState<number>(1000); 
  const [priceRangeFilter, setPriceRangeFilter] = useState<string[]>([]); 

  // UI Modal controllers
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCartDrawer, setShowCartDrawer] = useState(false);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);
  
  // Simulated email telemetry indicators
  const [unreadsCount, setUnreadsCount] = useState<number>(0);

  // Sync state to local storage to avoid data loss on redraws
  useEffect(() => {
    localStorage.setItem('marketplace_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('marketplace_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('marketplace_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('marketplace_products', JSON.stringify(products));
  }, [products]);

  // Handle unread counts on checkout placement
  useEffect(() => {
    const cachedEmailReadCount = localStorage.getItem('marketplace_emails_read_count') || '0';
    const readCountNum = parseInt(cachedEmailReadCount);
    if (orders.length > readCountNum) {
      setUnreadsCount(orders.length - readCountNum);
    } else {
      setUnreadsCount(0);
    }
  }, [orders]);

  const handleMarkAllEmailsAsRead = () => {
    localStorage.setItem('marketplace_emails_read_count', orders.length.toString());
    setUnreadsCount(0);
  };

  // Helper toggle commands for sidebar filters
  const toggleSupplierType = (type: string) => {
    setSupplierFilter(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const toggleProductType = (type: string) => {
    setProductFilter(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const toggleConditionType = (cond: string) => {
    setConditionFilter(prev => 
      prev.includes(cond) ? prev.filter(t => t !== cond) : [...prev, cond]
    );
  };

  const toggleCategoryType = (cat: string) => {
    setCategoryFilter(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const togglePriceRange = (range: string) => {
    setPriceRangeFilter(prev => 
      prev.includes(range) ? prev.filter(r => r !== range) : [...prev, range]
    );
  };

  const clearAllFilters = () => {
    setSupplierFilter([]);
    setProductFilter([]);
    setConditionFilter([]);
    setCategoryFilter([]);
    setMinOrder(1000);
    setPriceRangeFilter([]);
    setSearch('');
  };

  // Cart operations
  const handleAddToCart = (product: Product, event?: React.MouseEvent) => {
    if (event) event.stopPropagation(); // Avoid triggering details modal

    setCart(prev => {
      const exists = prev.find(item => item.product.id === product.id);
      if (exists) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1, selectedCurrency: currency }];
    });

    setShowCartDrawer(true);
  };

  // Triggers cart logic from CinemaView script buttons
  const handleAddToCartById = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      handleAddToCart(product);
    }
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart(prev => 
      prev.map(item => {
        if (item.product.id === productId) {
          const newQuantity = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  // Checkout and Simulation Order execution
  const handleCheckoutComplete = (newOrder: Order) => {
    setOrders(prev => [newOrder, ...prev]);
    setCart([]); 
    setShowCheckoutModal(false);
    setShowCartDrawer(false);
    
    setTimeout(() => {
      setShowEmailModal(true);
    }, 650);
  };

  const handleAddReview = (newReview: Review) => {
    setReviews(prev => [newReview, ...prev]);
  };

  const handleDeleteReview = (reviewId: string) => {
    setReviews(prev => prev.filter(r => r.id !== reviewId));
  };

  // STOREFILTER CORE COMPUTATION
  const filteredProducts = products.filter(prod => {
    // Top bar search match
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchesText = 
        prod.name.toLowerCase().includes(q) || 
        prod.subtitle.toLowerCase().includes(q) || 
        prod.category.toLowerCase().includes(q) || 
        prod.description.toLowerCase().includes(q);
      
      if (!matchesText) return false;
    }

    // Category filter match
    if (categoryFilter.length > 0) {
      if (!categoryFilter.includes(prod.category)) return false;
    }

    // Supplier verification match
    if (supplierFilter.length > 0) {
      if (!supplierFilter.includes(prod.supplierType)) return false;
    }

    // Product Type filter match
    if (productFilter.length > 0) {
      if (!productFilter.includes(prod.productType)) return false;
    }

    // Condition filter match
    if (conditionFilter.length > 0) {
      if (!conditionFilter.includes(prod.condition)) return false;
    }

    // Price category ranges match
    if (priceRangeFilter.length > 0) {
      const matchesAnyRange = priceRangeFilter.some(range => {
        if (range === '100' && prod.priceUSD <= 100) return true;
        if (range === '600' && prod.priceUSD > 100 && prod.priceUSD <= 600) return true;
        if (range === 'under500' && prod.priceUSD < 500) return true;
        if (range === '500to1000' && prod.priceUSD >= 500 && prod.priceUSD <= 1000) return true;
        if (range === '1000to1500' && prod.priceUSD > 1000 && prod.priceUSD <= 1500) return true;
        if (range === 'over1500' && prod.priceUSD > 1500) return true;
        return false;
      });

      if (!matchesAnyRange) return false;
    }

    // Minimum Order values constraints
    const mockMinOrders: Record<string, number> = {
      'prod-1': 1000,
      'prod-2': 500,
      'prod-3': 100,
      'prod-4': 200,
      'prod-5': 300,
      'prod-6': 150,
      'prod-7': 400,
      'prod-8': 800
    };
    const minOrderVal = mockMinOrders[prod.id] || 0;
    if (minOrderVal > minOrder) {
      return false;
    }

    return true;
  });

  // Sort catalog results on sorting mode
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') {
      return a.priceUSD - b.priceUSD;
    }
    if (sortBy === 'price-high') {
      return b.priceUSD - a.priceUSD;
    }
    if (sortBy === 'rating') {
      return b.rating - a.rating;
    }
    return b.soldCount - a.soldCount; 
  });

  // Calculate cart sums
  const activeCartTotalUSD = cart.reduce((acc, item) => acc + (item.product.priceUSD * item.quantity), 0);
  const activeCartTotalConverted = activeCartTotalUSD * currency.rate;

  return (
    <div className="min-h-screen bg-brand-dark flex flex-col font-sans text-white/90 antialiased" id="application-root">
      
      {/* 1. STICKY BRAND HEADER & TAB ROUTER */}
      <Header 
        currentRole={role}
        setCurrentRole={setRole}
        selectedCurrency={currency}
        setSelectedCurrency={setCurrency}
        searchQuery={search}
        setSearchQuery={setSearch}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        onOpenCart={() => setShowCartDrawer(true)}
        onOpenEmailInbox={() => setShowEmailModal(true)}
        unreadEmailCount={unreadsCount}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* 2. MAIN HUB SHELL CONTAINER */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        
        {/* If custom Administrator Console dashboard is active, show it */}
        {role === 'owner' ? (
          <Dashboard 
            orders={orders}
            products={products}
            reviews={reviews}
            onDeleteReview={handleDeleteReview}
            selectedCurrency={currency}
            ordersCount={orders.length}
            onClose={() => setRole('customer')}
          />
        ) : (
          /* Client pages matching our state-driven Active Tab */
          <div className="relative">
            
            {/* TABS SWITCH DELEGATION CONTROL */}
            {activeTab === 'home' && (
              <HomeView 
                onNavigate={setActiveTab} 
                products={products}
                onAddToCart={handleAddToCart}
                currency={currency}
                onAddProduct={(newProd: Product) => setProducts(prev => [newProd, ...prev])}
              />
            )}

            {activeTab === 'cinema' && (
              <CinemaView onAddCartItemById={handleAddToCartById} />
            )}

            {activeTab === 'store' && (
              <StorefrontView 
                filteredProducts={sortedProducts}
                reviews={reviews}
                orders={orders}
                currency={currency}
                viewMode={viewMode}
                setViewMode={setViewMode}
                sortBy={sortBy}
                setSortBy={setSortBy}
                onSelectProduct={setSelectedProduct}
                onAddToCart={handleAddToCart}
                role={role}
                setRole={setRole}
                setSearch={setSearch}
                categoryFilter={categoryFilter}
                toggleCategoryType={toggleCategoryType}
                priceRangeFilter={priceRangeFilter}
                togglePriceRange={togglePriceRange}
                clearAllFilters={clearAllFilters}
              />
            )}

            {activeTab === 'labs' && (
              <TheLabsView />
            )}

            {activeTab === 'vault' && (
              <TheVaultView selectedCurrency={currency} />
            )}

            {activeTab === 'blog' && (
              <BlogView />
            )}

            {activeTab === 'about' && (
              <AboutView />
            )}

            {activeTab === 'contact' && (
              <ContactView />
            )}

          </div>
        )}
      </main>

      {/* 3. CINEMATIC PLATFORM FOOTER */}
      <footer className="bg-brand-dark-offset text-white/50 text-[10px] uppercase tracking-widest py-10 border-t border-white/10 font-mono mt-16 text-left">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-black text-brand-gold text-xs tracking-[0.2em] italic uppercase">DROPZONE DIGITAL LABS</p>
            <p className="text-[8.5px] text-white/30 font-normal leading-relaxed lowercase text-left">
              © 2026 dropzone digital labs. empowering sovereign traditional storylines with high-fidelity asset presets.
            </p>
          </div>
          <div className="flex gap-4 font-black">
            <button 
              onClick={() => {
                setRole('owner');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
              className="hover:text-[#00E5FF] transition-colors cursor-pointer text-[9.5px] uppercase font-bold"
            >
              Merchant Terminal Console
            </button>
            <span className="text-white/15">|</span>
            <button 
              onClick={() => {
                setActiveTab('store');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
              className="hover:text-brand-neon transition-colors cursor-pointer text-[9.5px] uppercase font-bold"
            >
              Download Sahara packs
            </button>
          </div>
        </div>
      </footer>

      {/* 4. MODAL: Cinematic High-Resolution Product detailed review feed */}
      {selectedProduct && (
        <div 
          className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 overflow-y-auto"
          onClick={() => setSelectedProduct(null)}
          id="product-zoom-modal"
        >
          <div 
            className="bg-brand-zinc border border-white/10 text-white rounded-none shadow-2xl max-w-4xl w-full overflow-hidden animate-in fade-in zoom-in-98 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Upper preview section */}
            <div className="bg-zinc-950 p-6 md:p-8 relative flex items-center justify-center min-h-[300px] border-b border-white/10">
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 bg-zinc-900 border border-white/10 hover:border-brand-purple hover:text-brand-purple text-white p-2.5 rounded-none cursor-pointer z-10"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="max-w-xl text-center space-y-4 w-full">
                <img 
                  src={selectedProduct.highResPreviewUrl} 
                  alt={selectedProduct.name}
                  className="max-h-72 object-cover rounded-none shadow-none border border-white/10 mx-auto w-full"
                  referrerPolicy="no-referrer"
                />
                <span className="text-[8px] bg-[#00FF66] text-black font-mono font-black px-2.5 py-1 rounded-none uppercase tracking-widest inline-block animate-pulse">
                  🌟 High-Resolution Previews Active
                </span>
              </div>
            </div>

            {/* Bottom specs and ratings splits */}
            <div className="p-6 md:p-8 space-y-8 text-xs text-white/80">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
                <div className="lg:col-span-7 space-y-4">
                  <div>
                    <span className="bg-brand-purple text-white text-[8.5px] font-mono px-2 py-0.5 rounded-none uppercase font-black">
                      {selectedProduct.category}
                    </span>
                    <h2 className="text-xl font-black text-white mt-1 uppercase italic font-display">{selectedProduct.name}</h2>
                    <p className="text-[10px] text-white/40 font-mono">{selectedProduct.subtitle}</p>
                  </div>

                  <p className="text-white/60 leading-relaxed text-[11px] font-sans font-light">
                    {selectedProduct.description}
                  </p>

                  <div className="grid grid-cols-3 gap-2 bg-zinc-900 border border-white/10 p-2.5 rounded-none text-center font-mono text-[9px]">
                    <div>
                      <span className="text-white/45 block uppercase text-[8px]">Download format</span>
                      <strong className="text-[#00E5FF] uppercase font-black">ZIP CONTAINER</strong>
                    </div>
                    <div className="border-x border-white/10">
                      <span className="text-white/45 block uppercase text-[8px]">Direct file Size</span>
                      <strong className="text-brand-gold uppercase font-black">{selectedProduct.fileSize}</strong>
                    </div>
                    <div>
                      <span className="text-white/45 block uppercase text-[8px]">Sovereign License</span>
                      <strong className="text-brand-neon uppercase font-black">{selectedProduct.licenseType}</strong>
                    </div>
                  </div>
                </div>

                {/* Local Price acquisition card */}
                <div className="lg:col-span-5 bg-brand-dark-offset text-white p-6 rounded-none border border-white/10 flex flex-col justify-between shadow-none relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 opacity-5">
                    <ShoppingBag className="h-32 w-32 translate-x-8 translate-y-8 text-white" />
                  </div>

                  <div className="z-10">
                    <p className="text-[9px] uppercase font-bold text-white/40 font-mono tracking-wider">Acquisition Token Cost</p>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-2xl font-black font-mono text-[#00FF66]">
                        {currency.symbol}{Math.round(selectedProduct.priceUSD * currency.rate).toLocaleString()}
                      </span>
                      <span className="text-xs text-white/20 line-through font-mono">
                        {currency.symbol}{Math.round(selectedProduct.originalPriceUSD * currency.rate).toLocaleString()}
                      </span>
                    </div>
                    <p className="text-[9px] text-white/40 mt-3 font-mono leading-relaxed uppercase tracking-wider">
                      Authorizes instant digital direct key dispatches to your simulated delivery inbox.
                    </p>
                  </div>

                  <div className="mt-6 space-y-2 z-10">
                    <button
                      onClick={() => {
                        handleAddToCart(selectedProduct);
                        setSelectedProduct(null);
                      }}
                      className="w-full bg-[#00FF66] hover:bg-white text-black font-black text-xs py-2.5 px-4 rounded-none transition-all cursor-pointer flex items-center justify-center gap-2 uppercase tracking-wider leading-none"
                    >
                      Add one pack to basket
                    </button>
                    <button
                      onClick={() => {
                        handleAddToCart(selectedProduct);
                        setSelectedProduct(null);
                        setShowCartDrawer(true);
                      }}
                      className="w-full bg-zinc-950 hover:bg-zinc-900 text-white border border-white/10 font-black text-[9.5px] py-1.5 px-3 rounded-none transition-all cursor-pointer uppercase tracking-wider"
                    >
                      Instant secure checkout
                    </button>
                  </div>
                </div>
              </div>

              {/* Reviews feed subsection */}
              <div className="pt-6 border-t border-white/10">
                <CustomerReviews 
                  product={selectedProduct}
                  productReviews={reviews.filter(r => r.productId === selectedProduct.id)}
                  onAddReview={handleAddReview}
                  userEmail="dnfassociates@gmail.com"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. SLIDE OVER BASKET DRAWER */}
      {showCartDrawer && (
        <div 
          className="fixed inset-0 bg-black/80 z-50 flex justify-end animate-in fade-in duration-200"
          onClick={() => setShowCartDrawer(false)}
        >
          <div 
            className="bg-brand-zinc border-l border-white/10 w-full max-w-md h-full shadow-2xl flex flex-col justify-between overflow-hidden animate-in slide-in-from-right duration-250 text-white"
            onClick={(e) => e.stopPropagation()}
            id="shopping-cart-drawer"
          >
            {/* Drawer Header */}
            <div className="p-5 border-b border-white/10 flex items-center justify-between bg-zinc-950">
              <div className="text-left">
                <h3 className="font-extrabold text-xs text-white flex items-center gap-1.5 font-mono uppercase tracking-widest italic font-black">
                  <ShoppingBag className="h-5 w-5 text-brand-neon" />
                  Your Sandbox Basket
                </h3>
                <span className="text-[9px] text-white/40 font-mono mt-1 block uppercase tracking-wider">
                  Processing currency: {currency.code} ({currency.symbol})
                </span>
              </div>
              <button 
                onClick={() => setShowCartDrawer(false)}
                className="text-white/40 hover:text-brand-purple p-1.5 rounded-none border border-white/10 bg-zinc-900 cursor-pointer transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Cart item list content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="py-24 text-center text-white/40">
                  <ShoppingBag className="h-12 w-12 mx-auto text-brand-gold mb-3 stroke-[2]" />
                  <p className="font-black text-white uppercase text-xs tracking-wider italic">Shopper basket is empty.</p>
                  <p className="text-[10px] text-white/50 max-w-xs mx-auto mt-2 font-sans">Browse our creator store tab packages and click checkout icons to acquire presets.</p>
                </div>
              ) : (
                cart.map((item) => {
                  const priceConverted = Math.round(item.product.priceUSD * currency.rate);
                  return (
                    <div 
                      key={item.product.id} 
                      className="flex gap-4 p-3 rounded-none border border-white/10 hover:border-[#00FF66] bg-zinc-950 text-xs items-center transition-all"
                    >
                      <div className="w-16 h-16 bg-zinc-900 border border-white/5 rounded-none p-2.5 flex items-center justify-center shrink-0">
                        <img 
                          src={item.product.image} 
                          alt={item.product.name}
                          className="max-h-full max-w-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      {/* Detail row */}
                      <div className="flex-1 text-left min-w-0">
                        <h4 className="font-black text-white uppercase tracking-wider text-[11px] font-sans italic truncate">{item.product.name}</h4>
                        <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">{item.product.category}</p>
                        
                        <div className="text-[11px] font-mono font-bold text-brand-neon mt-1">
                          {currency.symbol}{priceConverted.toLocaleString()}
                        </div>

                        {/* Quantity Counter tools */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => handleUpdateCartQuantity(item.product.id, -1)}
                            className="p-1 bg-zinc-900 hover:bg-zinc-850 border border-white/10 cursor-pointer text-white"
                            title="Decrement quantity"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-mono font-black text-xs text-white w-4 text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleUpdateCartQuantity(item.product.id, 1)}
                            className="p-1 bg-zinc-900 hover:bg-zinc-850 border border-white/10 cursor-pointer text-white"
                            title="Increment quantity"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => handleRemoveFromCart(item.product.id)}
                        className="p-2 text-rose-500 hover:text-white hover:bg-rose-500/10 rounded-none transition-colors cursor-pointer shrink-0"
                        title="Remove item"
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Cost checkout panel footer */}
            <div className="bg-zinc-950 border-t border-white/10 p-5 space-y-4">
              <div className="space-y-1.5 font-sans text-xs">
                <div className="flex justify-between text-white/40 uppercase tracking-wider text-[9px] font-mono font-bold">
                  <span>Sandbox exchange rate:</span>
                  <span className="font-mono text-white/60">1 USD = {currency.rate} {currency.code}</span>
                </div>
                <div className="flex justify-between items-center text-white font-black uppercase text-[11px] font-mono pt-3 border-t border-white/10 tracking-widest">
                  <span>Grand Total Converted:</span>
                  <span className="text-base font-mono text-brand-neon font-black italic">
                    {currency.symbol}{activeCartTotalConverted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              {cart.length > 0 ? (
                <button
                  onClick={() => setShowCheckoutModal(true)}
                  className="w-full bg-[#00FF66] hover:bg-white text-black font-black py-3 px-4 rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer text-[10px] uppercase tracking-widest font-mono"
                >
                  <Lock className="h-4 w-4 text-black stroke-[3]" />
                  Proceed to Secure Checkout Simulator
                  <ArrowRight className="h-4 w-4 stroke-[3]" />
                </button>
              ) : (
                <button
                  disabled
                  className="w-full bg-zinc-900 border border-white/5 font-bold text-white/30 py-3 px-4 rounded-none cursor-not-allowed text-[10px] uppercase tracking-widest font-mono"
                >
                  Cannot Process Empty Basket
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 6. MODAL: Secure Stripe currency checkout simulators */}
      {showCheckoutModal && (
        <CheckoutModal 
          cartItems={cart}
          selectedCurrency={currency}
          onClose={() => setShowCheckoutModal(false)}
          onPurchaseComplete={handleCheckoutComplete}
          userEmail="dnfassociates@gmail.com"
        />
      )}

      {/* 7. MODAL: Simulated dispatch deliverable mailbox logs */}
      {showEmailModal && (
        <EmailSimulator 
          orders={orders}
          onClose={() => setShowEmailModal(false)}
          selectedCurrency={currency}
          unreadEmailCount={unreadsCount}
          onMarkAllAsRead={handleMarkAllEmailsAsRead}
        />
      )}

      {/* 8. FLOATING INTUITIVE AI SPEECH & SCREENPLAY ADVISOR */}
      <ChatAdvisor />

    </div>
  );
}
