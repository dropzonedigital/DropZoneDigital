import React, { useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, RefreshCw, Download, FileText, Film, Layers, Star, ExternalLink, Sparkles, CheckCircle, Clock } from 'lucide-react';

interface CinemaViewProps {
  onAddCartItemById: (productId: string) => void;
}

interface Movie {
  id: string;
  title: string;
  category: 'African Folktales' | 'Sci-Fi' | 'Political Drama' | 'Village Stories' | 'Animation' | 'Motivational Stories';
  tagline: string;
  rating: string;
  duration: string;
  year: string;
  image: string;
  videoSimulatorUrl: string; // Background visual placeholder
  description: string;
  scriptProductId?: string; // Links to store purchase product for Gumroad integration
  cast: string[];
}

export default function CinemaView({ onAddCartItemById }: CinemaViewProps) {
  const categories = [
    'African Folktales',
    'Sci-Fi',
    'Political Drama',
    'Village Stories',
    'Animation',
    'Motivational Stories'
  ] as const;

  const movies: Movie[] = [
    {
      id: 'm-1',
      title: 'Queen Amina: Iron & Gold',
      category: 'African Folktales',
      tagline: 'The sovereign warrior queen who rewrote history.',
      rating: '16+',
      duration: '42 min',
      year: '2026',
      image: 'https://images.unsplash.com/photo-1509316975850-ff9c5edd0cd9?w=800&auto=format&fit=crop&q=80',
      videoSimulatorUrl: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&auto=format&fit=crop&q=80',
      description: 'Before she was led to war, she was forged in fire. An epic AI-rendered biopic chronicling Queen Amina of Zazzau’s master negotiations, cavalry commands, and high-DPI city expansions.',
      scriptProductId: 'prod-6',
      cast: ['AI Amina Voice Gen 4', 'Synthesis Actor Kofi-S', 'Traditional Ensemble']
    },
    {
      id: 'm-2',
      title: 'Lagos Neon 2088',
      category: 'Sci-Fi',
      tagline: 'Memory is the ultimate high-tech currency.',
      rating: '18+',
      duration: '54 min',
      year: '2026',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800&auto=format&fit=crop&q=80',
      videoSimulatorUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&auto=format&fit=crop&q=80',
      description: 'An Afrofuturistic cybernetic saga. Inside Lagos’ neon channels, a synthetic recall coder stumbles upon deep bio-cryptographic data strings mapping old West African ancestral coordinates.',
      scriptProductId: 'prod-3',
      cast: ['Lagos Synth-A', 'Binyamin-AI', 'Damilola-G']
    },
    {
      id: 'm-3',
      title: 'Sankofa Memory Cells',
      category: 'Political Drama',
      tagline: 'Retrieve your past. Insulate your tomorrow.',
      rating: '13+',
      duration: '31 min',
      year: '2025',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
      videoSimulatorUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
      description: 'In an alternate mid-century timeline, deep-mind engineers face scrutiny from the Global Alliance as they invent the Sankofa Cells, storing ancestral memories before state deletion registers take effect.',
      scriptProductId: 'prod-8',
      cast: ['Nia Wilson AI', 'Marcus Cole Sound', 'Ayesha-K']
    },
    {
      id: 'm-4',
      title: 'Sons of the Mud Brick',
      category: 'Village Stories',
      tagline: 'Dust settles. Heritage is infinite.',
      rating: 'All',
      duration: '22 min',
      year: '2026',
      image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
      videoSimulatorUrl: 'https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?w=1200&auto=format&fit=crop&q=80',
      description: 'A deeply personal visual prose charting a young builder’s relationship with local village soil. Beautifully processed with Sahara cinematic sunset palettes.',
      scriptProductId: 'prod-4',
      cast: ['Narration Track Voice v1.2', 'Waziri Ensemble', 'Lamu Local Cast']
    },
    {
      id: 'm-5',
      title: 'The Rainmaker’s Riddle',
      category: 'Animation',
      tagline: 'When the sky refused to cry.',
      rating: 'All',
      duration: '15 min',
      year: '2026',
      image: 'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=800&auto=format&fit=crop&q=80',
      videoSimulatorUrl: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=1200&auto=format&fit=crop&q=80',
      description: 'Proceudrally rendered folklore animation. A clever young girl must solve three riddles from the sky deities to trigger the monsoons before harvest season terminates.',
      scriptProductId: 'prod-5',
      cast: ['Animation rig pack c8', 'Moyo Acoustic AI', 'Djembe Sound Rig']
    },
    {
      id: 'm-6',
      title: 'Rise of the Great Baobab',
      category: 'Motivational Stories',
      tagline: 'Rooted down to reach high grids.',
      rating: 'All',
      duration: '18 min',
      year: '2026',
      image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80',
      videoSimulatorUrl: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=1200&auto=format&fit=crop&q=80',
      description: 'High-definition digital documentary tracking the physical resilience of African arid tree lines as an allegory for persistent creative entrepreneurship in global spaces.',
      cast: ['Lagos Incubators Sync', 'Afro-Djembe Sound']
    }
  ];

  const [activeMovie, setActiveMovie] = useState<Movie>(movies[0]);
  
  // Simulated Streaming state indicators
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [subtitleLanguage, setSubtitleLanguage] = useState<'EN' | 'FR' | 'SW' | 'YO'>('EN');
  const [bufferingProgress, setBufferingProgress] = useState(35);
  const [showBufferingAlert, setShowBufferingAlert] = useState(false);

  // Playback timer ticker simulator
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          // Buffer rate increase
          setBufferingProgress((b) => Math.min(100, b + Math.random() * 4));
          return prev + 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Handle film change
  const handleSelectMovie = (movie: Movie) => {
    setActiveMovie(movie);
    setIsPlaying(false);
    setCurrentTime(0);
    setBufferingProgress(Math.floor(Math.random() * 50) + 20);
    
    // Smooth scroll player back to viewport top
    const elem = document.getElementById('cinema-theater-core');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  };

  const formattedMins = Math.floor(currentTime * 0.4);
  const totalMins = parseInt(activeMovie.duration.split(' ')[0]);

  return (
    <div className="space-y-12 animate-in fade-in duration-300 text-left font-sans" id="cinema-container">
      
      {/* SECTION HEADER BLOCK */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-4">
        <div className="text-left">
          <span className="text-[9px] text-[#00E5FF] font-black uppercase tracking-widest font-mono">Netflix-Style Cinematic Streams</span>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-wider font-display">DropZone AI Cinema</h1>
        </div>
        <p className="text-xs text-white/40 max-w-sm text-left sm:text-right mt-1 sm:mt-0 leading-tight">
          Select fully rendered folklore trailers, preview screenplays, and download underlying production scripts instantly.
        </p>
      </div>

      {/* 1. CINEMA THEATER SIMULATED CORE SCREENPLAYER */}
      <div 
        id="cinema-theater-core" 
        className="relative bg-black border-2 border-brand-purple/30 overflow-hidden text-white shadow-[0_0_30px_rgba(123,31,162,0.2)]"
      >
        {/* Dynamic Canvas backdrop projection view */}
        <div 
          className="w-full aspect-video min-h-[300px] md:min-h-[460px] bg-cover bg-center relative transition-all duration-300 flex flex-col justify-between"
          style={{ backgroundImage: `url('${isPlaying ? activeMovie.videoSimulatorUrl : activeMovie.image}')` }}
        >
          {/* Black overlay dark fade panels */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/90 pointer-events-none" />

          {/* Upper Title HUD */}
          <div className="relative z-10 p-6 flex justify-between items-start">
            <div className="space-y-1">
              <span className="bg-brand-neon text-black font-mono font-black text-[8px] uppercase tracking-widest px-2.5 py-1">
                {activeMovie.category}
              </span>
              <h2 className="text-xl sm:text-3xl font-black italic uppercase tracking-wider text-white mt-1 border-b border-brand-purple/30 pb-1 inline-block">
                {activeMovie.title}
              </h2>
            </div>

            {/* Live FPS / Connection telemetry simulation */}
            <div className="bg-zinc-950/80 p-2 border border-white/10 text-[9px] font-mono text-left space-y-0.5">
              <p className="flex items-center gap-1.5 font-bold"><span className="h-2 w-2 rounded-full bg-brand-neon animate-ping"></span> RENDER: ACTIVE</p>
              <p className="text-white/40 font-normal">RES: AI-1080p // FPS: 24.00</p>
            </div>
          </div>

          {/* Central Play circle HUD if overlay is paused */}
          {!isPlaying && (
            <div className="relative z-10 self-center flex flex-col items-center gap-4 cursor-pointer" onClick={() => setIsPlaying(true)}>
              <div className="h-16 w-16 bg-brand-purple hover:bg-brand-blue border border-white/20 hover:scale-110 flex items-center justify-center transition-all shadow-[0_0_20px_rgba(123,31,162,0.8)]">
                <Play className="h-8 w-8 text-white fill-white shrink-0 ml-1" />
              </div>
              <span className="text-[10px] bg-black/70 text-[#00E5FF] px-3 py-1 font-mono uppercase tracking-widest border border-[#00E5FF]/20 font-black">
                Simulate Teaser Stream Action
              </span>
            </div>
          )}

          {/* Central Buffering simulator */}
          {isPlaying && bufferingProgress < currentTime + 8 && (
            <div className="relative z-10 self-center flex items-center gap-2 bg-black/80 px-4 py-2 border border-brand-gold/30">
              <RefreshCw className="h-4 w-4 text-brand-gold animate-spin" />
              <span className="text-[9px] font-mono font-black text-brand-gold uppercase tracking-widest">
                AI Frame Rendering Engine Buffering...
              </span>
            </div>
          )}

          {/* Lower interactive HUD Controller */}
          <div className="relative z-10 p-4 bg-gradient-to-t from-black to-transparent mt-auto space-y-3.5">
            {/* Playback Seekbar */}
            <div className="space-y-1">
              <div className="h-1.5 w-full bg-white/20 relative cursor-pointer rounded-full overflow-hidden">
                <div 
                  className="bg-brand-blue h-full absolute top-0 left-0 transition-all rounded-full"
                  style={{ width: `${bufferingProgress}%`, opacity: 0.3 }}
                />
                <div 
                  className="bg-brand-neon h-full absolute top-0 left-0 transition-all rounded-full"
                  style={{ width: `${currentTime}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[9px] font-mono text-white/50">
                <span>{formattedMins}m / {totalMins}m total</span>
                <span className="text-brand-neon uppercase font-black tracking-widest italic text-[8px] sm:text-[9px]">
                  Subtitles: {subtitleLanguage} ({subtitleLanguage === 'EN' ? 'English Neutral' : subtitleLanguage === 'FR' ? 'French Subtitle' : subtitleLanguage === 'SW' ? 'Swahili Native' : 'Yoruba Dialect'})
                </span>
              </div>
            </div>

            {/* Panel Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-3">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="bg-white/10 hover:bg-white hover:text-black p-2 rounded-none cursor-pointer transition-colors"
                  title={isPlaying ? 'Pause simulation stream' : 'Resume simulation stream'}
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 shrink-0 fill-current" />}
                </button>

                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="text-white hover:text-brand-neon p-1 cursor-pointer transition-colors"
                  title="Toggle audio track"
                >
                  {isMuted ? <VolumeX className="h-4 w-4 text-rose-500" /> : <Volume2 className="h-4 w-4 text-white" />}
                </button>

                {/* Subtitle Selector */}
                <span className="text-white/20 text-xs font-light hidden sm:inline">|</span>
                <div className="flex gap-1">
                  {(['EN', 'FR', 'SW', 'YO'] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setSubtitleLanguage(lang)}
                      className={`px-1.5 py-0.5 text-[8px] font-mono border cursor-pointer font-bold transition-all ${
                        subtitleLanguage === lang 
                          ? 'bg-brand-purple text-white border-brand-neon' 
                          : 'bg-zinc-900 text-white/40 border-white/10'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => setCurrentTime(0)}
                  className="bg-zinc-900 border border-white/10 hover:border-brand-blue text-[9px] font-mono text-white/80 px-2.5 py-1.5 text-center flex items-center gap-1 cursor-pointer transition-all"
                >
                  <RefreshCw className="h-3 w-3" /> Replay Trailer
                </button>

                <button 
                  onClick={() => setIsPlaying(true)}
                  className="bg-brand-purple border border-brand-neon/30 text-[9px] font-mono text-brand-neon px-2.5 py-1.5 text-center flex items-center gap-1 cursor-pointer transition-all"
                >
                  <Play className="h-3 w-3 fill-brand-neon text-brand-neon animate-pulse" /> Stream Cinema
                </button>

                <button className="text-white/40 hover:text-brand-blue p-1 cursor-pointer">
                  <Maximize className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Movie Overlay metadata description */}
        <div className="bg-zinc-950 p-6 grid grid-cols-1 md:grid-cols-12 gap-6 text-left border-t border-white/15">
          <div className="md:col-span-8 space-y-3">
            <div className="flex items-center gap-3 text-white/40 text-xs font-mono font-black uppercase">
              <span className="text-brand-neon">{activeMovie.year}</span>
              <span>•</span>
              <span className="bg-zinc-900 px-2 py-0.5 text-white border border-white/10">{activeMovie.rating}</span>
              <span>•</span>
              <span className="text-brand-blue">{activeMovie.duration} preview</span>
              <span>•</span>
              <span className="text-brand-gold flex items-center gap-0.5">
                <Star className="w-3 h-3 fill-brand-gold text-brand-gold" />
                {activeMovie.rating} score
              </span>
            </div>
            
            <h3 className="text-base font-black uppercase tracking-wider text-white select-none">
              Episode Outline Context
            </h3>
            <p className="text-xs text-white/75 leading-relaxed font-sans font-light">
              {activeMovie.description}
            </p>

            <div className="text-[10px] pt-2 font-mono text-white/40">
              <strong className="text-brand-blue font-black tracking-widest uppercase">SYNACS MEMBERS:</strong>{' '}
              {activeMovie.cast.join(' , ')}
            </div>
          </div>

          <div className="md:col-span-4 bg-brand-dark border border-white/5 p-4 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-[8px] text-brand-gold font-mono font-black uppercase block tracking-widest">Interactive Gumroad Integration</span>
              <h4 className="text-xs font-black text-white mt-1 uppercase">Download Screening Script</h4>
              <p className="text-[10.5px] text-white/50 leading-relaxed font-sans font-light mt-1">
                Acquire the cryptographically formatted cinematic screenwriting blueprint to recreate or voice this episode on your workstation.
              </p>
            </div>

            {activeMovie.scriptProductId ? (
              <button
                onClick={() => onAddCartItemById(activeMovie.scriptProductId!)}
                className="w-full bg-[#00FF66] hover:bg-white text-black font-mono font-black text-[9px] py-2 px-3 uppercase tracking-widest text-center flex items-center justify-center gap-1.5 cursor-pointer leading-none"
              >
                <Download className="w-3.5 h-3.5" /> Acquire Production Script
              </button>
            ) : (
              <button
                disabled
                className="w-full bg-zinc-900 text-white/20 border border-white/5 font-mono text-[9px] py-2 px-3 uppercase tracking-widest text-center cursor-not-allowed leading-none"
              >
                No Asset Key Required For Free Tier
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. NETFLIX VIEWING GRID AND STREAMING SLIDERS */}
      <div className="space-y-8" id="cinema-categories-rows">
        {categories.map((cat) => {
          const categoryMovies = movies.filter((m) => m.category === cat);
          if (categoryMovies.length === 0) return null;

          return (
            <div key={cat} className="space-y-3.5" id={`category-row-${cat.replace(/\s+/g, '-').toLowerCase()}`}>
              <h3 className="text-sm font-black border-l-2 border-brand-purple pl-2 text-white uppercase tracking-widest italic font-display flex items-center gap-1.5">
                <Film className="h-3.5 w-3.5 text-brand-purple shrink-0" />
                {cat} Showcase
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                {categoryMovies.map((movie) => {
                  const isActive = activeMovie.id === movie.id;
                  return (
                    <div
                      key={movie.id}
                      onClick={() => handleSelectMovie(movie)}
                      className={`bg-[#121217] border cursor-pointer hover:scale-103 transition-all relative overflow-hidden group flex flex-col justify-between ${
                        isActive ? 'border-brand-neon shadow-[0_0_12px_rgba(0,255,102,0.2)]' : 'border-white/10 hover:border-brand-purple'
                      }`}
                    >
                      <div className="relative h-32 bg-zinc-950 overflow-hidden">
                        <img
                          src={movie.image}
                          alt={movie.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all">
                          <Play className="h-8 w-8 text-white stroke-[2.5] fill-white shrink-0 ml-1" />
                        </div>
                        
                        <div className="absolute top-2 left-2 pb-0.5 bg-black/70 border border-white/5 px-2 py-0.5">
                          <span className="text-[7.5px] font-mono text-white/50 block font-normal leading-none uppercase tracking-wider">{movie.year} preview</span>
                        </div>
                      </div>

                      <div className="p-3 text-left bg-zinc-950/80">
                        <h4 className="text-[11px] font-black uppercase text-white truncate line-clamp-1 italic group-hover:text-brand-blue transition-colors">
                          {movie.title}
                        </h4>
                        <p className="text-[9.5px] text-white/40 truncate font-sans font-light">
                          {movie.tagline}
                        </p>
                      </div>

                      {isActive && (
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-brand-neon animate-pulse" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
