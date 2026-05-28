import { SlidersHorizontal, ArrowUpRight, Zap } from 'lucide-react';

interface SidebarFiltersProps {
  categoryFilter: string[];
  toggleCategoryType: (cat: string) => void;
  priceRanges: string[];
  togglePriceRange: (range: string) => void;
  clearAllFilters: () => void;
}

export default function SidebarFilters({
  categoryFilter,
  toggleCategoryType,
  priceRanges,
  togglePriceRange,
  clearAllFilters
}: SidebarFiltersProps) {
  const PRESET_CATEGORIES = [
    'LUTs & Presets',
    'Cinematic Soundtracks',
    'AI Art Prompts',
    'Voice AI Packs',
    'Video Templates',
    'Story Scripts'
  ];

  return (
    <aside 
      className="bg-brand-zinc border border-white/10 p-5 w-full shrink-0 rounded-none text-white text-left"
      id="sidebar-filter-panel"
    >
      <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-white/10">
        <h2 className="text-xs font-black text-white tracking-widest font-sans uppercase italic flex items-center gap-2">
          <span>Filter Toolkit</span>
        </h2>
        <button 
          onClick={clearAllFilters}
          className="text-[9px] font-black uppercase tracking-wider text-brand-neon hover:text-white transition-all cursor-pointer border border-brand-neon/20 hover:border-white px-2 py-0.5 rounded-none bg-white/5"
        >
          Clear
        </button>
      </div>

      {/* Categories select checklist */}
      <div className="mb-6">
        <h3 className="text-[10px] font-black text-white/50 uppercase tracking-widest mb-3 italic">Categories</h3>
        <div className="space-y-2.5">
          {PRESET_CATEGORIES.map((cat) => {
            const isChecked = categoryFilter.includes(cat);
            return (
              <label 
                key={cat} 
                className="flex items-center gap-2.5 text-xs text-white/80 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleCategoryType(cat)}
                  className="rounded-none border-white/20 bg-zinc-950 text-brand-neon focus:ring-0 focus:ring-offset-0 h-4 w-4 shrink-0 transition-colors"
                />
                <span className={`group-hover:text-brand-neon transition-colors text-[10.5px] font-medium tracking-wide uppercase ${isChecked ? 'text-brand-neon font-bold' : ''}`}>
                  {cat}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price checkbox options */}
      <div className="mb-4">
        <h3 className="text-[10px] font-black text-white/50 uppercase tracking-widest mb-3 italic">Price Segment</h3>
        <div className="space-y-2.5">
          <label className="flex items-center gap-2.5 text-xs text-white/80 cursor-pointer group">
            <input
              type="checkbox"
              checked={priceRanges.includes('100')}
              onChange={() => togglePriceRange('100')}
              className="rounded-none border-white/20 bg-zinc-950 text-brand-neon focus:ring-0 focus:ring-offset-0 h-4 w-4 shrink-[#00FF66] transition-colors"
            />
            <span className="group-hover:text-brand-neon font-medium transition-colors uppercase tracking-wider text-[10.5px]">$100 or less</span>
          </label>

          <label className="flex items-center gap-2.5 text-xs text-white/80 cursor-pointer group">
            <input
              type="checkbox"
              checked={priceRanges.includes('600')}
              onChange={() => togglePriceRange('600')}
              className="rounded-none border-white/20 bg-zinc-950 text-brand-neon focus:ring-0 focus:ring-offset-0 h-4 w-4 shrink-0 transition-colors"
            />
            <span className="group-hover:text-brand-neon font-medium transition-colors uppercase tracking-wider text-[10.5px]">$100 - $600</span>
          </label>

          <label className="flex items-center gap-2.5 text-xs text-white/80 cursor-pointer group">
            <input
              type="checkbox"
              checked={priceRanges.includes('under500')}
              onChange={() => togglePriceRange('under500')}
              className="rounded-none border-white/20 bg-zinc-950 text-brand-neon focus:ring-0 focus:ring-offset-0 h-4 w-4 shrink-0 transition-colors"
            />
            <span className="group-hover:text-brand-neon font-medium transition-colors uppercase tracking-wider text-[10.5px]">Under $500</span>
          </label>
        </div>
      </div>

      {/* Decorative Promo banner inside sidebar */}
      <div className="bg-[#00FF66] text-black rounded-none p-5 mt-6 relative overflow-hidden shadow-sm">
        <div className="absolute right-0 bottom-0 opacity-15">
          <Zap className="h-24 w-24 translate-x-4 translate-y-4 text-black" />
        </div>
        <span className="text-[8px] bg-black text-white font-black px-1.5 py-0.5 rounded-none uppercase tracking-widest font-mono">Downloads</span>
        <h4 className="text-xs font-black mt-2 uppercase tracking-tight italic leading-tight">Instant Delivery Active</h4>
        <p className="text-[9.5px] text-black/70 mt-1 font-medium">Download key will launch instantly post checkout.</p>
        <div className="mt-4 flex items-center justify-between text-[10px] font-black uppercase tracking-wider">
          <span>Standard Licenses</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-black stroke-[3]" />
        </div>
      </div>
    </aside>
  );
}
