import React, { useState } from 'react';
import { ArrowLeft, Heart, ShieldCheck, Sparkles, MessageSquare, Repeat, MapPin, CheckCircle2, Star, Camera } from 'lucide-react';
import { ProductItem } from '../types';
import { ChangePhotoModal } from '../components/ChangePhotoModal';

interface ProductPageProps {
  productId: string;
  products: ProductItem[];
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onNavigateBack: () => void;
  onStartChat: (productId: string, sellerId: string) => void;
  onSelectProduct: (productId: string) => void;
  onProposeExchange: (productId: string) => void;
  onUpdateProductPhoto?: (productId: string, newUrl: string) => void;
}

export const ProductPage: React.FC<ProductPageProps> = ({
  productId,
  products,
  wishlistIds,
  onToggleWishlist,
  onNavigateBack,
  onStartChat,
  onSelectProduct,
  onProposeExchange,
  onUpdateProductPhoto,
}) => {
  const [isChangePhotoOpen, setIsChangePhotoOpen] = useState(false);
  const product = products.find((p) => p.id === productId) || products[0];
  const isWishlisted = wishlistIds.includes(product.id);

  const savingsPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12 pb-24">
      
      {/* Back to Marketplace Breadcrumb */}
      <div>
        <button
          onClick={onNavigateBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Marketplace</span>
          <span className="text-slate-600">/</span>
          <span className="text-cyan-400">{product.category}</span>
          <span className="text-slate-600">/</span>
          <span className="text-slate-200 truncate max-w-xs">{product.title}</span>
        </button>
      </div>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* Left Column: Image & Safety Card */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative aspect-4/3 rounded-3xl overflow-hidden bg-[#070D20] border border-white/15 shadow-2xl group">
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-[#0B1633]/90 backdrop-blur-md text-xs font-bold text-cyan-300 border border-white/10 shadow-lg">
                {product.badge}
              </span>
            )}
            <span className="absolute top-4 right-4 px-3 py-1 rounded-lg bg-lime-400/90 text-slate-950 text-xs font-extrabold shadow-lg">
              {product.condition}
            </span>

            {/* Change to Real Photo Button */}
            <button
              onClick={() => setIsChangePhotoOpen(true)}
              className="absolute bottom-4 left-4 px-3.5 py-2 rounded-xl bg-[#0B1633]/90 hover:bg-blue-600 border border-white/20 text-white text-xs font-bold shadow-xl backdrop-blur-md transition-all flex items-center gap-2 cursor-pointer group/btn"
              title="Change this photo to the real item photo or upload your own"
            >
              <Camera className="w-4 h-4 text-lime-400 group-hover/btn:scale-110 transition-transform" />
              <span>Change Photo to Real One</span>
            </button>
          </div>

          {/* Campus Safe Zone Card */}
          <div className="p-4 rounded-2xl bg-blue-900/20 border border-blue-500/30 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Campus Safe Trade Zone</h4>
                <span className="px-1.5 py-0.2 bg-cyan-400/20 text-cyan-300 rounded text-[10px] font-semibold">Recommended</span>
              </div>
              <p className="text-xs text-slate-300 mt-1 font-medium">
                Meet at the verified public spot: <strong className="text-lime-400">{product.pickupLocation}</strong>. Always inspect the item physically before paying.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Pricing, Specs & Buy Box */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/30 text-xs font-bold">
                {product.category}
              </span>
              <span className="text-xs text-slate-400">Available on Campus</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-2 leading-tight">
              {product.title}
            </h1>
          </div>

          {/* Price Block */}
          <div className="p-5 rounded-2xl bg-[#0F1E42]/80 border border-white/10 space-y-2 backdrop-blur-xl">
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-black text-lime-400 font-mono">₹{product.price}</span>
              {product.originalPrice && (
                <span className="text-sm text-slate-400 line-through">₹{product.originalPrice}</span>
              )}
              {savingsPercentage && (
                <span className="text-xs font-bold text-cyan-300 bg-cyan-500/20 px-2 py-0.5 rounded-full">
                  Save {savingsPercentage}%
                </span>
              )}
            </div>
            <p className="text-xs text-slate-400">
              Zero platform fee. Direct cash/UPI handover upon inspection.
            </p>
          </div>

          {/* AI Price Check Benchmark */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-purple-500/30 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-purple-300">
              <Sparkles className="w-4 h-4 text-lime-400" />
              <span>AI Price Benchmark</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Based on semester syllabus demand, condition ({product.condition}), and average resale pricing, this item is priced at a fair campus rate.
            </p>
          </div>

          {/* Seller Card */}
          <div className="p-4 rounded-2xl bg-[#0F1E42]/50 border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={product.seller.avatar}
                alt={product.seller.name}
                className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-500/30"
              />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-white">{product.seller.name}</span>
                  <span className="px-1.5 py-0.2 rounded bg-lime-400/20 text-lime-400 text-[10px] font-bold">Verified</span>
                </div>
                <span className="text-[11px] text-slate-400">{product.seller.campus}</span>
              </div>
            </div>

            <div className="text-right text-xs">
              <span className="text-slate-400 block text-[10px]">Response time</span>
              <span className="text-white font-bold">~15 mins</span>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Item Details & Condition
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed bg-[#0F1E42]/30 p-4 rounded-xl border border-white/5">
              {product.description}
            </p>
          </div>

          {/* Action CTAs */}
          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              <button
                onClick={() => onStartChat(product.id, product.seller.id)}
                className="flex-1 py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs shadow-xl shadow-blue-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-102"
              >
                <MessageSquare className="w-4 h-4 text-lime-400" />
                <span>Chat with Seller (Meetup)</span>
              </button>

              <button
                onClick={() => onToggleWishlist(product.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
                  isWishlisted
                    ? 'bg-rose-500/20 border-rose-500/40 text-rose-400'
                    : 'bg-white/5 border-white/15 text-slate-300 hover:text-white'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500' : ''}`} />
              </button>
            </div>

            <button
              onClick={() => onProposeExchange(product.id)}
              className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Repeat className="w-4 h-4 text-cyan-400" />
              <span>Propose an Item Exchange (Swap)</span>
            </button>
          </div>

        </div>
      </div>

      {/* Real Photo Replacement Modal */}
      {isChangePhotoOpen && onUpdateProductPhoto && (
        <ChangePhotoModal
          isOpen={isChangePhotoOpen}
          onClose={() => setIsChangePhotoOpen(false)}
          currentImageUrl={product.image}
          productTitle={product.title}
          category={product.category}
          onSelectPhoto={(newUrl) => {
            onUpdateProductPhoto(product.id, newUrl);
            setIsChangePhotoOpen(false);
          }}
        />
      )}

    </div>
  );
};
