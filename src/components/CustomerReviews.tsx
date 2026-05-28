import React, { useState } from 'react';
import { Review, Product } from '../types';
import { Star, MessageSquare, ShieldCheck, CheckCircle, Plus } from 'lucide-react';

interface CustomerReviewsProps {
  product: Product;
  productReviews: Review[];
  onAddReview: (review: Review) => void;
  userEmail: string;
}

export default function CustomerReviews({
  product,
  productReviews,
  onAddReview,
  userEmail
}: CustomerReviewsProps) {
  const [userName, setUserName] = useState('dnfassociates');
  const [userComment, setUserComment] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [isHoveredRating, setIsHoveredRating] = useState<number | null>(null);
  const [formSuccess, setFormSuccess] = useState(false);

  // Score aggregations
  const totalReviews = productReviews.length;
  const averageRating = totalReviews > 0
    ? parseFloat((productReviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1))
    : product.rating;

  // Star counters (5,4,3,2,1 star percentage metrics)
  const starCounts = [0, 0, 0, 0, 0]; // representing 1 to 5 stars respectively
  productReviews.forEach(r => {
    const idx = Math.max(1, Math.min(5, r.rating)) - 1;
    starCounts[idx]++;
  });

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !userComment.trim()) return;

    const newReview: Review = {
      id: `rev-dyn-${Date.now()}`,
      productId: product.id,
      userName: userName.trim(),
      userEmail: userEmail || 'dnfassociates@gmail.com',
      rating,
      comment: userComment.trim(),
      date: new Date().toISOString().split('T')[0],
      verified: true // Sandbox automations
    };

    onAddReview(newReview);
    setUserComment('');
    setFormSuccess(true);
    setTimeout(() => setFormSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 text-left font-sans text-white/90" id="reviews-ratings-panel">
      
      {/* Visual Star average aggregate board */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center p-6 bg-brand-zinc rounded-none border border-white/10">
        
        {/* Massive score */}
        <div className="md:col-span-4 text-center md:border-r md:border-white/10 py-2">
          <p className="text-4xl font-black text-brand-neon font-sans-serif tracking-tight">{averageRating}</p>
          <div className="flex justify-center text-brand-neon text-sm mt-1 mb-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star 
                key={i} 
                className={`h-4 w-4 ${i < Math.round(averageRating) ? 'fill-brand-neon text-brand-neon' : 'text-zinc-700'}`} 
              />
            ))}
          </div>
          <p className="text-[10px] text-white/40 tracking-wider font-mono uppercase font-bold">Verified counts: {totalReviews}</p>
        </div>

        {/* Rating bars */}
        <div className="md:col-span-8 space-y-2">
          {[5, 4, 3, 2, 1].map((stars) => {
            const count = starCounts[stars - 1];
            const percent = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
            
            return (
              <div key={stars} className="flex items-center text-[11px] gap-3 font-mono">
                <span className="w-14 text-white/50 font-bold uppercase tracking-wider text-right">{stars} star</span>
                <div className="flex-1 h-2 bg-zinc-900 border border-white/5 rounded-none overflow-hidden">
                  <div 
                    className="bg-brand-neon h-full rounded-none transition-all duration-500" 
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
                <span className="w-10 text-brand-neon font-bold text-left">{percent}%</span>
              </div>
            );
          })}
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
        
        {/* Left column: Existing writeups */}
        <div className="space-y-4">
          <h4 className="text-[11px] font-black text-white/80 uppercase tracking-widest border-b border-white/10 pb-2 italic flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-brand-neon" />
            Product Reviews / Comments ({totalReviews})
          </h4>

          {productReviews.length === 0 ? (
            <div className="py-8 text-center text-white/40 italic font-mono text-[10px] uppercase tracking-wider">
              Be the first to rate this package file and verify license validity.
            </div>
          ) : (
            <div className="space-y-3.5 max-h-[340px] overflow-y-auto scrollbar-thin pr-1.5">
              {productReviews.map((rev) => (
                <div key={rev.id} className="bg-zinc-950 border border-white/10 rounded-none p-4 shadow-none space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-bold text-white uppercase tracking-wider text-[11px]">{rev.userName}</span>
                        {rev.verified && (
                          <span className="inline-flex items-center bg-[#00FF66]/10 text-brand-neon text-[9px] font-mono font-black px-1.5 py-0.5 rounded-none uppercase tracking-wide gap-0.5 border border-[#00FF66]/20">
                            <ShieldCheck className="h-2.5 w-2.5" />
                            Verified Customer
                          </span>
                        )}
                      </div>
                      <p className="text-[9px] text-white/40 mt-0.5 font-mono">{rev.date}</p>
                    </div>

                    {/* Stars */}
                    <div className="flex text-brand-neon">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-3 w-3 ${i < rev.rating ? 'fill-brand-neon text-brand-neon' : 'text-zinc-800'}`} 
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-white/80 leading-normal italic font-sans">
                    "{rev.comment}"
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right column: Write feedback */}
        <div className="bg-zinc-900 rounded-none border border-white/10 p-5 lg:p-6 shadow-none h-fit">
          <h4 className="text-[11px] font-black text-white pb-3 border-b border-white/10 flex items-center justify-between uppercase tracking-wider italic">
            <span>Compose Review Pack</span>
            <span className="text-[9px] bg-brand-neon text-black font-mono font-black px-2 py-0.5 rounded-none">
              Verified License Acquisition
            </span>
          </h4>

          {formSuccess ? (
            <div className="py-6 text-center text-black bg-[#00FF66] rounded-none border border-brand-neon text-xs my-4 font-black uppercase tracking-wider">
              <CheckCircle className="h-8 w-8 text-black mx-auto mb-2 stroke-[3]" />
              <p className="font-extrabold text-sm italic">Feedback Logged Successfully</p>
              <p className="mt-1 text-[10px] font-sans font-medium">Ratings average recalculated automatically on live screen.</p>
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} className="space-y-4 pt-4 text-xs">
              <div>
                <label className="block text-[10px] font-black text-white/50 uppercase tracking-widest mb-1.5 italic">
                  Review Rating (Select Stars)
                </label>
                <div className="flex gap-1.5 text-zinc-700">
                  {Array.from({ length: 5 }).map((_, i) => {
                    const idx = i + 1;
                    const isActive = isHoveredRating !== null ? idx <= isHoveredRating : idx <= rating;

                    return (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setRating(idx)}
                        onMouseEnter={() => setIsHoveredRating(idx)}
                        onMouseLeave={() => setIsHoveredRating(null)}
                        className="p-1 cursor-pointer transition-transform hover:scale-110 focus:outline-none shrink-0"
                        title={`Rate ${idx} stars`}
                      >
                        <Star 
                          className={`h-5 w-5 ${isActive ? 'fill-brand-neon text-brand-neon' : 'text-zinc-700'}`} 
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[10px] font-black text-white/50 uppercase tracking-widest mb-1.5 italic">
                    User Label Alias
                  </label>
                  <input
                    type="text"
                    required
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full bg-zinc-950 border border-white/10 p-2.5 rounded-none text-white focus:border-brand-neon outline-none font-sans"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-white/50 uppercase tracking-widest mb-1.5 italic">
                    Simulation Email Account
                  </label>
                  <input
                    type="email"
                    required
                    value={userEmail}
                    disabled
                    className="w-full bg-zinc-950 border border-white/5 p-2.5 rounded-none text-white/30 font-mono cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-white/50 uppercase tracking-widest mb-1.5 italic">
                  Detailed Comment Writeup
                </label>
                <textarea
                  required
                  rows={3}
                  value={userComment}
                  onChange={(e) => setUserComment(e.target.value)}
                  placeholder="Review the code patterns, asset delivery simulated packets, multi-currency processing..."
                  className="w-full bg-zinc-950 border border-white/10 p-2.5 text-white rounded-none focus:border-brand-neon outline-none leading-normal font-sans"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#00FF66] hover:bg-white text-black font-black py-2.5 px-4 rounded-none transition-all cursor-pointer flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest"
              >
                <Plus className="h-4 w-4 text-black stroke-[3]" />
                Submit Feedback Verification Node
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
}
