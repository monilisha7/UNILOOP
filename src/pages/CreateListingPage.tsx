import React, { useState, useEffect } from 'react';
import { Upload, Sparkles, Check, CheckCircle2, AlertCircle, Camera, ArrowRight, Image as ImageIcon } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ProductItem, ProductCategory, ProductCondition, UserProfile } from '../types';
import { ChangePhotoModal } from '../components/ChangePhotoModal';

interface CreateListingPageProps {
  onAddProduct: (item: ProductItem) => void;
  onNavigateToMarketplace: () => void;
  onNavigateToProfile: () => void;
  currentUser?: UserProfile | null;
}

export const CreateListingPage: React.FC<CreateListingPageProps> = ({
  onAddProduct,
  onNavigateToMarketplace,
  onNavigateToProfile,
  currentUser,
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Stationery & Academic');
  const [condition, setCondition] = useState<ProductCondition>('Like New');
  const [originalPrice, setOriginalPrice] = useState<string>('1695');
  const [productAge, setProductAge] = useState<number>(1);
  const [sellingPrice, setSellingPrice] = useState<string>('950');
  const [description, setDescription] = useState('');
  const [pickupSpot, setPickupSpot] = useState('Central Library Foyer (Ground Floor)');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=600&q=80');
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);

  // AI Price Simulator State
  const [suggestedMin, setSuggestedMin] = useState(850);
  const [suggestedMax, setSuggestedMax] = useState(1050);
  const [suggestedMid, setSuggestedMid] = useState(950);
  const [depreciationPercent, setDepreciationPercent] = useState(40);

  // Validation & Modal
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Sample Photo Presets
  const presets = [
    { label: 'Calculator', url: 'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=600&q=80', cat: 'Stationery & Academic' as ProductCategory, orig: '1695' },
    { label: 'DBMS Book', url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80', cat: 'Books' as ProductCategory, orig: '1150' },
    { label: 'Laptop Stand', url: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=600&q=80', cat: 'Electronics' as ProductCategory, orig: '1299' },
    { label: 'Hostel Kettle', url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80', cat: 'Hostel Essentials' as ProductCategory, orig: '1295' },
    { label: 'Lab Apron', url: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80', cat: 'Uniform' as ProductCategory, orig: '650' }
  ];

  useEffect(() => {
    const orig = parseFloat(originalPrice) || 1200;
    let factor = 0.55;

    if (condition === 'Brand New') factor = 0.85;
    else if (condition === 'Like New') factor = 0.65;
    else if (condition === 'Good') factor = 0.50;
    else if (condition === 'Fair') factor = 0.35;

    if (category === 'Stationery & Academic' || category === 'Electronics') {
      factor += 0.08;
    }

    const ageDiscount = (productAge - 1) * 0.06;
    const effective = Math.max(0.2, factor - ageDiscount);

    const min = Math.round((orig * (effective - 0.05)) / 10) * 10;
    const max = Math.round((orig * (effective + 0.05)) / 10) * 10;
    const mid = Math.round((orig * effective) / 10) * 10;

    setSuggestedMin(min);
    setSuggestedMax(max);
    setSuggestedMid(mid);
    setDepreciationPercent(Math.round((1 - effective) * 100));
  }, [originalPrice, condition, productAge, category]);

  const handleApplyAiPrice = () => {
    setSellingPrice(suggestedMid.toString());
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const newErrors: Record<string, string> = {};

  if (!title.trim()) newErrors.title = 'Item title is required.';
  if (!sellingPrice || parseFloat(sellingPrice) <= 0) {
    newErrors.sellingPrice = 'Enter a valid price in ₹.';
  }
  if (!pickupSpot.trim()) {
    newErrors.pickupSpot = 'Pickup location is required.';
  }

  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  setErrors({});

  try {
    const session = JSON.parse(
      localStorage.getItem('uniloop_auth_session') || '{}'
    );

    if (!session.token) {
      throw new Error('Please log in before publishing a listing.');
    }

    const productData = {
      title: title.trim(),
      category,
      condition,
      price: parseFloat(sellingPrice),
      originalPrice: originalPrice ? parseFloat(originalPrice) : undefined,
      image: imageUrl,
      pickupLocation: pickupSpot,
      description: description.trim() || 'Listed by verified campus student.',
      tags: [category, condition, 'Campus verified'],
      specs: {},
    };

    const response = await fetch('http://localhost:4000/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.token}`,
      },
      body: JSON.stringify(productData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to publish listing.');
    }

    const productItem: ProductItem = data.product;

    onAddProduct(productItem);
    setShowSuccessModal(true);

    confetti({
      particleCount: 75,
      spread: 60,
      origin: { y: 0.6 },
    });

  } catch (error: any) {
    alert(error.message || 'Unable to connect to the backend.');
    console.error('Listing error:', error);
  }
};


  
   
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-24">
      
      {/* Title */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
            <span>List an Item on Campus</span>
            <span className="text-xs font-bold text-lime-400 bg-lime-400/10 px-2.5 py-0.5 rounded-full border border-lime-400/20">
              Campus Reuse
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Pass on useful textbooks, calculators, and dorm gear to the next student batch.
          </p>
        </div>

        <button
          onClick={onNavigateToMarketplace}
          className="text-xs font-semibold text-slate-400 hover:text-white"
        >
          Cancel
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Photo Box */}
        <div className="bg-[#0F1E42]/80 border border-white/10 rounded-2xl p-6 space-y-4 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Camera className="w-4 h-4 text-cyan-400" />
              <span>Product Photo & Real Item Match</span>
            </h2>
            <button
              type="button"
              onClick={() => setIsPhotoModalOpen(true)}
              className="text-xs font-bold text-lime-400 hover:text-lime-300 flex items-center gap-1 cursor-pointer"
            >
              <span>Choose Real Photo</span>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="relative w-36 h-28 rounded-xl overflow-hidden bg-black/40 border border-white/20 shrink-0">
              <img src={imageUrl} alt="Listing preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setIsPhotoModalOpen(true)}
                className="absolute bottom-1 right-1 px-2 py-0.5 rounded bg-black/70 text-[10px] text-white font-semibold cursor-pointer"
              >
                Change
              </button>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <p>Quick demo presets:</p>
              <div className="flex flex-wrap gap-2">
                {presets.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setImageUrl(p.url);
                      setCategory(p.cat);
                      setOriginalPrice(p.orig);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-medium cursor-pointer"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Details Form */}
        <div className="bg-[#0F1E42]/80 border border-white/10 rounded-2xl p-6 space-y-4 backdrop-blur-xl">
          <h2 className="text-sm font-bold text-white">Item Details</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="md:col-span-2 space-y-1">
              <label className="font-bold text-slate-300">Item Title *</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Casio FX-991CW ClassWiz Scientific Calculator"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400"
              />
              {errors.title && <span className="text-rose-400 text-[11px]">{errors.title}</span>}
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070D20] border border-white/15 text-white focus:outline-none focus:border-cyan-400"
              >
                <option value="Stationery & Academic">📐 Stationery & Academic (Calculators)</option>
                <option value="Books">📚 Books</option>
                <option value="Electronics">⚡ Electronics</option>
                <option value="Hostel Essentials">🏠 Hostel Essentials</option>
                <option value="Uniform">🥼 Uniform</option>
                <option value="Other">📦 Other</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">Condition *</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value as ProductCondition)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070D20] border border-white/15 text-white focus:outline-none focus:border-cyan-400"
              >
                <option value="Brand New">Brand New</option>
                <option value="Like New">Like New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
              </select>
            </div>
          </div>
        </div>

        {/* AI Price Check Simulator */}
        <div className="bg-[#0F1E42]/80 border border-white/10 rounded-2xl p-6 space-y-4 backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-lime-400" />
              <span>Smart Price Check Simulator</span>
            </h2>
            <span className="text-[10px] text-cyan-300 bg-cyan-400/10 px-2 py-0.5 rounded font-mono">
              Transparent Formula
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Original Retail Price (₹)</label>
              <input
                type="number"
                value={originalPrice}
                onChange={(e) => setOriginalPrice(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">Duration Used</label>
              <select
                value={productAge}
                onChange={(e) => setProductAge(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070D20] border border-white/15 text-white focus:outline-none focus:border-cyan-400"
              >
                <option value={1}>1 Semester</option>
                <option value={2}>2 Semesters</option>
                <option value={3}>3 Semesters</option>
                <option value={4}>4+ Semesters</option>
              </select>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-blue-900/20 border border-blue-500/30 flex items-center justify-between text-xs">
            <div>
              <span className="text-slate-400 block text-[11px]">Suggested Resale Band</span>
              <span className="font-mono font-black text-lime-400 text-lg">₹{suggestedMin} – ₹{suggestedMax}</span>
            </div>
            <button
              type="button"
              onClick={handleApplyAiPrice}
              className="px-3.5 py-1.5 rounded-lg bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs"
            >
              Use Suggested (₹{suggestedMid})
            </button>
          </div>

          <div className="space-y-1 text-xs">
            <label className="font-bold text-slate-300">Your Selling Price (₹) *</label>
            <input
              type="number"
              value={sellingPrice}
              onChange={(e) => setSellingPrice(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white font-mono font-bold text-sm focus:outline-none focus:border-cyan-400"
            />
            {errors.sellingPrice && <span className="text-rose-400 text-[11px]">{errors.sellingPrice}</span>}
          </div>
        </div>

        {/* Handover & Description */}
        <div className="bg-[#0F1E42]/80 border border-white/10 rounded-2xl p-6 space-y-4 backdrop-blur-xl">
          <h2 className="text-sm font-bold text-white">Campus Handover Location</h2>
          
          <div className="space-y-3 text-xs">
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Handover Spot *</label>
              <select
                value={pickupSpot}
                onChange={(e) => setPickupSpot(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070D20] border border-white/15 text-white focus:outline-none focus:border-cyan-400"
              >
                <option value="Central Library Foyer (Ground Floor)">Central Library Foyer (Ground Floor)</option>
                <option value="Boys Hostel Block A Lobby">Boys Hostel Block A Lobby</option>
                <option value="Girls Hostel Block B Security Gate">Girls Hostel Block B Security Gate</option>
                <option value="Cafeteria & Student Center">Cafeteria & Student Center</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Details about condition, covers, books, notes..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onNavigateToMarketplace}
            className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 font-bold text-xs"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 text-white font-bold text-xs shadow-lg"
          >
            Publish Listing
          </button>
        </div>

      </form>

      {/* Real Photo Replacement Modal */}
      {isPhotoModalOpen && (
        <ChangePhotoModal
          isOpen={isPhotoModalOpen}
          onClose={() => setIsPhotoModalOpen(false)}
          currentImageUrl={imageUrl}
          productTitle={title || 'Product'}
          category={category}
          onSelectPhoto={(newUrl) => {
            setImageUrl(newUrl);
            setIsPhotoModalOpen(false);
          }}
        />
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
          <div className="bg-[#0F1E42] border border-white/20 rounded-2xl p-6 max-w-md w-full shadow-2xl text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-lime-400/20 text-lime-400 flex items-center justify-center mx-auto text-xl">
              ✓
            </div>
            <h3 className="text-lg font-bold text-white">Listing Published!</h3>
            <p className="text-xs text-slate-300">
              Your item is now live for students on your campus.
            </p>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => {
                  setShowSuccessModal(false);
                  onNavigateToMarketplace();
                }}
                className="flex-1 py-2.5 rounded-xl bg-lime-400 text-slate-950 font-bold text-xs"
              >
                Marketplace
              </button>
              <button
                onClick={() => {
                  setShowSuccessModal(false);
                  onNavigateToProfile();
                }}
                className="flex-1 py-2.5 rounded-xl bg-white/10 text-white font-bold text-xs"
              >
                My Profile
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
