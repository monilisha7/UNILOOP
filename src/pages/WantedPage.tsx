import React, { useState } from 'react';
import { Bookmark, Plus, Search, Clock, CheckCircle2, User, X } from 'lucide-react';
import { WantedPost, ProductCategory } from '../types';

interface WantedPageProps {
  wantedPosts: WantedPost[];
  onAddWantedPost: (post: WantedPost) => void;
  onMakeOffer: (post: WantedPost) => void;
}

export const WantedPage: React.FC<WantedPageProps> = ({
  wantedPosts,
  onAddWantedPost,
  onMakeOffer,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedUrgency, setSelectedUrgency] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showModal, setShowModal] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ProductCategory>('Stationery & Academic');
  const [newUrgency, setNewUrgency] = useState<'Urgent (Needed this week)' | 'Standard (Within 2 weeks)' | 'Flexible'>('Urgent (Needed this week)');
  const [newBudgetMin, setNewBudgetMin] = useState('400');
  const [newBudgetMax, setNewBudgetMax] = useState('800');
  const [newDesc, setNewDesc] = useState('');

  const categories: ('All' | ProductCategory)[] = [
    'All',
    'Books',
    'Stationery & Academic',
    'Electronics',
    'Hostel Essentials',
    'Uniform'
  ];

  const filteredPosts = wantedPosts.filter((post) => {
    if (selectedCategory !== 'All' && post.category !== selectedCategory) return false;
    if (selectedUrgency !== 'All') {
      if (selectedUrgency === 'Urgent' && !post.urgency.includes('Urgent')) return false;
      if (selectedUrgency === 'Standard' && !post.urgency.includes('Standard')) return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchTitle = post.title.toLowerCase().includes(q);
      const matchDesc = post.description.toLowerCase().includes(q);
      const matchCat = post.category.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchCat) return false;
    }
    return true;
  });

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newPost: WantedPost = {
      id: 'want-' + Date.now(),
      title: newTitle.trim(),
      category: newCategory,
      budgetMin: parseFloat(newBudgetMin) || 200,
      budgetMax: parseFloat(newBudgetMax) || 600,
      preferredCondition: 'Good or Like New',
      urgency: newUrgency,
      description: newDesc.trim() || 'Urgent requirement on campus.',
      postedBy: {
        name: 'You (Student)',
        campus: 'VIT / Campus Block',
        branch: 'BCA AI & ML',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      },
      postedDate: 'Just now',
    };

    onAddWantedPost(newPost);
    setShowModal(false);
    setNewTitle('');
    setNewDesc('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-24">
      
      {/* Wanted Hero */}
      <div className="bg-[#0F1E42]/60 border border-white/10 rounded-3xl p-6 sm:p-10 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-400/10 text-cyan-300 text-xs font-bold border border-cyan-400/20">
            <Bookmark className="w-3.5 h-3.5 text-lime-400" />
            <span>CAMPUS WANTED BOARD</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Can’t Find What You Need?
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Post your required textbook edition, scientific calculator, or dorm gear. Fellow students with spare items will contact you directly on LoopChat.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 text-white font-bold text-xs shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 text-lime-400" />
          <span>+ Post What You Need</span>
        </button>
      </div>

      {/* Filter Row */}
      <div className="bg-[#0F1E42]/50 border border-white/10 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-lime-400 text-slate-950 font-bold'
                  : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search requests..."
              className="pl-8 pr-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:outline-none focus:border-cyan-400"
            />
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map((post) => (
          <div
            key={post.id}
            className="bg-[#0F1E42]/60 border border-white/10 rounded-2xl p-5 space-y-4 shadow-lg flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-cyan-300 uppercase text-[10px]">{post.category}</span>
                <span className="text-[10px] font-bold text-lime-400 bg-lime-400/10 px-2 py-0.5 rounded flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{post.urgency.split(' ')[0]}</span>
                </span>
              </div>

              <h3 className="text-sm font-bold text-white line-clamp-2">
                {post.title}
              </h3>

              <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                {post.description}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block">Student Budget</span>
                  <span className="font-mono font-black text-lime-400 text-sm">
                    ₹{post.budgetMin} – ₹{post.budgetMax}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-[10px] text-slate-400 block">Requested by</span>
                  <span className="text-white font-medium">{post.postedBy.name}</span>
                </div>
              </div>

              <button
                onClick={() => onMakeOffer(post)}
                className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-white transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>I Have This (Make Offer)</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Post Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="bg-[#0F1E42] border border-white/20 rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-sm font-bold text-white">Post a Student Requirement</h3>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-white font-bold">✕</button>
            </div>

            <form onSubmit={handleCreatePost} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-300">What are you looking for? *</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Casio FX-991ES Plus Calculator or Operating Systems (Galvin)"
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as ProductCategory)}
                    className="w-full px-3 py-2 rounded-xl bg-[#070D20] border border-white/15 text-white"
                  >
                    <option value="Stationery & Academic">Stationery & Academic</option>
                    <option value="Books">Books</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Hostel Essentials">Hostel Essentials</option>
                    <option value="Uniform">Uniform</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Urgency</label>
                  <select
                    value={newUrgency}
                    onChange={(e) => setNewUrgency(e.target.value as any)}
                    className="w-full px-3 py-2 rounded-xl bg-[#070D20] border border-white/15 text-white"
                  >
                    <option value="Urgent (Needed this week)">Urgent (This week)</option>
                    <option value="Standard (Within 2 weeks)">Standard (Within 2 weeks)</option>
                    <option value="Flexible">Flexible</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Min Budget (₹)</label>
                  <input
                    type="number"
                    value={newBudgetMin}
                    onChange={(e) => setNewBudgetMin(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Max Budget (₹)</label>
                  <input
                    type="number"
                    value={newBudgetMax}
                    onChange={(e) => setNewBudgetMax(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-300">Specific Edition / Notes</label>
                <textarea
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  rows={2}
                  placeholder="Author, edition, course code..."
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-lime-400 text-slate-950 font-bold"
                >
                  Post to Wanted Board
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
