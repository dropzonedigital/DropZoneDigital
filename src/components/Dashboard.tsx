import React, { useState } from 'react';
import { Currency, Order, Product, Review } from '../types';
import { SALES_TRENDS } from '../data';
import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  DollarSign, 
  CheckCircle, 
  Clock, 
  X, 
  User, 
  Tag, 
  Sparkles
} from 'lucide-react';

interface DashboardProps {
  orders: Order[];
  products: Product[];
  reviews: Review[];
  onDeleteReview: (id: string) => void;
  selectedCurrency: Currency;
  onClose: () => void;
  ordersCount: number;
}

export default function Dashboard({
  orders,
  products,
  reviews,
  onDeleteReview,
  selectedCurrency,
  onClose,
  ordersCount
}: DashboardProps) {
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<'analytics' | 'orders' | 'reviews' | 'products'>('analytics');
  const [reviewReplies, setReviewReplies] = useState<Record<string, string>>({});
  const [pendingReply, setPendingReply] = useState<Record<string, string>>({});

  // Calculations
  const baseRevenueUSD = SALES_TRENDS.reduce((sum, s) => sum + s.revenueUSD, 0);
  const simulationOrdersUSD = orders.reduce((sum, o) => {
    return sum + o.totalPrice;
  }, 0);

  const totalRevenueUSD = baseRevenueUSD + simulationOrdersUSD;
  const totalCompletedSales = SALES_TRENDS.reduce((sum, s) => sum + s.salesCount, 0) + orders.length;
  const averageConversionRate = 4.3; // percentage

  // Currency converted revenue
  const convertedRevenue = (totalRevenueUSD * selectedCurrency.rate).toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });

  // Category sales tracking spreadsheet
  const categorySales = products.reduce((acc, p) => {
    acc[p.category] = (acc[p.category] || 0) + (p.soldCount * p.priceUSD);
    return acc;
  }, {} as Record<string, number>);

  const handleSendReply = (reviewId: string) => {
    if (!pendingReply[reviewId]?.trim()) return;
    setReviewReplies(prev => ({
      ...prev,
      [reviewId]: pendingReply[reviewId]
    }));
    setPendingReply(prev => ({
      ...prev,
      [reviewId]: ''
    }));
  };

  // SVG Chart Dimensions & Computations
  const chartHeight = 160;
  const chartWidth = 500;
  const statsList = SALES_TRENDS;
  const maxRevenueUSD = Math.max(...statsList.map(s => s.revenueUSD));

  // Build SVG polyline points
  const points = statsList.map((stat, idx) => {
    const x = (idx / (statsList.length - 1)) * (chartWidth - 40) + 20;
    const y = chartHeight - ((stat.revenueUSD / maxRevenueUSD) * (chartHeight - 40) + 20);
    return { x, y, label: stat.date, value: stat.revenueUSD };
  });

  const polylineStr = points.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <div 
      className="bg-brand-zinc border border-white/10 p-4 md:p-8 shadow-none max-w-7xl mx-auto animate-in fade-in zoom-in-95 duration-200 text-white"
      id="dashboard-merchant-workspace"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 border-b border-white/10 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="bg-white text-black text-[9px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-none font-black">
              Admin Control Panel
            </span>
            <span className="h-1.5 w-1.5 bg-brand-neon animate-pulse"></span>
            <span className="text-[10px] text-white/40 font-mono font-bold uppercase tracking-wider">Live System Coordinates</span>
          </div>
          <h1 className="text-xl font-black text-white tracking-widest uppercase italic mt-1 font-sans">
            DropZoneDigital Terminal & Analytics
          </h1>
          <p className="text-white/50 text-xs mt-1 leading-relaxed">
            Monitor real-time download logs, process transaction review moderations, and configure dynamic product pricing rules.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-zinc-950 hover:bg-white text-white hover:text-black border border-white/10 rounded-none text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-none"
          >
            <X className="h-4 w-4" />
            Exit Dashboard
          </button>
        </div>
      </div>

      {/* KPI Stats Widgets Group */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" id="dashboard-kpi-grid">
        {/* Total Revenue */}
        <div className="bg-zinc-950 border border-white/10 p-5 rounded-none shadow-none relative overflow-hidden group">
          <div className="absolute right-4 top-4 bg-[#00FF66]/10 text-brand-neon p-2.5 rounded-none">
            <DollarSign className="h-5 w-5" />
          </div>
          <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">Total Store Revenues</span>
          <h3 className="text-2xl font-black text-white mt-2 font-mono uppercase tracking-wider italic">
            {selectedCurrency.symbol}{convertedRevenue}
          </h3>
          <div className="flex items-center gap-1.5 text-brand-neon mt-1 font-mono uppercase tracking-wider text-[10px] font-bold">
            <TrendingUp className="h-3 w-3 text-brand-neon" />
            <span>+24.5% OVER LAST CYCLE</span>
          </div>
        </div>

        {/* Sales Completed */}
        <div className="bg-zinc-950 border border-white/10 p-5 rounded-none shadow-none relative overflow-hidden group">
          <div className="absolute right-4 top-4 bg-[#00FF66]/10 text-brand-neon p-2.5 rounded-none">
            <ShoppingBag className="h-5 w-5" />
          </div>
          <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">Completed Orders</span>
          <h3 className="text-2xl font-black text-white mt-2 font-mono uppercase tracking-wider italic">
            {totalCompletedSales}
          </h3>
          <div className="flex items-center gap-1.5 text-brand-neon mt-1 font-mono uppercase tracking-wider text-[10px] font-bold">
            <CheckCircle className="h-3 w-3 text-brand-neon" />
            <span>100% DISPATCH CONFIRM</span>
          </div>
        </div>

        {/* Global Conversion Code */}
        <div className="bg-zinc-950 border border-white/10 p-5 rounded-none shadow-none relative overflow-hidden group">
          <div className="absolute right-4 top-4 bg-[#00FF66]/10 text-brand-neon p-2.5 rounded-none">
            <Users className="h-5 w-5" />
          </div>
          <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">Avg. Conversion Rate</span>
          <h3 className="text-2xl font-black text-white mt-2 font-mono uppercase tracking-wider italic">
            {averageConversionRate}%
          </h3>
          <div className="flex items-center gap-1.5 text-[#00FF66]/80 mt-1 font-mono uppercase tracking-wider text-[10px] font-bold">
            <Sparkles className="h-3 w-3" />
            <span>TOP 5% DIGITAL ASSETS</span>
          </div>
        </div>

        {/* Active Products and Offers */}
        <div className="bg-zinc-950 border border-white/10 p-5 rounded-none shadow-none relative overflow-hidden group">
          <div className="absolute right-4 top-4 bg-[#00FF66]/10 text-brand-neon p-2.5 rounded-none">
            <Tag className="h-5 w-5" />
          </div>
          <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest block">Active Creator Vault</span>
          <h3 className="text-2xl font-black mt-2 font-mono uppercase tracking-wider italic text-brand-neon">
            {products.length} Items Listed
          </h3>
          <div className="flex items-center gap-1.5 text-[#00FF66]/80 mt-1 font-mono uppercase tracking-wider text-[10px] font-bold">
            <Clock className="h-3 w-3" />
            <span>LAST SYNC: JUST NOW</span>
          </div>
        </div>
      </div>

      {/* Internal Navigation tabs */}
      <div className="flex border-b border-white/10 mb-6 overflow-x-auto select-none" id="dashboard-tabs">
        <button
          onClick={() => setActiveTab('analytics')}
          className={`px-4 py-2.5 font-bold text-xs font-mono tracking-widest uppercase border-b-2 transition-all cursor-pointer ${activeTab === 'analytics' ? 'border-brand-neon text-brand-neon italic' : 'border-transparent text-white/40 hover:text-white'}`}
        >
          General Statistics
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2.5 font-bold text-xs font-mono tracking-widest uppercase border-b-2 transition-all cursor-pointer relative ${activeTab === 'orders' ? 'border-brand-neon text-brand-neon italic' : 'border-transparent text-white/40 hover:text-white'}`}
        >
          Customer Sales Log
          {orders.length > 0 && (
            <span className="ml-2 px-1.5 py-0.5 bg-brand-neon text-black rounded-none text-[9px] font-mono font-black animate-bounce">
              {orders.length} NEW
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('reviews')}
          className={`px-4 py-2.5 font-bold text-xs font-mono tracking-widest uppercase border-b-2 transition-all cursor-pointer ${activeTab === 'reviews' ? 'border-brand-neon text-brand-neon italic' : 'border-transparent text-white/40 hover:text-white'}`}
        >
          Reviews Moderate
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2.5 font-bold text-xs font-mono tracking-widest uppercase border-b-2 transition-all cursor-pointer ${activeTab === 'products' ? 'border-brand-neon text-brand-neon italic' : 'border-transparent text-white/40 hover:text-white'}`}
        >
          Vault Discounter
        </button>
      </div>

      {/* Active Tab rendering */}
      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="dashboard-analytics-tab">
          {/* Main Sales Trend Line Chart */}
          <div className="bg-zinc-950 border border-white/10 p-6 lg:col-span-2 shadow-none text-white flex flex-col justify-between">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h4 className="text-xs font-black text-white uppercase tracking-wider italic font-sans animate-pulse">Storefront Revenue curve (past 7 days)</h4>
                <p className="text-[10px] text-white/50 font-sans mt-0.5 uppercase tracking-wide">Gross sales volume coordinates, calculated aggregate index</p>
              </div>
              <div className="text-right font-mono">
                <span className="text-[9px] uppercase font-bold text-brand-neon block">7-Day Peak Revenue</span>
                <span className="text-xs font-bold text-[#00FF66]">${maxRevenueUSD.toLocaleString()}</span>
              </div>
            </div>

            {/* Custom SVG Line Chart rendering matching visual design specifications */}
            <div className="relative bg-[#0e1013] border border-white/5 p-4">
              <svg 
                viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
                className="w-full h-48 overflow-visible"
                aria-label="Daily sales revenue trend line chart"
              >
                {/* Defs for gradient glow underneath the trend line */}
                <defs>
                  <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00FF66" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#00FF66" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Grid guidelines */}
                {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
                  const y = 20 + ratio * (chartHeight - 40);
                  return (
                    <line 
                      key={i} 
                      x1="20" 
                      y1={y} 
                      x2={chartWidth - 25} 
                      y2={y} 
                      stroke="#1e2126" 
                      strokeWidth="1" 
                    />
                  );
                })}

                {/* Shp Glow polygon */}
                <polygon
                  points={`20,${chartHeight - 20} ${points.map(p => `${p.x},${p.y}`).join(' ')} ${chartWidth - 20},${chartHeight - 20}`}
                  fill="url(#chartGlow)"
                />

                {/* Trend line */}
                <polyline
                  fill="none"
                  stroke="#00FF66"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={polylineStr}
                />

                {/* Circle Intersect nodes */}
                {points.map((pt, i) => (
                  <g key={i} className="group/node">
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="4"
                      fill="#000000"
                      stroke="#00FF66"
                      strokeWidth="2.5"
                    />
                    {/* Tooltip showing amount */}
                    <text
                      x={pt.x}
                      y={pt.y - 12}
                      textAnchor="middle"
                      className="text-[9px] font-mono font-black fill-brand-neon select-none"
                    >
                      ${pt.value.toLocaleString()}
                    </text>
                  </g>
                ))}

                {/* X labels */}
                {points.map((pt, i) => (
                  <text
                    key={i}
                    x={pt.x}
                    y={chartHeight - 3}
                    textAnchor="middle"
                    className="text-[9px] font-black font-mono fill-white/45"
                  >
                    {pt.label}
                  </text>
                ))}
              </svg>
            </div>

            <div className="border-t border-white/5 pt-4 flex items-center justify-between text-[9px] text-white/40 font-mono tracking-wider uppercase">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 bg-[#00FF66] shrink-0"></span>
                Autogenerated sales indexes
              </span>
              <span>Secure Multi-currency billing node synced</span>
            </div>
          </div>

          {/* Category Contributions */}
          <div className="bg-zinc-950 border border-white/10 rounded-none p-6 shadow-none flex flex-col justify-between text-white">
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wider italic text-xs mb-1">Asset Category Share</h4>
              <p className="text-white/40 text-[10px] mb-6 uppercase tracking-wide">Aggregate license invoice revenue by classification indices</p>

              <div className="space-y-4">
                {Object.entries(categorySales).map(([cat, amountUSD], index) => {
                  const percent = Math.min(100, Math.round((amountUSD / (totalRevenueUSD || 1)) * 100));
                  return (
                    <div key={cat} className="space-y-1 text-left">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-white/80 uppercase text-[10px] tracking-wider">{cat}</span>
                        <span className="font-mono font-black text-[#00FF66] text-[10px]">
                          {percent}% (${(amountUSD * selectedCurrency.rate).toLocaleString(undefined, { maximumFractionDigits: 0 })})
                        </span>
                      </div>
                      <div className="w-full bg-zinc-950 border border-white/5 h-2 rounded-none overflow-hidden">
                        <div className="bg-[#00FF66] h-full rounded-none transition-all" style={{ width: `${percent}%` }}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-[#00FF66]/10 rounded-none p-4 mt-6 border border-brand-neon/20 text-[#00FF66] text-[10px] uppercase tracking-wide font-mono leading-relaxed">
              📢 <strong className="text-white">Trend Flag</strong>: SaaS Dashboards generated <strong>Zenbook Pro 14 Duo</strong> coordinates of 54% total storefront volume. Highly recommend releasing additional visual packs.
            </div>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div className="bg-zinc-950 border border-white/10 rounded-none p-6 shadow-none overflow-x-auto text-white" id="dashboard-orders-list">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wide italic text-xs">Simulated Orders Feed</h4>
              <p className="text-white/40 text-[10px] uppercase mt-0.5">List of modular store purchases processed during user checkout test nodes</p>
            </div>
            <div className="bg-white text-black font-black font-mono text-[9px] uppercase px-3 py-1 rounded-none tracking-widest">
              {orders.length} test packages logged
            </div>
          </div>

          {orders.length === 0 ? (
            <div className="text-center py-12 text-white/30 font-mono uppercase tracking-widest">
              <ShoppingBag className="h-8 w-8 mx-auto text-white/20 mb-2.5" />
              <p className="text-xs font-black">No simulated client checkouts generated yet.</p>
              <p className="text-[10px] text-white/20 max-w-sm mx-auto mt-1 normal-case font-sans">Switch to Consumer viewpoint in the navigation, add files to your shopping bag and authorize sandbox payment gateway.</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse text-xs text-white/80">
              <thead>
                <tr className="bg-zinc-900 text-white/50 font-mono border-b border-white/10 uppercase text-[9px] tracking-widest">
                  <th className="p-3.5">Order Token</th>
                  <th className="p-3.5">Subscriber Info</th>
                  <th className="p-3.5">Delivered Asset Title</th>
                  <th className="p-3.5">Total Paid Index</th>
                  <th className="p-3.5">License Vault Key</th>
                  <th className="p-3.5">Integrity Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-sans">
                {orders.map((ord) => (
                  <tr key={ord.id} className="border-b border-white/5 hover:bg-[#00FF66]/10 transition-colors">
                    <td className="p-3.5 font-mono font-black text-brand-neon uppercase font-bold text-[11px]">{ord.id}</td>
                    <td className="p-3.5 text-left">
                      <p className="font-black text-white uppercase tracking-wider text-[11px]">{ord.customerName}</p>
                      <p className="text-white/40 text-[9px] font-mono leading-none mt-0.5">{ord.customerEmail}</p>
                    </td>
                    <td className="p-3.5 space-y-1">
                      {ord.items.map((it, idx) => (
                        <div key={idx} className="flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 bg-brand-neon rounded-none shrink-0"></span>
                          <span className="font-bold text-white uppercase text-[10px] tracking-wide">{it.productName}</span>
                        </div>
                      ))}
                    </td>
                    <td className="p-3.5 font-mono font-black text-white">
                      {ord.currency}{ord.totalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="p-3.5">
                      <div className="space-y-1 select-all">
                        {Object.entries(ord.licenseKeys).map(([pId, key]) => (
                          <div key={pId} className="bg-zinc-900 border border-white/10 text-brand-neon font-mono text-[9px] py-1 px-2.5 rounded-none flex items-center justify-between gap-1.5 w-full">
                            <span>{key}</span>
                            <CheckCircle className="h-3 w-3 text-[#00FF66] shrink-0" />
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="p-3.5">
                      <span className="bg-[#00FF66]/20 text-brand-neon text-[9px] font-black py-1 px-3 rounded-none inline-flex items-center gap-1 leading-none shadow-none uppercase tracking-widest font-mono">
                        <CheckCircle className="h-2.5 w-2.5 stroke-[3]" />
                        Delivered
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="bg-zinc-950 border border-white/10 p-6 rounded-none shadow-none text-white text-left" id="dashboard-reviews-list">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wide italic text-xs">Reviews & Ratings Moderator</h4>
              <p className="text-white/40 text-[10px] mt-0.5">Author verification credentials, spam metrics moderation and support client responses</p>
            </div>
            <div className="bg-[#00FF66]/10 border border-brand-neon/30 text-brand-neon text-[9px] font-black px-3 py-1 rounded-none font-mono uppercase tracking-widest">
              {reviews.length} total write-ups listed
            </div>
          </div>

          <div className="space-y-4">
            {reviews.map((rev) => {
              const matchedProduct = products.find(p => p.id === rev.productId);

              return (
                <div key={rev.id} className="border border-white/5 rounded-none p-4 hover:border-brand-neon transition-all bg-zinc-900/60">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5 mb-2.5 text-left">
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-black text-white uppercase tracking-wider">{rev.userName}</span>
                        <span className="text-[9px] font-mono text-white/40 font-bold uppercase">({rev.userEmail})</span>
                        {rev.verified && (
                          <span className="bg-white text-black text-[8px] font-black px-1.5 py-0.5 rounded-none uppercase font-mono tracking-wider">
                            Verified Purchase
                          </span>
                        )}
                      </div>
                      <p className="text-[10px] text-white/50 mt-1 uppercase tracking-wide font-mono">
                        Target Asset Source:{' '}
                        <span className="text-[#00FF66] font-bold">
                          {matchedProduct ? matchedProduct.name : rev.productId}
                        </span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex text-amber-400 text-xs tracking-wider">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span key={i} className="text-sm">{i < rev.rating ? '★' : '☆'}</span>
                        ))}
                      </div>
                      <span className="text-[9px] text-white/40 font-mono font-bold">{rev.date}</span>
                    </div>
                  </div>

                  <p className="font-sans text-xs text-white/90 leading-relaxed italic border-l-2 border-brand-neon pl-3 py-1 mt-2 mb-2">"{rev.comment}"</p>

                  {/* Reply element logged */}
                  {reviewReplies[rev.id] ? (
                    <div className="bg-[#00FF66]/10 border border-[#00FF66]/20 rounded-none p-3.5 mt-3 ml-4 text-[11px] font-mono uppercase tracking-wide text-brand-neon">
                      <p className="font-black flex items-center gap-1">
                        <User className="h-3.5 w-3.5" />
                        Official support feedback:
                      </p>
                      <p className="text-white mt-1 italic normal-case font-sans">"{reviewReplies[rev.id]}"</p>
                    </div>
                  ) : (
                    <div className="mt-3 ml-4 flex gap-2 items-center">
                      <input
                        type="text"
                        placeholder="Type official merchant response log info..."
                        value={pendingReply[rev.id] || ''}
                        onChange={(e) => setPendingReply(prev => ({ ...prev, [rev.id]: e.target.value }))}
                        className="bg-zinc-900 border border-white/10 w-full text-xs text-white font-mono px-3 py-2 rounded-none focus:outline-none focus:border-brand-neon outline-none"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSendReply(rev.id);
                        }}
                      />
                      <button
                        onClick={() => handleSendReply(rev.id)}
                        className="bg-brand-neon hover:bg-white text-black font-black text-[10px] px-3.5 py-1.5 rounded-none cursor-pointer transition-colors uppercase tracking-widest font-mono shrink-0"
                      >
                        Reply
                      </button>
                    </div>
                  )}

                  <div className="flex justify-end gap-2.5 mt-3 pt-2.5 w-full border-t border-white/5 text-[9px] font-mono uppercase tracking-wider font-bold">
                    <button 
                      onClick={() => onDeleteReview(rev.id)}
                      className="text-rose-450 hover:text-rose-500 transition-colors cursor-pointer"
                    >
                      Delete Review
                    </button>
                    <span className="text-white/25">|</span>
                    <button className="text-white/40 hover:text-brand-neon transition-colors cursor-pointer">
                      Flag as Spam
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'products' && (
        <div className="bg-zinc-950 border border-white/10 p-6 rounded-none shadow-none text-white text-left font-sans" id="dashboard-products-vault">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-wide italic text-xs">Dynamic Vault Discounter Controller</h4>
              <p className="text-white/40 text-[10px] uppercase mt-0.5">Configure simulated storefront promo discount indices across active digital packs</p>
            </div>
            
            <div className="flex items-center gap-2.5 bg-zinc-900 border border-white/10 p-2 rounded-none">
              <span className="text-[10px] font-mono font-bold text-white/40 uppercase tracking-widest">Global Markdown:</span>
              <div className="flex items-center gap-1 bg-zinc-950 p-1 border border-white/5">
                <input
                  type="number"
                  min="0"
                  max="70"
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(Math.max(0, Math.min(70, parseInt(e.target.value) || 0)))}
                  className="w-12 text-center text-xs font-black font-mono text-brand-neon outline-none"
                />
                <span className="text-xs font-mono font-bold text-[#00FF66] pr-1">%</span>
              </div>
            </div>
          </div>

          <div className="bg-brand-neon/10 border border-[#00FF66]/20 rounded-none p-4 text-[#00FF66] text-[10px] flex gap-3 items-start mb-6 uppercase font-mono tracking-wide leading-relaxed">
            <span>📢</span>
            <div>
              <p className="font-black italic">Active Global Markdown Sandbox Rule</p>
              <p className="mt-0.5 text-white/60 normal-case font-sans">Simulating markdowns adapts original listing valuations instantly and coordinates checkout totals inside checkout panels across multiple world currencies seamlessly.</p>
            </div>
          </div>

          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-zinc-905 font-mono text-white/50 border-b border-white/10 uppercase text-[9px] tracking-widest">
                <th className="p-3.5">Product Listing Title</th>
                <th className="p-3.5">Deployment Metrics</th>
                <th className="p-3.5">Base Listed Cost</th>
                <th className="p-3.5">Calculated ({selectedCurrency.code}) Cost</th>
                <th className="p-3.5">Markdown State Indicator</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-medium">
              {products.map((p) => {
                const currentDiscountRatio = discountPercent > 0 ? (1 - discountPercent/100) : 1;
                const finalUSD = Math.round(p.priceUSD * currentDiscountRatio);
                const finalConverted = Math.round(finalUSD * selectedCurrency.rate);

                return (
                  <tr key={p.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-3.5 text-left">
                      <span className="text-xs font-black text-white uppercase tracking-wider">{p.name}</span>
                      <span className="text-white/40 text-[10px] font-normal font-sans italic ml-1">{p.subtitle}</span>
                    </td>
                    <td className="p-3.5 text-white/40 font-mono uppercase tracking-widest text-[9px]">{p.fileSize} - {p.licenseType}</td>
                    <td className="p-3.5 font-mono text-left">
                      {discountPercent > 0 ? (
                        <>
                          <span className="line-through text-white/30 mr-2">${p.priceUSD}</span>
                          <span className="text-brand-neon font-black">${finalUSD}</span>
                        </>
                      ) : (
                        <span className="text-white/80 font-bold">${p.priceUSD}</span>
                      )}
                    </td>
                    <td className="p-3.5 font-mono text-white/90 font-black">
                      {selectedCurrency.symbol}{finalConverted.toLocaleString()}
                    </td>
                    <td className="p-3.5">
                      <span className={`text-[9px] font-black px-2.5 py-0.5 rounded-none uppercase leading-none inline-block ${discountPercent > 0 ? 'bg-brand-neon/20 text-brand-neon animate-pulse border border-brand-neon/30' : 'bg-white/10 text-white/60 border border-white/10'}`}>
                        {discountPercent > 0 ? `${discountPercent}% Promotional Off` : 'Original Listed'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
