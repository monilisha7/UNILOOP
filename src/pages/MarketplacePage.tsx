import React, { useState } from 'react';
import { Search, Heart, ArrowUpDown, RotateCcw, MapPin, Tag } from 'lucide-react';
import { ProductItem, ProductCategory, ProductCondition } from '../types';

interface MarketplacePageProps {
  products: ProductItem[];
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onSelectProduct: (productId: string) => void;
}

export const MarketplacePage: React.FC<MarketplacePageProps> = ({
  products,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  wishlistIds,
  onToggleWishlist,
  onSelectProduct,
}) => {
  const [selectedCondition, setSelectedCondition] = useState<string>('All');
  const [sortOption, setSortOption] = useState<'latest' | 'price-asc' | 'price-desc'>('latest');

  const categories: ('All' | ProductCategory)[] = [
    'All',
    'Books',
    'Stationery & Academic',
    'Electronics',
    'Hostel Essentials',
    'Uniform',
    'Other'
  ];

  const conditions: ('All' | ProductCondition)[] = ['All', 'Brand New', 'Like New', 'Good', 'Fair'];

  // Filtering & Sorting
  const filteredProducts = products.filter((item) => {
    if (selectedCategory !== 'All' && item.category !== selectedCategory) {
      return false;
    }
    if (selectedCondition !== 'All' && item.condition !== selectedCondition) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const inTitle = item.title.toLowerCase().includes(q);
      const inCat = item.category.toLowerCase().includes(q);
      const inDesc = item.description.toLowerCase().includes(q);
      const inTags = item.tags && item.tags.some((t) => t.toLowerCase().includes(q));
      if (!inTitle && !inCat && !inDesc && !inTags) {
        return false;
      }
    }
    return true;
  });

  if (sortOption === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOption === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedCondition('All');
    setSortOption('latest');
  };

  return (
    <div className="space-y-10 pb-20">
      
      {/* Marketplace Hero Search Header */}
      <section className="relative pt-8 pb-10 bg-gradient-to-b from-[#0B1633] to-[#081028] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs font-bold">
            <Tag className="w-3.5 h-3.5 text-lime-400" />
            <span>CAMPUS DISCOVERY & EXCHANGE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Find it. Loop it.
          </h1>

          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Discover textbooks, Casio scientific calculators, hostel appliances, and uniform essentials circulating on campus.
          </p>

          {/* Dual Synchronized Hero Search */}
          <div className="max-w-2xl mx-auto pt-2 relative">
            <Search className="w-5 h-5 absolute left-4 top-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, author, course code (e.g. BCA, CSE, Casio FX-991)..."
              className="w-full bg-[#0F1E42]/80 border border-white/20 rounded-2xl pl-12 pr-10 py-3.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 shadow-xl"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-3.5 text-xs text-slate-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Filter and Control Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-lime-400 text-slate-950 shadow-md shadow-lime-400/20 scale-102'
                    : 'bg-[#0F1E42]/80 text-slate-300 hover:text-white hover:bg-[#0F1E42] border border-white/10'
                }`}
              >
                {cat === 'Stationery & Academic' ? '📐 Stationery & Academic' : cat}
              </button>
            );
          })}
        </div>

        {/* Secondary Filter Bar */}
        <div className="bg-[#0F1E42]/50 border border-white/10 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-wrap text-xs">
            <span className="text-slate-400 font-semibold">Condition:</span>
            {conditions.map((cond) => (
              <button
                key={cond}
                onClick={() => setSelectedCondition(cond)}
                className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                  selectedCondition === cond
                    ? 'bg-cyan-400/20 text-cyan-300 border border-cyan-400/40 font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {cond}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 self-end md:self-auto text-xs">
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as any)}
                className="bg-[#070D20] border border-white/15 rounded-lg px-2.5 py-1 text-slate-200 focus:outline-none focus:border-cyan-400 cursor-pointer"
              >
                <option value="latest">Latest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            {(selectedCategory !== 'All' || selectedCondition !== 'All' || searchQuery) && (
              <button
                onClick={handleResetFilters}
                className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Results Count & Grid */}
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Showing <strong className="text-white">{filteredProducts.length}</strong> items</span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-[#0F1E42]/40 border border-white/10 rounded-3xl p-12 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-slate-400 mx-auto text-2xl">
              🔍
            </div>
            <h3 className="text-lg font-bold text-white">No items found</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              We couldn't find any items matching your filters. Try resetting filters or searching for something else.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 rounded-xl bg-lime-400 text-slate-950 font-bold text-xs"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              return (
                <div
                  key={product.id}
                  onClick={() => onSelectProduct(product.id)}
                  className="group bg-[#0F1E42]/60 hover:bg-[#0F1E42] border border-white/10 hover:border-cyan-400/40 rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer flex flex-col hover:-translate-y-1 shadow-lg relative"
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleWishlist(product.id);
                    }}
                    className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-slate-300 hover:text-coral-400 transition-colors"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isWishlisted ? 'fill-rose-500 text-rose-500' : 'text-slate-300'
                      }`}
                    />
                  </button>

                  <div className="relative h-48 overflow-hidden bg-slate-900">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {product.badge && (
                      <span className="absolute top-3 left-3 px-2 py-0.5 rounded-md bg-[#0B1633]/85 backdrop-blur-md text-[10px] font-bold text-cyan-300 border border-white/10">
                        {product.badge}
                      </span>
                    )}
                    <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm text-[10px] text-lime-400 font-semibold">
                      {product.condition}
                    </span>
                  </div>

                  <div className="p-4 flex flex-col flex-1">
                    <div className="text-[11px] text-cyan-400 font-semibold truncate">
                      {product.category}
                    </div>
                    <h3 className="text-sm font-bold text-white mt-1 group-hover:text-cyan-300 transition-colors line-clamp-2 h-10">
                      {product.title}
                    </h3>

                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="text-lg font-black text-lime-400">₹{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-xs text-slate-500 line-through">₹{product.originalPrice}</span>
                      )}
                    </div>

                    <div className="mt-auto pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                      <div className="flex items-center gap-1.5 truncate">
                        <img
                          src={product.seller.avatar}
                          alt={product.seller.name}
                          className="w-4 h-4 rounded-full object-cover shrink-0"
                        />
                        <span className="truncate">{product.seller.name}</span>
                      </div>
                      <span className="flex items-center gap-1 text-slate-400 shrink-0">
                        <MapPin className="w-3 h-3 text-cyan-400" />
                        <span className="truncate max-w-[90px]">{product.pickupLocation.split(' ')[0]}</span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
};
