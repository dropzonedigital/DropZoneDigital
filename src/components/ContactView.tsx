import React, { useState } from 'react';
import { Mail, Send, ShieldCheck, HelpCircle, MapPin, MessageSquare, Compass, User, Globe } from 'lucide-react';

export default function ContactView() {
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('dnfassociates@gmail.com');
  const [inquiryType, setInquiryType] = useState('Collaborative Scripting');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userEmail.trim() || !message.trim()) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
    }, 1200);
  };

  const handleReset = () => {
    setUserName('');
    setMessage('');
    setIsSubmitted(false);
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-300 text-left font-sans" id="contact-container">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-4">
        <div className="text-left">
          <span className="text-[9px] text-[#00E5FF] font-black uppercase tracking-widest font-mono">Inquiries & Screenplay Submissions</span>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-wider font-display">CONTACT THE LAB BOARD</h1>
        </div>
        <p className="text-xs text-white/40 max-w-sm mt-1 sm:mt-0 leading-tight">
          Pitch your folklore scripts, apply to sell creative assets on our marketplace, or inquire about custom voice pack API licenses.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch" id="contact-split-grid">
        {/* Contact info panel */}
        <div className="md:col-span-4 bg-[#121217] border border-white/10 p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-6 text-left">
            <div>
              <span className="text-[8px] text-brand-gold font-mono uppercase tracking-widest block font-black">
                GEOGRAPHIC COORDINATES
              </span>
              <h3 className="text-sm font-black text-white uppercase mt-0.5 font-display">THE OFFSHORE HUB</h3>
              <p className="text-[11px] text-white/60 leading-relaxed font-sans font-light mt-1.5 flex items-start gap-1.5">
                <MapPin className="h-4 w-4 text-brand-neon shrink-0" />
                Lekki Phase 1, Lagos, Nigeria // Virtual Sandboxed Server
              </p>
            </div>

            <div className="border-t border-white/5 pt-4">
              <span className="text-[8px] text-[#00E5FF] font-mono uppercase tracking-widest block font-black">
                GENERAL CORRESPONDENCE
              </span>
              <h3 className="text-xs font-black text-white mt-0.5">DIRECT ENVELOPES</h3>
              <p className="text-[11px] text-white/60 leading-relaxed font-sans font-light mt-1.5 flex items-start gap-1.5">
                <Mail className="h-4 w-4 text-brand-purple shrink-0" />
                sys-ops@dropzonedigital.labs
              </p>
            </div>

            <div className="border-t border-white/5 pt-4">
              <span className="text-[8px] text-brand-gold font-mono uppercase tracking-widest block font-black">
                CREATIVE NETWORKS
              </span>
              <h3 className="text-xs font-black text-white mt-0.5">SOCIAL HANDLES</h3>
              <p className="text-[11px] text-white/50 leading-relaxed font-sans font-light mt-1">
                YouTube: @DropZoneDigitalLabs<br />
                Twitter/X: @DropZoneAI_Labs<br />
                GitHub: /DropZoneDigital-Labs
              </p>
            </div>
          </div>

          <div className="bg-zinc-950 p-4 border border-white/5 font-mono text-[8px] text-white/30 uppercase tracking-widest leading-relaxed">
            SYSTEM ASSURANCE ID // e998-17a4
          </div>
        </div>

        {/* Contact Form input */}
        <div className="md:col-span-8 bg-brand-zinc border border-white/10 p-6 md:p-8 flex flex-col justify-center">
          {isSubmitted ? (
            <div className="text-center py-12 space-y-4 animate-in zoom-in-95 duration-200" id="contact-success-notification">
              <div className="h-12 w-12 bg-[#00FF66]/10 border border-[#00FF66]/30 text-brand-neon rounded-none mx-auto flex items-center justify-center animate-bounce">
                <ShieldCheck className="h-6 w-6" />
              </div>
              
              <div className="space-y-1">
                <h3 className="text-base font-black text-white uppercase italic">Inquiry Dispatched Successfully!</h3>
                <p className="text-[11px] text-white/50 max-w-sm mx-auto leading-relaxed font-sans font-light">
                  Your transmission was routed successfully inside Lekki Phase 1 terminal grids. Our team will reviews your parameters within 24 hours.
                </p>
              </div>

              <button
                onClick={handleReset}
                className="bg-zinc-950 hover:bg-zinc-900 border border-white/10 text-[#00E5FF] font-mono text-[9px] font-black uppercase tracking-widest py-2 px-4 cursor-pointer"
              >
                Submit Secondary Transmission
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" id="contact-submission-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1.5 text-left">
                  <label className="text-[9.5px] font-mono text-white/40 uppercase tracking-widest flex items-center gap-1">
                    <User className="h-3 w-3 text-brand-neon" />
                    Filmmaker Full Name:
                  </label>
                  <input
                    type="text"
                    required
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Enter your name..."
                    className="w-full bg-zinc-950 border border-white/10 px-3 py-2 text-xs text-white rounded-none outline-none focus:border-[#7B1FA2] placeholder-white/20 focus:ring-0"
                  />
                </div>

                {/* Email address */}
                <div className="space-y-1.5 text-left">
                  <label className="text-[9.5px] font-mono text-white/40 uppercase tracking-widest flex items-center gap-1">
                    <Mail className="h-3 w-3 text-brand-blue" />
                    Secure Email ID:
                  </label>
                  <input
                    type="email"
                    required
                    value={userEmail}
                    onChange={(e) => setUserEmail(e.target.value)}
                    placeholder="e.g., mail@address.com"
                    className="w-full bg-zinc-950 border border-white/10 px-3 py-2 text-xs text-white rounded-none outline-none focus:border-[#7B1FA2] placeholder-white/20 focus:ring-0"
                  />
                </div>
              </div>

              {/* Inquiry Type */}
              <div className="space-y-1.5 text-left">
                <label className="text-[9.5px] font-mono text-white/40 uppercase tracking-widest flex items-center gap-1">
                  <Compass className="h-3 w-3 text-brand-gold" />
                  Routing Subject Segment:
                </label>
                <select
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full bg-zinc-950 border border-white/10 px-3 py-1.5 text-xs text-white rounded-none outline-none focus:border-[#7B1FA2] focus:ring-0"
                >
                  <option value="Collaborative Scripting">Collaborative Screenplay & Lore Sourcing</option>
                  <option value="LUT Preset Submission">Apply to Sell Assets on Marketplace</option>
                  <option value="The Vault Alliance">The Vault Member subscription inquiries</option>
                  <option value="Creative Voice Packs License">Custom Speech Voice Pack API License</option>
                  <option value="Invest / Support">Invest in African Storytelling Cinema</option>
                </select>
              </div>

              {/* Message */}
              <div className="space-y-1.5 text-left">
                <label className="text-[9.5px] font-mono text-[#00E5FF] uppercase tracking-widest flex items-center gap-1">
                  <MessageSquare className="h-3 w-3 text-brand-purple" />
                  Pitch message detail outlining variables:
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Draft your pitch, project details, or asset request outline here..."
                  className="w-full bg-zinc-950 border border-white/10 p-3 text-xs text-white rounded-none outline-none focus:border-[#7B1FA2] placeholder-white/20 focus:ring-0"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#00FF66] hover:bg-white text-black font-mono font-black text-xs py-3 rounded-none uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                {isLoading ? (
                  <>
                    <Globe className="h-4 w-4 animate-spin text-black" />
                    TRANSMITTING PARAMETERS...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 text-black" />
                    SUBMIT INQUIRY TRANSMISSION
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

    </div>
  );
}
