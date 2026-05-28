import React, { useState } from 'react';
import { Search, MapPin, ShoppingBag, Bell, Mail, ChevronDown, User, ShieldCheck, RefreshCw, Globe, CheckCircle, Flame, Video, Cpu, Lock, BookOpen, Info, Send, AppWindow } from 'lucide-react';
import { Currency, CURRENCIES, UserRole } from '../types';

interface HeaderProps {
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  selectedCurrency: Currency;
  setSelectedCurrency: (currency: Currency) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenEmailInbox: () => void;
  unreadEmailCount: number;
  activeTab: 'home' | 'cinema' | 'store' | 'labs' | 'vault' | 'blog' | 'about' | 'contact';
  setActiveTab: (tab: 'home' | 'cinema' | 'store' | 'labs' | 'vault' | 'blog' | 'about' | 'contact') => void;
}

export default function Header({
  currentRole,
  setCurrentRole,
  selectedCurrency,
  setSelectedCurrency,
  searchQuery,
  setSearchQuery,
  cartCount,
  onOpenCart,
  onOpenEmailInbox,
  unreadEmailCount,
  activeTab,
  setActiveTab
}: HeaderProps) {
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [selectedLocation, setSelectedLocation] = useState('Lagos');
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);

  const locations = ['Lagos', 'Nairobi', 'London', 'Tokyo', 'New York'];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    setActiveTab('store'); // Redirect to digital assets marketplace on search
  };

  interface NavTabItem {
    id: 'home' | 'cinema' | 'store' | 'labs' | 'vault' | 'blog' | 'about' | 'contact';
    label: string;
    icon: React.ComponentType<any>;
    badge?: string;
  }

  const navTabs: NavTabItem[] = [
    { id: 'store', label: 'Creator Store', icon: ShoppingBag, badge: 'HOT' },
    { id: 'home', label: 'Brand Story & Trails', icon: Flame },
    { id: 'contact', label: 'Custom Inquiries', icon: Send }
  ];

  return (
    <header className="bg-brand-dark-offset text-white border-b border-white/10 sticky top-0 z-40 w-full font-sans" id="app-header">
      {/* Top administrative / simulation ribbon */}
      <div className="bg-brand-dark text-white/95 py-2 px-4 text-xs font-mono flex items-center justify-between overflow-x-auto gap-4 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-brand-neon animate-pulse"></span>
          <span className="text-[10px] tracking-wider uppercase font-extrabold text-white/80">
            DropZoneDigital Labs — AI CINEMATIC HUB
          </span>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-white/40 uppercase font-black text-[9px] tracking-widest hidden sm:inline">Labs Role:</span>
            <button
              onClick={() => setCurrentRole(currentRole === 'customer' ? 'owner' : 'customer')}
              className="px-2.5 py-1 bg-brand-purple/20 hover:bg-brand-purple border border-brand-purple/40 text-[9px] font-mono font-black uppercase tracking-widest text-[#00E5FF] transition-all cursor-pointer flex items-center gap-1.5"
            >
              <RefreshCw className="h-3 w-3 text-brand-neon" />
              Toggle {currentRole === 'customer' ? 'Owner Dashboard' : 'Storefront Mode'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Logo Brand Title */}
          <div className="flex items-center justify-between" id="header-logo-section">
            <div className="leading-none select-none cursor-pointer" onClick={() => { setSearchQuery(''); setActiveTab('home'); }}>
              <span className="text-2xl font-black tracking-tighter uppercase italic text-white flex items-center gap-1">
                <span className="text-brand-blue">👁️ DROP</span>
                <span className="text-brand-gold font-extrabold">ZONE</span>
                <span className="text-brand-neon font-light">DIGITAL</span>
              </span>
              <span className="text-[8px] tracking-[0.38em] text-brand-purple uppercase font-bold block mt-0.5">
                Cinematic AI Storytelling Labs
              </span>
            </div>
            
            {/* Mobile Actions Overlay */}
            <div className="flex items-center gap-2.5 md:hidden">
              <button 
                onClick={onOpenCart}
                className="relative p-2 text-white/80 hover:text-brand-neon bg-zinc-900 border border-white/10"
              >
                <ShoppingBag className="h-4 w-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-brand-neon text-black font-black text-[9px] min-w-4 h-4 rounded-full flex items-center justify-center px-1">
                    {cartCount}
                  </span>
                )}
              </button>
              <button 
                onClick={onOpenEmailInbox}
                className="relative p-2 text-white/80 hover:text-brand-neon bg-zinc-900 border border-white/10"
                title="Email dispatch logs"
              >
                <Mail className="h-4 w-4" />
                {unreadEmailCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white min-w-4 h-4 px-1 text-[8px] rounded-full flex items-center justify-center font-bold">
                    {unreadEmailCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Core Unified Search bar */}
          <form 
            onSubmit={handleSearchSubmit} 
            className="flex-1 max-w-lg md:px-4"
            id="header-search-form"
          >
            <div className="flex items-center bg-zinc-900 border border-white/10 p-1 focus-within:border-brand-purple transition-all">
              <div className="flex-1 flex items-center bg-transparent px-2.5 py-1 text-xs gap-1.5">
                <Search className="h-3.5 w-3.5 text-white/30 shrink-0" />
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Ask and search presets, LUTs, folktale prompts, sound files..."
                  className="w-full text-white bg-transparent border-none outline-none placeholder-white/30 text-[11px] focus:ring-0"
                />
              </div>

              {/* Geographic hub location */}
              <div className="relative shrink-0 hidden lg:block">
                <button
                  type="button"
                  onClick={() => setShowLocationDropdown(!showLocationDropdown)}
                  className="bg-transparent hover:bg-white/5 text-white/60 font-bold uppercase tracking-widest text-[9px] py-1 px-2 border-l border-white/10 flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <MapPin className="h-3 w-3 text-brand-blue" />
                  <span className="truncate max-w-[60px]">{selectedLocation}</span>
                  <ChevronDown className="h-3 w-3 text-white/20" />
                </button>

                {showLocationDropdown && (
                  <div className="absolute right-0 top-full mt-1.5 bg-zinc-950 border border-white/10 py-1 w-28 z-50">
                    {locations.map((loc) => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => {
                          setSelectedLocation(loc);
                          setShowLocationDropdown(false);
                        }}
                        className={`w-full text-left px-3 py-1 text-[9px] text-white/80 hover:bg-brand-purple hover:text-white font-black uppercase tracking-wider transition-colors cursor-pointer ${selectedLocation === loc ? 'bg-white/15 text-brand-neon' : ''}`}
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="bg-brand-purple hover:bg-brand-blue text-white font-black p-1.5 mx-1 transition-colors"
                aria-label="Submit search"
              >
                <Search className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>

          {/* Action Row containing currency controllers */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4 shrink-0" id="header-right-actions">
            
            {/* Currency Simulator Toggle */}
            <div className="relative">
              <button
                onClick={() => setShowCurrencyDropdown(!showCurrencyDropdown)}
                className="text-white hover:text-brand-neon font-mono font-bold uppercase tracking-wider text-[10px] flex items-center gap-1.5 bg-zinc-900 border border-white/10 py-1.5 px-2.5 transition-all cursor-pointer"
                id="currency-selector"
              >
                <Globe className="h-3.5 w-3.5 text-brand-blue shrink-0" />
                <span>{selectedCurrency.code} ({selectedCurrency.symbol})</span>
                <ChevronDown className="h-3 w-3 text-white/40 shrink-0" />
              </button>

              {showCurrencyDropdown && (
                <div className="absolute right-0 top-full mt-1 bg-zinc-950 border border-white/10 py-1 w-32 z-50">
                  {CURRENCIES.map((curr) => (
                    <button
                      key={curr.code}
                      onClick={() => {
                        setSelectedCurrency(curr);
                        setShowCurrencyDropdown(false);
                      }}
                      className="w-full text-left px-3 py-1 hover:bg-brand-purple text-[9px] font-mono font-black uppercase tracking-wider text-white/80 flex justify-between items-center transition-colors cursor-pointer"
                    >
                      <span>{curr.code} ({curr.symbol})</span>
                      {selectedCurrency.code === curr.code && (
                        <CheckCircle className="h-3 w-3 text-brand-neon" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Shopping Cart Drawer Trigger */}
            <button
              onClick={onOpenCart}
              className="relative p-2 bg-zinc-900 border border-white/10 hover:border-brand-neon hover:text-brand-neon text-white transition-all cursor-pointer shrink-0"
              title="Open Checkout Cart"
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-brand-neon text-black font-black text-[9px] min-w-4 h-4 px-1 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Licensing Emails sandbox notification */}
            <button
              onClick={onOpenEmailInbox}
              className="relative p-2 bg-zinc-900 border border-white/10 hover:border-brand-purple hover:text-brand-purple text-white transition-all cursor-pointer shrink-0"
              title="Simulated Asset Email Inbox Delivery"
            >
              <Mail className="h-4 w-4" />
              {unreadEmailCount > 0 ? (
                <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[9px] min-w-4 h-4 flex items-center justify-center px-1 font-bold animate-pulse">
                  {unreadEmailCount}
                </span>
              ) : (
                <span className="absolute top-1.5 right-1.5 w-1 h-1 bg-brand-neon"></span>
              )}
            </button>

            {/* Simulated Notification bell */}
            <button className="p-1.5 text-white/30 hover:text-brand-neon cursor-pointer">
              <Bell className="h-4 w-4" />
            </button>

            {/* Role indicator avatar */}
            <div 
              className="flex items-center gap-1.5 border-l border-white/10 pl-3 cursor-pointer group"
              onClick={() => setCurrentRole(currentRole === 'customer' ? 'owner' : 'customer')}
            >
              <div className="h-8 w-8 bg-brand-purple text-white border border-brand-blue/30 flex items-center justify-center font-black group-hover:bg-brand-blue group-hover:text-black transition-all text-xs font-mono">
                {currentRole === 'customer' ? 'DR' : 'AD'}
              </div>
              <div className="hidden xl:block text-left text-[9px] select-none font-mono">
                <p className="font-black uppercase tracking-wider text-white leading-none">
                  {currentRole === 'customer' ? 'creator.labs' : 'labs.owner'}
                </p>
                <span className="text-brand-neon block text-[7px] tracking-widest mt-0.5">
                  {currentRole === 'customer' ? 'CREATIVE MEMBER' : 'TERMINAL ACCESS'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Cinematic Web Navigation bar incorporating all outline aspects */}
        <div className="mt-4 border-t border-white/10 pt-3" id="subheader-bar">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            
            {/* Horizontal navigation links representing our 8 required pages */}
            <div className="flex-1 flex items-center bg-zinc-950 border border-white/10 p-1 overflow-x-auto whitespace-nowrap scrollbar-none gap-1 sm:gap-2 justify-between">
              {navTabs.map((tab) => {
                const TabIcon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id as any);
                      setSearchQuery(''); // Clear search on tab switch for natural navigation
                    }}
                    className={`px-3 py-1.5 text-[10px] sm:text-[11px] font-black uppercase tracking-widest flex items-center gap-1.5 transition-all cursor-pointer relative ${
                      isSelected 
                        ? 'bg-brand-purple text-[#00E5FF] shadow-[0_0_10px_rgba(123,31,162,0.5)] font-extrabold border-b-2 border-brand-neon' 
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <TabIcon className={`h-3 w-3 ${isSelected ? 'text-brand-neon' : 'text-white/40'}`} />
                    <span>{tab.label}</span>
                    {tab.badge && (
                      <span className="bg-brand-gold text-black text-[7px] font-bold px-1 py-0 rounded-none shrink-0 tracking-normal ml-0.5 uppercase italic">
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Quick platform status */}
            <div className="hidden lg:flex items-center gap-3 text-[9px] text-white/40 font-mono uppercase tracking-widest shrink-0">
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-3 w-3 text-brand-gold" />
                African Heritage Focus
              </span>
              <span className="bg-brand-purple/30 px-2 py-0.5 text-[#00E5FF] text-[8px] font-bold">
                PROD v2.6.5
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
