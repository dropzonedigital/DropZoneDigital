import React, { useState } from 'react';
import { Check, ShieldCheck, Sparkles, AlertCircle, ShoppingBag, Lock, HelpCircle, UserCheck, Flame, CreditCard } from 'lucide-react';
import { Currency } from '../types';

interface TheVaultViewProps {
  selectedCurrency: Currency;
}

export default function TheVaultView({ selectedCurrency }: TheVaultViewProps) {
  const [activeFrequency, setActiveFrequency] = useState<'monthly' | 'annually'>('monthly');
  const [simulatedAccountState, setSimulatedAccountState] = useState<'free' | 'subscribed' | 'subscribing' | 'failed'>('free');
  const [selectedPlanName, setSelectedPlanName] = useState('');

  const plans = [
    {
      name: 'Creative Aspirant',
      priceUSD: 0,
      badge: 'FREE DEMO',
      color: 'border-white/10 text-white/50',
      description: 'Test environment nodes, browse standard media trailers, and review public prompt matrices.',
      features: [
        'Explore Public Cinematic Home Page',
        'Stream public teaser videos',
        'Simulate basic checkout basket',
        'Consult Collapsible AI Mentor Chatbot',
        'Standard sandboxed storage constraints'
      ],
      actionLabel: 'Active Entry Node'
    },
    {
      name: 'Sovereign Storyteller',
      priceUSD: 29,
      badge: 'POPULAR CORE',
      color: 'border-brand-purple/60 shadow-[0_0_20px_rgba(123,31,162,0.15)] text-[#00E5FF]',
      description: 'Acquire complete core LUT premium packs, download production screenplays, and access non-public storytelling lore.',
      features: [
        'Everything in Aspirant Tier',
        'Premium high-res media item previews',
        'Unlock Sahara preset asset downloads',
        'Unlimited AI Chatbot konsult answers',
        '100+ Midjourney prompt templates',
        'Offline PDF storytelling outlines',
        'Simulated Trade Assurance guarantee'
      ],
      actionLabel: 'Acquire Master Key'
    },
    {
      name: 'Cinematic Guild Master',
      priceUSD: 89,
      badge: 'ENTERPRISE TERMINAL',
      color: 'border-brand-gold/60 text-brand-gold',
      description: 'For animation studios, sovereign directors, and premium full-stack digital asset architects looking for high-fidelity assets.',
      features: [
        'Everything in Storyteller Master Key',
        'Commercial royalty-free sound licenses',
        'Neural custom speech voices key injection',
        'Private procedural raw rendering profiles',
        'Priority feature requests queue',
        'Administrative dashboard telemetry',
        'Collaborative multi-user folder access'
      ],
      actionLabel: 'Provision Terminal access'
    }
  ];

  const handleSubscribeSimulate = (planName: string, priceUSD: number) => {
    if (priceUSD === 0) return;
    setSimulatedAccountState('subscribing');
    setSelectedPlanName(planName);

    // Simulate high-voltage payment clearing
    setTimeout(() => {
      setSimulatedAccountState('subscribed');
    }, 1800);
  };

  const clearSubscription = () => {
    setSimulatedAccountState('free');
    setSelectedPlanName('');
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-300 text-left font-sans" id="vault-view-container">
      
      {/* SECTION HEADER SPEC */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-4">
        <div className="text-left">
          <span className="text-[9px] text-[#00E5FF] font-black uppercase tracking-widest font-mono">Vault Memberships Packages</span>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase italic tracking-wider font-display">THE VAULT TERMINAL</h1>
        </div>
        <p className="text-xs text-white/40 max-w-sm mt-1 sm:mt-0 leading-tight">
          Upgrade to creative matrices. Secure sovereign licenses, high-fidelity sound folders, and custom screenwriting templates instantly.
        </p>
      </div>

      {/* RENDER FREQUENCY TOGGLE IN THE VAULT */}
      <div className="flex justify-center" id="vault-period-toggle">
        <div className="inline-flex bg-zinc-950 p-1 border border-white/10">
          <button
            onClick={() => setActiveFrequency('monthly')}
            className={`px-4 py-1.5 text-[9px] font-mono font-black uppercase tracking-widest cursor-pointer ${
              activeFrequency === 'monthly' ? 'bg-brand-purple text-white' : 'text-white/40 hover:text-white'
            }`}
          >
            BI-WEEKLY BILLING // MON
          </button>
          
          <button
            onClick={() => setActiveFrequency('annually')}
            className={`px-4 py-1.5 text-[9px] font-mono font-[#00E5FF] font-black uppercase tracking-widest flex items-center gap-1 cursor-pointer ${
              activeFrequency === 'annually' ? 'bg-brand-purple text-white' : 'text-white/40 hover:text-white'
            }`}
          >
            ANNUAL DIRECT RELEASES
            <span className="bg-brand-neon text-black text-[7.5px] font-sans font-black px-1 py-0.5 uppercase tracking-normal">
              -25%
            </span>
          </button>
        </div>
      </div>

      {/* PLAN PRICING MATRIX GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="vault-pricing-matrix">
        {plans.map((plan) => {
          // Local converted price
          const priceMultiplier = activeFrequency === 'annually' ? 10 : 1;
          const discountMultiplier = activeFrequency === 'annually' ? 0.9 : 1;
          const origPriceInUSD = plan.priceUSD * priceMultiplier * discountMultiplier;
          const localPrice = Math.round(origPriceInUSD * selectedCurrency.rate);

          const isPopular = plan.badge === 'POPULAR CORE';

          return (
            <div 
              key={plan.name}
              className={`bg-[#121217] border flex flex-col justify-between group overflow-hidden relative ${plan.color}`}
            >
              {/* Corner popular highlight */}
              {isPopular && (
                <div className="absolute top-2.5 right-2.5 bg-brand-neon text-black text-[7.5px] font-mono font-black px-2 py-0.5 uppercase tracking-widest select-none">
                  RECOMMENDED PLATFORM CORE
                </div>
              )}

              {/* Upper Package head */}
              <div className="p-6 text-left space-y-4">
                <div>
                  <span className="text-[8px] text-brand-gold font-mono uppercase tracking-widest block font-black">
                    {plan.badge}
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-white uppercase italic tracking-wider mt-0.5 font-display">
                    {plan.name}
                  </h3>
                  <p className="text-[10.5px] text-white/50 leading-relaxed font-sans font-light mt-1 min-h-[46px]">
                    {plan.description}
                  </p>
                </div>

                {/* Local Price tag */}
                <div className="flex items-baseline gap-1.5 pt-3 border-t border-white/5">
                  <span className="text-3xl font-black font-mono text-white">
                    {selectedCurrency.symbol}{localPrice.toLocaleString()}
                  </span>
                  <span className="text-[10px] text-white/40 tracking-wider font-mono">
                    / {activeFrequency === 'monthly' ? 'month' : 'year'}
                  </span>
                </div>

                {/* Plan checklists */}
                <ul className="space-y-2 pt-4 border-t border-white/5 text-[11px] text-white/70">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2 max-w-full">
                      <Check className="h-3.5 w-3.5 text-brand-neon shrink-0 mt-0.5" />
                      <span className="font-light leading-snug break-words">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Secure simulated upgrade actions */}
              <div className="p-6 bg-zinc-950/80 border-t border-white/5 mt-6">
                {plan.priceUSD === 0 ? (
                  <button
                    disabled
                    className="w-full bg-zinc-900 text-white/30 font-mono text-[9.5px] py-2.5 px-4 uppercase tracking-widest cursor-not-allowed border border-white/5"
                  >
                    Entry Node Provisioned
                  </button>
                ) : (
                  <button
                    onClick={() => handleSubscribeSimulate(plan.name, origPriceInUSD)}
                    className={`w-full font-mono text-[9px] font-black uppercase tracking-widest py-3 px-4 transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:scale-103 ${
                      isPopular 
                        ? 'bg-[#00FF66] text-black hover:bg-white shadow-[0_0_15px_rgba(0,255,102,0.3)]' 
                        : 'bg-brand-purple text-white hover:bg-brand-blue border border-white/10'
                    }`}
                  >
                    <CreditCard className="h-3.5 w-3.5 shrink-0" />
                    {plan.actionLabel}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* SIMULATED ACCOUNT STATE HUD DISPLAY */}
      {simulatedAccountState !== 'free' && (
        <div className="bg-brand-dark-offset border border-[#00FF66] p-6 text-left relative overflow-hidden" id="subscription-clearing-modal">
          
          {/* Subtle green ambient light */}
          <div className="absolute right-0 top-0 bottom-0 bg-[#00FF66]/5 w-24 blur-xl pointer-events-none" />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-[#00FF66]/10 border border-[#00FF66]/30 shrink-0">
                <ShieldCheck className="h-6 w-6 text-brand-neon animate-pulse" />
              </div>

              <div className="space-y-1">
                <span className="text-[8px] font-mono text-brand-gold uppercase tracking-widest block font-black">
                  SANDBOX CLEARANCE PROTOCOL
                </span>
                
                {simulatedAccountState === 'subscribing' ? (
                  <h3 className="text-sm font-black text-white uppercase italic">
                    Allocating Secure Tokens for <strong className="text-brand-blue">{selectedPlanName}</strong>...
                  </h3>
                ) : (
                  <h3 className="text-sm font-black text-white uppercase italic">
                    Successfully Subscribed to <strong className="text-brand-neon">{selectedPlanName}</strong> !
                  </h3>
                )}

                <p className="text-[11px] text-white/50 leading-relaxed font-sans font-light max-w-xl">
                  {simulatedAccountState === 'subscribing' 
                    ? 'Transmitting cryptographic mock keys to routing centers. Please hold for direct clearance clearance...' 
                    : 'System clearance is matching perfectly. Digital folders licenses are authorized. Instant welcome invoice was dispatched to your simulated Mail inbox! Browse email sandbox to explore!'}
                </p>
              </div>
            </div>

            {simulatedAccountState === 'subscribed' && (
              <button
                onClick={clearSubscription}
                className="bg-rose-900 hover:bg-rose-600 text-white font-mono text-[9px] font-black uppercase tracking-widest py-2 px-3 self-start sm:self-center cursor-pointer"
              >
                Reset License Simulation
              </button>
            )}
          </div>
        </div>
      )}

      {/* SECURITY SANDBOX EXPLANATIVE NOTES */}
      <div className="bg-brand-zinc p-6 border border-white/10 text-white/80 space-y-2">
        <h4 className="text-xs font-black uppercase tracking-widest text-[#00E5FF] font-mono flex items-center gap-1.5 leading-none">
          <Lock className="w-3.5 h-3.5" /> Direct Merchant Security Guarantee
        </h4>
        <p className="text-[11px] leading-relaxed font-light font-sans text-white/60">
          This payment matrix simulates custom Gumroad Stripe gateways directly. All subscription triggers issue dummy email responses straight to your in-app simulated mailbox folders (accessible by clicking the Envelope icon in the head header). No real fiscal currency ledger accounts are authorized during sandbox operations.
        </p>
      </div>

    </div>
  );
}
