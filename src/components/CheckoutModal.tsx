import React, { useState } from 'react';
import { Currency, CartItem, Order } from '../types';
import { ShieldCheck, CreditCard, Lock, Terminal, RefreshCw, X, ArrowRight, Sparkles, CheckCircle } from 'lucide-react';

interface CheckoutModalProps {
  cartItems: CartItem[];
  selectedCurrency: Currency;
  onClose: () => void;
  onPurchaseComplete: (order: Order) => void;
  userEmail: string;
}

export default function CheckoutModal({
  cartItems,
  selectedCurrency,
  onClose,
  onPurchaseComplete,
  userEmail
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = useState('dnfassociates');
  const [customerEmail, setCustomerEmail] = useState(userEmail || 'dnfassociates@gmail.com');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'crypto' | 'sandbox'>('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('737');
  const [processing, setProcessing] = useState(false);
  const [errorText, setErrorText] = useState('');

  const cartTotalUSD = cartItems.reduce((acc, item) => acc + (item.product.priceUSD * item.quantity), 0);
  const cartTotalConverted = cartTotalUSD * selectedCurrency.rate;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    if (!customerName.trim() || !customerEmail.trim()) {
      setErrorText('Please specify your billing name and delivery email address.');
      return;
    }

    setProcessing(true);

    // Simulate merchant payment validation
    setTimeout(() => {
      const orderId = `MP-${Math.floor(100000 + Math.random() * 900000)}`;
      const licenseKeys: Record<string, string> = {};

      cartItems.forEach(item => {
        // Generate cryptographic key codes representing safe digital asset retrieval
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let key = 'KEY-';
        for (let i = 0; i < 16; i++) {
          if (i > 0 && i % 4 === 0) key += '-';
          key += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        licenseKeys[item.product.id] = key;
      });

      const newOrder: Order = {
        id: orderId,
        customerName,
        customerEmail,
        items: cartItems.map(item => ({
          productId: item.product.id,
          productName: item.product.name,
          price: item.product.priceUSD,
          currency: 'USD'
        })),
        totalPrice: cartTotalUSD,
        currency: selectedCurrency.symbol,
        orderDate: new Date().toISOString().split('T')[0],
        status: 'Completed',
        licenseKeys
      };

      setProcessing(false);
      onPurchaseComplete(newOrder);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 overflow-y-auto" id="checkout-gateway-modal">
      <div 
        className="bg-brand-zinc border border-white/10 text-white rounded-none shadow-2xl max-w-2xl w-full overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon with Secure badge */}
        <div className="bg-zinc-950 text-white p-6 relative overflow-hidden flex items-center justify-between border-b border-white/10">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-white text-black text-[9px] uppercase font-mono font-black px-2 py-0.5 rounded-none">
                Sandbox Portal
              </span>
              <span className="text-white/40 text-[10px] font-mono flex items-center gap-1 uppercase tracking-wider">
                <Lock className="h-3 w-3 text-brand-neon" /> Secure 256-Bit SSL
              </span>
            </div>
            <h3 className="text-lg font-black mt-2 tracking-wider font-sans uppercase italic">
              DropZoneDigital Gateway Integration
            </h3>
            <p className="text-[#00FF66] font-mono text-[9px] uppercase tracking-wider mt-0.5">
              Simulate dynamic, secure multi-currency asset acquisition
            </p>
          </div>
          <button 
            onClick={onClose}
            className="text-white/40 hover:text-brand-neon p-2 cursor-pointer transition-colors shrink-0"
            aria-label="Close checkout portal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Details splitting order items versus gateway form */}
        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 text-xs text-white/80">
          
          {/* Left panel: Gateway Checkout inputs */}
          <form onSubmit={handleCheckoutSubmit} className="md:col-span-12 lg:col-span-7 space-y-4">
            <h4 className="text-[10px] font-mono font-black uppercase text-brand-neon tracking-widest pb-1 border-b border-white/10 italic">
              1. Customer Delivery Details
            </h4>

            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-black text-white/50 uppercase tracking-widest mb-1.5 italic">
                  Billing Entity Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full bg-zinc-950 border border-white/10 text-white focus:border-brand-neon outline-none rounded-none px-3.5 py-2.5 font-sans font-medium transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-white/50 uppercase tracking-widest mb-1.5 italic font-mono">
                  Delivery Email Address 🔑
                </label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full bg-zinc-950 border border-white/10 text-white focus:border-brand-neon outline-none rounded-none px-3.5 py-2.5 font-mono text-[11px] font-medium transition-colors"
                />
                <span className="text-[9px] text-white/40 mt-1 block uppercase tracking-wider">
                  Automated licensings delivery is sent to this inbox layout instantly.
                </span>
              </div>
            </div>

            <h4 className="text-[10px] font-mono font-black uppercase text-brand-neon tracking-widest pt-2 pb-1 border-b border-white/10 italic">
              2. Secure Payment Gateway Method
            </h4>

            {/* Selection buttons */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`py-2 px-1.5 rounded-none border font-black text-center transition-all cursor-pointer text-[9px] uppercase tracking-wider ${paymentMethod === 'card' ? 'border-brand-neon bg-[#00FF66]/15 text-brand-neon' : 'border-white/10 hover:bg-zinc-900 text-white/60'}`}
              >
                💳 Credit Card
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('crypto')}
                className={`py-2 px-1.5 rounded-none border font-black text-center transition-all cursor-pointer text-[9px] uppercase tracking-wider ${paymentMethod === 'crypto' ? 'border-brand-neon bg-[#00FF66]/15 text-brand-neon' : 'border-white/10 hover:bg-zinc-900 text-white/60'}`}
              >
                🔐 Web3 Token
              </button>
              <button
                type="button"
                onClick={() => setPaymentMethod('sandbox')}
                className={`py-2 px-1.5 rounded-none border font-black text-center transition-all cursor-pointer text-[9px] uppercase tracking-wider ${paymentMethod === 'sandbox' ? 'border-brand-neon bg-[#00FF66]/15 text-brand-neon' : 'border-white/10 hover:bg-zinc-900 text-white/60'}`}
              >
                ⚙️ Free Testing
              </button>
            </div>

            {/* Sub fields according to mode */}
            {paymentMethod === 'card' && (
              <div className="space-y-3 bg-zinc-950 rounded-none p-4 border border-white/5 animate-in fade-in duration-150">
                <div>
                  <label className="block text-[10px] text-white/40 font-mono font-bold uppercase mb-1">
                    Card Number (4242 Test Mode)
                  </label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    className="w-full bg-zinc-900 border border-white/10 px-3 py-2 text-white rounded-none font-mono focus:border-brand-neon outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] text-white/40 font-mono font-bold uppercase mb-1">
                      Expiry
                    </label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      className="w-full bg-zinc-900 border border-white/10 px-3 py-2 text-white rounded-none font-mono text-center focus:border-brand-neon outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-white/40 font-mono font-bold uppercase mb-1">
                      CVC / CVV
                    </label>
                    <input
                      type="text"
                      value={cardCvc}
                      onChange={(e) => setCardCvc(e.target.value)}
                      className="w-full bg-zinc-900 border border-white/10 px-3 py-2 text-white rounded-none font-mono text-center focus:border-brand-neon outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'crypto' && (
              <div className="bg-black text-[#00FF66] border border-white/10 rounded-none p-3 space-y-2 font-mono text-[10px] animate-in fade-in duration-150">
                <div className="flex items-center gap-1.5 text-[11px] text-[#00FF66] font-black uppercase border-b border-white/5 pb-1.5">
                  <Terminal className="h-3.5 w-3.5 text-brand-[#00FF66] animate-pulse shrink-0" />
                  <span>Smart Wallet Sandbox Chain</span>
                </div>
                <p>Deploying smart licensing contract on decentralized ledger node: 100% encrypted.</p>
                <div className="bg-zinc-950 p-2 rounded-none text-white/50 text-[10px] select-all truncate border border-white/15 font-mono">
                  Wallet Address: 0x4DFAssoc777V1vob00kZenB00k...
                </div>
              </div>
            )}

            {paymentMethod === 'sandbox' && (
              <div className="bg-[#00FF66]/10 text-brand-neon p-4 rounded-none border border-brand-neon/20 flex gap-2.5 items-start text-[11px] animate-in fade-in duration-150 uppercase tracking-wide font-mono">
                <span>⚡</span>
                <div>
                  <p className="font-extrabold text-white">Instant Sandbox Bypass</p>
                  <p className="mt-0.5 text-white/60 font-sans normal-case leading-relaxed font-medium">Skips numerical card processing. Ideal for immediate review of checkout and automated email dispatch sequences.</p>
                </div>
              </div>
            )}

            {errorText && (
              <p className="text-rose-500 font-bold text-xs mt-2 font-mono uppercase tracking-wide">{errorText}</p>
            )}

            <button
              type="submit"
              disabled={processing}
              className="w-full bg-[#00FF66] hover:bg-white text-black font-black text-xs py-3 px-4 rounded-none transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed mt-4 uppercase tracking-widest font-mono"
              id="confirm-submit-payment"
            >
              {processing ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin text-black" />
                  Encrypting Gateway Handshakes...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4 text-black stroke-[3]" />
                  Confirm Multi-currency Payment ({selectedCurrency.symbol}{cartTotalConverted.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })})
                  <ArrowRight className="h-4 w-4 text-black stroke-[3]" />
                </>
              )}
            </button>
          </form>

          {/* Right panel: Order item cost breakdown */}
          <div className="md:col-span-12 lg:col-span-5 bg-zinc-950 border border-white/10 rounded-none p-5 shadow-none h-fit space-y-4 text-white">
            <h4 className="text-[10px] font-mono font-black uppercase text-white/50 tracking-widest pb-1 border-b border-white/10 italic">
              Your Shopping Basket
            </h4>

            <div className="space-y-3 max-h-48 overflow-y-auto scrollbar-thin">
              {cartItems.map((item) => (
                <div key={item.product.id} className="flex gap-2.5 items-start justify-between">
                  <div className="flex-1 text-left min-w-0">
                    <p className="font-bold text-white text-[11px] uppercase tracking-wide truncate max-w-[150px]">{item.product.name}</p>
                    <p className="text-white/40 text-[9px] uppercase tracking-widest font-mono">{item.product.category}</p>
                    <p className="text-[9px] text-[#00FF66] font-mono font-bold mt-0.5 uppercase tracking-wider">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right font-mono text-xs text-white font-bold shrink-0">
                    {selectedCurrency.symbol}{Math.round(item.product.priceUSD * selectedCurrency.rate * item.quantity).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 pt-4 space-y-2 font-sans text-[11px]">
              <div className="flex justify-between text-white/50 uppercase tracking-wider font-bold">
                <span>Base Subtotal (USD):</span>
                <span className="font-mono text-white">${cartTotalUSD.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-white/50 uppercase tracking-wider font-bold">
                <span>Exchange Rate:</span>
                <span className="font-mono text-white">1 USD = {selectedCurrency.rate} {selectedCurrency.code}</span>
              </div>
              
              <div className="border-t border-white/10 pt-3 flex justify-between items-center text-white font-black uppercase text-[11px] font-mono tracking-widest">
                <span className="text-xs uppercase">Payable Balance:</span>
                <span className="text-base font-mono text-brand-neon font-black italic">
                  {selectedCurrency.symbol}{cartTotalConverted.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
            </div>

            {/* Trust symbols */}
            <div className="bg-brand-zinc border border-white/10 p-3 rounded-none flex items-center gap-3 text-[9px] text-white/60 text-left font-sans leading-relaxed">
              <ShieldCheck className="h-5 w-5 text-brand-neon shrink-0 animate-pulse" />
              <div>
                <strong className="text-white font-bold uppercase tracking-wider block font-mono">Automatic digital dispatch</strong>
                <span className="text-white/40">Files, PDFs, source codes, and license keys unlock in your browser immediately after checkout gateway processes.</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
