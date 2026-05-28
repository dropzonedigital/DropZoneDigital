import React, { useState } from 'react';
import { Order, Currency } from '../types';
import { Mail, CheckCircle, Download, ExternalLink, Printer, Clipboard, Clock, ChevronRight, X } from 'lucide-react';

interface EmailSimulatorProps {
  orders: Order[];
  onClose: () => void;
  selectedCurrency: Currency;
  unreadEmailCount: number;
  onMarkAllAsRead: () => void;
}

export default function EmailSimulator({
  orders,
  onClose,
  selectedCurrency,
  unreadEmailCount,
  onMarkAllAsRead
}: EmailSimulatorProps) {
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(
    orders.length > 0 ? orders[0].id : null
  );
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Default welcome email if no orders placed yet
  const hasOrders = orders.length > 0;
  const currentOrder = orders.find(o => o.id === selectedOrderId) || (hasOrders ? orders[0] : null);

  const handleCopyKey = (key: string) => {
    navigator.clipboard.writeText(key);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const triggerDownloadAction = (fileName: string) => {
    alert(`📥 Sandbox High-Resolution Asset Download Triggered successfully!\nFile: "${fileName}"\nLicense code verified digitally via Secure Cryptographic API.`);
  };

  return (
    <div className="fixed inset-0 bg-black/95 flex items-center justify-center p-4 z-50 overflow-y-auto" id="email-simulator-modal">
      <div 
        className="bg-brand-zinc border border-white/10 text-white rounded-none shadow-2xl max-w-4xl w-full h-[620px] overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Left side sidebar: Mail client inbox lists */}
        <aside className="w-full md:w-80 bg-zinc-950 border-r border-white/10 flex flex-col shrink-0">
          {/* Header */}
          <div className="p-4 border-b border-white/10 flex items-center justify-between bg-zinc-900">
            <div>
              <div className="flex items-center gap-1.5">
                <Mail className="h-4 w-4 text-brand-neon" />
                <h3 className="font-extrabold text-xs text-white tracking-widest font-mono uppercase italic">
                  Creator Mailbox
                </h3>
              </div>
              <p className="text-[9px] text-white/40 mt-0.5 uppercase tracking-wider font-mono">Automated Asset Delivery Logs</p>
            </div>
            
            {/* Unread badge count */}
            {unreadEmailCount > 0 && (
              <span className="bg-brand-neon text-black font-black text-[9px] px-2 py-0.5 rounded-none animate-pulse">
                {unreadEmailCount} New
              </span>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-2.5 space-y-2 bg-[#181a1f]">
            {/* Standard pre-built welcome mailing */}
            <div 
              onClick={() => setSelectedOrderId(null)}
              className={`p-3 rounded-none cursor-pointer transition-colors text-left text-xs border ${selectedOrderId === null ? 'bg-brand-neon/15 border-brand-neon' : 'bg-zinc-900 border-white/5 hover:bg-zinc-800'}`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-black text-brand-neon uppercase text-[9px] tracking-widest font-mono">Marketplace Admin</span>
                <span className="text-[9px] text-white/40 font-mono">May 28, 2026</span>
              </div>
              <p className="font-black text-white truncate text-[11px] leading-tight uppercase tracking-wider italic">Welcome to DropZoneDigital Labs!</p>
              <p className="text-white/50 text-[10px] truncate mt-1">Configure your billing parameters, purchase creative templates...</p>
              <span className="inline-block mt-2 text-[8px] bg-white text-black rounded-none px-1.5 py-0.5 font-mono font-black uppercase tracking-wider">System Bulletin</span>
            </div>

            {/* Dynamic mailing list triggered by checking out simulated purchases */}
            {orders.map((ord) => (
              <div
                key={ord.id}
                onClick={() => setSelectedOrderId(ord.id)}
                className={`p-3 rounded-none cursor-pointer transition-all text-left text-xs border ${selectedOrderId === ord.id ? 'bg-[#00FF66]/15 border-brand-neon ring-2 ring-brand-neon/10' : 'bg-zinc-900 border-[#ffffff]/5 hover:bg-zinc-800'}`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-black text-brand-neon uppercase text-[9px] font-mono tracking-wider">{ord.id}</span>
                  <span className="text-[9px] text-white/40 font-mono">{ord.orderDate}</span>
                </div>
                <p className="font-black text-white truncate text-[11px] leading-tight uppercase tracking-wide italic">🔑 Unlocked: Deliverable Keys & Files</p>
                <p className="text-white/50 text-[10px] truncate mt-1">Thanks for your purchase, {ord.customerName}! Download token is dispatch.</p>
                <div className="flex items-center gap-1.5 mt-2.5 text-[9px] text-[#00FF66] font-bold font-mono uppercase tracking-wider">
                  <CheckCircle className="h-3 w-3 text-[#00FF66] shrink-0" />
                  <span>Success gateway response</span>
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-zinc-900 border-t border-white/10 flex items-center justify-between text-[10px] text-white/40 font-mono uppercase tracking-wider font-bold">
            <span>Client node: Online</span>
            <button 
              onClick={onMarkAllAsRead}
              className="text-brand-neon hover:text-white transition-colors cursor-pointer hover:underline"
            >
              Mark all read
            </button>
          </div>
        </aside>

        {/* Right side panel: Dynamic email body viewer */}
        <section className="flex-1 bg-brand-zinc flex flex-col overflow-hidden text-xs relative text-white">
          
          {/* Header details controller */}
          <div className="p-4 bg-zinc-900 border-b border-white/10 flex items-center justify-between shadow-xs">
            <div className="text-left">
              <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Recipient Inbox Viewer</span>
              <h4 className="font-black text-xs text-white uppercase tracking-wider italic mt-0.5 truncate">
                {selectedOrderId === null 
                  ? 'Welcome to the Developer & Creator Suite'
                  : '🔑 Order Dispatch & Full High-Res Downloads Unlock'}
              </h4>
            </div>

            <button 
              onClick={onClose}
              className="text-white/40 hover:text-brand-neon p-1 bg-zinc-950 border border-white/10 rounded-none cursor-pointer transition-colors"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Email Body Content */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-[#1f2228]">
            {selectedOrderId === null ? (
              // Newsletter layout
              <div className="max-w-2xl mx-auto border border-white/10 rounded-none overflow-hidden shadow-none text-left bg-zinc-950 font-sans text-xs">
                <div className="bg-brand-dark-offset text-white p-6 border-b border-white/10">
                  <h1 className="text-lg font-black tracking-widest text-[#00FF66] font-sans uppercase italic">DropZoneDigital Labs</h1>
                  <p className="text-white/60 text-xs mt-1 font-mono uppercase tracking-wider">Build, preview, and download ultimate digital agency creator assets</p>
                </div>
                
                <div className="p-6 md:p-8 space-y-4 text-white/70 leading-relaxed font-sans font-normal text-[11px]">
                  <p className="text-brand-neon font-black text-xs uppercase tracking-wider italic">Hello Operator,</p>
                  <p>Welcome to our sandbox marketplace designed specifically for modern developers, UX designers, 3D artists, and content producers.</p>
                  <p>Everything you see behaves as a high-fidelity rendering of a live digital product hub. We support multiple currency simulations so developers can inspect pricing across USD, GBP, EUR, CAD, and JPY transparently.</p>
                  
                  <div className="bg-brand-neon/10 border border-brand-neon/20 rounded-none p-4 space-y-2 text-[#00FF66] font-mono uppercase tracking-wider text-[10px]">
                    <p className="font-black italic">🚀 Getting Started is Simple:</p>
                    <ul className="list-disc pl-5 space-y-1.5 text-white/70 tracking-wide leading-relaxed font-sans mt-2 normal-case">
                      <li>Choose products from our catalog (e.g. Zenbook Pro Figma Template or ProArt 3D assets).</li>
                      <li>Adjust location triggers or filter sidebar controls to check dynamic responsiveness metrics.</li>
                      <li>Use the Shopping Cart to select currency and test out payment portals as a customer.</li>
                      <li>Unlock immediately and explore this animated email delivery dashboard panel.</li>
                    </ul>
                  </div>

                  <p className="text-[10px] text-white/30 pt-4 border-t border-white/10 uppercase tracking-widest leading-relaxed">
                    This automated email client simulation is hosted entirely within the frontend layout. Under no circumstances are actual financial payment credentials or real emails requested. Secure transactions are simulated seamlessly.
                  </p>
                </div>
              </div>
            ) : (
              // Real purchase delivery email template
              currentOrder && (
                <div className="max-w-2xl mx-auto border border-white/10 rounded-none overflow-hidden shadow-none text-left bg-zinc-955 font-sans text-xs">
                  {/* Digital Receipt Header */}
                  <div className="bg-brand-dark-offset text-white p-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-white/10">
                    <div>
                      <span className="bg-[#00FF66] text-black font-mono font-black text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-none">
                        Secure Transaction Complete
                      </span>
                      <h2 className="text-base font-black text-white mt-2 uppercase tracking-widest italic">Digital Delivery Confirmed</h2>
                      <p className="text-white/40 text-[9px] font-mono mt-0.5 uppercase tracking-wider">Order Token: {currentOrder.id}</p>
                    </div>
                    
                    <div className="sm:text-right font-mono">
                      <span className="text-[9px] text-white/40 block uppercase font-mono tracking-widest">Invoiced Amount</span>
                      <span className="text-lg font-mono text-brand-neon font-black">
                        {currentOrder.currency}{currentOrder.totalPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>

                  {/* Body details */}
                  <div className="p-6 md:p-8 space-y-6 text-white/85">
                    <div>
                      <p className="text-[#00FF66] font-black text-xs uppercase tracking-wider italic">Dear {currentOrder.customerName},</p>
                      <p className="text-white/60 mt-1.5 leading-relaxed font-sans">Thank you for your purchase on DropZoneDigital Labs! The payment gateway confirmed sandbox authorization. Below, please find your cryptographically secure licenses key codes and direct high-resolution files download links.</p>
                    </div>

                    {/* Cryptographic Licensing Codes Grid */}
                    <div className="space-y-3">
                      <h4 className="text-[10px] font-black text-brand-neon uppercase tracking-widest font-mono border-b border-white/10 pb-1.5 flex items-center justify-between">
                        <span>Unlocked Licensing Credentials</span>
                        <Clipboard className="h-4 w-4 text-[#00FF66] shrink-0" />
                      </h4>

                      <div className="space-y-2.5">
                        {currentOrder.items.map((it) => {
                          const key = currentOrder.licenseKeys[it.productId] || 'KEY-MOCK-UNAVAILABLE-ERROR';
                          
                          return (
                            <div key={it.productId} className="bg-zinc-900 border border-white/5 rounded-none p-3.5 space-y-3">
                              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-left">
                                <div>
                                  <span className="text-xs font-bold text-white uppercase tracking-wider">{it.productName}</span>
                                  <span className="text-[9px] text-white/40 block font-mono uppercase tracking-widest">Digital Asset Package</span>
                                </div>
                                
                                {/* Copy-to-Clipboard Key */}
                                <div className="flex items-center gap-1">
                                  <span className="font-mono text-xs bg-zinc-950 text-[#00FF66] font-bold py-1 px-2.5 rounded-none border border-white/10 select-all tracking-wide">
                                    {key}
                                  </span>
                                  <button
                                    onClick={() => handleCopyKey(key)}
                                    className="px-3 py-1 rounded-none font-black text-[9px] uppercase tracking-wider transition-all cursor-pointer bg-brand-neon border border-brand-neon text-black hover:bg-white hover:border-white focus:outline-none shrink-0"
                                  >
                                    {copiedKey === key ? 'Copied' : 'Copy'}
                                  </button>
                                </div>
                              </div>

                              <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-white/10">
                                <span className="text-[9px] text-white/40 font-mono uppercase tracking-widest">
                                  Format: ZIP (Code + Vectors + PDFs)
                                </span>
                                
                                <button
                                  onClick={() => triggerDownloadAction(it.productName)}
                                  className="bg-brand-neon hover:bg-white text-black font-black text-[9px] uppercase tracking-widest px-3.5 py-1.5 rounded-none flex items-center gap-1 cursor-pointer transition-colors shrink-0"
                                  title="Unlocks complete digital creative folder package files"
                                >
                                  <Download className="h-3.5 w-3.5 stroke-[3]" />
                                  Download High-Res Package
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Operational Metadata receipt parameters */}
                    <div className="bg-white/5 border border-white/10 rounded-none p-4 text-[10px] space-y-1 text-white/80 font-mono">
                      <p className="font-black text-brand-neon flex items-center gap-1.5 leading-none uppercase tracking-wider italic">
                        <Clock className="h-3.5 w-3.5 text-brand-neon" />
                        Automated Delivery Telemetry:
                      </p>
                      <ul className="list-disc pl-5 mt-2 space-y-1 text-white/60">
                        <li>Payment verified securely in USD sandbox ledger format.</li>
                        <li>Automated license key generation dispatched to <strong>{currentOrder.customerEmail}</strong>.</li>
                        <li>High-Resolution Asset Links signed with a 48H safe preview token.</li>
                      </ul>
                    </div>

                    <div className="flex items-center justify-between text-[8px] text-white/30 font-mono pt-4 border-t border-white/10 uppercase tracking-widest">
                      <span>Server Handshakes: 100% Reliable</span>
                      <button 
                        onClick={() => window.print()}
                        className="text-white/40 hover:text-brand-neon flex items-center gap-1 cursor-pointer"
                        title="Print receipt invoice details"
                      >
                        <Printer className="h-3 w-3" />
                        Print Invoice Receipt
                      </button>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>

        </section>

      </div>
    </div>
  );
}
