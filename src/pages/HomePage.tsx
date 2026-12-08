import React from 'react';
import { ArrowRight, RotateCw, Sparkles, BookOpen, Calculator, Headphones, Home, Shirt, Package, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { ProductItem } from '../types';

interface HomePageProps {
  onNavigate: (tab: string, category?: string, productId?: string) => void;
  featuredProducts: ProductItem[];
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, featuredProducts }) => {
  const categories = [
    { name: 'Books', icon: BookOpen, desc: 'Prescribed textbooks, reference manuals, syllabus notes & guides', color: 'from-blue-500/20 to-blue-600/10' },
    { name: 'Stationery & Academic', icon: Calculator, desc: 'Scientific calculators, mini drafters, geometry sets & lab notebooks', color: 'from-lime-500/20 to-lime-600/10', highlight: 'Includes Calculators' },
    { name: 'Electronics', icon: Headphones, desc: 'Noise-canceling headphones, laptop stands, USB hubs & chargers', color: 'from-purple-500/20 to-purple-600/10' },
    { name: 'Hostel Essentials', icon: Home, desc: 'Study lamps, electric kettles, hangers, fans & room storage', color: 'from-cyan-500/20 to-cyan-600/10' },
    { name: 'Uniform', icon: Shirt, desc: 'College lab aprons, cotton lab coats, department ties & blazers', color: 'from-pink-500/20 to-pink-600/10' },
    { name: 'Other', icon: Package, desc: 'Campus bicycles, gym weights, musical instruments & accessories', color: 'from-amber-500/20 to-amber-600/10' },
  ];

  return (
    <div className="space-y-24 pb-20">
      
      {/* Hero Section */}
      <section className="relative pt-12 md:pt-20 overflow-hidden">
        {/* Ambient radial glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-b from-blue-600/20 via-purple-600/15 to-transparent blur-3xl pointer-events-none rounded-full" />
        <div className="absolute top-40 right-10 w-72 h-72 bg-cyan-500/10 blur-3xl pointer-events-none rounded-full" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Headline & Intro */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-lime-400/10 border border-lime-400/30 text-lime-400 text-xs font-bold tracking-wide">
                <span className="w-2 h-2 rounded-full bg-lime-400 animate-ping" />
                <span>CAMPUS CIRCULAR REUSE PLATFORM</span>
              </div>

              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
                <span>Your campus.</span><br />
                <span>Your people.</span><br />
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-300 bg-clip-text text-transparent">
                  Your loop.
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Buy smarter. Sell what you don’t need. Keep useful textbooks, scientific calculators, and dorm gear moving from one student batch to the next.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  onClick={() => onNavigate('marketplace')}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-sm shadow-xl shadow-blue-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-105"
                >
                  <span>Explore Marketplace</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onNavigate('sell')}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Sell an Item</span>
                </button>
              </div>

              {/* Student Proof Points */}
              <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0">
                <div>
                  <div className="text-2xl font-black text-white font-mono">6</div>
                  <div className="text-xs text-slate-400">Campus Categories</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-lime-400 font-mono">100%</div>
                  <div className="text-xs text-slate-400">Student Verified</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-cyan-400 font-mono">₹0</div>
                  <div className="text-xs text-slate-400">Listing Fees</div>
                </div>
              </div>
            </div>

            {/* Right Interactive Floating Cards Stage */}
            <div className="lg:col-span-5 relative h-[440px] hidden md:block">
              {/* Card 1: Casio Calculator */}
              <div
                onClick={() => onNavigate('product', undefined, 'prod-1')}
                className="absolute top-4 right-6 w-64 bg-[#0F1E42]/90 backdrop-blur-xl border border-white/15 rounded-2xl p-3.5 shadow-2xl hover:scale-105 transition-all cursor-pointer animate-float-slow z-20"
              >
                <div className="flex items-center justify-between text-[11px] mb-2">
                  <span className="font-semibold text-cyan-400">Stationery & Academic</span>
                  <span className="px-1.5 py-0.5 rounded bg-lime-400/20 text-lime-300 font-bold text-[10px]">Like New</span>
                </div>
                <div className="h-32 rounded-xl overflow-hidden mb-3 relative">
                  <img
                    src="https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?auto=format&fit=crop&w=600&q=80"
                    alt="Casio FX-991CW Calculator"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm text-[10px] text-white font-mono">
                    Used 1 Sem
                  </div>
                </div>
                <h4 className="font-bold text-white text-xs truncate">Casio FX-991CW ClassWiz</h4>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-base font-extrabold text-lime-400">₹950</span>
                  <span className="text-xs text-slate-400 line-through">₹1,695</span>
                  <span className="text-[10px] text-cyan-300 ml-auto font-bold">44% off</span>
                </div>
              </div>

              {/* Card 2: DBMS Book */}
              <div
                onClick={() => onNavigate('product', undefined, 'prod-2')}
                className="absolute bottom-4 left-6 w-60 bg-[#0F1E42]/90 backdrop-blur-xl border border-white/15 rounded-2xl p-3.5 shadow-2xl hover:scale-105 transition-all cursor-pointer animate-float-reverse z-10"
              >
                <div className="flex items-center justify-between text-[11px] mb-2">
                  <span className="font-semibold text-cyan-400">Books</span>
                  <span className="px-1.5 py-0.5 rounded bg-blue-400/20 text-blue-300 font-bold text-[10px]">Good</span>
                </div>
                <div className="h-28 rounded-xl overflow-hidden mb-3">
                  <img
                    src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80"
                    alt="DBMS Textbook"
                    className="w-full h-full object-cover"
                  />
                </div>
                <h4 className="font-bold text-white text-xs truncate">DBMS Concepts (7th Ed)</h4>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-base font-extrabold text-lime-400">₹420</span>
                  <span className="text-xs text-slate-400 line-through">₹1,150</span>
                </div>
              </div>

              {/* Floating Pill Badge */}
              <div className="absolute top-1/2 left-0 -translate-y-1/2 bg-[#0B1633]/90 border border-purple-500/40 rounded-full px-4 py-2 shadow-xl flex items-center gap-2 text-xs font-semibold text-purple-200 z-30">
                <Sparkles className="w-4 h-4 text-lime-400" />
                <span>AI Price Check: Fair Value Benchmarked</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Brand Copy & Punchline Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900/30 via-purple-900/30 to-blue-950/40 border border-white/10 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">The Problem & The Solution</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
              That calculator collecting dust? 👀<br />
              <span className="text-lime-400">Someone on campus probably needs it right now.</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Every semester, students spend thousands buying scientific calculators, DBMS manuals, drawing instruments, and hostel essentials. Months later, they lie forgotten in dorm drawers. UNILOOP connects juniors and seniors for fast, safe, sustainable peer exchanges.
            </p>
            <div className="pt-2 text-xs font-mono text-cyan-300">
              Less spending · More reusing · Better campus vibes ♻️
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">CURATED FOR CAMPUS</span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight mt-1">
              Browse by Category
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Everything required for lectures, practical labs, assignments, and hostel living.
            </p>
          </div>
          <button
            onClick={() => onNavigate('marketplace')}
            className="text-xs font-bold text-lime-400 hover:text-lime-300 flex items-center gap-1 cursor-pointer"
          >
            <span>View All Listings</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.name}
                onClick={() => onNavigate('marketplace', cat.name)}
                className="group relative bg-[#0F1E42]/50 hover:bg-[#0F1E42]/80 border border-white/10 hover:border-blue-500/50 rounded-2xl p-6 transition-all duration-200 cursor-pointer hover:-translate-y-1 shadow-lg"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${cat.color} border border-white/10 flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6 text-lime-400" />
                  </div>
                  {cat.highlight && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-lime-400/10 text-lime-400 border border-lime-400/30">
                      {cat.highlight}
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  {cat.desc}
                </p>

                <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-slate-300 group-hover:text-lime-400 transition-colors">
                  <span>Explore items</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Campus Drops Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">FRESH CAMPUS DROPS</span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight mt-1">
              Trending on Campus
            </h2>
          </div>
          <button
            onClick={() => onNavigate('marketplace')}
            className="text-xs font-bold text-lime-400 hover:text-lime-300 flex items-center gap-1 cursor-pointer"
          >
            <span>See All ({featuredProducts.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.slice(0, 4).map((item) => (
            <div
              key={item.id}
              onClick={() => onNavigate('product', undefined, item.id)}
              className="group bg-[#0F1E42]/60 hover:bg-[#0F1E42] border border-white/10 hover:border-blue-500/50 rounded-2xl overflow-hidden transition-all duration-200 cursor-pointer flex flex-col hover:-translate-y-1 shadow-lg"
            >
              <div className="relative h-44 overflow-hidden bg-slate-900">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {item.badge && (
                  <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#0B1633]/85 backdrop-blur-md text-[10px] font-bold text-cyan-300 border border-white/10">
                    {item.badge}
                  </span>
                )}
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-black/60 backdrop-blur-sm text-[10px] text-lime-400 font-semibold">
                  {item.condition}
                </span>
              </div>

              <div className="p-4 flex flex-col flex-1">
                <div className="text-[11px] text-slate-400 font-medium truncate">
                  {item.category}
                </div>
                <h4 className="text-sm font-bold text-white mt-1 group-hover:text-cyan-300 transition-colors line-clamp-2 h-10">
                  {item.title}
                </h4>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-lg font-black text-lime-400">₹{item.price}</span>
                  {item.originalPrice && (
                    <span className="text-xs text-slate-500 line-through">₹{item.originalPrice}</span>
                  )}
                </div>

                <div className="mt-auto pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                  <div className="flex items-center gap-1.5 truncate">
                    <img src={item.seller.avatar} alt={item.seller.name} className="w-4 h-4 rounded-full object-cover shrink-0" />
                    <span className="truncate">{item.seller.name}</span>
                  </div>
                  <span className="shrink-0 text-cyan-400 font-medium">Safe Spot</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The 4-Step Circulation Flow: Buy -> Use -> Sell -> Loop */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">THE CIRCULAR JOURNEY</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Buy it. Use it. Sell it. Loop it.
          </h2>
          <p className="text-sm text-slate-300">
            A frictionless semester-to-semester reuse cycle designed specifically for collegiate life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
          <div className="bg-[#0F1E42]/50 border border-white/10 rounded-2xl p-6 relative space-y-3">
            <span className="text-xs font-mono font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-400/10">STEP 01</span>
            <h3 className="text-lg font-bold text-white">1. Find on Campus</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Search by title, syllabus code, or category. Discover items listed by seniors on your exact campus.
            </p>
          </div>

          <div className="bg-[#0F1E42]/50 border border-white/10 rounded-2xl p-6 relative space-y-3">
            <span className="text-xs font-mono font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-400/10">STEP 02</span>
            <h3 className="text-lg font-bold text-white">2. Chat & Safe Pickup</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Message the student on LoopChat and agree to meet at verified public spots like the Central Library foyer.
            </p>
          </div>

          <div className="bg-[#0F1E42]/50 border border-white/10 rounded-2xl p-6 relative space-y-3">
            <span className="text-xs font-mono font-bold text-cyan-400 px-2 py-0.5 rounded bg-cyan-400/10">STEP 03</span>
            <h3 className="text-lg font-bold text-white">3. Use for Your Term</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ace your lab practicals, math exams, or semester coursework without paying full retail markups.
            </p>
          </div>

          <div className="bg-[#0F1E42]/50 border border-white/10 rounded-2xl p-6 relative space-y-3">
            <span className="text-xs font-mono font-bold text-lime-400 px-2 py-0.5 rounded bg-lime-400/10">STEP 04</span>
            <h3 className="text-lg font-bold text-white">4. Loop It Forward</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Once your exams finish, re-list the item in 30 seconds. Recover your funds and assist the incoming fresher batch.
            </p>
          </div>
        </div>
      </section>

      {/* AI Price Check Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900/40 via-purple-900/40 to-indigo-950/50 border border-purple-500/30 rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 border border-cyan-400/30 text-cyan-300 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-lime-400" />
              <span>TRANSPARENT CLIENT SIMULATOR</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              AI Price Check: Transparent & Honest
            </h2>

            <p className="text-sm text-slate-300 leading-relaxed">
              Pricing textbooks or calculators shouldn’t be guesswork. Our interactive benchmark considers syllabus demand, physical condition, duration used, and original retail price to recommend a fair campus resale band.
            </p>

            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0" />
                <span>Fair, discounted prices for juniors; quick liquidity for graduating seniors.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0" />
                <span>Transparent deterministic logic ready for integration with backend machine learning models.</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-lime-400 shrink-0" />
                <span>Zero hidden buyer or seller commissions on student peer exchanges.</span>
              </li>
            </ul>

            <button
              onClick={() => onNavigate('sell')}
              className="px-6 py-3 rounded-xl bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs shadow-lg shadow-lime-400/20 transition-all cursor-pointer"
            >
              Try AI Price Simulator
            </button>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#0B1633] border border-white/15 rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
                <span className="font-semibold text-slate-300">Sample Benchmark: Calculator</span>
                <span className="px-2 py-0.5 rounded bg-lime-400/20 text-lime-400 font-bold">Stationery & Academic</span>
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Original Retail:</span>
                  <span className="font-mono text-white font-bold">₹1,695</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Condition Assessment:</span>
                  <span className="text-lime-400 font-bold">Like New (1 Term)</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Campus Exam Demand:</span>
                  <span className="text-cyan-400 font-bold">High (Math Core)</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 text-center">
                <span className="text-[11px] font-bold text-slate-400 uppercase">Suggested Resale Band</span>
                <div className="text-2xl font-black text-lime-400 font-mono mt-1">₹850 – ₹1,000</div>
                <span className="text-[10px] text-cyan-300">42% to 50% discount vs new</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Campus Safety Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Campus-First Safety & Zero Hidden Fees</h4>
              <p className="text-xs text-slate-400">
                All meetups happen at recognized campus spots (Library foyer, SAC, Cafeteria steps). Students inspect items in person before paying.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('marketplace')}
            className="px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-bold shrink-0 transition-colors cursor-pointer"
          >
            Start Looping
          </button>
        </div>
      </section>

    </div>
  );
};
