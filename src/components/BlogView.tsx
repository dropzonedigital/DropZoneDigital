import React, { useState } from 'react';
import { BookOpen, Search, Clock, Calendar, ArrowRight, User, Star, Feather, FileText, ChevronRight, Share2, Sparkles, Sliders } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  category: 'AI Filmmaking' | 'African Digital Heritage' | 'YouTube & Creator Growth' | 'Screenplay Research';
  author: string;
  date: string;
  readTime: string;
  image: string;
  summary: string;
  content: string[];
}

export default function BlogView() {
  const categories = [
    'All Presets',
    'AI Filmmaking',
    'African Digital Heritage',
    'YouTube & Creator Growth',
    'Screenplay Research'
  ] as const;

  const [selectedCategory, setSelectedCategory] = useState<typeof categories[number]>('All Presets');
  const [searchFilter, setSearchFilter] = useState('');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);

  const posts: BlogPost[] = [
    {
      id: 'post-1',
      title: 'Prompt-to-Cinema Guide: Fine-Tuning Historical West-African Costumes',
      category: 'AI Filmmaking',
      author: 'Ezequiel-AI Director',
      date: 'May 24, 2026',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&auto=format&fit=crop&q=80',
      summary: 'Learn the exact prompt weighting hacks, style references, and seed constraints required to render realistic 16th-century Benin bronze ornaments and Zaria military headwear.',
      content: [
        'A main hurdle in rendering accurate African historical attire represents the lack of authentic high-fidelity vectors cataloged in baseline generative databases. In this deep architectural breakdown, our team shows how to inject custom latent style weights.',
        'Historically accurate armor, shields, and beadwork require explicit naming definitions. Instead of generic terms like "traditional African armor", use precise vernacular descriptors like "Benin bronze-alloy ceremonial breastplate with intricate spiral coral beads".',
        'By appending negative prompts targeting generic tribal clichés, we force the model to focus on the high-DPI historical replicas mapped in regional museum blueprints. Learn parameters such as --sref and --stylize to keep your visual meshes consistent across active dramatic loops.'
      ]
    },
    {
      id: 'post-2',
      title: 'The Sankofa Methodology: Preserving Cultural Folklore via Procedural Sliders',
      category: 'African Digital Heritage',
      author: 'Maame Serwaa',
      date: 'May 18, 2026',
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
      summary: 'Explore how procedural land rendering and oral speech training weights preserve Ghanaian and Nigerian folktales before traditional storytellers fade.',
      content: [
        'Oral storytelling is inherently reactive. A traditional storyteller speeds up or adjusts vocal pitch based on spectator feedback. To preserve this heritage, DropZoneDigital Labs developed prototype generative speech matrices.',
        'By training neural voice tracks on regional dialects and ancient drum-beat background frequencies, we preserve the authentic rhythm of African village lore. This guide dives into before/after comparison models.',
        'Preserving heritage doesn\'t mean rejecting modern computer graphics. By using procedurally distributed foliage generators, we reconstruct accurate physical representation of Nigerian highlands, allowing the virtual characters to roam authentic historical valleys.'
      ]
    },
    {
      id: 'post-3',
      title: 'Algorithm Warfare: Monetizing AI-Generated Lore on YouTube 2088 Channels',
      category: 'YouTube & Creator Growth',
      author: 'Lagos Terminal Coder',
      date: 'May 11, 2026',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=80',
      summary: 'Strap in. Here are the metadata sequences, storytelling loop metrics, and high-DPI thumbnail configurations generating massive views on regional cyber-folklore.',
      content: [
        'YouTube rewards retention above all else. For narrative-driven AI film channels, this means designing the first 15 seconds to hook people with cinematic grandeur.',
        'Always pair dynamic percussion rhythms (likeTalking Drum loops) directly with rapid visual edits. Slow, static frames trigger high bounce rates. Use our specific Gumroad sound pack directories to secure audio stems.',
        'This guide maps the ideal metadata tags representing high-traffic searches like "Afrofuturism Sci-Fi movie", "African Folklore remastered", and "Cinematic AI video prompt guides".'
      ]
    }
  ];

  // Filtering Logic
  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'All Presets' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchFilter.toLowerCase()) || 
                          post.summary.toLowerCase().includes(searchFilter.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-12 animate-in fade-in duration-300 text-left font-sans" id="blog-container">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-4">
        <div className="text-left">
          <span className="text-[9px] text-[#00E5FF] font-black uppercase tracking-widest font-mono">Insights & Creative Academy</span>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-wider font-display">THE INSIGHTS PORTAL</h1>
        </div>
        <p className="text-xs text-white/40 max-w-sm mt-1 sm:mt-0 leading-tight">
          Read guides from sovereign directors, synthetic video engineers, and prompt designers. Expand your creative boundaries.
        </p>
      </div>

      {/* CORE SEARCH & FILTER ACTIONS */}
      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between" id="blog-filters-row">
        {/* Horizontal Category Toggles */}
        <div className="flex bg-zinc-950 p-1 border border-white/10 overflow-x-auto whitespace-nowrap scrollbar-none gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setReadingPost(null);
              }}
              className={`px-3 py-1.5 text-[9.5px] font-black uppercase tracking-widest cursor-pointer transition-all ${
                selectedCategory === cat 
                  ? 'bg-brand-purple text-white' 
                  : 'text-white/40 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Local Blog Post Search */}
        <div className="bg-zinc-900 border border-white/10 px-3 py-1.5 flex items-center gap-2 max-w-xs w-full">
          <Search className="h-3.5 w-3.5 text-white/30 shrink-0" />
          <input
            type="text"
            placeholder="Search academic logs..."
            value={searchFilter}
            onChange={(e) => {
              setSearchFilter(e.target.value);
              setReadingPost(null);
            }}
            className="bg-transparent border-none outline-none text-xs text-white placeholder-white/30 focus:ring-0 leading-none w-full"
          />
        </div>
      </div>

      {readingPost ? (
        /* ACTIVE DETAILED VIEW: Reading a particular guide */
        <div className="bg-brand-zinc border border-white/10 p-6 md:p-8 space-y-6 animate-in zoom-in-97 duration-200" id="blog-reader-view">
          <button
            onClick={() => setReadingPost(null)}
            className="bg-zinc-950 text-white/60 hover:text-brand-neon border border-white/10 px-3 py-1.5 text-[9.5px] font-mono uppercase tracking-widest cursor-pointer"
          >
            ← Return to Article List
          </button>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-white/40 text-[9.5px] font-mono uppercase">
              <span className="text-brand-neon font-black">{readingPost.category}</span>
              <span>•</span>
              <span>{readingPost.date}</span>
              <span>•</span>
              <span className="text-brand-blue">{readingPost.readTime}</span>
            </div>

            <h2 className="text-xl sm:text-3xl font-black text-white uppercase italic tracking-wide font-display mt-2">
              {readingPost.title}
            </h2>

            <div className="flex items-center gap-2 pt-2 text-white/50 text-[10px] font-mono border-b border-white/5 pb-4">
              <User className="h-3.5 w-3.5 text-brand-gold" />
              <span>LOGGED BY: <strong className="text-white uppercase">{readingPost.author}</strong></span>
            </div>
          </div>

          <div className="max-w-3xl overflow-hidden aspect-video mx-auto/important w-full my-6 bg-black">
            <img 
              src={readingPost.image} 
              alt={readingPost.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Core readable prose markdown emulator */}
          <div className="max-w-3xl mx-auto/important space-y-4 text-xs md:text-sm text-white/80 leading-relaxed font-sans font-light">
            {readingPost.content.map((paragraph, pIdx) => (
              <p key={pIdx} className="first-letter:text-lg first-letter:font-black first-letter:text-brand-neon">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Share or rating simulate */}
          <div className="pt-6 border-t border-white/10 flex justify-between items-center text-[10px] uppercase font-mono text-white/40">
            <span>Copyright Directives v2</span>
            <button className="flex items-center gap-1 bg-zinc-950 border border-white/10 px-3 py-1.5 hover:text-brand-neon cursor-pointer">
              <Share2 className="h-3.5 w-3.5 text-brand-neon" /> Share Log Address
            </button>
          </div>
        </div>
      ) : (
        /* GRID DECK LISTING OF GUIDES */
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="blog-posts-grid">
          {filteredPosts.length === 0 ? (
            <div className="md:col-span-3 py-24 text-center text-white/40 font-mono">
              <BookOpen className="h-10 w-10 mx-auto text-brand-purple mb-3 stroke-[1.5]" />
              <p className="font-extrabold uppercase text-xs tracking-wider">No corresponding academic logs secured.</p>
              <p className="text-[10px] text-white/30 mt-1 max-w-sm mx-auto font-sans">Modify your filter constraints or reset keywords in search inputs.</p>
            </div>
          ) : (
            filteredPosts.map((post) => (
              <div 
                key={post.id}
                onClick={() => setReadingPost(post)}
                className="bg-[#121217] border border-white/10 hover:border-brand-purple hover:scale-102 cursor-pointer transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Visual head */}
                  <div className="h-44 bg-zinc-950 overflow-hidden relative">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-2.5 left-2.5 bg-brand-purple text-white font-mono font-black text-[8px] uppercase tracking-wider px-2 py-0.5">
                      {post.category}
                    </span>
                  </div>

                  {/* Body textual */}
                  <div className="p-5 text-left space-y-2">
                    <div className="flex items-center gap-2 text-[10px] text-white/45 font-mono">
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>

                    <h3 className="text-xs sm:text-sm font-black text-white hover:text-[#00E5FF] transition-colors leading-snug uppercase italic line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-[10.5px] text-white/50 leading-relaxed font-sans font-light line-clamp-3">
                      {post.summary}
                    </p>
                  </div>
                </div>

                <div className="p-5 border-t border-white/5 bg-zinc-950/40 text-left">
                  <span className="text-[9px] text-[#00E5FF] font-black uppercase tracking-widest font-mono flex items-center justify-between">
                    <span>Read Full Case Study</span>
                    <ChevronRight className="h-3 w-3 text-brand-neon" />
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
}
