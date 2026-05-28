import React from 'react';
import { ShoppingBag, Star, SlidersHorizontal, Grid, List, ShieldCheck, Plus } from 'lucide-react';
import { Product, Review, Order, Currency, UserRole } from '../types';
import SidebarFilters from './SidebarFilters';

interface StorefrontViewProps {
  filteredProducts: Product[];
  reviews: Review[];
  orders: Order[];
  currency: Currency;
  viewMode: 'grid' | 'list';
  setViewMode: (mode: 'grid' | 'list') => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  onSelectProduct: (prod: Product) => void;
  onAddToCart: (prod: Product, e?: React.MouseEvent) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
  setSearch: (search: string) => void;
  
  // Sidebar Filters Props
  categoryFilter: string[];
  toggleCategoryType: (cat: string) => void;
  priceRangeFilter: string[];
  togglePriceRange: (range: string) => void;
  clearAllFilters: () => void;
}

export default function StorefrontView({
  filteredProducts,
  reviews,
  orders,
  currency,
  viewMode,
  setViewMode,
  sortBy,
  setSortBy,
  onSelectProduct,
  onAddToCart,
  role,
  setRole,
  setSearch,
  categoryFilter,
  toggleCategoryType,
  priceRangeFilter,
  togglePriceRange,
  clearAllFilters,
}: StorefrontViewProps) {
  return (
    <div className="flex flex-col lg:flex-row gap-6 items-start text-left mt-6 font-sans" id="storefront-main-split">
      
      {/* 1. SIDEBAR FILTERS CONTROL CONTAINER */}
      <aside className="w-full lg:w-64 shrink-0 bg-brand-dark-offset border border-white/10 p-5 rounded-none" id="storefront-sidebar-deck">
        <SidebarFilters 
          categoryFilter={categoryFilter}
          toggleCategoryType={toggleCategoryType}
          priceRanges={priceRangeFilter}
          togglePriceRange={togglePriceRange}
          clearAllFilters={clearAllFilters}
        />
      </aside>

      {/* 2. MAIN PRODUCTS RENDER STREAM */}
      <section className="flex-1 w-full space-y-6">
        
        {/* Upper Sorting options block from template */}
        <div 
          className="bg-[#121217] border border-white/10 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-none text-xs text-white"
          id="storefront-sort-ribbon"
        >
          {/* Active products counts */}
          <div className="flex items-center gap-3 font-mono font-bold">
            <span className="bg-brand-purple text-white px-2.5 py-0.5 rounded-none uppercase text-[9px] tracking-wider font-mono">
              Active Presets Feed
            </span>
            <span className="text-white/50">{filteredProducts.length} Items Found</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-white/40 tracking-wider uppercase text-[10px] font-mono">Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-zinc-950 border border-white/10 text-white/90 py-1 px-2.5 focus:border-brand-purple focus:ring-0 rounded-none leading-none outline-none font-bold text-[10.5px] uppercase tracking-wider"
                aria-label="Sort presets"
              >
                <option value="best-match">🔥 Best Match</option>
                <option value="price-low">📉 Price: Low to High</option>
                <option value="price-high">📈 Price: High to Low</option>
                <option value="most-sold">🌟 High Popularity</option>
                <option value="top-rated">🎖️ Top Reviewed</option>
              </select>
            </div>

            {/* Grid vs List toggles */}
            <div className="flex items-center border border-white/10 bg-zinc-950 p-0.5 rounded-none">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-none cursor-pointer transition-colors ${viewMode === 'grid' ? 'bg-brand-purple text-white' : 'text-white/40 hover:text-white'}`}
                title="Display Grid view"
              >
                <Grid className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-none cursor-pointer transition-colors ${viewMode === 'list' ? 'bg-brand-purple text-white' : 'text-white/40 hover:text-white'}`}
                title="Display List view"
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Empty state indicator */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center text-white/30 border border-dashed border-white/10 bg-[#121217] space-y-3">
            <SlidersHorizontal className="h-10 w-10 mx-auto text-brand-purple stroke-[1.5]" />
            <div>
              <p className="font-extrabold text-white text-xs uppercase tracking-wider">No presets meet filters criteria.</p>
              <p className="text-[10px] text-white/40 mt-1 max-w-sm mx-auto font-sans leading-relaxed">
                Try resetting sidebar filters, price parameters, or adjust your top search bar keywords to list more items.
              </p>
            </div>
            <button 
              onClick={clearAllFilters}
              className="px-3 py-1.5 bg-brand-purple hover:bg-brand-blue text-white text-[9.5px] font-mono uppercase font-black tracking-widest cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          /* Real catalog list stream */
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5' : 'space-y-4'}>
            {filteredProducts.map((prod) => {
              const priceConverted = Math.round(prod.priceUSD * currency.rate);
              const origPriceConverted = Math.round(prod.originalPriceUSD * currency.rate);

              // Filter product reviews for calculations
              const productReviews = reviews.filter(r => r.productId === prod.id);
              const avgRating = productReviews.length > 0
                ? parseFloat((productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length).toFixed(1))
                : prod.rating;

              return (
                <div
                  key={prod.id}
                  onClick={() => onSelectProduct(prod)}
                  className={`bg-[#121217] border border-white/10 hover:border-[#00FF66] cursor-pointer shadow-none transition-all flex h-full rounded-none ${viewMode === 'grid' ? 'flex-col justify-between' : 'flex-row items-center p-4'}`}
                  title="Click to zoom preview & see real reviews"
                >
                  {/* Upper image container */}
                  <div className={`bg-zinc-950 relative group flex items-center justify-center p-6 rounded-none shrink-0 ${viewMode === 'grid' ? 'h-48' : 'w-48 h-36 border-r border-white/10'}`}>
                    
                    {/* Widescreen item preview backing */}
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="max-h-full max-w-full object-contain drop-shadow-md group-hover:scale-104 transition-transform duration-250"
                      referrerPolicy="no-referrer"
                    />

                    {/* Verified and category tags */}
                    <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
                      <span className="bg-brand-purple text-white font-mono font-black text-[7.5px] uppercase tracking-wide px-2 py-0.5 rounded-none leading-none">
                        {prod.category}
                      </span>
                      {prod.supplierType === 'verified-supplier' && (
                        <span className="bg-brand-gold text-black font-mono font-black text-[7.5px] uppercase tracking-wide px-2 py-0.5 rounded-none leading-none">
                          VERIFIED LABS
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Desc area */}
                  <div className={`bg-black/9 p-5 text-left text-white flex flex-col justify-between rounded-none ${viewMode === 'grid' ? 'flex-1 border-t border-white/5' : 'flex-1 pl-6'}`}>
                    <div>
                      <h3 className="text-xs font-black tracking-wider text-white hover:text-brand-blue uppercase italic line-clamp-1">
                        {prod.name}
                      </h3>
                      <p className="text-[10px] text-white/40 mt-1 line-clamp-1 leading-none tracking-wide">
                        {prod.subtitle}
                      </p>

                      {/* Prices configuration */}
                      <div className="flex items-baseline mt-3 gap-2" id="price-elements">
                        <span className="text-sm font-black text-[#00FF66] font-mono leading-none">
                          {currency.symbol}{priceConverted.toLocaleString()}
                        </span>
                        <span className="text-[9px] text-white/20 line-through font-mono leading-none">
                          {currency.symbol}{origPriceConverted.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Bottom action rows inside card details */}
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10 w-full text-[10px] font-mono font-bold">
                      <button
                        onClick={(e) => onAddToCart(prod, e)}
                        className="bg-[#00FF66] hover:bg-white text-black p-2 rounded-none transition-all cursor-pointer group hover:scale-105"
                        title="Add one pack asset to checklist basket"
                      >
                        <Plus className="h-3.5 w-3.5 font-bold stroke-[3]" />
                      </button>

                      <div className="flex items-center gap-1 text-white/60 text-[9px] font-bold">
                        <Star className="h-3 w-3 fill-brand-neon text-brand-neon shrink-0" />
                        <span>{avgRating.toFixed(1)}</span>
                        <span className="text-white/20">|</span>
                        <span className="text-brand-neon uppercase font-black text-[8.5px]">
                          Sold {prod.soldCount + (orders.filter(o => o.items.some(i => i.productId === prod.id)).length)}
                        </span>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* Secure sandbox explanation footer */}
        <div className="bg-brand-dark-offset border border-white/10 rounded-none p-6 text-white/80 text-xs flex flex-col sm:flex-row gap-4 items-center shadow-none" id="storefront-bottom-badge">
          <ShieldCheck className="h-10 w-10 text-brand-gold shrink-0" />
          <div className="text-left leading-relaxed">
            <p className="font-extrabold text-sm text-white uppercase tracking-wider italic">Trade assurance dispatch mechanism</p>
            <p className="mt-0.5 text-white/50 font-sans leading-snug">
              Every purchased asset dispatches cryptographic license download keys instantly. Utilize our inline checkout popups to test regional pricing currencies (USD, NGN, GBP, JPY, EUR). Simulative invoices deliver direct to your top sandbox inbox terminal.
            </p>
          </div>
        </div>

      </section>
    </div>
  );
}
