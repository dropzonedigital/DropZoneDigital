import React from 'react';
import { ShieldCheck, Award, Film, Users, Sparkles, Map, Database, Check } from 'lucide-react';

export default function AboutView() {
  const steps = [
    {
      title: 'Decentralized Story Sourcing',
      desc: 'Collaborating directly with West African lore masters, writers, and traditional custodians to respect narrative ownership.'
    },
    {
      title: 'Procedural World Design',
      desc: 'Injecting regional topographic data streams to compile accurate landscapes, bypassing generic visual algorithms.'
    },
    {
      title: 'Multipurpose Asset Dispatch',
      desc: 'Slicing our proprietary grading styles, talking drums, and voice packs to empower creators globally via the Envato/Gumroad inspired Store.'
    }
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-300 text-left font-sans" id="about-container">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-4">
        <div className="text-left">
          <span className="text-[9px] text-brand-gold font-mono font-black uppercase tracking-widest block">Brand Vision & Philosophy</span>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-wider font-display">ABOUT DROPZONE DIGITAL</h1>
        </div>
        <p className="text-xs text-white/40 max-w-sm mt-1 sm:mt-0 leading-tight">
          DropZoneDigital Labs specializes in combining deep ancestral mythology with next-generation generative computer graphics.
        </p>
      </div>

      {/* CORE STATEMENTS ROW */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center" id="about-intro-split">
        <div className="space-y-4">
          <span className="bg-brand-purple text-white text-[8px] font-mono font-black px-2.5 py-1 tracking-widest uppercase">
            WHO WE ARE
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase italic tracking-wide font-display">
            Sovereign Traditional Narrative Redefined.
          </h2>
          <p className="text-xs md:text-sm text-white/70 leading-relaxed font-sans font-light">
            Founded inside the digital hub of Lagos with satellite engineers across Nairobi and London, **DropZoneDigital Labs** acts as an experimental sandbox for developers, directors, and cultural screenwriters.
          </p>
          <p className="text-xs text-white/50 leading-relaxed font-sans font-light">
            By training AI models exclusively on verified historical contours, we preserve West African heritage while unleashing the high-DPI asset presets that help indie filmmakers scale production within fraction budgets.
          </p>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5">
            <div className="space-y-1">
              <span className="text-2xl font-black text-[#00E5FF] tracking-tight font-display italic">LAGOS</span>
              <p className="text-[9px] font-mono text-white/30 uppercase tracking-widest">Procedural Lab HQ</p>
            </div>
            <div className="space-y-1">
              <span className="text-2xl font-black text-brand-gold tracking-tight font-display italic">2026</span>
              <p className="text-[9px] font-mono text-white/30 uppercase tracking-widest">Activation year</p>
            </div>
          </div>
        </div>

        {/* Cinematic illustration frame */}
        <div className="relative border border-white/15 overflow-hidden aspect-video bg-zinc-950">
          <img 
            src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=800&auto=format&fit=crop&q=80" 
            alt="Cinematic production layout" 
            className="w-full h-full object-cover opacity-75"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-black/8 w-auto px-3 py-1.5 border border-white/10 text-[8px] font-mono uppercase tracking-widest text-white">
            <Sparkles className="h-3 w-3 text-brand-neon" /> CG-Wireframe Rendering Studio
          </div>
        </div>
      </div>

      {/* CORE WORKFLOW PILLARS */}
      <div className="bg-brand-zinc p-6 border border-white/10 space-y-6" id="about-pillars">
        <h3 className="text-xs sm:text-sm font-black uppercase text-white tracking-widest italic font-mono flex items-center gap-1.5 border-b border-white/10 pb-3">
          <Film className="h-4 w-4 text-brand-purple" />
          Sovereign Cinema Production Blueprint
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-zinc-950 p-5 border border-white/5 space-y-2.5">
              <div className="text-brand-neon font-mono text-xs font-black">
                0{idx + 1} // STEP
              </div>
              <h4 className="text-xs font-black text-white uppercase italic leading-tight">{step.title}</h4>
              <p className="text-[11px] text-white/50 leading-relaxed font-sans font-light">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
