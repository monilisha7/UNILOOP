import React, { useState } from 'react';
import { User, ShieldCheck, Heart, Package, History, Settings, Edit3, Plus, CheckCircle, ExternalLink, LogOut, Camera, Eye, EyeOff, UserPlus, Sparkles } from 'lucide-react';
import { ProductItem, UserProfile } from '../types';
import { ChangePhotoModal } from '../components/ChangePhotoModal';

interface ProfilePageProps {
  userProfile: UserProfile | null;
  products: ProductItem[];
  wishlistIds: string[];
  onSelectProduct: (productId: string) => void;
  onNavigateToSell: () => void;
  onNavigateToSignUp: () => void;
  onNavigateToLogin: () => void;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  onUpdateProductPhoto: (productId: string, newUrl: string) => void;
  onLogout: () => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  userProfile,
  products,
  wishlistIds,
  onSelectProduct,
  onNavigateToSell,
  onNavigateToSignUp,
  onNavigateToLogin,
  onUpdateProfile,
  onUpdateProductPhoto,
  onLogout,
}) => {
  const [activeTab, setActiveTab] = useState<'listings' | 'wishlist' | 'history' | 'settings'>('listings');
  const [showEditModal, setShowEditModal] = useState(false);
  const [isRegIdRevealed, setIsRegIdRevealed] = useState(false);

  // Edit fields
  const [editName, setEditName] = useState(userProfile?.name || '');
  const [editStudentId, setEditStudentId] = useState(userProfile?.studentId || userProfile?.regNumber || '');
  const [editCollege, setEditCollege] = useState(userProfile?.campus || '');
  const [editBranch, setEditBranch] = useState(userProfile?.branch || '');
  const [editYear, setEditYear] = useState(userProfile?.year || '');
  const [editPhone, setEditPhone] = useState(userProfile?.phone || '');
  const [editBio, setEditBio] = useState(userProfile?.bio || '');

  // Photo change modal state for listings
  const [selectedListingForPhoto, setSelectedListingForPhoto] = useState<ProductItem | null>(null);

  // Helper to mask ID
  const maskId = (id?: string) => {
    if (!id) return 'REG-***0000';
    if (id.length <= 6) return id;
    return `${id.slice(0, 4)}***${id.slice(-4)}`;
  };

  // If user has not added their credentials yet, show registration card
  if (!userProfile) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-[#0F1E42]/80 border border-white/10 rounded-3xl p-8 sm:p-12 text-center backdrop-blur-xl shadow-2xl space-y-6">
          <div className="w-16 h-16 rounded-3xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-cyan-400 mx-auto text-3xl">
            🎓
          </div>
          <div className="max-w-lg mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Add Your Own Student ID & Profile
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              No account is loaded yet. Add your own university registration number and credentials to manage campus reuse listings.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <button
              onClick={onNavigateToSignUp}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:brightness-110 text-white font-bold text-xs shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <UserPlus className="w-4 h-4 text-lime-400" />
              <span>Create / Add Your Student ID</span>
            </button>

            <button
              onClick={onNavigateToLogin}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>Log In with Existing Credentials</span>
            </button>
          </div>

          <p className="text-[11px] text-slate-500 pt-2">
            💡 Frontend prototype ready: Your teammate will connect the backend database later.
          </p>
        </div>
      </div>
    );
  }

  const myListings = products.filter(
    (p) => p.seller.id === userProfile.id || p.seller.name.toLowerCase() === userProfile.name.toLowerCase()
  );
  const wishlistProducts = products.filter((p) => wishlistIds.includes(p.id));

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: editName.trim() || userProfile.name,
      studentId: editStudentId.trim() || userProfile.studentId,
      regNumber: editStudentId.trim() || userProfile.regNumber,
      campus: editCollege.trim() || userProfile.campus,
      branch: editBranch.trim() || userProfile.branch,
      year: editYear.trim() || userProfile.year,
      phone: editPhone.trim() || userProfile.phone,
      bio: editBio.trim() || userProfile.bio,
    });
    setShowEditModal(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 pb-24">
      
      {/* Profile Header Card */}
      <div className="bg-[#0F1E42]/80 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center text-white font-extrabold text-2xl shadow-lg ring-2 ring-lime-400/40 shrink-0">
              {userProfile.avatar ? (
                <img src={userProfile.avatar} alt={userProfile.name} className="w-full h-full object-cover rounded-2xl" />
              ) : (
                userProfile.name.charAt(0).toUpperCase()
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-white">
                  {userProfile.name}
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-lime-400/20 text-lime-400 text-[10px] font-bold border border-lime-400/30 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Verified Student
                </span>
              </div>

              {/* Masked Student ID with reveal toggle */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-slate-400">Student ID:</span>
                <span className="font-mono font-bold text-cyan-300 bg-white/5 px-2 py-0.5 rounded border border-white/10">
                  {isRegIdRevealed
                    ? userProfile.studentId || userProfile.regNumber || 'REG-2024-BCA-1142'
                    : maskId(userProfile.studentId || userProfile.regNumber)}
                </span>
                <button
                  onClick={() => setIsRegIdRevealed(!isRegIdRevealed)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                  title={isRegIdRevealed ? 'Hide ID' : 'Reveal ID'}
                >
                  {isRegIdRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5 text-lime-400" />}
                </button>
              </div>

              <div className="text-xs text-slate-400 flex items-center gap-2">
                <span>{userProfile.campus}</span>
                <span>•</span>
                <span>{userProfile.branch}</span>
                <span>•</span>
                <span>{userProfile.year}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setEditName(userProfile.name);
                setEditStudentId(userProfile.studentId || userProfile.regNumber || '');
                setEditCollege(userProfile.campus);
                setEditBranch(userProfile.branch);
                setEditYear(userProfile.year);
                setEditPhone(userProfile.phone || '');
                setEditBio(userProfile.bio);
                setShowEditModal(true);
              }}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-slate-200 hover:text-white transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Edit3 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Edit Credentials</span>
            </button>

            <button
              onClick={onLogout}
              className="px-3.5 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>

        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 pt-6 mt-6 border-t border-white/10 text-center">
          <div>
            <div className="text-2xl font-black text-white font-mono">{myListings.length}</div>
            <div className="text-xs text-slate-400">Active Listings</div>
          </div>
          <div>
            <div className="text-2xl font-black text-lime-400 font-mono">{wishlistProducts.length}</div>
            <div className="text-xs text-slate-400">Saved Items</div>
          </div>
          <div>
            <div className="text-2xl font-black text-cyan-400 font-mono">100%</div>
            <div className="text-xs text-slate-400">Handover Trust</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="space-y-6">
        <div className="flex border-b border-white/10 gap-6 text-xs font-bold">
          <button
            onClick={() => setActiveTab('listings')}
            className={`pb-3 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'listings' ? 'text-lime-400 border-b-2 border-lime-400 font-extrabold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>My Active Listings ({myListings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('wishlist')}
            className={`pb-3 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'wishlist' ? 'text-lime-400 border-b-2 border-lime-400 font-extrabold' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Heart className="w-4 h-4" />
            <span>Saved Wishlist ({wishlistProducts.length})</span>
          </button>
        </div>

        {activeTab === 'listings' && (
          <div>
            {myListings.length === 0 ? (
              <div className="bg-[#0F1E42]/40 border border-white/10 rounded-2xl p-8 text-center space-y-3">
                <p className="text-xs text-slate-400">No active listings yet under this Student ID.</p>
                <button
                  onClick={onNavigateToSell}
                  className="px-4 py-2 rounded-xl bg-lime-400 text-slate-950 font-bold text-xs"
                >
                  + Sell Your First Item
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {myListings.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#0F1E42]/60 border border-white/10 rounded-2xl overflow-hidden p-4 space-y-3"
                  >
                    <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-slate-900">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                      <button
                        onClick={() => setSelectedListingForPhoto(item)}
                        className="absolute bottom-2 left-2 px-2 py-1 rounded bg-[#0B1633]/90 text-white text-[10px] font-bold border border-white/20 flex items-center gap-1 cursor-pointer"
                      >
                        <Camera className="w-3 h-3 text-lime-400" />
                        <span>Change Photo to Real One</span>
                      </button>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-cyan-400 font-bold uppercase">{item.category}</span>
                      <h4 className="text-xs font-bold text-white truncate">{item.title}</h4>
                      <div className="font-mono font-black text-lime-400 text-sm">₹{item.price}</div>
                    </div>

                    <button
                      onClick={() => onSelectProduct(item.id)}
                      className="w-full py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-slate-200 transition-colors"
                    >
                      View Product Page
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div>
            {wishlistProducts.length === 0 ? (
              <div className="bg-[#0F1E42]/40 border border-white/10 rounded-2xl p-8 text-center text-xs text-slate-400">
                No saved items in your campus wishlist.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {wishlistProducts.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onSelectProduct(item.id)}
                    className="bg-[#0F1E42]/60 border border-white/10 rounded-2xl overflow-hidden p-3 hover:border-cyan-400/40 transition-colors cursor-pointer flex gap-3"
                  >
                    <img src={item.image} alt={item.title} className="w-20 h-20 object-cover rounded-xl shrink-0" />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] text-cyan-400 uppercase font-bold">{item.category}</span>
                      <h4 className="text-xs font-bold text-white truncate">{item.title}</h4>
                      <div className="mt-1 font-mono font-black text-sm text-lime-400">₹{item.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Edit Student Credentials Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
          <div className="bg-[#0F1E42] border border-white/20 rounded-2xl p-6 max-w-lg w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <h3 className="text-sm font-bold text-white">Edit Your Student ID & Credentials</h3>
              <button onClick={() => setShowEditModal(false)} className="text-slate-400 hover:text-white font-bold">✕</button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-300">Full Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-300">University Registration Number / Student ID</label>
                <input
                  type="text"
                  value={editStudentId}
                  onChange={(e) => setEditStudentId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-cyan-300 font-mono font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-300">College / University Name</label>
                <input
                  type="text"
                  value={editCollege}
                  onChange={(e) => setEditCollege(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Branch</label>
                  <input
                    type="text"
                    value={editBranch}
                    onChange={(e) => setEditBranch(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Academic Year</label>
                  <input
                    type="text"
                    value={editYear}
                    onChange={(e) => setEditYear(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-white/5 border border-white/15 text-white"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-lime-400 text-slate-950 font-bold"
                >
                  Save Credentials
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Real Photo Replacement Modal for Profile Listings */}
      {selectedListingForPhoto && (
        <ChangePhotoModal
          isOpen={true}
          onClose={() => setSelectedListingForPhoto(null)}
          currentImageUrl={selectedListingForPhoto.image}
          productTitle={selectedListingForPhoto.title}
          category={selectedListingForPhoto.category}
          onSelectPhoto={(newUrl) => {
            onUpdateProductPhoto(selectedListingForPhoto.id, newUrl);
            setSelectedListingForPhoto(null);
          }}
        />
      )}

    </div>
  );
};
