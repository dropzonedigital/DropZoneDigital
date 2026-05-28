import React, { useState } from 'react';
import { Play, ShoppingBag, Cpu, ArrowRight, Shield, Award, Users, Star, Clock, Sparkles, Plus, Check, Image as ImageIcon, X } from 'lucide-react';
import { Product, Currency } from '../types';

interface HomeViewProps {
  onNavigate: (tab: 'home' | 'cinema' | 'store' | 'labs' | 'vault' | 'blog' | 'about' | 'contact') => void;
  products: Product[];
  onAddToCart: (prod: Product, e?: React.MouseEvent) => void;
  currency: Currency;
  onAddProduct: (prod: Product) => void;
}

export default function HomeView({ onNavigate, products, onAddToCart, currency, onAddProduct }: HomeViewProps) {
  // Add product form overlay modal states
  const [showAddProductModal, setShowAddProductModal] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdSubtitle, setNewProdSubtitle] = useState('');
  const [newProdDescription, setNewProdDescription] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('29');
  const [newProdCategory, setNewProdCategory] = useState('LUTs & Presets');
  const [newProdFileSize, setNewProdFileSize] = useState('45 MB');
  const [newProdImageOption, setNewProdImageOption] = useState('sunset');
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [isSubmitSuccess, setIsSubmitSuccess] = useState(false);

  // Preset option images matching the Unsplash cinematic assets in our store
  const PRESET_IMAGES = {
    sunset: 'https://images.unsplash.com/photo-1509316975850-ff9c5edd0cd9?w=600&auto=format&fit=crop&q=80',
    audio: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    geometry: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    nature: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600&auto=format&fit=crop&q=80',
  };

  const handleAddNewProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim() || !newProdPrice.trim() || isNaN(Number(newProdPrice))) return;

    const imgSelected = newProdImageOption === 'custom' && customImageUrl.trim()
      ? customImageUrl
      : PRESET_IMAGES[newProdImageOption as keyof typeof PRESET_IMAGES] || PRESET_IMAGES.sunset;

    const createdProduct: Product = {
      id: `prod-custom-${Date.now()}`,
      name: newProdName,
      subtitle: newProdSubtitle || 'Dynamic customized asset preset item',
      priceUSD: Number(newProdPrice),
      originalPriceUSD: Math.round(Number(newProdPrice) * 1.5),
      rating: 5.0,
      ratingCount: 1,
      soldCount: 0,
      image: imgSelected,
      category: newProdCategory,
      description: newProdDescription || 'No description supplied.',
      supplierType: 'verified-supplier',
      productType: 'ready-to-ship',
      condition: 'new',
      licenseType: 'Extended Commercial License',
      fileSize: newProdFileSize || '25 MB',
      highResPreviewUrl: imgSelected
    };

    onAddProduct(createdProduct);
    setIsSubmitSuccess(true);
    
    // Clear state inputs
    setNewProdName('');
    setNewProdSubtitle('');
    setNewProdDescription('');
    setNewProdPrice('29');
    setNewProdFileSize('45 MB');
    setCustomImageUrl('');

    setTimeout(() => {
      setIsSubmitSuccess(false);
      setShowAddProductModal(false);
    }, 1800);
  };

  // Mock content for Trending Stories / trailers
  const trendingFilms = [
    {
      id: 'f-1',
      title: 'Anansi & The Sky Kingdom',
      genre: 'Classic Folktale / Sci-Fi Fusion',
      duration: '18 min',
      rating: '4.9',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
      description: 'A glowing cybernetic reimagination of the legendary spider trickster negotiating with global weather lattices.'
    },
    {
      id: 'f-2',
      title: 'Lagos Neon 2088',
      genre: 'Afrofuturist Cyberpunk',
      duration: '22 min',
      rating: '5.0',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=80',
      description: 'In the high-voltage channels of futuristic Lagos, a synthetic memory hacker uncovers an ancient tribal lineage.'
    },
    {
      id: 'f-3',
      title: 'Echoes of the Whispering Village',
      genre: 'Political Drama / Supernatural',
      duration: '14 min',
      rating: '4.8',
      image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
      description: 'A classic story of generational wisdom confronting a greedy corporate mining syndicate, styled inside stunning virtual environments.'
    }
  ];

  return (
    <div className="space-y-16 animate-in fade-in duration-305 text-left font-sans" id="home-view-container">
      
      {/* 1. HERO SECTION WITH CINEMATIC LIGHTS & SLATE SPOTS */}
      <div className="relative border border-white/10 overflow-hidden bg-brand-dark-offset" id="hero-cinematic-banner">
        
        {/* Subtle decorative purple & blue ambient circles */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-brand-purple/20 rounded-full blur-[120px] custom-pulse-glow" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-brand-blue/15 rounded-full blur-[120px] custom-pulse-glow" />
        
        {/* Widescreen visual backing representing cinematic mood */}
        <div className="absolute inset-0 z-0 bg-blend-multiply opacity-35 bg-cover bg-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1600&auto=format&fit=crop&q=80')` }} />
        
        <div className="relative z-10 px-6 py-20 md:py-28 max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-1.5 bg-brand-purple/30 border border-brand-purple/40 text-brand-blue font-mono font-black text-[9px] uppercase tracking-widest px-3 py-1.5">
            <Sparkles className="h-3 w-3 text-brand-neon" />
            Empowering Traditional Narrative with AI Excellence
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight uppercase italic leading-none font-display">
            Engineering the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-neon via-brand-purple to-brand-blue block sm:inline">Future of Storytelling.</span>
          </h1>
          
          <p className="text-white/70 text-sm sm:text-base max-w-2xl leading-relaxed font-sans font-light">
            DropZoneDigital Labs pioneers **AI-powered cinema**, next-generation **creator asset toolkits**, and authentic African folktale media streams. Redefine your creative workflow.
          </p>
          
          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-4">
            <button
              onClick={() => onNavigate('store')}
              className="bg-[#00FF66] hover:bg-white text-black font-black text-xs uppercase tracking-widest px-6 py-3.5 flex items-center gap-2 hover:scale-105 transition-all cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 shrink-0 text-black" />
              Explore store
            </button>

            <button
              onClick={() => setShowAddProductModal(true)}
              className="bg-[#00E5FF] hover:bg-white text-black font-black text-xs uppercase tracking-widest px-6 py-3.5 flex items-center gap-2 hover:scale-105 transition-all cursor-pointer focus:outline-none"
              id="cta-add-product-home"
            >
              <Plus className="h-4 w-4 shrink-0 text-black stroke-[3]" />
              Publish Custom Preset
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className="bg-zinc-900 hover:bg-zinc-800 text-white/95 border border-white/10 hover:border-[#D4AF37] text-xs font-mono uppercase tracking-wider px-5 py-3 flex items-center gap-1.5 cursor-pointer"
            >
              Custom Inquiries
              <ArrowRight className="h-4 w-4 text-brand-gold" />
            </button>
          </div>
        </div>

        {/* Outer subtle gold status bracket */}
        <div className="absolute right-4 bottom-4 font-mono text-[8px] text-brand-gold uppercase tracking-widest bg-black/60 px-2 py-1 border border-brand-gold/30">
          PROD PORTAL DIRECTIVE // SALES ACTIVE
        </div>
      </div>

      {/* 2. CORE CATEGORIES QUICK DECK */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="core-pillars-grid">
        <div className="bg-[#121217] border border-white/10 p-6 flex flex-col justify-between hover:border-brand-purple transition-all">
          <div className="space-y-4">
            <div className="bg-brand-purple/20 border border-brand-purple/40 w-12 h-12 flex items-center justify-center">
              <Play className="h-5 w-5 text-[#00E5FF]" />
            </div>
            <h3 className="text-base font-black uppercase text-white tracking-wider italic font-display">
              AI Cinematic Storytelling
            </h3>
            <p className="text-xs text-white/60 leading-relaxed font-sans font-light">
              We leverage diffusion and synthesis models to project rich cultural narratives, Folktales, and dramatic shorts at extreme high-fidelity.
            </p>
          </div>
          <button 
            onClick={() => onNavigate('store')}
            className="text-[10px] text-brand-blue hover:text-brand-neon uppercase font-black font-mono tracking-widest mt-6 flex items-center gap-1 hover:underline text-left cursor-pointer"
          >
            Launch Store Assets <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="bg-[#121217] border border-white/10 p-6 flex flex-col justify-between hover:border-brand-neon transition-all">
          <div className="space-y-4">
            <div className="bg-brand-neon/10 border border-brand-neon/30 w-12 h-12 flex items-center justify-center">
              <ShoppingBag className="h-5 w-5 text-brand-neon" />
            </div>
            <h3 className="text-base font-black uppercase text-white tracking-wider italic font-display">
              Creator Creator Store
            </h3>
            <p className="text-xs text-white/60 leading-relaxed font-sans font-light">
              Envato/Gumroad inspired marketplace containing Sahara grading LUTs, cinematic soundtracks, craft prompts, and voice files.
            </p>
          </div>
          <button 
            onClick={() => onNavigate('store')}
            className="text-[10px] text-brand-neon hover:text-white uppercase font-black font-mono tracking-widest mt-6 flex items-center gap-1 hover:underline text-left cursor-pointer"
          >
            Browse Marketplace <ArrowRight className="h-3 w-3" />
          </button>
        </div>

        <div className="bg-[#121217] border border-white/10 p-6 flex flex-col justify-between hover:border-brand-gold transition-all">
          <div className="space-y-4">
            <div className="bg-brand-gold/10 border border-brand-gold/30 w-12 h-12 flex items-center justify-center">
              <Cpu className="h-5 w-5 text-brand-gold" />
            </div>
            <h3 className="text-base font-black uppercase text-white tracking-wider italic font-display">
              The Labs & Inquiries
            </h3>
            <p className="text-xs text-white/60 leading-relaxed font-sans font-light">
              Collaborate directly with our technical storytelling teams to craft customized soundscapes, bespoke LUT files, or tailored voice packs.
            </p>
          </div>
          <button 
            onClick={() => onNavigate('contact')}
            className="text-[10px] text-brand-gold hover:text-white uppercase font-black font-mono tracking-widest mt-6 flex items-center gap-1 hover:underline text-left cursor-pointer"
          >
            Bespoke Requests <ArrowRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* FEATURED DIGITAL ASSETS PROD ROW */}
      <div className="space-y-6" id="featured-products-homepage-deck">
        <div className="flex items-end justify-between border-b border-white/10 pb-4">
          <div className="text-left">
            <span className="text-[9px] text-[#00E5FF] uppercase tracking-widest font-mono font-black">Featured Products Vault</span>
            <h2 className="text-xl sm:text-2xl font-black text-white uppercase italic tracking-wide font-display">Acquire Creator Presets</h2>
          </div>
          <button 
            onClick={() => onNavigate('store')}
            className="text-[10px] text-[#00FF66] hover:text-white uppercase font-mono font-black border-b border-[#00FF66] pb-1 cursor-pointer transition-colors"
          >
            Go to Full Storefront →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.slice(0, 3).map((prod) => {
            const priceConverted = Math.round(prod.priceUSD * currency.rate);
            const origPriceConverted = Math.round(prod.originalPriceUSD * currency.rate);

            return (
              <div 
                key={prod.id}
                className="bg-[#121217] border border-white/10 hover:border-[#00FF66] group transition-all rounded-none overflow-hidden flex flex-col justify-between"
                id={`featured-prod-${prod.id}`}
              >
                <div>
                  <div className="h-40 bg-zinc-950 overflow-hidden relative p-4 flex items-center justify-center">
                    <img 
                      src={prod.image} 
                      alt={prod.name}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-brand-purple text-white font-mono font-black text-[7.5px] uppercase tracking-wide px-2 py-0.5 rounded-none leading-none">
                      {prod.category}
                    </span>
                  </div>

                  <div className="p-5 text-left space-y-2">
                    <h3 className="text-xs font-black text-white hover:text-brand-blue uppercase italic line-clamp-1">
                      {prod.name}
                    </h3>
                    <p className="text-[10.5px] text-white/50 leading-relaxed font-sans font-light line-clamp-2">
                      {prod.subtitle}
                    </p>

                    <div className="flex items-baseline gap-2 mt-3">
                      <span className="text-sm font-black text-[#00FF66] font-mono leading-none">
                        {currency.symbol}{priceConverted.toLocaleString()}
                      </span>
                      <span className="text-[9px] text-white/20 line-through font-mono leading-none animate-pulse">
                        {currency.symbol}{origPriceConverted.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0 border-t border-white/5 bg-zinc-950/20 text-left flex items-center justify-between">
                  {/* FEATURED ADD PRODUCT BUTTON */}
                  <button 
                    onClick={(e) => onAddToCart(prod, e)}
                    className="bg-[#00FF66] hover:bg-white text-black font-black text-[9.5px] px-3.5 py-2 uppercase tracking-widest font-mono cursor-pointer flex items-center gap-1.5 leading-none hover:scale-103 transition-transform"
                    title="Add one pack asset to checklist basket"
                  >
                    <Plus className="h-3.5 w-3.5 stroke-[3]" /> Add to Basket
                  </button>
                  <span className="text-[9px] text-white/40 font-mono text-right shrink-0">
                    SIZE: {prod.fileSize}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* INTERACTIVE ADD PRODUCT POPUP MODAL */}
      {showAddProductModal && (
        <div 
          className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 overflow-y-auto animate-in fade-in duration-200"
          onClick={() => setShowAddProductModal(false)}
          id="add-product-overlay-dialog"
        >
          <div 
            className="bg-brand-zinc border border-white/10 text-white rounded-none shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-zinc-950 px-6 py-4 border-b border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[8.5px] text-[#00E5FF] font-mono uppercase tracking-widest block font-black">
                  Creator Workbench Terminal
                </span>
                <h3 className="text-sm font-black text-white uppercase italic tracking-wider font-display">
                  Publish Custom Preset Asset
                </h3>
              </div>
              <button 
                onClick={() => setShowAddProductModal(false)}
                className="text-white/45 hover:text-brand-neon p-1.5 border border-white/10 bg-zinc-900 transition-colors"
                title="Dismiss form panel"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {isSubmitSuccess ? (
                <div className="text-center py-12 space-y-4 animate-in zoom-in-95 duration-200">
                  <div className="h-12 w-12 bg-[#00FF66]/10 border border-[#00FF66]/30 text-[#00FF66] rounded-none mx-auto flex items-center justify-center animate-bounce">
                    <Check className="h-6 w-6 stroke-[3]" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base font-black text-white uppercase italic">Preset Compiled Successfully!</h3>
                    <p className="text-[11px] text-white/50 max-w-xs mx-auto leading-relaxed font-sans font-light">
                      Your asset has been validated and injected into the sovereign catalog stream registry.
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAddNewProductSubmit} className="space-y-4">
                  
                  {/* Name field */}
                  <div className="space-y-1 text-left">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-black block">
                      Product Preset Title:
                    </label>
                    <input 
                      type="text"
                      required
                      placeholder="e.g., Sahara Cinematic Drone Gradients"
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 px-3 py-2 text-xs text-white rounded-none outline-none focus:border-[#7B1FA2] placeholder-white/20"
                    />
                  </div>

                  {/* Subtitle / Tagline field */}
                  <div className="space-y-1 text-left">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-black block">
                      Creative Summary Tagline:
                    </label>
                    <input 
                      type="text"
                      placeholder="e.g., Standard color grade grading LUT files for editors"
                      value={newProdSubtitle}
                      onChange={(e) => setNewProdSubtitle(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 px-3 py-2 text-xs text-white rounded-none outline-none focus:border-[#7B1FA2] placeholder-white/20"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {/* Price USD */}
                    <div className="space-y-1 text-left">
                      <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-black block">
                        Base Token Cost (USD):
                      </label>
                      <input 
                        type="number"
                        min="5"
                        max="500"
                        required
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 px-3 py-2 text-xs text-white rounded-none outline-none focus:border-[#7B1FA2] font-mono"
                      />
                    </div>

                    {/* File size */}
                    <div className="space-y-1 text-left">
                      <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-black block">
                        Direct File Container Size:
                      </label>
                      <input 
                        type="text"
                        placeholder="e.g., 85 MB"
                        value={newProdFileSize}
                        onChange={(e) => setNewProdFileSize(e.target.value)}
                        className="w-full bg-zinc-950 border border-white/10 px-3 py-2 text-xs text-white rounded-none outline-none focus:border-[#7B1FA2] font-mono"
                      />
                    </div>
                  </div>

                  {/* Category select block */}
                  <div className="space-y-1 text-left">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-black block">
                      Category segment:
                    </label>
                    <select
                      value={newProdCategory}
                      onChange={(e) => setNewProdCategory(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 px-3 py-2 text-xs text-white rounded-none outline-none focus:border-[#7B1FA2]"
                    >
                      <option value="LUTs & Presets">LUTs & Presets</option>
                      <option value="Cinematic Soundtracks">Cinematic Soundtracks</option>
                      <option value="AI Art Prompts">AI Art Prompts</option>
                      <option value="Voice AI Packs">Voice AI Packs</option>
                      <option value="Video Templates">Video Templates</option>
                      <option value="Story Scripts">Story Scripts</option>
                    </select>
                  </div>

                  {/* Description textarea */}
                  <div className="space-y-1 text-left">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-black block">
                      Detailed capabilities log:
                    </label>
                    <textarea 
                      rows={3}
                      placeholder="Explain features, compatible tools, resolutions, and instructions..."
                      value={newProdDescription}
                      onChange={(e) => setNewProdDescription(e.target.value)}
                      className="w-full bg-zinc-950 border border-white/10 p-3 text-xs text-white rounded-none outline-none focus:border-[#7B1FA2] placeholder-white/20"
                    />
                  </div>

                  {/* Image backdrop selection */}
                  <div className="space-y-2 text-left">
                    <label className="text-[9px] font-mono text-white/40 uppercase tracking-widest font-black block">
                      Creative Image Backdrop Setup:
                    </label>
                    
                    <div className="grid grid-cols-4 gap-2">
                      {Object.keys(PRESET_IMAGES).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setNewProdImageOption(opt)}
                          className={`border p-1 text-center transition-all bg-zinc-950 relative aspect-video flex items-center justify-center overflow-hidden cursor-pointer ${newProdImageOption === opt ? 'border-[#00FF66]' : 'border-white/15'}`}
                        >
                          <img 
                            src={PRESET_IMAGES[opt as keyof typeof PRESET_IMAGES]} 
                            className="w-full h-full object-cover opacity-60" 
                            alt={opt}
                          />
                          <span className="absolute bottom-0 inset-x-0 bg-black/80 text-[7px] py-0.5 text-center truncate font-mono uppercase font-black text-white/80">
                            {opt}
                          </span>
                        </button>
                      ))}
                    </div>

                    <div className="pt-2">
                      <button 
                        type="button"
                        onClick={() => setNewProdImageOption('custom')}
                        className={`text-[8px] font-mono uppercase font-bold tracking-wider px-2 py-1 border transition-colors ${newProdImageOption === 'custom' ? 'border-[#00FF66] text-[#00FF66] bg-[#00FF66]/5' : 'border-white/10 text-white/40 hover:text-white'}`}
                      >
                        Custom image URL link
                      </button>
                      
                      {newProdImageOption === 'custom' && (
                        <input 
                          type="url"
                          required
                          placeholder="Paste a custom high-DPI image URL..."
                          value={customImageUrl}
                          onChange={(e) => setCustomImageUrl(e.target.value)}
                          className="w-full bg-zinc-950 border border-[#00FF66] px-3 py-1.5 text-[11px] text-white rounded-none outline-none mt-2 placeholder-white/20"
                        />
                      )}
                    </div>
                  </div>

                  {/* Submission dispatch */}
                  <button
                    type="submit"
                    className="w-full bg-[#00FF66] hover:bg-white text-black font-mono font-black text-xs py-2.5 rounded-none uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Plus className="h-4 w-4 text-black stroke-[3]" />
                    Compile & Publish Asset
                  </button>

                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. TRENDING CINEMATIC FRAGMENTS */}
      <div className="space-y-6" id="trending-stories-section">
        <div className="flex items-end justify-between border-b border-white/10 pb-4">
          <div className="text-left">
            <span className="text-[9px] text-brand-gold uppercase tracking-widest font-mono font-black">Streaming Theatre Preview</span>
            <h2 className="text-xl sm:text-2xl font-black text-white uppercase italic tracking-wide font-display">Trending Story Collections</h2>
          </div>
          <button 
            onClick={() => onNavigate('cinema')}
            className="text-[10px] text-[#00E5FF] hover:text-white uppercase font-mono font-black border-b border-[#00E5FF] pb-1 cursor-pointer transition-colors"
          >
            View Netflix Showcase
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trendingFilms.map((film, index) => (
            <div 
              key={film.id}
              className="bg-[#121217] border border-white/10 hover:border-[#7B1FA2]/60 group transition-all rounded-none overflow-hidden flex flex-col h-full"
            >
              {/* Media Card head */}
              <div className="h-48 overflow-hidden relative bg-zinc-950">
                <img 
                  src={film.image} 
                  alt={film.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual genre pill */}
                <span className="absolute top-3 left-3 bg-brand-purple text-white font-mono font-black text-[8px] uppercase tracking-wider px-2 py-1">
                  {film.genre}
                </span>

                <span className="absolute bottom-3 right-3 bg-black/80 text-brand-gold font-mono font-black text-[8px] uppercase tracking-wider px-2 py-1 flex items-center gap-1">
                  <Clock className="w-2.5 h-2.5" />
                  {film.duration}
                </span>
              </div>

              {/* Media Card Content body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-white/50 text-[10px] font-mono uppercase">
                    <span>INDEX #{index + 1}</span>
                    <span className="flex items-center gap-0.5 text-brand-neon">
                      <Star className="w-3 h-3 fill-brand-neon text-brand-neon" />
                      {film.rating}
                    </span>
                  </div>
                  <h3 className="text-sm font-black text-white uppercase mt-1.5 leading-tight group-hover:text-brand-blue transition-colors italic">
                    {film.title}
                  </h3>
                  <p className="text-[11px] text-white/50 mt-2 leading-relaxed font-sans font-light line-clamp-3">
                    {film.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 mt-5">
                  <button 
                    onClick={() => onNavigate('cinema')}
                    className="w-full bg-zinc-950 hover:bg-[#7B1FA2] text-white font-black text-[10px] py-2 px-3 uppercase tracking-widest text-center border border-white/10 hover:border-brand-purple transition-all cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Play className="w-2.5 h-2.5 fill-white text-white" />
                    Load Stream Player
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. PLATFORM STATISTICS BAR */}
      <div className="bg-brand-dark-offset border border-white/10 p-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center" id="platform-stats-deck">
        <div className="space-y-1">
          <p className="text-3xl sm:text-4xl font-extrabold text-brand-neon font-display tracking-tight leading-none italic">15M+</p>
          <p className="text-[9px] uppercase tracking-wider font-mono text-white/40">AI-Rendered Frames</p>
        </div>
        <div className="space-y-1 border-l border-white/10">
          <p className="text-3xl sm:text-4xl font-extrabold text-brand-blue font-display tracking-tight leading-none italic">40+</p>
          <p className="text-[9px] uppercase tracking-wider font-mono text-white/40">Folklore Outlines Written</p>
        </div>
        <div className="space-y-1 border-l border-white/10">
          <p className="text-3xl sm:text-4xl font-extrabold text-brand-gold font-display tracking-tight leading-none italic">25k+</p>
          <p className="text-[9px] uppercase tracking-wider font-mono text-white/40">Creators Worldwide</p>
        </div>
        <div className="space-y-1 border-l border-white/10">
          <p className="text-3xl sm:text-4xl font-extrabold text-[#7B1FA2] font-display tracking-tight leading-none italic">100%</p>
          <p className="text-[9px] uppercase tracking-wider font-mono text-white/40">Sovereign Story Guarantee</p>
        </div>
      </div>

    </div>
  );
}
