import React, { useState, useEffect } from 'react';
import { Sliders, Eye, Cpu, Play, Pause, Sparkles, Wand2, EyeOff, Info, HelpCircle, FileAudio, RotateCw, Volume2, HardDrive } from 'lucide-react';

export default function TheLabsView() {
  // Before/After visual comparison slider state (0 to 100)
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  // Voice packs simulation
  const [voicePlaying, setVoicePlaying] = useState<string | null>(null);
  const [voiceProgress, setVoiceProgress] = useState(0);

  const voicePacks = [
    {
      id: 'vp-1',
      name: 'Yoruba Village Elder (Acoustic v4)',
      gender: 'Male / Deep Wisdom Tone',
      pitch: '85Hz',
      description: 'Generates dramatic, weather-worn storyteller tones with native traditional inflection matrices.'
    },
    {
      id: 'vp-2',
      name: 'Sahara Warrior Princess (Sovereign Dialect)',
      gender: 'Female / High-Intensity commands',
      pitch: '210Hz',
      description: 'Optimized for battle commands, dramatic screenplay monologues, and royalty historical speeches.'
    },
    {
      id: 'vp-3',
      name: 'Modern Lagos Terminal Hack (Crypto Synth)',
      gender: 'Androgynous / AI Robot Fusion',
      pitch: '145Hz',
      description: 'Infuses speech packets with physical digital distortions, perfect for Afrofuturist cyberpunk voiceovers.'
    }
  ];

  // Simulated Voice timer ticker
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (voicePlaying) {
      interval = setInterval(() => {
        setVoiceProgress((prev) => {
          if (prev >= 100) {
            setVoicePlaying(null);
            return 0;
          }
          return prev + 5;
        });
      }, 100);
    } else {
      setVoiceProgress(0);
    }
    return () => clearInterval(interval);
  }, [voicePlaying]);

  const handleVoiceToggle = (id: string) => {
    if (voicePlaying === id) {
      setVoicePlaying(null);
    } else {
      setVoicePlaying(id);
      setVoiceProgress(0);
    }
  };

  // Lab experiments status log mock
  const [activeTab, setActiveTab] = useState<'rendering' | 'speech' | 'artifacts'>('rendering');

  // Multi-step concept art grids
  const artGrid = [
    {
      title: 'Zazzau Cavalry Fortifications',
      description: 'Stylized Zaria battlements generated with Midjourney v6 + custom historical weights.',
      url: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&auto=format&fit=crop&q=80'
    },
    {
      title: 'Neon Lagos Canal Networks',
      description: 'Denser synthetic water channels utilizing procedural layout systems.',
      url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&auto=format&fit=crop&q=80'
    },
    {
      title: 'Rainmaker Ritual Monoliths',
      description: 'Generative cloud sculpture monolith model maps representing folklore deification.',
      url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-300 text-left font-sans" id="labs-view-container">
      
      {/* SECTION HEADER BREAKDOWN */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-4">
        <div className="text-left">
          <span className="text-[9px] text-brand-gold font-mono font-black uppercase tracking-widest block">AI Research Sandbox</span>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-wider font-display">THE LABS CORE WORKSPACE</h1>
        </div>
        <p className="text-xs text-white/40 max-w-sm mt-1 sm:mt-0 leading-tight">
          Interact with actual parameters of our generative narrative workflows, render shaders, and speech voices matrices in real-time.
        </p>
      </div>

      {/* TABS SELECTOR DECK FOR THE LAB WORKSPACE */}
      <div className="flex bg-zinc-950 border border-white/10 p-1" id="labs-workspace-tabs">
        <button
          onClick={() => setActiveTab('rendering')}
          className={`flex-1 py-2.5 text-[10px] font-black uppercase tracking-widest text-center cursor-pointer transition-all ${
            activeTab === 'rendering' ? 'bg-brand-purple text-[#00E5FF]' : 'text-white/40 hover:text-white hover:bg-white/5'
          }`}
        >
          Raw-vs-AI Visual Slider
        </button>
        <button
          onClick={() => setActiveTab('speech')}
          className={`flex-1 py-2.5 text-[10px] font-black uppercase tracking-widest text-center cursor-pointer transition-all ${
            activeTab === 'speech' ? 'bg-brand-purple text-[#00E5FF]' : 'text-white/40 hover:text-white hover:bg-white/5'
          }`}
        >
          Neural Speech Synthesizer
        </button>
        <button
          onClick={() => setActiveTab('artifacts')}
          className={`flex-1 py-2.5 text-[10px] font-black uppercase tracking-widest text-center cursor-pointer transition-all ${
            activeTab === 'artifacts' ? 'bg-brand-purple text-[#00E5FF]' : 'text-white/40 hover:text-white hover:bg-white/5'
          }`}
        >
          Procedural Concept Gallery
        </button>
      </div>

      {/* 1. BEFORE / AFTER RENDER SLIDER MODULE */}
      {activeTab === 'rendering' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-brand-zinc p-6 border border-white/10 relative overflow-hidden">
            <h3 className="text-sm font-black text-white uppercase italic tracking-wider flex items-center gap-1.5 font-display">
              <Sparkles className="h-4 w-4 text-brand-gold" />
              Sahara Village Render Benchmark comparison
            </h3>
            <p className="text-[11.5px] text-white/50 leading-relaxed font-sans font-light mt-1 max-w-xl">
              Drag the interactive range bar in the panel below to overlay the **Raw Mesh/Ambient Wireframe Occlusion** render against our finalized **Cinematic Diffusion Style shader (Golden Sahara Tone v3)**.
            </p>

            {/* Simulated Slider container */}
            <div className="relative mt-6 aspect-video max-h-[420px] bg-black border border-white/20 select-none overflow-hidden mx-auto">
              
              {/* BACK LEVEL: Final Masterpiece */}
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&auto=format&fit=crop&q=80')` }}
              >
                <div className="absolute right-4 bottom-4 bg-brand-purple/90 border border-brand-neon/30 text-[8px] font-mono uppercase tracking-widest px-2.5 py-1 text-white">
                  FINAL AI-POST PREVIEW
                </div>
              </div>

              {/* FRONT LEVEL: Raw Wireframe Mesh - width is controlled by state */}
              <div 
                className="absolute inset-y-0 left-0 overflow-hidden bg-cover bg-left bg-center border-r-[3px] border-[#00E5FF]"
                style={{ 
                  width: `${sliderPosition}%`, 
                  backgroundImage: `url('https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=1200&auto=format&fit=crop&q=80')`,
                  filter: 'grayscale(100%) contrast(150%) brightness(30%)'
                }}
              >
                {/* Simulated Wireframe matrix over overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.05)_1px,_transparent_1px)] bg-[size:16px_16px]" />
                
                <div className="absolute left-4 bottom-4 bg-zinc-950/90 border border-white/10 text-[8px] font-mono text-white/40 uppercase tracking-widest px-2.5 py-1">
                  RAW DE-STYLIZED WIREFRAME
                </div>
              </div>

              {/* Slider Controller Handle button */}
              <div 
                className="absolute top-0 bottom-0 pointer-events-none flex items-center justify-center shrink-0"
                style={{ left: `calc(${sliderPosition}% - 14px)` }}
              >
                <div className="w-7 h-7 bg-[#00E5FF] text-black border border-white shadow-[0_0_10px_rgba(0,229,255,0.9)] rounded-none flex items-center justify-center pointer-events-auto cursor-ew-resize">
                  <Sliders className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>

            {/* Slider input element */}
            <div className="mt-5 space-y-2">
              <label className="text-[10px] font-mono text-white/30 uppercase tracking-widest flex justify-between">
                <span>Rendering Blend Ratio:</span>
                <span className="text-brand-blue font-black">{sliderPosition}% Wire Mesh / {100 - sliderPosition}% Stylized</span>
              </label>
              <input 
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={(e) => setSliderPosition(parseInt(e.target.value))}
                className="w-full accent-brand-blue bg-zinc-900 border border-white/10 rounded-none h-1.5 focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. NEURAL SPEECH SPECTRUM AND SYNTHESIS VIEW */}
      {activeTab === 'speech' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-brand-zinc p-6 border border-white/10">
            <h3 className="text-sm font-black text-white uppercase italic tracking-wider flex items-center gap-1.5 font-display">
              <FileAudio className="h-4 w-4 text-[#00E5FF]" />
              Neural African Speech Voice Matrix synthesizers
            </h3>
            <p className="text-[11.5px] text-white/50 leading-relaxed font-sans font-light mt-1">
              Select any of our certified narrative voices generated using bespoke dialect weight factors. Test tone, frequency ranges, and speech rhythm metrics:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              {voicePacks.map((pack) => {
                const isPlaying = voicePlaying === pack.id;
                return (
                  <div 
                    key={pack.id} 
                    className={`bg-zinc-950 p-5 border flex flex-col justify-between transition-all ${
                      isPlaying ? 'border-[#00FF66] shadow-[0_0_15px_rgba(0,255,102,0.15)]' : 'border-white/10 hover:border-brand-purple'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="bg-brand-purple px-2 py-0.5 text-white text-[7.5px] font-mono uppercase tracking-widest font-black">
                          {pack.gender}
                        </span>
                        <span className="text-white/30 font-mono text-[9px] uppercase tracking-widest">PITCH: {pack.pitch}</span>
                      </div>
                      
                      <h4 className="text-xs font-black text-white uppercase italic tracking-wider">{pack.name}</h4>
                      <p className="text-[10.5px] text-white/50 leading-relaxed font-sans font-light">
                        {pack.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/5 space-y-3">
                      {/* Audio frequency bars representation only active when playing */}
                      {isPlaying ? (
                        <div className="flex items-center gap-1 h-5 justify-center">
                          {[...Array(12)].map((_, i) => (
                            <span 
                              key={i} 
                              className="w-1 bg-[#00FF66] rounded-none transition-all duration-100"
                              style={{ 
                                height: `${Math.floor(Math.random() * 80) + 20}%`,
                                transform: 'scaleY(1)',
                                animation: 'pulseGlow 1s infinite alternate'
                              }}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="h-5 flex items-center justify-center text-[9px] font-mono text-white/20 uppercase tracking-widest">
                          SYNTHESIZER STANDBY
                        </div>
                      )}

                      <button
                        onClick={() => handleVoiceToggle(pack.id)}
                        className={`w-full font-mono text-[9px] font-black uppercase tracking-widest py-2 rounded-none text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          isPlaying 
                            ? 'bg-rose-600 text-white hover:bg-rose-500' 
                            : 'bg-zinc-900 text-[#00E5FF] hover:bg-brand-purple hover:text-white border border-white/10'
                        }`}
                      >
                        {isPlaying ? (
                          <>
                            <RotateCw className="h-3 w-3 animate-spin text-white" />
                            Stop Playback ({voiceProgress}%)
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3 stroke-[2.5]" />
                            Simulate Voice Preview
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Sandbox informative tag in prompt */}
            <div className="bg-brand-dark p-4 border border-white/5 mt-6 flex items-start gap-3">
              <Info className="h-5 w-5 text-brand-gold shrink-0 mt-0.5" />
              <div className="text-[11px] text-white/60 leading-relaxed font-sans">
                <p className="font-extrabold text-white uppercase font-mono tracking-wider text-[10px]">CREATOR INTEGRATION DIRECTIVE</p>
                <p className="mt-0.5">
                  Full custom voice tracks synthesis keys are available for acquisition under our high-res digital audio format packets inside the **Creator Assets Store** page.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. PROCEDURAL GALLERY MODULE */}
      {activeTab === 'artifacts' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-brand-zinc p-6 border border-white/10">
            <h3 className="text-sm font-black text-white uppercase italic tracking-wider flex items-center gap-1.5 font-display">
              <HardDrive className="h-4 w-4 text-[#D4AF37]" />
              Procedural Virtual Environment concept landmarks
            </h3>
            <p className="text-[11.5px] text-white/50 leading-relaxed font-sans font-light mt-1">
              Browse some of the procedural landmark arrays mapped inside our story outline engines. These are computed natively via continuous seed distributions:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              {artGrid.map((art, idx) => (
                <div key={idx} className="bg-zinc-950 border border-white/10 hover:border-[#D4AF37] transition-all flex flex-col justify-between group">
                  <div className="h-40 overflow-hidden bg-black">
                    <img 
                      src={art.url} 
                      alt={art.title} 
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-4 text-left space-y-1">
                    <span className="text-[8px] font-mono text-[#D4AF37] tracking-widest uppercase block">LATENT SEED ARTIFACT</span>
                    <h4 className="text-xs font-black text-white uppercase italic leading-tight">{art.title}</h4>
                    <p className="text-[10px] text-white/50 leading-relaxed font-sans font-light">
                      {art.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
